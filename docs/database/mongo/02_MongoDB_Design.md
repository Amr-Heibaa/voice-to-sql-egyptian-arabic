# MongoDB document design

Proposed Design — Not Implemented. The product is MongoDB Community Edition (Q17, D-43). The database name is `clearquery_documents`; the test name is `clearquery_documents_test`. Diagram: `MongoDB_Collections.svg` / `.png`.

## v0.8 conversation messages

Each message may carry request_id and job_id as BSON UUIDs, using the same binary UUID convention as the other identifiers. The fields are optional so that existing messages and messages without jobs remain valid. When present, job_id refers to the PostgreSQL AI job. The application checks cross-store references.

## 0. What v0.7 changes

The definitions are the same as in v0.6. What is new is the evidence: they have now run on a real MongoDB 8.0.40 server (section 7). The CQP-35 changes need no new MongoDB field, because the purpose and action of a job are held in PostgreSQL.

### What v0.6 changed (WS-09, DB-F10)

- **Static check reproduced and fixed.** The v0.5 checker read only `validator.$jsonSchema`, so it crashed (exit 1, `TypeError`) on the compound `audit_logs` validator (`$and` of `$jsonSchema` and `$expr`). The "43/43 PASS" recorded in v0.5 could not be reproduced against the v0.5 scripts. The v0.6 checker reads both forms and evaluates each `$expr` part.
- **Audit chain position.** `chain_seq` (int/long, at least 1) is required, with a unique index on `{chain_id, chain_seq}` (`ux_audit_chain_seq`, replacing `ix_audit_chain`). A second `$expr` rule requires that `chain_seq = 1` exactly when `previous_hmac = "GENESIS"`, the same rule as `ck_transactional_outbox_chain` in PostgreSQL. A forked chain (two events at one position) is rejected natively.
- **Duplicate-event content.** `payload_sha256` is required (= `transactional_outbox.payload_sha256`). A duplicate `event_id` is treated as delivered only if the stored hash equals the outbox row's hash. Otherwise the relay reports `CONTENT_CONFLICT` and does not mark the row delivered.
- **Result disclosure fields.** Saved report versions, assistant messages and job results carry `source_view`, `release_id` (the governance disclosure release, bigint) and `contains_money`. A result with `contains_money = true` and no `release_id` is rejected natively (`anyOf` in `$jsonSchema`). Whether the release is still current is checked by the service against PostgreSQL (`catalog.report_retrieval_decision`, which takes exactly these three fields).
- **Artifact version and hash.** `saved_report_versions` now requires `content_sha256`. The new collection `job_results` holds immutable `JOB_RESULT` and `REQUEST_BIR` versions that `governance.artifact_references` already points to. `ck_artifact_references_1` in PostgreSQL now pins each artifact category to its collection and owner. Recovery and backup manifests are encrypted files (AD-07), not MongoDB documents, so those categories were removed from that check.

## 1. Collections (MVP)

| Collection | Holds | Written by | Mutability |
|---|---|---|---|
| `conversations` | Chat history per owner and workspace, with embedded `messages[]` holding at most 500 entries | `report_archive` service | Append messages; title and `updated_at` may change |
| `saved_reports` | Report header, created only when the user explicitly saves | `report_archive` | Title and `latest_version_no` may change |
| `saved_report_versions` | One immutable snapshot per save: BIR, result, chart, interpretation, redacted SQL trace and full provenance | `report_archive` | **Insert-only** |
| `schema_design_artifacts` | Designer SRR, proposal JSON, diff, assumptions and open questions per proposal version | `schema_design` | **Insert-only** |
| `job_results` (v0.6) | AI-job result and request-BIR versions referenced by `governance.artifact_references` | `jobs` worker | **Insert-only** |
| `audit_logs` | Minimized security audit events with an HMAC chain | outbox relay or audit writer | **Append-only**; removed only by TTL at `original_expires_at` |

