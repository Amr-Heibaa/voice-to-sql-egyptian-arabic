// ClearQuery — MongoDB Community Edition document store (mongosh script)
// Proposed Design — Not Implemented. Unchanged in v0.7. v0.6 (WS-09): audit chain sequence, payload hash, result disclosure fields and job_results
// added; executed on a disposable mongo:8.0 container (04_Runtime_Tests*_RESULTS.log).
// Run only against an isolated test instance:  mongosh "mongodb://localhost:27017/clearquery_documents_test" 01_Collections_Validators_Indexes.js
// No users or passwords are created here; the operator creates login users bound to the roles in section 7.
//
// Conventions (decision DB-P08 — recommended, awaiting approval):
//  * PostgreSQL UUIDs are stored as BSON Binary subtype 4 (UUID(), PyMongo uuidRepresentation="standard").
//  * workspace_id is the PostgreSQL text key: "sales" | "inventory" | "hr".
//  * All times are UTC BSON dates; Africa/Cairo is applied only at presentation.
//  * References to PostgreSQL are logical; the application validates them (see 02_MongoDB_Design.md §4).

const WS = ["sales", "inventory", "hr"];
const DECISIONS = ["ANSWER", "CLARIFY", "ABSTAIN"];
const uuid = { bsonType: "binData" };                       // subtype 4 checked by the application driver
const ws = { enum: WS };
const date = { bsonType: "date" };
const str = (max) => ({ bsonType: "string", maxLength: max });
const sha256 = { bsonType: "string", pattern: "^[0-9a-f]{64}$" };

// provenance shared by conversation messages and saved report versions (Q10.15, D-47.3, Q10.12, Q10.18)
const provenance = {
  catalog_version_id: uuid,
  approved_schema_version: str(64),
  policy_version: str(64),
  view_versions: { bsonType: "array", maxItems: 20, items: { bsonType: "object", required: ["view_id", "qualified_name"],
                   additionalProperties: false,
                   properties: { view_id: uuid, qualified_name: str(128) } } },
  reference_date: date,
  snapshot_id: { bsonType: ["string", "null"], maxLength: 64 },   // null in Live mode; never S0/S1/S2 (DB-P11)
  run_id: uuid
};

// v0.6 (WS-01/WS-09): a stored result names its source view and, if it carries money, the disclosure release that allowed
// it (governance release_id, bigint). A money result without a release is rejected natively.
const disclosure = {
  source_view: { bsonType: ["string", "null"], maxLength: 128 },
  release_id: { bsonType: ["long", "int", "null"], minimum: 1 },
  contains_money: { bsonType: "bool" }
};
const moneyNeedsRelease = { anyOf: [
  { properties: { contains_money: { enum: [false] } } },
  { required: ["release_id"], properties: { release_id: { bsonType: ["long", "int"] } } }] };

function create(name, schema, opts) {
  db.createCollection(name, Object.assign({
    validator: { $jsonSchema: schema },
    validationLevel: "strict",
    validationAction: "error"
  }, opts || {}));
}

