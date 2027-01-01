# ClearQuery component catalogue v1.0
Status: Approved design directions AD-01–16 (D-48) and CI-01–08, IC-01–09, SB-01–06 (Project Team Leader, 8 Dec 2026; recorded under D-50 on 9 Dec 2026). Detailed wire/physical contracts are design drafts, not implementation. D-48 (PR #14) and D-49 voice input are merged; this package is recorded under D-50, and precedence follows AGENTS.md section 1.
The eleven backend names are canonical §17.1. IDs C01–C11 and supporting subcomponent names are local design identifiers, not requirement IDs or code packages. Application-module calls inside the single Spring Boot application are in-process; the isolated administrative worker is the exception. Operational and inference process connections are outside that rule. An operational process/adapter is not an extra application role or microservice.

| ID | Canonical module | Owns / provides | Consumes | Persistence / authority |
|---|---|---|---|---|
| C01 | auth_workspace | Identity, session, MFA, permission checks, recovery | Identity repository, audit, conditional mail | PG control plane; server authoritative |
| C02 | metadata_registry | Approved catalog, metric/alias/view version, date context and publication mapping | Governance repository, approved review | PG control plane; no physical grant |
| C03 | analytics_orchestrator | Confirmed input, BIR, resolver, policy, translation/audit, SQL proposal, formatting/refinement | C01,C02,C06,C08,C10, ASR, LLM | No business write credential |
| C04 | schema_design_orchestrator | SRR, draft, validation, ERD/diff, versions | C01,C02,C08, ASR (D-49), LLM, artifact repository | Mongo design documents; inert only |
| C05 | approval_service | Exact-version Admin review and explicit publication | C01,C02,C04,C08 | PG governance state, artifact refs; no DDL/DML |
| C06 | report_archive | History, saved results/versions, sidebar, references | C01,C02, document repository, C08 | Mongo documents; user acceptance, current disclosure |
| C07 | live_db_admin | Admin inspect, structured proposal, deterministic compile, preview/confirmation, execution status | C01,C02,C08, ASR (D-49), LLM, inspection, backup, isolated worker | No db_manager in API process; protected operation refs |
| C08 | security_audit | Minimized durable events, read-only Admin access, HMAC delivery | PG ingress/outbox, Mongo audit, relay, checkpoints | Separate audit identities; no raw sensitive content |
| C09 | data_loader | Fixed mapping, validation, idempotent synthetic import | Operator CLI, loader repository, C08 | loader_rw; no public import endpoint |
| C10 | safe_sql_gateway | Guard and read-only execution | C01,C02,C08, JSqlParser, dept PG pools | sales_ro/inventory_ro/hr_ro; no writes |
| C11 | evaluation_runner | Experiment registry, run and scoring contracts | Isolated inference, frozen snapshots, protected vault | Separate experiment/scoring identities; no gold in generation |

Supporting nodes: Web UI, Nginx, Spring Boot routing, local ASR adapter (in API) and isolated Speech-to-Text service in Python (TB-04), unified LLM provider, Ollama, optional Gemini, AI job coordinator, live inspection adapter, isolated Admin Worker, outbox relay, reconciliation job, backup service, mail adapter, operator provisioning CLI, Experiment Runner, Evaluation Runner, observability stack. Job coordinator is a shared infrastructure adapter in the same codebase, not a twelfth business module. Research and operational processes have restricted entrypoints; Business Owner remains a persona, operator a separate duty. All logical data stores and credentials are boundaries, not approved physical grants.

Frozen input/output invariants: original q_ar is immutable for each request; clarification updates the same BIR with recorded user choice; semantic refinement creates a linked request; display-only reuse does not execute SQL. Only Answer authorizes SQL generation. No LLM has DB execution capability. No schema artifact can cause physical DDL. FR-21 excluded. The CQP-36 physical model and R1-S implementation remain unapproved.

## Drawn on pages (detailed views v1.2.0)

Page numbers come from the model. They list every page where the module is drawn as a labelled node or group.

| ID | Canonical module | Responsibility as drawn | Pages |
|---|---|---|---|
| C01 | auth_workspace | Authorization gate that runs before any ASR or LLM call; session, role, workspace and object checks; MFA; recovery mail intents | 01, 02, 07, 08 |
| C02 | metadata_registry | Approved catalog and view versions; publication mapping; protected catalog objects; no physical grant | 01, 02, 03, 04, 05, 06 |
| C03 | analytics_orchestrator | Ask Data stages: authorize → input → (voice only) editable Arabic draft → confirmed q_ar → BIR → resolver/policy → Answer / Clarify / Abstain → Answer-only SQL gate → SQL proposal → C10 → result → refinement (presentation-only or semantic) | 01, 02, 03 |
| C04 | schema_design_orchestrator | Typed or spoken brief (D-49, E66), SRR classification, inert versioned proposals, validation (pass → VALIDATED_DRAFT, fail → stays DRAFT), ERD/diff, direct Admin AI edit as a new version that is revalidated | 01, 02, 04 |
| C05 | approval_service | Admin review of an exact version; separate approve / request-changes / reject branches; publication only after approval, as a separate explicit metadata-only action | 01, 02, 04 |
| C06 | report_archive | History, explicit saved reports and versions, object authorization, current disclosure on retrieval | 01, 02, 03, 06 |
| C07 | live_db_admin | Admin-only inspect / structured proposal / deterministic compile / preview / step-up / confirmations / verified backup / execution request | 01, 02, 05, 08 |
| C08 | security_audit | Minimized events, independent durable ingress, read-only Admin access, HMAC delivery | 01, 02, 10 |
| C09 | data_loader | Separate restricted CLI entrypoint; fixed mapping, validation, idempotent synthetic import | 01, 02, 06 |
| C10 | safe_sql_gateway | JSqlParser AST guard (single SELECT, allowlist, semantic guard, current authorization), read-only execution, 10 s / 1000 rows | 01, 02, 03 |
| C11 | evaluation_runner | Separate research entrypoint: input-only Experiment Runner and gold-authorized Evaluation Runner | 01, 02, 09 |

None of the pages adds a twelfth business module. The AI job coordinator is drawn and labelled as a shared adapter, "not a 12th module" (this catalogue).

### Supporting nodes by trust zone (all named in this catalogue "Supporting nodes" or the edge catalogue)

| Group | Nodes | Trust zone |
|---|---|---|
| Client | User · Designer · Admin (application levels; Business Owner is a persona), Web UI | TB-01 |
| Edge | Nginx OSS (sole external entry) | TB-02 |
| Application process | Spring Boot API, AI job coordinator, Local ASR adapter, Unified LLM provider, Live inspection adapter, Mail adapter | TB-03 |
| Inference | Ollama · Qwen3 8B, Speech-to-Text service in Python, model to be selected (separate credential-free processes) | TB-04 |
| Privileged | Isolated Admin Worker (exclusive db_manager, mTLS) | TB-05 |
| Persistence | PostgreSQL live + control plane (logical schemas and views), MongoDB documents + audit collection (logical categories) | TB-06 |
| Operations | Operator, provisioning tools, Backup service, Outbox Relay, Reconciliation Job, Mailpit (dev/test; pages 07, 08), observability stack, offline local CA, recovery storage, protected checkpoint staging (page 10, v1.1), offline checkpoint storage | TB-07 |
| Research | Research custodian, Experiment Runner, Evaluation Runner, isolated research inference, frozen snapshots, protected predictions store, VeraCrypt vault | TB-08 |
| External (off by default) | Gemini Free (optional), Brevo Free SMTP (conditional, D-47.4) | External |

Logical stores, identities and views show boundaries. They are not approved physical grants, schema names or collections; CQP-36 owns the database model.