`report_templates` is deferred by D-42 and is not created. Raw voice, consent records, identity mappings, held-out gold and benchmark data are separate research assets (D-46, D-47) and are never stored in these collections.

## 2. Validation and indexes

`01_Collections_Validators_Indexes.js` defines every collection with `$jsonSchema`, `validationLevel: strict`, `validationAction: error` and `additionalProperties: false`, so undeclared fields such as raw audio are rejected. It creates 17 indexes (v0.6: `ux_audit_chain_seq` replaces `ix_audit_chain`; `ux_job_doc_version` and `ix_job_owner_ws_created` are new). Every owner-scoped list has the index `{owner_account_id, workspace_id, <time> desc}`. The unique keys are `{report_id, version_no}`, `{proposal_id, version_no}`, `{job_id, doc_version}`, `audit_logs.event_id` (idempotent outbox relay), `{chain_id, chain_seq}`, `messages.message_id` and `previous_conversation_id` (one continuation per conversation, v0.3). The TTL index is on `audit_logs.original_expires_at`.

Bounded growth:
- `messages[] ≤ 500` and `message_count ≤ 500` (DB-P08, approved). Overflow behaviour, with no silent loss of data or provenance:
  1. Append with one `updateOne` filtered on `message_count < 500` and `messages.message_id ≠ new id`. The update is atomic per document.
  2. If nothing matched and the message id already exists, this is a retry and nothing is written again.
  3. Otherwise insert a continuation conversation that holds the new message, with the same owner, workspace and title, and `previous_conversation_id` = the full one.
  4. The unique index `ux_conv_previous` allows one continuation per conversation. A concurrent writer that loses the race gets a duplicate-key error and appends to the existing continuation.
  5. A full conversation is never truncated, rewritten or merged. Each message keeps its own provenance fields.
  The chain is read through `previous_conversation_id`. The MongoDB unique multikey index does not stop a repeated id inside one array, so step 1's `$ne` filter is the guard.
- `result_row_count ≤ 1,000` (§10.2).
- Text fields have a `maxLength`.

## 3. Authorization

| MongoDB role | Privileges |
|---|---|
| `cq_report_archive` | `conversations` and `saved_reports`: find, insert, update. `saved_report_versions`: find, insert |
| `cq_schema_design` | `schema_design_artifacts`: find, insert |
| `cq_job_results` (v0.6) | `job_results`: find, insert |
| `cq_audit_writer` | `audit_logs`: insert |
| `cq_audit_reader` | `audit_logs`: find (Admin read-only audit, Q11.3) |
| built-in `backup` / `restore` | Separate operator identity (Q11.12, D-47.1) |

The database roles do not separate one owner's documents from another's. Every query is built by fixed application code and **always** filters on `owner_account_id` and an assigned `workspace_id`. The one exception is the Admin read-all path, which is itself audited. The analytics LLM never produces MongoDB queries (Q17). On every write, a version's `owner_account_id` and `workspace_id` must equal those of its parent report.

## 4. Cross-store references and reconciliation (DB-P09, accepted)