// 1. conversations — chat history per owner and workspace (M11, §12.4) ------------------------------------
create("conversations", {
  bsonType: "object",
  required: ["_id", "owner_account_id", "workspace_id", "title", "created_at", "updated_at", "messages", "message_count"],
  additionalProperties: false,
  properties: {
    _id: { bsonType: "objectId" },
    owner_account_id: uuid,
    workspace_id: ws,
    title: str(200),
    created_at: date,
    updated_at: date,
    previous_conversation_id: { bsonType: ["objectId", "null"] },   // continuation when the message cap is reached
    message_count: { bsonType: "int", minimum: 0, maximum: 500 },
    messages: {
      bsonType: "array", maxItems: 500,                              // bounded document (16 MiB BSON limit)
      items: {
        bsonType: "object",
        required: ["message_id", "role", "created_at"],
        additionalProperties: false,
        properties: Object.assign({
          message_id: uuid,
          request_id: uuid,  // Optional request correlation ID.
          job_id: uuid,      // Optional PostgreSQL ai_jobs.job_id.
          role: { enum: ["user", "assistant"] },
          created_at: date,
          confirmed_arabic: str(4000),                               // confirmed transcript; never raw audio (Q11.12)
          normalized_arabic: str(4000),
          translation_en: str(4000),
          bir: { bsonType: "object" },
          decision: { enum: DECISIONS },
          result: { bsonType: "object" },                            // permitted, row-capped result (≤ 1,000 rows)
          result_row_count: { bsonType: "int", minimum: 0, maximum: 1000 }
        }, provenance, disclosure),
        anyOf: moneyNeedsRelease.anyOf
      }
    }
  }
});
db.conversations.createIndex({ owner_account_id: 1, workspace_id: 1, updated_at: -1 }, { name: "ix_conv_owner_ws_updated" });
db.conversations.createIndex({ workspace_id: 1, updated_at: -1 }, { name: "ix_conv_ws_updated" });          // Admin read-all
db.conversations.createIndex({ "messages.message_id": 1 }, { name: "ux_conv_message_id", unique: true,
  partialFilterExpression: { "messages.message_id": { $exists: true } } });
// DB-P08 overflow: at most one continuation per full conversation, so concurrent writers at the 500 cap converge
db.conversations.createIndex({ previous_conversation_id: 1 }, { name: "ux_conv_previous", unique: true,
  partialFilterExpression: { previous_conversation_id: { $type: "objectId" } } });

// 2. saved_reports — report header, created only on explicit user save --------------------------------------
create("saved_reports", {
  bsonType: "object",
  required: ["_id", "owner_account_id", "workspace_id", "title", "created_at", "updated_at", "latest_version_no"],
  additionalProperties: false,
  properties: {
    _id: { bsonType: "objectId" },
    owner_account_id: uuid,
    workspace_id: ws,
    conversation_id: { bsonType: ["objectId", "null"] },
    title: str(200),
    created_at: date,
    updated_at: date,
    latest_version_no: { bsonType: "int", minimum: 1 }
  }
});
db.saved_reports.createIndex({ owner_account_id: 1, workspace_id: 1, updated_at: -1 }, { name: "ix_rep_owner_ws_updated" });
db.saved_reports.createIndex({ title: "text" }, { name: "tx_rep_title", default_language: "none" });          // sidebar search

// 3. saved_report_versions — immutable versions (insert-only role, see section 7) ---------------------------
create("saved_report_versions", {
  bsonType: "object",
  required: ["_id", "report_id", "version_no", "owner_account_id", "workspace_id", "saved_at", "source_message_id",
             "bir", "result_snapshot", "catalog_version_id", "approved_schema_version", "policy_version",
             "view_versions", "snapshot_time", "reference_date", "run_id", "content_sha256", "source_view", "contains_money"],
  additionalProperties: false,
  anyOf: moneyNeedsRelease.anyOf,
  properties: Object.assign({
    _id: { bsonType: "objectId" },
    report_id: { bsonType: "objectId" },
    version_no: { bsonType: "int", minimum: 1 },
    owner_account_id: uuid,                                          // must equal the parent report (application check)
    workspace_id: ws,
    saved_at: date,
    source_message_id: uuid,
    bir: { bsonType: "object" },
    result_snapshot: { bsonType: "object" },
    chart: { bsonType: ["object", "null"] },
    interpretation: { bsonType: ["string", "null"], maxLength: 8000 },
    sql_trace_redacted: { bsonType: ["string", "null"], maxLength: 20000 },
    snapshot_time: date,
    content_sha256: sha256                                           // = governance.artifact_references.content_sha256 (v0.6)
  }, provenance, disclosure)
});
db.saved_report_versions.createIndex({ report_id: 1, version_no: 1 }, { name: "ux_repver_report_version", unique: true });
db.saved_report_versions.createIndex({ owner_account_id: 1, workspace_id: 1, saved_at: -1 }, { name: "ix_repver_owner_ws_saved" });

