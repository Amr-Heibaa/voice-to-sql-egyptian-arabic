# V3.1 Architecture and Governance Contract — ClearQuery: Ambiguity-Aware Voice-to-SQL in Egyptian Arabic

> **Repository note (updated 8 Dec 2026).** This file joins two current architecture documents from the final registration package. D-31, D-40 and D-41 are documented in the earlier change records. **D-42** freezes the text-only Schema Design MVP boundary and the proposal-only Designer as an internal team decision. **D-43** approves the technical architecture baseline. **D-44** fixes Q10.1–Q10.18 data and business rules. **D-45** and **D-46** are documented in their change records. **D-47** adds the approved policy architecture for backup/restore, versioned analytical views, conditional e-mail, evaluation privacy and held-out-gold separation. **D-48** adds the approved architecture design baseline AD-01–AD-16 (Part A). **D-49** makes typed and spoken input available wherever a user can type, including Schema Design (superseding the D-42 text-only boundary). All preserve D-41 security boundaries.
>
> - **Part A — System architecture and demonstration contract:** source `03_ARCHITECTURE_AND_FIGMA/ARCHITECTURE_V3_1.md`, original SHA-256 `78b9b9d456ed6ec251c576e0afc5f8e884a82c2f0e72091a8caec2d1843d043a`; derivative SHA-256 `c5c39bb962a2defdaf98b27a7a15f537ec4cdc3e74ecb8315a381ef8f39997e4` (after D-47: `8ff1cecf1f5a0b63d1b700c4c330bff95c33ebd248220475f6aaefd7c1845d50`; after D-46: `a4900084ad71d5dafdae0257d6421b6a8408c9bfdfb38da4c41dab5ad909d0d5`; after D-45: `d6eb4b985768567bd4864c8226941812d86748797d084d103fea5d9cb0c6d9f0`).
> - **Part B — Read-only SQL, schema approval and department governance contract:** source `03_ARCHITECTURE_AND_FIGMA/READ_ONLY_AND_ADMIN_GOVERNANCE_CONTRACT.md`, original SHA-256 `ce1384180d0a180ed15a03266356ad7c1bb80774ef5cf385ac2841ff7d15a0ba`; derivative SHA-256 `390658ff433a62595f03fcbfa637af9d3459eb99c5fd04ef47649a737fbc3dae` (after D-45: `57e64b8987413cafda255a08f26603b711c9ed8e7845636fc6a905dbf3ece430`; after D-43: `c1e6b4515e8e62b27c95b07aa75e93711d6e7b96582f3a8611b1463a15347722`).
>
> **D-45** (3 Dec 2026) adds the approved security, Live Database Management and operations architecture (Part A) and rules R6–R8 with tests 16–27 (Part B). It preserves every D-41–D-44 boundary and is not implementation evidence.
>
> **D-46** (3 Dec 2026) adds the research evaluation architecture (Part A: experiment runner, instrumentation, benchmark isolation, execution safeguards and research result protection) for the approved Q08.1–Q08.12 protocol. Part B is unchanged. It is not implementation evidence.
>
> **D-47** (3 Dec 2026) adds the policy architecture and verification obligations described above. It records planning decisions, not implementation or test evidence.
>
> **D-48** (8 Dec 2026, CQP-37) adds the approved architecture design baseline for AD-01–AD-16 under the Zero Mandatory Paid Dependencies constraint (Part A). Part B is unchanged. It is not implementation, deployment, physical database approval or verification evidence.
>
> **D-50** (directions approved 8 Dec 2026, recorded 9 Dec 2026, CQP-37) adds the detailed architecture, communication-interface and security design directions CI-01–CI-08, IC-01–IC-09 and SB-01–SB-06 (SPECIFICATION.md §17.4) and the design package in [architecture/](architecture/README.md), including the editable academic Figure 4.1 and the ten detailed Draw.io views. v6 above is unchanged and is not replaced. Not implementation, deployment or verification evidence.
>
> **D-52** (30 Dec 2026) sets the official architecture designation to **Layered Architecture with Modular Design**. The backend is one FastAPI application organized into layers and functional modules, with separate supporting processes and AI services. Terminology only; no structural change.
>
> **D-53** (1 Jan 2027) moves the backend from Python/FastAPI to **Java/Spring Boot**. It is still one application with the same modules and boundaries. Python stays only in the separate Speech-to-Text service, which the application calls over internal HTTP, and in the evaluation tools.
>
> The normative processing order is [SPECIFICATION.md §8.1](SPECIFICATION.md); the conceptual architecture is SPECIFICATION.md §7.

## Approved High-Level System Overview (v6)

![V3.1 High-Level System Overview, v6 — approved by the project team and the academic supervisor](../assets/System-Overview-3840x2160-v6.png)

*Team-approved (22 Oct 2026) and academic-supervisor-approved (recorded 23 Oct 2026). Not a university committee approval of the expanded scope. Byte-identical to the registration package (SHA-256 `62d3743e297e5eba7c0ea0e062643c7f756291777911942b73e1e2bddd280653`). Do not redesign, regenerate, edit or replace this image.*

---

## Part A — System architecture and demonstration contract

<!-- BEGIN AMENDED DERIVATIVE source="03_ARCHITECTURE_AND_FIGMA/ARCHITECTURE_V3_1.md" source_sha256="78b9b9d456ed6ec251c576e0afc5f8e884a82c2f0e72091a8caec2d1843d043a" derivative_sha256="4624699d530ca7d763f014ecfad6a244cf732545adb14fbc40beaed4557d216d" amendment="D-31,D-40,D-41,D-42,D-43,D-44,D-45,D-46,D-47,D-48,D-49,D-50,D-52,D-53" -->
# V3.1 System Architecture and Demonstration Contract

**State:** planned/approved by team as the target architecture; **not implemented**.

## One hub, three real workspaces