| Mongo field | PostgreSQL source of truth | Rule |
|---|---|---|
| `owner_account_id`, `created_by`, `actor_account_id` | `iam.accounts.account_id` (uuid) | Must exist and be active at write time |
| `workspace_id` | `core.workspaces.workspace_id` | Must be in the account's `iam.workspace_assignments`, except for Admin |
| `catalog_version_id`, `view_versions[].view_id` | `catalog.catalog_versions`, `catalog.approved_views` | Must be a **published** version at answer time; never an unpublished candidate |
| `proposal_id` + `version_no`, `content_sha256` | `governance.schema_proposal_versions` | Hash must match. Review state is read from PostgreSQL, never from Mongo |
| `audit_logs.event_id`, `operation_id` | `governance.transactional_outbox`, `governance.live_database_changes` | The relay inserts on the unique `event_id`, then sets `delivery_status`. v0.6: a duplicate-key error means the event was already delivered only if the stored `payload_sha256` equals the outbox row's; otherwise `CONTENT_CONFLICT` |
| `audit_logs.chain_id` + `chain_seq` (v0.6) | `transactional_outbox.chain_id` + `chain_seq` | Same position, same `previous_hmac`/`event_hmac` (= `prior_digest`/`chain_digest`); `key_id` names `hmac_key_version` |
| Artifact `(id, version)` + `content_sha256` (v0.6) | `governance.artifact_references (mongo_collection, document_id, doc_version, content_sha256)` | `SCHEMA_PROPOSAL_VERSION` → `schema_design_artifacts (proposal_id, version_no)`; `REPORT_VERSION` → `saved_report_versions (report_id, version_no)`; `JOB_RESULT`, `REQUEST_BIR` → `job_results (job_id, doc_version)`. The reference becomes `VISIBLE` only after the hash check (`cas_publish_artifact`) |
| `release_id`, `contains_money` (v0.6) | governance disclosure release of WS-01 | Money only with a release; the release must still pass `catalog.report_retrieval_decision` when the stored result is shown again |

Write order:
- **Schema artifact:** insert the Mongo artifact first, then commit the PostgreSQL version row that carries the same hash. A nightly job lists artifacts that have no PostgreSQL row older than 24 h as orphans. They are never shown, because PostgreSQL decides visibility.
- **Audit:** PostgreSQL commits first (outbox), and Mongo is written after. Mongo therefore never holds an event whose change was rolled back.

Reconciliation job rules (DB-P09):
- **Idempotent.** It only reads both stores and classifies. Running it twice gives the same classification and the same actions.
- **Never deletes** a Mongo artifact whose PostgreSQL operation is in progress (any non-terminal status) or successful (`COMMITTED`, a published or reviewed version). Only artifacts with no PostgreSQL row after 24 h, or whose operation ended `FAILED`/`REJECTED`/`EXPIRED`, are reported as orphans. They stay invisible because PostgreSQL decides visibility.
- Removing an orphan is a separate operator action. It is logged, rechecks the same conditions in the same run, and is safe to repeat.
- No delete is ever derived from the Mongo side alone.

## 5. Retention

| Data | Retention | Mechanism |
|---|---|---|
| Audit `DEBUG_30D` / `SECURITY_90D` / `ADMIN_365D` | 30 / 90 / 365 days from `occurred_at` (Q11.3) | `original_expires_at` is set at insert and never extended. v0.5: the validator also requires `original_expires_at = occurred_at + 30/90/365 days` by retention class (`$expr` with `$dateAdd`), so a wrong or extended expiry is rejected natively. The TTL index removes the event |
| Restored audit events past their original expiry | Not re-exposed (D-47.1) | The restore keeps `original_expires_at`; the service filter hides expired events at once and the TTL index removes them (tested in v0.5, phase post_restore) |
| Conversations, saved reports and versions | Kept until deleted under the account-lifecycle policy (DB-P08, approved). No fixed period | Existing account-lifecycle procedure only; no new account-management feature |
| Effect of deleting a conversation | Saved reports and their versions are **not** affected. A version is self-contained (BIR, result, chart, interpretation, redacted SQL trace, provenance). `saved_reports.conversation_id` and `source_message_id` may then point to a deleted conversation, which is allowed | `report_archive` has no `remove`; deletion runs under the lifecycle procedure's identity |
| Schema design artifacts | Same lifecycle as their PostgreSQL proposal | Reconciliation job |
| Backups | Daily 14 days; weekly encrypted 8 weeks (Q20.7) | Operator |

## 6. Identifier encoding and privacy (DB-P08, approved with safeguards)