// 4. schema_design_artifacts — Designer proposal payloads; review status stays in PostgreSQL ---------------
create("schema_design_artifacts", {
  bsonType: "object",
  required: ["_id", "proposal_id", "version_no", "workspace_id", "owner_account_id", "created_by", "created_at",
             "srr", "proposal_json", "content_sha256"],
  additionalProperties: false,
  properties: {
    _id: { bsonType: "objectId" },
    proposal_id: uuid,                                               // = governance.schema_proposal_versions
    version_no: { bsonType: "int", minimum: 1 },
    workspace_id: ws,
    owner_account_id: uuid,
    created_by: uuid,
    created_at: date,
    srr: { bsonType: "object" },
    proposal_json: { bsonType: "object" },
    diff: { bsonType: ["object", "null"] },
    assumptions: { bsonType: "array", maxItems: 100, items: str(2000) },
    open_questions: { bsonType: "array", maxItems: 100, items: str(2000) },
    content_sha256: sha256                                           // = schema_proposal_versions.content_sha256
  }
});
db.schema_design_artifacts.createIndex({ proposal_id: 1, version_no: 1 }, { name: "ux_sda_proposal_version", unique: true });
db.schema_design_artifacts.createIndex({ owner_account_id: 1, workspace_id: 1, created_at: -1 }, { name: "ix_sda_owner_ws_created" });

// 5. audit_logs — append-only security audit (Q11.2, Q11.3, Q20.6, D-47.1) ---------------------------------
const auditSchema = {
  bsonType: "object",
  required: ["_id", "event_id", "occurred_at", "original_expires_at", "retention_class", "event_type", "outcome",
             "minimized_payload", "payload_sha256", "chain_id", "chain_seq", "previous_hmac", "event_hmac", "key_id"],
  additionalProperties: false,
  properties: {
    _id: { bsonType: "objectId" },
    event_id: uuid,                                                  // = governance.transactional_outbox.event_id when relayed
    occurred_at: date,
    original_expires_at: date,                                       // occurred_at + 30/90/365 days, never extended
    retention_class: { enum: ["DEBUG_30D", "SECURITY_90D", "ADMIN_365D"] },
    actor_account_id: { bsonType: ["binData", "null"] },
    actor_level: { enum: ["USER", "DESIGNER", "ADMIN", "SYSTEM", null] },
    workspace_id: { enum: WS.concat([null]) },
    operation_id: { bsonType: ["binData", "null"] },
    run_id: { bsonType: ["binData", "null"] },
    correlation_id: { bsonType: ["string", "null"], maxLength: 64 },
    event_type: str(64),
    outcome: { enum: ["SUCCESS", "DENIED", "FAILED", "ERROR"] },
    severity: { enum: ["INFO", "LOW", "MEDIUM", "HIGH", "CRITICAL"] },
    affected_count: { bsonType: ["int", "null"], minimum: 0 },
    minimized_payload: { bsonType: "object" },                       // no audio, credentials, secrets or result rows
    payload_sha256: sha256,                                          // = transactional_outbox.payload_sha256 (v0.6 duplicate check)
    chain_id: str(64),
    chain_seq: { bsonType: ["long", "int"], minimum: 1 },            // = transactional_outbox.chain_seq (v0.6)
    previous_hmac: { bsonType: "string", pattern: "^([0-9a-f]{64}|GENESIS)$" },
    event_hmac: { bsonType: "string", pattern: "^[0-9a-f]{64}$" },
    key_id: str(64)
  }
};
// v0.5: the retention rule is native, not only a service rule: original_expires_at = occurred_at + 30/90/365 days
const RETENTION_DAYS = { $switch: { branches: [
  { case: { $eq: ["$retention_class", "DEBUG_30D"] }, then: 30 },
  { case: { $eq: ["$retention_class", "SECURITY_90D"] }, then: 90 },
  { case: { $eq: ["$retention_class", "ADMIN_365D"] }, then: 365 }], default: null } };