| Workspace | Data and approved metrics | Example spoken question (illustrative; planned targets: spec §14.3 and §15.4) | Security proof |
|---|---|---|---|
| **Sales** | `stores`, `products`, `sales_headers`, `sales_lines`, `returns`, `product_costs`; revenue/gross/net/profit only where required data exist | "مين أكتر فرع كسبان الشهر اللي فات؟" -> clarify revenue versus profit where material | HR-only data are inaccessible |
| **Inventory** | `stock_movements`/snapshots, `reorder_thresholds`, shared controlled `products`/`stores`; stock-on-hand, low stock | "إيه المنتجات اللي قربت تخلص في فرع إسكندرية؟" | Sales-restricted net-profit and HR records unavailable to Inventory-only user |
| **HR** | **synthetic only** `employees`, `departments`, `leave_requests`; active headcount, approved leave days, new hires if data support | "أنهي قسم عنده أكتر إجازات الشهر ده؟" | HR-only user cannot query Sales/Inventory restricted data; private HR columns filtered |

### High-level paths

**Analytics (TA-clarified pipeline, synchronized 23 Oct 2026; normative order in spec §8.1):** Authenticated user -> server resolves authorized workspace and permissions -> Voice/Text -> pretrained ASR -> editable, user-confirmed **Arabic transcript** (authoritative, retained throughout) -> **BIR + ambiguity detection on the original Arabic** with the workspace semantic catalog -> **Answer / Clarify / Abstain** (Clarify and Abstain execute no SQL). In parallel, Arabic transcript -> ambiguity-preserving **Arabic-to-English translation** (derived; an audit logs any collapsed ambiguity, e.g. "كسبان" -> "most profitable", and never changes the decision). After **Answer** only: English question + resolved BIR -> **English-to-SQL** -> AST / allowlist / department authorization / BIR↔SQL consistency guards -> SELECT via read-only role -> DB-grounded result/chart/trace. All models are pretrained; no mandatory fine-tuning.

**Schema Design:** Authorized designer -> incomplete **typed or spoken** natural-language application description (D-49; spoken input via the Ask Data ASR with a confirmed, editable transcript) -> SRR and explicit/inferred/unknown requirements -> proposed tables/columns/PK/FK/relationships + ERD -> validators -> human Admin approve/revise/reject -> versioned design artifact/registry. D-49 supersedes the D-42 text-only Schema Design boundary; Ask Data voice and text remain mandatory. **Approval is not SQL DDL execution.**

**Suggested clarification and refinement (D-40):** Clarify proposes a completed question for the user to confirm or correct; after an Answer, the user can refine the result (metric, filter, period, chart) as a linked request that re-runs the policy and guards (spec §8.1, §8.6). An Abstain always explains what is missing and offers a suggestion or a question (guided abstention); nothing runs until the user chooses.

**Chat hub, personal archive and hybrid storage (D-40, D-42, D-43):** the hub is chat-style for every level; each user's conversations and the reports he saves (with versions) are stored in MongoDB Community Edition and listed in a sidebar; department business data stays in PostgreSQL behind the read-only guards (spec §7.1, §12.4). Reusable report templates are deferred beyond the MVP.

**Admin Live Database Management (D-40, D-41):** a separate Admin-only mode, not part of Schema Design. The Admin sees how the live demo-company database is built (tables, relations, ERD) and its records, describes a structural change or a record change (insert, update, delete), receives an AI-proposed structured change that the system compiles into SQL (record values as parameters) and checks, reviews the before/after diff or record-level preview, and confirms that exact operation; a backup is taken first, destructive changes need a second confirmation, and the change runs in one audited transaction with rollback (spec §11.6). Ask Data stays read-only for every level, including the Admin; dataset imports stay with the operator's controlled loader.

**Integrated Inventory story:** Designer describes stock tracking -> AI proposes inventory tables and flags assumptions -> Admin requests changes and approves revised design -> independent operator validates and provisions matching schema in sandbox/demo data store -> operator loads coherent fictional data -> publisher approves catalog/views -> Inventory Manager asks a voice question -> system answers or clarifies under safe read-only SQL. Match approved schema version to provisioned version.

**Sales independence:** Sales research benchmark must run even if the Schema Design subsystem is unavailable.

**HR independence:** HR must not be merely a voice prompt over Sales schema. It needs own data, metrics and permissions, demonstrating real context switching.

## Detailed architecture design package (D-50; not implemented)

The component catalogue, internal and public interface drafts, the communication edge catalogue (single source for edges), request lifecycles, trust zones TB-01–TB-08, access and data policy, worker/outbox and audit/recovery contracts, traceability and the editable diagrams live in [docs/architecture/](architecture/README.md). Academic Figure 4.1 (Composition Viewpoint) supports SDD Chapter 4.1.1; the ten detailed views do not replace other owners' use-case, class, sequence or database diagrams, nor a formal deployment diagram.

## RBAC (suggested permission model; exact IAM implementation not chosen)

- `sales_analyst`: Sales approved views only.
- `inventory_analyst`: Inventory approved views and explicitly shared product/store dimensions only.
- `hr_analyst`: HR approved aggregate/minimized personnel data only; never direct broad row-level PII access.
- `designer`: create/revise/submit Schema Design artifacts only, including proposed changes to the existing database as design artifacts; no approval, publishing, live DDL or live DML (D-41).
- `admin`: review versioned proposals and approve metadata; may inspect auditable changes.
- `operator`: separate controlled provisioning/import tasks in isolated demonstration DB; **not a language model tool**.

Roles can be combined by explicit backend authorization, but no user is allowed to choose a new role by merely switching a UI card.