- PostgreSQL UUIDs are stored as BSON Binary subtype 4, with PyMongo `uuidRepresentation="standard"`.
- Mongo-native keys are `ObjectId`.
- `workspace_id` is the PostgreSQL text key.
- `snapshot_id` is null in Live mode. Environment names are `LIVE-S100` (a mutable environment, not an immutable snapshot), `PRIMARY-S42` and `ROBUST-S2026` (DB-P11).
- `$jsonSchema` cannot check the binary subtype (shown in v0.5: subtype 0 is accepted). The driver setting enforces subtype 4; this is a service-level rule.
- Privacy minimization: messages hold the confirmed transcript, the BIR, the decision and a permitted result of at most 1,000 rows. They never hold raw audio, credentials or base-table rows. Audit payloads are minimized, with retention 30/90/365 days unchanged.

## 7. Validation status

### v0.7 (2026-12-16, current)

| Check | Level | Result |
|---|---|---|
| `03_Static_Check.js` | static | **70/70 PASS** (`03_Static_Check_RESULTS.log`) |
| `04_Runtime_Tests.js` | native | **22/22 PASS** (`04_Runtime_Tests_RESULTS.log`) |
| `05_Runtime_Tests_Native.js`: one login per role, money without a release refused, chain fork refused, duplicate event with other content, TTL, document size, reconciliation against a PostgreSQL export, dump and restore | native; relay and reconciler steps are simulated | **122/122 PASS** (`05_Runtime_Tests_Native_RESULTS.log`) |

Environment: `mongo:8.0` in a disposable container without network or published port, authorization on, synthetic data only (`Runtime_Environment.txt`). The container, its volumes and the image were removed afterwards. A restore together with PostgreSQL was not run.

### v0.6 (2026-12-10, history)

| Check | Level | Result |
|---|---|---|
| v0.5 static check against the v0.5 scripts | reproduction | **Crashes (exit 1, `TypeError`)**: the v0.5 "43/43" is not reproducible (`11_Validation/evidence/v06/WS09_v05_Static_Check_Reproduction.log`) |
| v0.6 static check `03_Static_Check.js` (Node 24): structure, strict validation on all 6 collections, compound validator, both `$expr` rules, retention for each class, chain position and uniqueness, payload hash, money → release, job results, cross-store contract parsed from the PostgreSQL CHECK | simulation | **70/70 PASS** (`03_Static_Check_RESULTS.log`, exit 0). Mutation check: 7 planted defects (rule removed, index not unique, `anyOf` removed, PG collection renamed) all detected |
| Native runtime `04_Runtime_Tests.js`, `05_Runtime_Tests_Native.js` (updated for v0.6: chain fork rejected, duplicate-content conflict, money without release rejected, `job_results` role and indexes, restore keeps chain order) | native | **NOT RUN for v0.6.** Docker Desktop failed at start-up on this machine (`11_Validation/evidence/v06/WS09_Docker_Blocker.log`). The `*_v0.5_run.*` logs below are v0.5 evidence only and are not carried forward |

### v0.5 (history)

| Check | Result |
|---|---|
| Static check (`03_Static_Check.js`, Node 24). It runs the script against a stub `db`, re-checks field and index consistency and role privileges, and tests 11 sample documents with a subset `$jsonSchema` validator | **43/43 PASS** (`03_Static_Check_RESULTS.log`) |
| Runtime tests `04_Runtime_Tests.js` (mongosh): validators, 500 cap, overflow and idempotent retry, single continuation, conversation deletion leaving reports intact, role privileges, UUID subtype 4, TTL expiry, unique indexes, versioning, reconciliation | **22/22 PASS** on a real `mongod` 8.0.38 (v0.5, `04_Runtime_Tests_RESULTS.log`) |
| Runtime tests `05_Runtime_Tests_Native.js` (v0.5, R3): real login users per role, BSON types, index use (`explain`), TTL, 16 MiB bound, versioning, HMAC chain, outbox idempotency, reconciliation against a real PostgreSQL export, `mongodump`/`mongorestore` keeping the original expiry | **97/97 PASS** (83 native, 14 service-level) (`05_Runtime_Tests_Native_RESULTS.log`) |