// v0.6: the first event of a chain, and only it, links to GENESIS (same rule as ck_transactional_outbox_chain)
create("audit_logs", auditSchema, { validator: { $and: [ { $jsonSchema: auditSchema },
  { $expr: { $eq: ["$original_expires_at", { $dateAdd: { startDate: "$occurred_at", unit: "day", amount: RETENTION_DAYS } }] } },
  { $expr: { $eq: [{ $eq: ["$chain_seq", 1] }, { $eq: ["$previous_hmac", "GENESIS"] }] } } ] } });
db.audit_logs.createIndex({ event_id: 1 }, { name: "ux_audit_event_id", unique: true });                   // idempotent relay
db.audit_logs.createIndex({ chain_id: 1, chain_seq: 1 }, { name: "ux_audit_chain_seq", unique: true });     // v0.6: one event per position
db.audit_logs.createIndex({ operation_id: 1, occurred_at: 1 }, { name: "ix_audit_operation", sparse: true });
db.audit_logs.createIndex({ workspace_id: 1, event_type: 1, occurred_at: -1 }, { name: "ix_audit_ws_type" });
// expiry at the original date; restored copies of expired events are handled by D-47.1, not by this index
db.audit_logs.createIndex({ original_expires_at: 1 }, { name: "ttl_audit_original_expiry", expireAfterSeconds: 0 });

// 6. job_results — immutable AI-job result and request-BIR versions (v0.6, WS-05/WS-09) -------------------
// PostgreSQL governance.artifact_references (JOB_RESULT | REQUEST_BIR, collection job_results) points here by
// (document_id = job_id, doc_version) + content_sha256; the reference becomes VISIBLE only after that check (CAS).
create("job_results", {
  bsonType: "object",
  required: ["_id", "job_id", "doc_version", "artifact_kind", "owner_account_id", "workspace_id", "created_at", "content",
             "content_sha256", "source_view", "contains_money"],
  additionalProperties: false,
  anyOf: moneyNeedsRelease.anyOf,
  properties: Object.assign({
    _id: { bsonType: "objectId" },
    job_id: uuid,                                                    // = governance.ai_jobs.job_id
    doc_version: { bsonType: "int", minimum: 1 },
    artifact_kind: { enum: ["JOB_RESULT", "REQUEST_BIR"] },          // = artifact_references.artifact_category
    owner_account_id: uuid,
    workspace_id: ws,
    created_at: date,
    content: { bsonType: "object" },
    content_sha256: sha256
  }, disclosure)
});
db.job_results.createIndex({ job_id: 1, doc_version: 1 }, { name: "ux_job_doc_version", unique: true });
db.job_results.createIndex({ owner_account_id: 1, workspace_id: 1, created_at: -1 }, { name: "ix_job_owner_ws_created" });

// 6b. deferred (D-42): report_templates is NOT created. Research assets (raw voice, consent, gold) are never stored here.

// 7. least-privilege roles (no users created) --------------------------------------------------------------
const D = db.getName();
const act = (c, a) => ({ resource: { db: D, collection: c }, actions: a });
db.createRole({ role: "cq_report_archive", roles: [], privileges: [
  act("conversations", ["find", "insert", "update"]),
  act("saved_reports", ["find", "insert", "update"]),
  act("saved_report_versions", ["find", "insert"])                    // immutable: no update/remove
]});
db.createRole({ role: "cq_schema_design", roles: [], privileges: [
  act("schema_design_artifacts", ["find", "insert"])                  // immutable versions
]});
db.createRole({ role: "cq_job_results", roles: [], privileges: [
  act("job_results", ["find", "insert"])                              // immutable versions (v0.6)
]});
db.createRole({ role: "cq_audit_writer", roles: [], privileges: [ act("audit_logs", ["insert"]) ]});   // outbox relay / audit writer
db.createRole({ role: "cq_audit_reader", roles: [], privileges: [ act("audit_logs", ["find"]) ]});     // Admin audit view, read-only
// backups use the built-in "backup"/"restore" roles held by a separate operator identity (Q11.12, D-47.1)