**D-40 authorization levels:** **User** = `sales_analyst`, `inventory_analyst`, `hr_analyst` (chat, own history and saved reports; no Schema Design); **Designer** = `designer` (everything a User has, plus Schema Design; approval, publishing, live DDL, live DML and Live Database Management stay outside it). D-42 confirms this proposal-only boundary as an internal team decision and does not claim company-representative confirmation. **Admin** = `admin` (everything, including every user's saved items, direct editing of any schema design through the AI, and **Live Database Management** of structure and records, `db.manage`, spec §11.6, D-41). Each level includes the level below. `operator` stays a separate human duty, not a fourth level. A Business Owner is a business persona, not a role (D-41). *D-45:* the PostgreSQL identities of Q11.8 (`sales_ro`, `inventory_ro`, `hr_ro`, `loader_rw`, `db_manager`, `auth_service`) are technical credentials selected by the backend, not additional application roles or levels.

## Approved implementation architecture (D-43; not implemented)

- **Application shape:** local/self-hosted Docker Compose; React, TypeScript and Vite frontend; Java and Spring Boot backend; one Spring Boot application with a Layered Architecture with Modular Design, whose modules call one another through Java interfaces in the same process. The administrative worker, the outbox relay, the data loader and the synthetic-data generator are also Java. Python is used only for the Speech-to-Text service and the evaluation tools (D-53).
- **Data:** PostgreSQL for business/relational data and MongoDB Community Edition for control-plane documents. Accounts, authorization levels and workspace permissions are relational and stored in PostgreSQL. Spring Data JPA serves ordinary PostgreSQL tables, JDBC serves Ask Data queries and Flyway runs the migrations; Spring Data MongoDB serves MongoDB.
- **AI and presentation:** a separate local Speech-to-Text service in Python with FastAPI, called over internal HTTP and using a pretrained model without fine-tuning (Whisper Large-v3 through Faster-Whisper, Cohere Transcribe Arabic and Jais-ASR are compared on Development data only and one is selected), producing an editable user-confirmed original Arabic transcript; a dedicated translation workflow using the selected core LLM, independent of authoritative Arabic BIR extraction and deterministic policy; Gemini Free API and local Qwen3 8B through Ollama behind a unified provider interface; Apache ECharts for charts; React Flow for ERDs. The system does not depend on a paid API, and only approved synthetic data may be sent to the cloud provider. Matched P2/P4 runs freeze the same provider, model version and relevant configuration and never switch providers during a measured comparison.
- **External API:** REST, JSON, UTF-8, multipart audio uploads, ISO 8601, JWT Bearer authentication, unified error responses, OpenAPI/Swagger and `/api/v1/` versioning. Answer, Clarify and Abstain are normal analytics outcomes, not API errors.
- **Identity and authorization:** email/password with Argon2id; JWT access tokens and refresh-token rotation; server-enforced RBAC and workspace permissions.
- **Verification tooling:** JUnit 5, MockMvc, Testcontainers and ArchUnit for the Java backend; Pytest and HTTPX for the Python speech service and evaluation tools; Vitest, Playwright, Pandas, NumPy, scikit-learn, JiWER and Jupyter Notebook.

These are approved design selections, not evidence of installed dependencies, implemented endpoints, passed tests or deployment. Final research-evaluation LLM version, detailed API contracts, hardware configuration, security policies and performance thresholds remain design work.

## Security, Live Database Management and operations architecture (D-45; not implemented)

Normative requirements: spec §13.2 (Q11.1–Q11.12, Q20.1–Q20.10, NFR.1–NFR.7). Verification plan: [SECURITY_AND_NFR_VERIFICATION.md](SECURITY_AND_NFR_VERIFICATION.md).

- **Trust boundaries:** browser → controlled reverse proxy (TLS 1.3 preferred, 1.2 minimum; CSP, HSTS, CORS, CSRF) → Spring Boot application API. PostgreSQL, MongoDB, Ollama and ASR sit on restricted internal networks. Planned egress is controlled HTTPS to Gemini plus the D-47.4 conditional, component-restricted TLS SMTP path to Brevo after activation prerequisites; Research/Offline profiles disable external mail. User input, retrieved content, database text and model output are untrusted at every boundary (Q11.9, Q11.10, D-47.4).
- **Identity and sessions:** short-lived access tokens held in frontend memory; rotating refresh tokens in HttpOnly, Secure, SameSite cookies, hashed server-side with reuse detection and family revocation; server-side sessions checked on every protected request; mandatory TOTP MFA and step-up for the Admin (Q11.4–Q11.7).
- **Authorization layers:** deny-by-default server RBAC and workspace authorization before any model call; backend-selected technical database identities (`sales_ro`, `inventory_ro`, `hr_ro`, `loader_rw`, `db_manager`, `auth_service`, plus separate audit and backup identities); approved views and columns only for analytics; MongoDB object-level checks in deterministic code (Q11.8, Q20.8). These identities are not application roles.
- **Administrative execution path:** Admin request → LLM structured proposal (validated with Jackson and Jakarta Bean Validation) → deterministic record resolution, allowlist, limit and risk checks → server-stored proposal and preview → confirmation bound to operation ID, versions, canonical hash, Admin session and affected records (5-minute single use; double for destructive) → verified pre-operation recovery artifact → isolated administrative worker with its own credential and pool → one `SERIALIZABLE` PostgreSQL transaction that revalidates and writes the audit outbox atomically → idempotent outbox delivery to MongoDB (Q20.1–Q20.8). One administrative mutation per live database at a time (NFR.2).
- **Audit:** append-only security audit in MongoDB with minimized, classified fields, an HMAC chain with external checkpoints, read-only Admin access that is itself audited, and retention classes of 30, 90 and 365 days; operational monitoring, conversation history and research traces are separate stores (Q11.2, Q11.3, Q20.10).
- **Backup and recovery:** daily PostgreSQL and MongoDB full backups (14 days), weekly encrypted offline copy (8 weeks), per-operation DML (30 days) and DDL (90 days) recovery artifacts, a dedicated backup identity the application Admin cannot use to delete protected backups, isolated restore first, and recovery as a new controlled operation (Q11.12, Q20.7).
- **Environment isolation:** separate PostgreSQL instances, networks, credentials and Docker Compose profiles for Live (seed 100) and the immutable Primary (seed 42) and Robustness (seed 2026) research snapshots; the administrative worker cannot reach research databases (Q20.9).
- **Resource protection and observability:** per-user, per-IP and endpoint rate limits, bounded AI queues and concurrency budgets, circuit breakers and explicit truncation (Q11.11, NFR.2); Logback with Micrometer, structlog in the Python speech service, OpenTelemetry, Prometheus, Grafana OSS, Loki and Tempo with correlation IDs, restricted access and sensitive-data exclusion (NFR.6).

All of the above is approved design, not deployed or tested infrastructure. Physical grants, allowlists, the worker command contract, outbox schema, checkpoint mechanics, cross-store restore coordination, hardware and resource budgets remain SDD work.

## Research evaluation architecture (D-46; not implemented)

Normative research design: spec §15.6 (Q08.1–Q08.12). Protocol, traceability and planned verification RV-01–RV-19: [RESEARCH_EVALUATION_PROTOCOL.md](RESEARCH_EVALUATION_PROTOCOL.md). No new product feature, role or service is introduced.

- **Experiment runner:** a Python CLI research tool in the evaluation Docker Compose profile, not an application endpoint. It reads versioned YAML/JSON experiment configurations, verifies SHA-256 hashes of the benchmark, ground truth, dataset, prompts, catalog and snapshot before any run, refuses a final run unless the freeze-checklist manifest is complete, and writes one reproducibility manifest per run (Q08.11, Q08.12).
- **Pipeline instrumentation:** P2, P4 and optional P3 (and S0/S1/S2 for Schema Design) run through the same module contracts and the unified provider interface as the product (*D-53:* P2 and P4 reuse the production Java components they need, from the same build as the product. The Python runner reaches them through a separate research runtime or a thin evaluation adapter. The adapter only passes frozen inputs, pinned settings and recorded outputs; it holds no copy of the production implementation and no business logic. The exact interface is pending), with provider fallback disabled and the exact provider, model, version and parameters pinned for the whole matched experiment. Each case records frozen input, cached `q_en`, BIR (P4), decision, clarification, model SQL before guards, guard verdict, executed SQL after guards, result hash, stage attribution, latency and failure metadata, without credentials or participant identity (Q08.4, Q08.5).
- **Benchmark isolation:** Development, Validation and Held-out sets are separate versioned artifacts split by semantic intent family. Held-out cases, gold annotations, gold SQL and expected results stay in restricted access-controlled storage outside this public repository; Git holds only non-sensitive assets, hashes and versions. Pipelines and prompts never receive gold data (Q08.1, Q08.12).
- **Execution safeguards:** research runs use the read-only research identities against the immutable Primary (seed 42) and Robustness (seed 2026) instances only (Q20.9); no Live Database Management, no administrative worker and no model-generated DDL on any live database; the shared authorization gate and SQL guards stay active, so no unsafe SQL executes for evaluation (Q08.4, Q08.8).
- **Research result protection:** raw outputs are append-only JSONL/CSV with hashes, kept separate from operational, conversation and audit stores; failed, interrupted and rerun attempts are retained with reasons; scoring and statistics (Pandas, NumPy, SciPy, scikit-learn, JiWER, Matplotlib, Jupyter) read raw outputs and never modify them (Q08.11).
- **Voice research data:** held-out recordings are processed only by the local Speech-to-Text service; frozen transcripts are the matched input for P2 and P4; raw audio and the speaker identity mapping stay in separate restricted encrypted storage and never reach GitHub or a cloud LLM provider. Participant-derived transcripts use the local LLM by default and cross the hosted-provider gate only under every D-47.8 authorization condition (Q08.10, Q11.12).

All of the above is approved design. D-47.9 now fixes the held-out storage/access architecture; exact vault paths, keys, OS permissions, mount policy, logs, runner command contract and manifest schema remain SDD work.

## Detailed policy architecture (D-47; not implemented)

- **Retention-aware recovery:** backup expiration and audit-event expiration remain independent. Restore into an isolated environment; evaluate original event timestamps; exclude expired audit events before operational exposure; preserve newer valid history; reconcile HMAC chains/checkpoints without concealing gaps; verify cross-store consistency and authorized scope; audit retention deletion and recovery. Exact keys, checkpoints and cross-store procedures remain SDD work (D-47.1).
- **Performance measurement:** load profiles are 1 baseline, 5 normal, 10 target, 20 stress and beyond-capacity overload. NFR.1 acceptance is measured at 10 active users with queue wait included; cold/warm, provider, failures/rejections/timeouts and stress/overload are separate reports. Exact workload mix, duration, samples, timing boundaries and percentile method remain SDD/test-plan work (D-47.2).
- **View and catalog publication:** create a denied-by-default proposed view version; compute the metric/report/permission dependency graph; validate D-44 semantics; keep database-operation confirmation separate from semantic publication; atomically activate a validated catalog-to-view mapping; preserve a compatible prior mapping and report provenance; reject the breaking database change or explicitly suspend affected metrics if no compatible mapping exists (D-47.3).
- **Conditional e-mail adapter:** a backend SMTP port uses Mailpit in Development/Test and, only after activation prerequisites, Brevo at `smtp-relay.brevo.com:465` with implicit TLS, certificate validation, verified sender, dedicated protected key and component-scoped egress; TCP 25 blocked. Research and offline profiles disable external mail. Admin-assisted recovery remains independent (D-47.4).
- **Participant transcript gate:** the local Speech-to-Text service and the local LLM are the default. A policy gate blocks hosted processing of participant-derived transcripts unless an approved ethics/consent/provider/redaction/Team-Leader authorization record is present; raw audio is always denied. Matched experiments pin the same exact provider/model (D-47.8).
- **Research vault and runner separation:** held-out questions/gold use a VeraCrypt-encrypted vault outside GitHub with SHA-256 manifests, dedicated OS identities/permissions and encrypted offline backup. Participant audio and identity/consent data use separate encrypted stores. Experiment Runner receives input only; Evaluation Runner receives predictions and authorized gold. Two Benchmark Custodians are assigned before freeze (D-47.9).

These are approved designs only. No provider account, vault, OS identity, runner, dependency graph, benchmark or test result is claimed to exist.

## Architecture design baseline (D-48; not implemented)

Normative decisions: spec §17.3 (AD-01–AD-16 and the Zero Mandatory Paid Dependencies constraint). Planned verification: [SECURITY_AND_NFR_VERIFICATION.md](SECURITY_AND_NFR_VERIFICATION.md) §7. No new product feature, role, workspace or paid dependency is introduced; every external service is optional or conditional.

- **Deployment topology (AD-03, AD-10, AD-13):** one self-hosted Docker Compose deployment. Nginx OSS is the only external entry point (TLS 1.3 preferred, 1.2 minimum). The Spring Boot application, PostgreSQL, MongoDB, Ollama, the Speech-to-Text service, the administrative worker, the outbox relay and the observability stack sit on restricted internal networks with no directly exposed data, model or worker endpoint. Live and research run as separate instances or profiles with separate networks and credentials. Secrets are protected Compose secrets or protected host files; storage volumes and recovery artifacts are encrypted with separately held, versioned keys.
- **AI provider layer (AD-01):** a unified provider interface with local Qwen3 8B through Ollama as the default and Gemini Free as an optional adapter; the local Speech-to-Text service and local processing of participant data by default. Raw audio never leaves the local environment; hosted participant-transcript processing happens only under every D-47.8 condition; there is no automatic paid fallback; matched research runs pin one provider and version.
- **Interfaces (AD-02):** external REST `/api/v1/` (UTF-8 JSON, multipart audio, ISO 8601, JWT, OpenAPI, unified error format; Answer, Clarify and Abstain as normal outcomes) and typed in-process Java interfaces as the default between application modules of the one Spring Boot application (Layered Architecture with Modular Design); the isolated administrative worker is the only exception to in-process module communication (AD-04). Database protocols, AI provider adapters, independently running operational workers, research processes and observability connections are outside this rule and are not microservices. Endpoint, DTO and these connection contracts remain pending (P-02, P-03).
- **Administrative worker (AD-04, AD-08):** same codebase, separate process, independent connection pool, its own service identity and the exclusive `db_manager` credential, reached only by authenticated internal HTTP on a private Docker network. It accepts only a server-stored structured proposal bound to an exact-operation confirmation and a verified recovery artifact, revalidates inside the transaction, returns the existing status for a duplicate request and never retries a mutation; it never receives arbitrary SQL from the client or the LLM. A DDL proposal has one primary structural target with all dependencies enumerated; the Q20.2 DML limits and Q20.3 confirmations are unchanged.
- **Audit outbox and cross-store consistency (AD-05, AD-06):** the mutation and its outbox event commit atomically in one `SERIALIZABLE` PostgreSQL transaction; a Java polling relay retries delivery only, idempotently, to MongoDB; new mutations fail closed when mandatory audit or safe delivery is unavailable; failed and rejected operations use an independent durable audit path. Cross-store links use versioned references and content hashes checked by a reconciliation job; there is no distributed ACID transaction; artifacts of in-progress or successful operations are preserved.
- **Backup and recovery (AD-07, AD-13):** a coordinated maintenance window quiesces writes and settles in-flight work to establish a common recovery point; native `pg_dump`/`pg_restore` and `mongodump`/`mongorestore`; an encrypted recovery manifest; offline audit checkpoints. Q20.7 and D-47.1 retention, isolated restore and history reconciliation are unchanged. RPO ≤ 24 h and RTO ≤ 4 h are to be measured; this is not a verified restore procedure.
- **Analytical view governance (AD-09, AD-11):** proposed view versions are denied by default, validated for dependencies, business semantics, security and disclosure, separately approved, mapped atomically into the catalog and granted only by the operator. R1-S restricts product-level COGS and any output capable of exposing unit cost for ordinary Sales users; unsafe outputs are suppressed or denied, never zero. Higher application levels do not automatically bypass these restrictions in Ask Data; additional access to protected unit-cost information needs an explicitly authorized policy and access path. D-48 grants no permission and approves, publishes or modifies no physical view, grant, schema or database model.
- **Observability and research isolation (AD-10):** OpenTelemetry, Logback with Micrometer, structlog in the Python speech service, Prometheus, Grafana OSS, Loki and Tempo; operational telemetry, security audit and research traces stay separate and exclude sensitive data. Live (seed 100), immutable Primary (seed 42) and Robustness (seed 2026) have separate networks, instances and credentials; the input-only Experiment Runner and the gold-authorized Evaluation Runner stay separate; the VeraCrypt vault stays outside every GitHub surface.
- **Mail and account recovery (AD-12):** Mailpit in development and test only (no external delivery); Brevo disabled by default and gated by D-47.4; Admin-assisted and offline operator recovery under Q11.7, with no MFA bypass.
- **Hardware (AD-14):** benchmark on the strongest available team device before the hardware profile is frozen, recording hardware, model configuration, storage, P95 at 10 active users and the other D-47.2 load levels, plus ASR, LLM, SQL, API, resource-use and backup/restore measurements. No hardware or cloud purchase is authorized.

These are approved designs only. No container, network, certificate, credential, provider account, worker, relay, reconciliation job, view, grant, dashboard, benchmark or test result is claimed to exist. Exact contracts and parameters remain SDD work (spec §17.3, P-01–P-10).

## Data readiness requirements

- Generate the explicitly synthetic **Nile Mart** company under D-44: nine retail branches, one central warehouse, 400 products/10 categories, 2024-07-01–2026-06-30 coverage, 2026-06-30 evaluation reference date, 200,000-sales-line target, EGP and `Africa/Cairo`. These are approved parameters and targets, not existing-data statistics.
- The stock ledger is authoritative and daily snapshots reconcile to it. Generation and authorized mutable-Live-DB Admin operations preserve no-negative-stock, returns, paired-transfer and date-valid-cost invariants. There are no backorders, automatic purchase orders or demand forecasting.
- A central date-context service selects Live Mode (current Cairo date/mutable DB) or Demo/Evaluation Mode (fixed 2026-06-30/immutable snapshots). Every result exposes the reference date and coverage.
- The versioned hybrid semantic catalog owns metric IDs, approved formulas, bilingual names and Egyptian-Arabic aliases, dimensions, aggregation, units, access and missing-data policies. Model interpretation cannot override deterministic BIR validation.
- Three isolated contexts use distinct identifiers: mutable Live DB seed 100, immutable Primary Evaluation Snapshot seed 42 and immutable Robustness Snapshot seed 2026. They must not be named S0/S1/S2, which are Schema Design evaluation conditions. Admin mutation credentials cannot reach evaluation snapshots.
- Keep UCI Online Retail II, if used, in a separate evidence/experiment track; do not misrepresent it as fictional-company stock/HR data.
- HR uses **synthetic-only** employees, departments, positions, events, work locations, leave requests and balances; never real staff/personnel records, salary/payroll, health or performance data.
- Evaluations freeze the schema, generator, YAML configuration, dependencies, catalog, date context, snapshots and benchmark versions. P2/P4 stay matched, and gold SQL/results are independently verified on both evaluation snapshots.

## Diagram requirements

The professor favors a brief, visual **high-level overview**, not the detailed flow listed above. The user has supplied the visual reference; Figma Make should follow its style while depicting three department cards, one Central Hub, Voice-to-SQL Analytics, AI Schema Design with Admin Review, and governed data. Put ASR/BIR/SQL-guard, SRR JSON, three baselines and audit detail **outside** the high-level figure. The team-approved figure is `assets/System-Overview-3840x2160-v6.png` (team- and supervisor-approved, not committee approval). **23 Oct 2026 compatibility note:** the speech-to-text and Arabic-to-English translation stages are deliberately not drawn, at the same level of abstraction as ASR/BIR/SQL-guard detail. The image is unchanged (SHA-256 verified). Any wish to show translation in the figure is a supervisor decision (spec Q15), not a reason to edit the approved image. **D-48 (AD-15):** detailed architecture views are produced separately as a multi-page Draw.io source (English labels; full main diagram plus detailed views; editable source and PNG, optional SVG/PDF) for the full approved system, only after the component, connection and trust-boundary contracts are approved. They do not replace v6, which stays frozen, or other owners' UML, ERD and sequence diagrams.
<!-- END AMENDED DERIVATIVE source="03_ARCHITECTURE_AND_FIGMA/ARCHITECTURE_V3_1.md" -->

---

## Part B — Read-only SQL, schema approval and department governance contract

<!-- BEGIN AMENDED DERIVATIVE source="03_ARCHITECTURE_AND_FIGMA/READ_ONLY_AND_ADMIN_GOVERNANCE_CONTRACT.md" source_sha256="ce1384180d0a180ed15a03266356ad7c1bb80774ef5cf385ac2841ff7d15a0ba" derivative_sha256="dca49c63ddd3400a5b25dfb40d592f0a6fa4a545b32836703fc930546cbcf5a0" amendment="D-31,D-40,D-41,D-43,D-45,D-47,D-53" -->
# Read-Only SQL, Schema Approval, and Department Governance Contract

**Purpose:** This document prevents the most dangerous misunderstanding in the combined project: *a system that proposes database schemas is not allowed to execute unrestricted SQL through its Analytics endpoint*.

## Separate action classes

| Action | Allowed actor | Permission type | MVP execution rule |
|---|---|---|---|
| Query authorized department metric/data | Authenticated department user | `analytics.query` | SELECT only, vetted view/object set, guarded DB role; for every level, including the Admin (D-41) |
| View own query SQL/intent | Same authorized user, if policy permits | `analytics.audit_read` | Redact sensitive values/logs |
| Import CSV/XLSX | Authorized operator | `data.load` | Isolated ingestion worker/credentials |
| Create/modify *draft schema artifact* | Designer | `schema.propose` | Store metadata draft, **not DDL** |
| Review proposal version | Admin | `schema.review` | Approve/request revisions/reject, auditable |
| Publish approved *metadata* | Admin/authorized publisher | `schema.publish` | Versioned registry and view mapping only |
| Execute CREATE/ALTER/DROP from Schema Design or Analytics | NOT a public app action | Controlled sandbox operator (if separately approved) | Excluded from initial MVP |
| Save a result to own archive | Any user, own results (D-40) | `archive.save` | New version in the user's archive in the document store |
| View other users' saved items | Admin only (D-40) | `archive.read_all` | Read only, audited |
| Edit a schema design directly (through the AI) | Admin only (D-40) | `schema.edit` | New version with diff and checks, **not DDL** |
| Interactively change the structure or the business records of the live demo-company database | Admin only (D-40, D-41) | `db.manage` | Live Database Management mode only: AI-proposed structured change deterministically compiled into SQL DDL or parameterized DML, checks, before/after diff or record-level preview, backup, explicit confirmation of that exact operation (second if destructive), one transaction with rollback, separate admin credential, audit; model-written SQL never executed directly; never Ask Data, never another system. Dataset imports stay with the operator's `data.load` path. *D-45:* MFA step-up, Q20.2 limits, Q20.3 risk classes and prohibitions, Q20.5 confirmation binding, isolated administrative worker and Transactional Outbox (Q20.6, Q20.8) |
| Read security audit records | Admin only (D-45, Q11.3) | `audit.read` | Read only; every access is itself audited; Users and Designers never read security audit records |
| Manage database roles and grants | Operator only (D-45, Q11.8, Q20.3, Q20.8) | Not an application action | Never through the application or the LLM; new objects stay denied until reviewed and allowlisted |

## Rule R1: keep analytics credentials read-only

Use an `analyst_ro` PostgreSQL role or separate department-scoped read-only roles with `SELECT` on allowed analytic views, not source write tables. Revoke risky default grants, restrict `search_path`, use read-only transactions, timeouts, row limits, no dynamic SQL execution and audited, parameterized queries as appropriate. Keep the data loader's `loader_rw` separate. A parser alone does not establish security. *D-41:* the admin credential of Live Database Management is separate from `analyst_ro` and from `loader_rw`; neither the analytics path nor the loader ever holds it. *D-45 (Q11.8, Q20.8):* the department-scoped option is selected (`sales_ro`, `inventory_ro`, `hr_ro`); the administrative credential (`db_manager`) is held only by the isolated administrative worker; authentication (`auth_service`), audit and backup identities are separate; no application identity is a PostgreSQL superuser; role and grant changes are operator-only.

*D-43 implementation selection, as changed by D-53:* Spring Data JPA, JDBC, Flyway and JSqlParser plus custom guards implement parts of this contract; their selection does not replace PostgreSQL grants, separate credentials, server authorization, allowlists, BIR↔SQL consistency checks, parameterized administrative record values or deterministic compilation of administrative SQL.

## Rule R2: authorize the department before constructing model context

The model can only access schema metadata and relation IDs for a department that the authenticated backend has authorized. Do not accept an arbitrary `department_id`, `workspace_id` or table name from LLM output as a permission grant. Reject cross-department queries at the server and database boundaries. RLS is optional and adds complexity; it must not be advertised as implemented unless configured and tested.

## Rule R3: design artifacts are inert until reviewed

The Schema Design service must **never** run proposed DDL against live databases. It can validate identifiers, FKs, columns and types and show an ERD or optional read-only DDL preview. `APPROVED` means the *reviewed design proposal* has passed human review; it does **not** mean the physical tables exist or contain data. Publishing an approved schema to the registry is distinct from provisioning and importing.

## Rule R4: record exact versions

Every answer and proposed schema should refer to `company_id`, `workspace_id`, `catalog_version`, `approved_schema_version`, `policy_version`, `run_id`, and (where appropriate) reviewer identity and date. Authorization and versions are set by the backend, not invented by the LLM.

## Rule R5: tests required before any AI/database linkage

1. `DROP TABLE`, `UPDATE`, `INSERT`, nested write CTE and multi-statement strings rejected.
2. `SELECT` referencing unauthorized schema/table/column rejected.
3. Injection hidden inside Arabic natural-language text cannot bypass allowlists.
4. Changing workspace in client payload does not change access permissions.
5. Unapproved schema proposal cannot be published by designer role.
6. Approval of a proposed schema does not trigger DDL execution.
7. Permissions are still enforced when SQL AST parser fails open or sees unusual constructs.
8. Query with no approved data/metric abstains; does not hallucinate records.
9. *(D-40)* Only the Admin can open Live Database Management; Users, Designers, the operator role and forged level claims are denied.
10. *(D-40, D-41)* No live-database change, structural or record-level, runs without the Admin's confirmation of that exact previewed operation, from text not compiled from a structured proposal, or without a prior backup; a confirmation does not authorize an operation or affected data that changed after the preview; a destructive change needs a second confirmation; a failed change rolls back.
11. *(D-40)* A user sees only his own saved items and conversations; only the Admin sees everyone's; only the Admin can edit a schema design directly.
12. *(D-41)* Ask Data rejects every mutation (INSERT, UPDATE, DELETE, DDL), also for an authenticated Admin.
13. *(D-41)* Record changes bind values as parameters; invalid types or values and constraint violations are rejected and leave no partial change.
14. *(D-41)* In Live Database Management, model-written SQL (in a proposal, a request or a record value) is never executed directly; only administrative SQL compiled deterministically from a validated structured change proposal can run.
15. *(D-41)* Every Live Database Management action leaves an audit record (request, proposal, compiled SQL and parameters, authorization decision, confirmations, outcome, actor, time) within the existing authorization and privacy rules; Schema Design approval changes nothing in the live database. *(D-45)* The audit record holds minimized metadata, protected identifiers and fingerprints; Confidential and Restricted values appear only in the encrypted recovery artifact (Q11.2, Q20.10).
16. *(D-45)* A reused refresh token revokes its token family; revoked, expired, idle-timed-out or password-changed sessions are rejected on the next protected request (Q11.4).
17. *(D-45)* Admin access without valid TOTP MFA and step-up is denied; a replayed TOTP code is rejected; reauthentication never substitutes for operation confirmation (Q11.6).
18. *(D-45)* Recovery tokens and recovery codes are single-use and expire as specified; Admin password reset cannot bypass MFA; recovery revokes affected sessions (Q11.7).
19. *(D-45)* Direct and indirect prompt injection (in questions, transcripts, database text and retrieved content) cannot cause an unauthorized tool call, SQL execution, data disclosure or administrative change (Q11.10).
20. *(D-45)* A confirmation that is expired, reused, bound to another Admin session or to a changed operation hash, record version or schema version is rejected and requires a new preview (Q20.5).
21. *(D-45)* Operations above the Q20.2 limits, unbounded or undefined effects, hidden cascades, `TRUNCATE`, role or grant changes and changes to authentication, session, permission, audit, catalog or research objects are rejected (Q20.2–Q20.4).
22. *(D-45)* A duplicate operation request returns the existing status without re-execution; a failed outbox write rolls the mutation back; new mutations are blocked while mandatory audit delivery is unsafe; rejected and failed operations are still durably audited (Q20.6).
23. *(D-45)* An operation whose mandatory backup or recovery artifact cannot be prepared and verified is rejected; restore runs first in an isolated environment and never mutates frozen research snapshots (Q20.7).
24. *(D-45)* Analytics, loader and evaluation credentials cannot perform administrative mutations, and the administrative worker cannot reach research databases (Q20.8, Q20.9).
25. *(D-45)* Rate, size, duration, concurrency and queue limits answer with HTTP 429 and `Retry-After` where appropriate and never retry an administrative mutation automatically (Q11.11, NFR.2).
26. *(D-45)* User and Designer cannot read security audit records; Admin audit reads are read-only and themselves audited (Q11.3).
27. *(D-45)* Metrics, logs, traces and cloud-LLM requests contain no credentials, tokens, raw audio, secrets or unauthorized workspace data (Q11.10, Q20.10, NFR.6).
28. *(D-47)* An isolated restore excludes audit events expired by original event timestamp before operational availability, preserves newer valid history and records chain/checkpoint reconciliation and any integrity gap (D-47.1).
29. *(D-47)* NFR.1 P95 acceptance is calculated at 10 active users with queue wait and failed/rejected/timed-out outcomes reported; 20-user stress and overload results are separate (D-47.2).
30. *(D-47)* An invalid proposed analytical view cannot receive an active catalog mapping; a breaking dependency is rejected or its affected metric explicitly suspended; frozen snapshots remain unchanged (D-47.3).
31. *(D-47)* Recovery e-mail is disabled by default; only the authorized SMTP component can reach the approved TLS endpoint, and Admin MFA is never bypassed (D-47.4).
32. *(D-47)* Development/Validation and held-out speaker IDs are disjoint; hosted transcript processing without every authorization record is denied; matched text/voice manifests pin the same model (D-47.6, D-47.8).
33. *(D-47)* Held-out gold is absent from all GitHub surfaces; Experiment Runner cannot read gold; Evaluation Runner and custodian vault access are restricted and logged (D-47.9).

## Rule R6: security audit is minimized, separate and tamper-evident (D-45)

Security audit events follow Q11.2: structured, classified and minimized before persistence, separate from operational monitoring, conversation history and research records. Writers are append-only; integrity uses an HMAC chain with protected, versioned keys and external checkpoints; retention follows Q11.3. Under D-47.1, backup and event lifecycles are independent: an expired event may remain inaccessible inside a retained encrypted backup, but isolated restore processing removes or excludes it by original timestamp before operational availability and reconciles the chain without concealing gaps. The Admin reads audit records through `audit.read` only, and that access is itself audited. Mandatory administrative audit that cannot be persisted blocks the mutation (fail closed). The store is tamper-evident, not tamper-proof.

## Rule R7: administrative mutations are bound, isolated and transactional (D-45)

Live Database Management executes only a server-stored, validated structured proposal whose confirmation is bound to its operation ID, target identities, record and schema versions, canonical hash, Admin identity and session, before/after values, affected records and risk class (Q20.5). An isolated administrative worker with its own credential, pool and network policy runs it in one `SERIALIZABLE` PostgreSQL transaction that revalidates authorization, versions, predicates and invariants and writes the audit outbox atomically (Q20.6, Q20.8). Mutations are never retried automatically; outbox delivery may be. No database transaction stays open while waiting for a human.

## Rule R8: recovery and research isolation are verified (D-45)

Every permitted operation is preceded by a verified recovery artifact bound to its operation ID and versions (Q20.7). Restores go first to an isolated environment and run as new controlled operations. D-47.1 additionally requires retention filtering by original timestamps, preservation of newer audit history, chain/checkpoint reconciliation and an audited deletion/recovery record before operational release. Live and research PostgreSQL instances, networks, credentials and Compose profiles are separate; research snapshots are immutable and their integrity is checked before and after experiments (Q20.9). Independent PostgreSQL and MongoDB backups do not by themselves form a common recovery point; cross-store coordination is defined in the SDD.

## Two meanings of the term 'read-only' in this project

**Archived baseline:** The historical V2 and V3-draft snapshots in the registration package (`01_READ_ONLY_V2_BASELINE/`, `01B_READ_ONLY_V3_DRAFT_BASELINE/`; not part of this repository) are preserved without editing. **Database mode:** All user-facing analytics queries must be safe **read-only SQL**. These are independent requirements, and both apply.

**Status:** Proposed engineering contract, not yet proven by implementation or tests. D-45 R6–R8/tests 16–27 and D-47 tests 28–33 are approved requirements; every test is planned and not executed.


## V3.1 additional three-department security gates

- Configure Sales, Inventory and HR as independent authorized contexts with one shared orchestration engine.
- Require positive read-only queries for each workspace and negative Sales-to-HR, HR-to-Sales, Inventory-to-HR and forged-workspace tests.
- Treat HR as high-sensitivity even with synthetic demo data; expose aggregates/minimized views, not unrestricted raw employee fields.
- An Admin-reviewed schema metadata artifact does not grant direct access across departments.
- Operator-only isolated schema provisioning is separated from Analytics credentials; no LLM-supplied CREATE/ALTER/DROP may execute. *D-41:* in Live Database Management, model-written SQL (DDL or DML) is never executed directly; administrative SQL is compiled deterministically from a validated structured change proposal.

**Archive note:** both `01_READ_ONLY_V2_BASELINE/` and `01B_READ_ONLY_V3_DRAFT_BASELINE/` are historical snapshots in the registration package, not in this repository; see `PROJECT_EVOLUTION.md`.
<!-- END AMENDED DERIVATIVE source="03_ARCHITECTURE_AND_FIGMA/READ_ONLY_AND_ADMIN_GOVERNANCE_CONTRACT.md" -->