### Runtime evidence (v0.5, R3, 2026-12-07)

The tests ran on `mongo:8.0` (mongod 8.0.38, image digest `sha256:9441accd…e4f4`, full value in `Runtime_Environment.txt`) in a disposable container with `--network none`, no published port, `--rm`, authorization on, synthetic data only, test database `clearquery_documents_test`. The root password was random and lived only in the shell environment. Test users were created and removed inside the run. The container, its volumes and the image were removed afterwards; no existing container or volume was touched. Rerun: `bash tools/run_mongo_runtime.sh` (needs Docker and network access for the pull).

Each test is labelled by where the rule is enforced:

| Area | Native (mongod enforces it) | Service-level (the backend must enforce it; tests show the boundary) |
|---|---|---|
| Schema | `$jsonSchema` validators, BSON types, required fields, enums, the `$expr` retention rule | binData subtype 4 (validator cannot check it) |
| Size | 16 MiB document limit | continuation into a linked document before 16 MiB or 500 messages |
| Indexes | unique keys reject duplicates, queries use the intended index (`explain`), 15 secondary indexes | — |
| Authorization | real login users: each role can do only its listed actions; `report_archive` has no `remove` | per-owner scoping (MongoDB has no per-document owner scope) |
| Versioning | insert-only versions for `schema_design` | single move to the next version (conditional update on `latest_version_no`) |
| Audit integrity | `audit_writer` cannot update or delete | HMAC chain verification (detects an edit, a deletion, a wrong key) |
| Outbox | unique `event_id` makes a redelivery a duplicate key | relay marks the row delivered on duplicate key |
| Reconciliation | — | match / changed hash / missing version against a real PostgreSQL export (`06_Reconciliation_*`); idempotent, deletes nothing |
| Retention and restore | TTL removes expired events; `mongodump`/`mongorestore` keep `original_expires_at` | the expiry filter hides a restored expired event before TTL runs (D-47.1) |

The v0.4 script `04_Runtime_Tests.js` had one defect that only a real run could show: the reconciliation key used `toString()` on a UUID, which gives different text for a value read back from the server. It now uses `toString("hex")` (Decision Log L-43).

### Runtime status check (v0.4, 2026-12-07) — history, superseded by the v0.5 run above


The 43/43 static checks are static evidence only. They do not prove that the validators, indexes, roles or TTL behave correctly in a real `mongod`.

This machine has Docker 29.8.0 running, but it has no MongoDB image or container, and no `mongod` or `mongosh`. Running the tests would need a MongoDB image download, which is a new install. Under the current instructions that needs the Team Leader's approval, so nothing was pulled and the status stays **RUNTIME PENDING**. No existing container or service was touched.

Steps once approved (isolated, throw-away, localhost only, no credentials stored):

```
docker run -d --rm --name cq-mongo-test -p 127.0.0.1:27018:27017 mongo:8.0
docker exec cq-mongo-test mkdir /t
docker cp 01_Collections_Validators_Indexes.js cq-mongo-test:/t/
docker cp 04_Runtime_Tests.js cq-mongo-test:/t/
docker exec -w /t cq-mongo-test mongosh --quiet mongodb://localhost:27017/clearquery_documents_test 04_Runtime_Tests.js
docker stop cq-mongo-test
```

`04_Runtime_Tests.js` loads `01_Collections_Validators_Indexes.js` from its working folder, so both files are copied in. `--rm` removes the container when it stops.

The checks it then covers:

- validators;
- the 500-message cap and overflow;
- unique indexes and versioning;
- role privileges (read from the role definitions; no users are created);
- UUID subtype 4;
- TTL expiry;
- PostgreSQL–MongoDB reconciliation.

Negative authorization with real login users is not part of the script. It needs users created in the throw-away instance, which is a separate approved step.
