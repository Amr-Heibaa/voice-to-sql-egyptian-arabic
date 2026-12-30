# Change Record D-52 — Architecture Designation Refinement

## 1. Authorization and baseline

| Field | Value |
|---|---|
| Decision | D-52 |
| Date | 30 December 2026 |
| Authorized by | Project Team Leader (`Amr-Heibaa`), in the AI session |
| Baseline | `b9957dfb19e6537666558217323c5b772ce0fa2b` (`main`, merge of PR #18) |
| Branch | `docs/cqp-37-d-52-layered-architecture` |
| Trigger | Academic feedback on the architecture, as relayed by the Team Leader: keep a layered architecture with modules, do not present it as a monolith |

**Identifier.** D-51 is not used in this repository. The number was taken by a repository-migration and governance proposal (CQP-39). On 30 December 2026 the Team Leader stated that the team decided to keep working in this repository and not adopt the new one. CQP-39 in Jira was not changed by this record.

## 2. Decision

The official architecture designation is **Layered Architecture with Modular Design**. The backend is a single FastAPI application organized into layers and functional modules, with separate supporting processes (isolated administrative worker, operational tools, research processes) and AI services.

This is a terminology and architectural-description refinement, not a structural redesign. Unchanged: the 11 modules and their responsibilities, the 67 communication edges, 8 trust zones, traceability, deployment boundaries, API contracts (OpenAPI `1.0.0-draft.5`), database design, scope, requirement IDs, the Abstract, the title and the v6 figure. No microservices are introduced.

## 3. Terminology

| Old | New |
|---|---|
| Modular Monolith (designation) | Layered Architecture with Modular Design |
| "the Modular Monolith" (the running backend) | the (single) FastAPI application |
| "single monolithic database" | "single combined database" |
| Figure 4.1 layer 3: "Application Layer: Modular Monolith" | "Application Layer (Modular)" |
| Figure 4.1 subtitle: "Layered modular monolith" | "Layered Architecture with Modular Design" |
| Detailed p01: "Modular monolith" | "Layered application" |
| Detailed p02: "FastAPI Modular Monolith" | "FastAPI: Layered Architecture with Modular Design" |

**Retained on purpose:** earlier change records and patches, and the D-43 row in PROJECT_EVOLUTION.md, record what was decided at the time. Records are not rewritten.

`docs/diagrams/class/CQP-35_FR_Traceability_v0.5.pdf` also says "Modular monolith" once, in its NFR.5 row. It is part of the approved CQP-35 baseline (15 December 2026), its generator is not in the repository, and it was not regenerated. The class diagram itself does not use the term. Updating that PDF is left to the CQP-35 owner.

## 4. Diagrams

| File | SHA-256 |
|---|---|
| `docs/architecture/diagrams/detailed/ClearQuery_Architecture_v1.1.3.drawio` | `51d822aaac9d2edebe9368d84bae89634c05b9308217428fc2f1fae7d1a025b5` |
| `docs/architecture/diagrams/academic/ClearQuery_System_Architecture_Academic_v1.2.4.drawio` | `2ec8ec66743bbb921790d66e9768b1ad95c0ff01dce637297b8127d42fa075c2` |

They replace v1.1.2 (`b0c57b40…3ada`) and v1.2.3 (`834f7ab5…2423`), which remain in Git history. Label changes only (including the version in the page subtitles); see architecture/QA_AND_VALIDATION.md §8 for the native draw.io check of these versions.

## 5. Marked-block hashes

| Block | After D-50 | After D-52 |
|---|---|---|
| SPECIFICATION | `4300bc479e88a97e5cfc27c49ca69ed5f80c7765a6da0b277af69735d654b9b5` | `685422ea03f81b9f9c0b84014d2fbfabe6f6b7ce1b97e81234e9df6e79aafc43` |
| ARCHITECTURE Part A | `11792e4d225d81ef7a22619e0c38e198ce21d17da2a4b1fb4be36155ca8a90b2` | `11202a6a66067c17558d9d90b6ee1b8fb661db0664a62b9d944296ced10dc3bd` |

## 6. Exact before and after text (Markdown and script files)

Generated from `git diff -U0 b9957df`. Binary and generated files (diagrams, exports) are listed in section 7.

### `PROJECT_EVOLUTION.md`

**Change 1** (`@@ -145,0 +146 @@`)

Before:

````text
(none: inserted lines)
````

After:

````text
| D-52 | 30 Dec | **Architecture designation (Project Team Leader):** the official designation is **Layered Architecture with Modular Design**, after academic feedback relayed by the Team Leader. Backend described as one FastAPI application organized into layers and functional modules, with separate supporting processes and AI services. Terminology and description only: modules, boundaries, deployment, API contracts and database design unchanged. Diagram labels updated (detailed v1.1.3, Figure 4.1 v1.2.4). D-51 is not used here: the number was taken by a separate repository-migration proposal (CQP-39) that the team decided not to adopt. [docs/CHANGE_RECORD_D-52.md](docs/CHANGE_RECORD_D-52.md) |
````

**Change 2** (`@@ -147 +148 @@`)

Before:

````text
New decisions continue from **D-51** (change protocol: [AGENTS.md](AGENTS.md#5-change-protocol), whose "next decision" sentence still names D-48 and is updated only with separate authorization; see [docs/CHANGE_RECORD_D-48.md](docs/CHANGE_RECORD_D-48.md) §4).
````

After:

````text
New decisions continue from **D-53** (change protocol: [AGENTS.md](AGENTS.md#5-change-protocol), whose "next decision" sentence still names D-48 and is updated only with separate authorization; see [docs/CHANGE_RECORD_D-48.md](docs/CHANGE_RECORD_D-48.md) §4).
````

### `PROJECT_STATUS.md`

**Change 1** (`@@ -3 +3 @@`)

Before:

````text
**As of:** 9 December 2026 (SRS & SDD phase; D-42 through D-48 and D-50 confirmed by the Project Team Leader; D-49 authorized by Sayed Abdo with the Team Leader's agreement as reported by Sayed Abdo) · **Baseline:** V3.1 team-approved planning baseline · **Source package:** `MIU_VoiceToSQL_V3_1_FINAL_REGISTRATION_READY_2026-10-23.zip` (manifest SHA-256 `a5976cd1e639a2cff3a1e1a45c3e9208b275a411485bf2c0da9cb65d9d858684`; 33/33 files verified)
````

After:

````text
**As of:** 30 December 2026 (SRS & SDD phase; D-42 through D-48 and D-50 confirmed by the Project Team Leader; D-49 authorized by Sayed Abdo with the Team Leader's agreement as reported by Sayed Abdo) · **Baseline:** V3.1 team-approved planning baseline · **Source package:** `MIU_VoiceToSQL_V3_1_FINAL_REGISTRATION_READY_2026-10-23.zip` (manifest SHA-256 `a5976cd1e639a2cff3a1e1a45c3e9208b275a411485bf2c0da9cb65d9d858684`; 33/33 files verified)
````

**Change 2** (`@@ -18 +18 @@`)

Before:

````text
| Technical design baseline (D-43) | **APPROVED SELECTIONS (2 Dec 2026), NOT IMPLEMENTED** | Python/FastAPI; React/TypeScript/Vite; PostgreSQL; MongoDB Community Edition; approved libraries, AI providers, visualization, testing, Modular Monolith, REST standards and Docker Compose. Final evaluation LLM version and detailed SDD choices remain open |
````

After:

````text
| Technical design baseline (D-43) | **APPROVED SELECTIONS (2 Dec 2026), NOT IMPLEMENTED** | Python/FastAPI; React/TypeScript/Vite; PostgreSQL; MongoDB Community Edition; approved libraries, AI providers, visualization, testing, Layered Architecture with Modular Design (designation per D-52), REST standards and Docker Compose. Final evaluation LLM version and detailed SDD choices remain open |
````

**Change 3** (`@@ -23 +23 @@`)

Before:

````text
| Architecture design baseline (D-48, CQP-37) | **APPROVED ARCHITECTURE DESIGN DIRECTIONS (8 Dec 2026), NOT IMPLEMENTED, DEPLOYED, PUBLISHED OR VERIFIED** | AD-01–AD-16 and the Zero Mandatory Paid Dependencies constraint (SPECIFICATION.md §17.3; ARCHITECTURE.md Part A; planned verification D48-V01–V15). Open contracts and gates P-01–P-10: research LLM, API/DTO contracts, worker authentication, outbox, backup runbook, allowlists/grants, database R1-S implementation with R4/R5, free-tier/hardware checks, benchmark assets and the diagram catalogue. No view published or granted; no hardware adequacy measured. CQP-37 is **not Done**: the Draw.io artifacts and independent review are outstanding |
````

After:

````text
| Architecture design baseline (D-48, CQP-37) | **APPROVED ARCHITECTURE DESIGN DIRECTIONS (8 Dec 2026), NOT IMPLEMENTED, DEPLOYED, PUBLISHED OR VERIFIED** | AD-01–AD-16 and the Zero Mandatory Paid Dependencies constraint (SPECIFICATION.md §17.3; ARCHITECTURE.md Part A; planned verification D48-V01–V15). Open contracts and gates P-01–P-10: research LLM, API/DTO contracts, worker authentication, outbox, backup runbook, allowlists/grants, database R1-S implementation with R4/R5, free-tier/hardware checks, benchmark assets and the diagram catalogue. No view published or granted; no hardware adequacy measured. CQP-37 completion status: see the D-50 row below |
````

**Change 4** (`@@ -25 +25,2 @@`)

Before:

````text
| Detailed architecture & security design (D-50, CQP-37) | **APPROVED DESIGN DIRECTIONS (approved 8 Dec 2026, recorded 9 Dec 2026), NOT IMPLEMENTED, DEPLOYED OR VERIFIED; CQP-37 NOT DONE** | CI-01–CI-08, IC-01–IC-09, SB-01–SB-06; `docs/architecture/`; static QA only (95 diagram checks PASS, 1 MANUAL not counted as a pass, 21/21 mutations, 67/67 edges; 46/46 D-49 contract checks, 29/29 contract mutations; RT-V01–RT-V18 planned, not executed); independent human review pending |
````

After:

````text
| Detailed architecture & security design (D-50, CQP-37) | **APPROVED DESIGN DIRECTIONS (approved 8 Dec 2026, recorded 9 Dec 2026), NOT IMPLEMENTED, DEPLOYED OR VERIFIED. CQP-37: DONE IN JIRA (15 Dec 2026), DESIGN ONLY** | CI-01–CI-08, IC-01–IC-09, SB-01–SB-06; `docs/architecture/`; static QA only (95 diagram checks PASS, 1 MANUAL not counted as a pass, 21/21 mutations, 67/67 edges; 46/46 D-49 contract checks, 29/29 contract mutations; RT-V01–RT-V18 planned, not executed). Architecture design completed and approved through PR #17 (GitHub approval, merged 9 Dec 2026); design completion does not imply implementation. **Outstanding documentation evidence:** the University Drive link and the "Reviewed OK" comment required by the CQP-37 Definition of Done are not recorded in Jira |
| Architecture designation (D-52) | **CONFIRMED BY THE PROJECT TEAM LEADER (30 Dec 2026)** | Layered Architecture with Modular Design; terminology only, no structural change; diagrams v1.1.3 / v1.2.4; independent human review pending |
````

### `docs/ARCHITECTURE.md`

**Change 1** (`@@ -17,0 +18,2 @@`)

Before:

````text
(none: inserted lines)
````

After:

````text
> **D-52** (30 Dec 2026) sets the official architecture designation to **Layered Architecture with Modular Design**. The backend is one FastAPI application organized into layers and functional modules, with separate supporting processes and AI services. Terminology only; no structural change.
>
````

**Change 2** (`@@ -30 +32 @@`)

Before:

````text
<!-- BEGIN AMENDED DERIVATIVE source="03_ARCHITECTURE_AND_FIGMA/ARCHITECTURE_V3_1.md" source_sha256="78b9b9d456ed6ec251c576e0afc5f8e884a82c2f0e72091a8caec2d1843d043a" derivative_sha256="11792e4d225d81ef7a22619e0c38e198ce21d17da2a4b1fb4be36155ca8a90b2" amendment="D-31,D-40,D-41,D-42,D-43,D-44,D-45,D-46,D-47,D-48,D-49,D-50" -->
````

After:

````text
<!-- BEGIN AMENDED DERIVATIVE source="03_ARCHITECTURE_AND_FIGMA/ARCHITECTURE_V3_1.md" source_sha256="78b9b9d456ed6ec251c576e0afc5f8e884a82c2f0e72091a8caec2d1843d043a" derivative_sha256="11202a6a66067c17558d9d90b6ee1b8fb661db0664a62b9d944296ced10dc3bd" amendment="D-31,D-40,D-41,D-42,D-43,D-44,D-45,D-46,D-47,D-48,D-49,D-50,D-52" -->
````

**Change 3** (`@@ -80 +82 @@`)

Before:

````text
- **Application shape:** local/self-hosted Docker Compose; React, TypeScript and Vite frontend; Python, FastAPI and Pydantic v2 backend; a Modular Monolith whose modules call one another through internal Python functions.
````

After:

````text
- **Application shape:** local/self-hosted Docker Compose; React, TypeScript and Vite frontend; Python, FastAPI and Pydantic v2 backend; one FastAPI application with a Layered Architecture with Modular Design, whose modules call one another through internal Python functions.
````

**Change 4** (`@@ -93 +95 @@`)

Before:

````text
- **Trust boundaries:** browser → controlled reverse proxy (TLS 1.3 preferred, 1.2 minimum; CSP, HSTS, CORS, CSRF) → Modular Monolith API. PostgreSQL, MongoDB, Ollama and ASR sit on restricted internal networks. Planned egress is controlled HTTPS to Gemini plus the D-47.4 conditional, component-restricted TLS SMTP path to Brevo after activation prerequisites; Research/Offline profiles disable external mail. User input, retrieved content, database text and model output are untrusted at every boundary (Q11.9, Q11.10, D-47.4).
````

After:

````text
- **Trust boundaries:** browser → controlled reverse proxy (TLS 1.3 preferred, 1.2 minimum; CSP, HSTS, CORS, CSRF) → FastAPI application API. PostgreSQL, MongoDB, Ollama and ASR sit on restricted internal networks. Planned egress is controlled HTTPS to Gemini plus the D-47.4 conditional, component-restricted TLS SMTP path to Brevo after activation prerequisites; Research/Offline profiles disable external mail. User input, retrieved content, database text and model output are untrusted at every boundary (Q11.9, Q11.10, D-47.4).
````

**Change 5** (`@@ -134 +136 @@`)

Before:

````text
- **Interfaces (AD-02):** external REST `/api/v1/` (UTF-8 JSON, multipart audio, ISO 8601, JWT, OpenAPI, unified error format; Answer, Clarify and Abstain as normal outcomes) and typed in-process Python interfaces as the default between application modules of the one FastAPI Modular Monolith; the isolated administrative worker is the only exception to in-process module communication (AD-04). Database protocols, AI provider adapters, independently running operational workers, research processes and observability connections are outside this rule and are not microservices. Endpoint, DTO and these connection contracts remain pending (P-02, P-03).
````

After:

````text
- **Interfaces (AD-02):** external REST `/api/v1/` (UTF-8 JSON, multipart audio, ISO 8601, JWT, OpenAPI, unified error format; Answer, Clarify and Abstain as normal outcomes) and typed in-process Python interfaces as the default between application modules of the one FastAPI application (Layered Architecture with Modular Design); the isolated administrative worker is the only exception to in-process module communication (AD-04). Database protocols, AI provider adapters, independently running operational workers, research processes and observability connections are outside this rule and are not microservices. Endpoint, DTO and these connection contracts remain pending (P-02, P-03).
````

### `docs/README.md`

**Change 1** (`@@ -42,0 +43,2 @@`)

Before:

````text
(none: inserted lines)
````

After:

````text
| [CHANGE_RECORD_D-52.md](CHANGE_RECORD_D-52.md) | Architecture designation refinement (terminology only); exact text, authorization, hashes and review status | Record |
| [CHANGE_PATCH_D-52.diff](CHANGE_PATCH_D-52.diff) | Complete replayable D-52 patch from `b9957df` (binary-safe) | Exact amendment patch |
````

**Change 2** (`@@ -59 +61 @@`)

Before:

````text
- **`BEGIN AMENDED DERIVATIVE` … `END AMENDED DERIVATIVE`**: package text changed by repository amendments. `source_sha256` is the original package hash; `derivative_sha256` is the amended block hash. D-42–D-50 changes are recorded in their decision records and exact patches.
````

After:

````text
- **`BEGIN AMENDED DERIVATIVE` … `END AMENDED DERIVATIVE`**: package text changed by repository amendments. `source_sha256` is the original package hash; `derivative_sha256` is the amended block hash. D-42–D-52 changes are recorded in their decision records and exact patches.
````

**Change 3** (`@@ -63,2 +65,2 @@`)

Before:

````text
| `docs/SPECIFICATION.md` | `02_CURRENT_SPECIFICATION/VOICE_TO_SQL_V3_1_TEAM_APPROVED_SPEC.md` | `5116f13cfe3909dcb37cb95cef0301e203ab6fbe45541292c23e6030c1c82fc6` | Amended derivative through D-50: `4300bc479e88a97e5cfc27c49ca69ed5f80c7765a6da0b277af69735d654b9b5` (after D-49: `e2e514b210c8cffc5cc2e65f51a11a7429a4b9fcc72f436c7ee064238a26f5bd`; after D-48: `b708fbc590eaf08670b6898cc97030cc8a16fbcff153f2b9b52772f8f3cba73c`; after D-47: `402d34544cb3042f3d842cd61ece0b5b7cb0d255417b91ccc8a4102eea29623a`; after D-46: `b960eed93e1bc85193c80f2cd72f5cab4dbf87e8d05f71af828aa1d7268d3530`; after D-45: `399850fa83286a3e92e467caf28cd9738f3780af0a1d35f5f496fe41cba4f497`) |
| `docs/ARCHITECTURE.md` Part A | `03_ARCHITECTURE_AND_FIGMA/ARCHITECTURE_V3_1.md` | `78b9b9d456ed6ec251c576e0afc5f8e884a82c2f0e72091a8caec2d1843d043a` | Amended derivative through D-50: `11792e4d225d81ef7a22619e0c38e198ce21d17da2a4b1fb4be36155ca8a90b2` (after D-49: `ef27dd40ff6f9304f8394395c216556cf64ef9576dbc11ab634701fec9666c00`; after D-48: `c5c39bb962a2defdaf98b27a7a15f537ec4cdc3e74ecb8315a381ef8f39997e4`; after D-47: `8ff1cecf1f5a0b63d1b700c4c330bff95c33ebd248220475f6aaefd7c1845d50`; after D-46: `a4900084ad71d5dafdae0257d6421b6a8408c9bfdfb38da4c41dab5ad909d0d5`; after D-45: `d6eb4b985768567bd4864c8226941812d86748797d084d103fea5d9cb0c6d9f0`) |
````

After:

````text
| `docs/SPECIFICATION.md` | `02_CURRENT_SPECIFICATION/VOICE_TO_SQL_V3_1_TEAM_APPROVED_SPEC.md` | `5116f13cfe3909dcb37cb95cef0301e203ab6fbe45541292c23e6030c1c82fc6` | Amended derivative through D-52: `685422ea03f81b9f9c0b84014d2fbfabe6f6b7ce1b97e81234e9df6e79aafc43` (after D-50: `4300bc479e88a97e5cfc27c49ca69ed5f80c7765a6da0b277af69735d654b9b5`; after D-49: `e2e514b210c8cffc5cc2e65f51a11a7429a4b9fcc72f436c7ee064238a26f5bd`; after D-48: `b708fbc590eaf08670b6898cc97030cc8a16fbcff153f2b9b52772f8f3cba73c`; after D-47: `402d34544cb3042f3d842cd61ece0b5b7cb0d255417b91ccc8a4102eea29623a`; after D-46: `b960eed93e1bc85193c80f2cd72f5cab4dbf87e8d05f71af828aa1d7268d3530`; after D-45: `399850fa83286a3e92e467caf28cd9738f3780af0a1d35f5f496fe41cba4f497`) |
| `docs/ARCHITECTURE.md` Part A | `03_ARCHITECTURE_AND_FIGMA/ARCHITECTURE_V3_1.md` | `78b9b9d456ed6ec251c576e0afc5f8e884a82c2f0e72091a8caec2d1843d043a` | Amended derivative through D-52: `11202a6a66067c17558d9d90b6ee1b8fb661db0664a62b9d944296ced10dc3bd` (after D-50: `11792e4d225d81ef7a22619e0c38e198ce21d17da2a4b1fb4be36155ca8a90b2`; after D-49: `ef27dd40ff6f9304f8394395c216556cf64ef9576dbc11ab634701fec9666c00`; after D-48: `c5c39bb962a2defdaf98b27a7a15f537ec4cdc3e74ecb8315a381ef8f39997e4`; after D-47: `8ff1cecf1f5a0b63d1b700c4c330bff95c33ebd248220475f6aaefd7c1845d50`; after D-46: `a4900084ad71d5dafdae0257d6421b6a8408c9bfdfb38da4c41dab5ad909d0d5`; after D-45: `d6eb4b985768567bd4864c8226941812d86748797d084d103fea5d9cb0c6d9f0`) |
````

**Change 4** (`@@ -81 +83 @@`)

Before:

````text
- **Amended derivatives against the package:** apply the recorded amendments in decision order. D-42–D-50 exact patch artifacts reproduce their respective baselines and current hashes.
````

After:

````text
- **Amended derivatives against the package:** apply the recorded amendments in decision order. D-42–D-52 exact patch artifacts reproduce their respective baselines and current hashes.
````

### `docs/SPECIFICATION.md`

**Change 1** (`@@ -8,0 +9 @@`)

Before:

````text
(none: inserted lines)
````

After:

````text
> - D-52 (30 Dec 2026, authorized by the Project Team Leader) sets the official architecture designation to **Layered Architecture with Modular Design**. It is a terminology and description refinement: no change to the 11 modules, their responsibilities or communication boundaries, the deployment topology, API contracts, database design, requirement IDs, the Abstract, the title or v6. Earlier records keep their original wording.
````

**Change 2** (`@@ -16 +17 @@`)

Before:

````text
<!-- BEGIN AMENDED DERIVATIVE source="02_CURRENT_SPECIFICATION/VOICE_TO_SQL_V3_1_TEAM_APPROVED_SPEC.md" source_sha256="5116f13cfe3909dcb37cb95cef0301e203ab6fbe45541292c23e6030c1c82fc6" derivative_sha256="4300bc479e88a97e5cfc27c49ca69ed5f80c7765a6da0b277af69735d654b9b5" amendment="D-31,D-33,D-40,D-41,D-42,D-43,D-44,D-45,D-46,D-47,D-48,D-49,D-50" -->
````

After:

````text
<!-- BEGIN AMENDED DERIVATIVE source="02_CURRENT_SPECIFICATION/VOICE_TO_SQL_V3_1_TEAM_APPROVED_SPEC.md" source_sha256="5116f13cfe3909dcb37cb95cef0301e203ab6fbe45541292c23e6030c1c82fc6" derivative_sha256="685422ea03f81b9f9c0b84014d2fbfabe6f6b7ce1b97e81234e9df6e79aafc43" amendment="D-31,D-33,D-40,D-41,D-42,D-43,D-44,D-45,D-46,D-47,D-48,D-49,D-50,D-52" -->
````

**Change 3** (`@@ -271 +272 @@`)

Before:

````text
- **Data plane:** imported departmental transaction data and read-only SELECT execution. Department data can be in one database with isolated schemas/views or in separate sources; no mandatory single monolithic database.
````

After:

````text
- **Data plane:** imported departmental transaction data and read-only SELECT execution. Department data can be in one database with isolated schemas/views or in separate sources; no mandatory single combined database.
````

**Change 4** (`@@ -626 +627 @@`)

Before:

````text
| Q20.8 | Separate credentials, independent connection pools, least privilege and an isolated administrative execution boundary: an isolated administrative worker/process executes sensitive operations while the system remains a Modular Monolith. Backend-controlled credential selection; no application PostgreSQL superuser; role and grant management is an operator responsibility; no database credential reaches the LLM or the frontend; analytics, authentication, administrative, loader, audit and backup privileges are separate; administrative mutation credentials are unreachable from analytics execution; restricted network access; credential rotation. Logical module separation alone is not a complete security isolation boundary. The worker's authenticated command contract, isolation, service identity and network policy: SDD. |
````

After:

````text
| Q20.8 | Separate credentials, independent connection pools, least privilege and an isolated administrative execution boundary: an isolated administrative worker/process executes sensitive operations while the system keeps its Layered Architecture with Modular Design. Backend-controlled credential selection; no application PostgreSQL superuser; role and grant management is an operator responsibility; no database credential reaches the LLM or the frontend; analytics, authentication, administrative, loader, audit and backup privileges are separate; administrative mutation credentials are unreachable from analytics execution; restricted network access; credential rotation. Logical module separation alone is not a complete security isolation boundary. The worker's authenticated command contract, isolation, service identity and network policy: SDD. |
````

**Change 5** (`@@ -635 +636 @@`)

Before:

````text
| NFR.2 | Initial targets: 10 concurrent active users; 5 simultaneously submitted AI requests; 2 concurrent AI requests per user; 2 concurrent local AI executions; ≤ 10 queued AI requests; ≤ 30 s queue wait; 1 concurrent administrative mutation per live database; audio ≤ 120 s and ≤ 20 MB. Load tests at 1, 5, 10 and 20 active users plus overload. Resource-aware scheduling, fairness, bounded queues, explicit queue status, graceful overload rejection, independent core functions available during AI saturation, serialized administrative mutations, scaling by additional workers within the Modular Monolith, and queue wait included in end-to-end measurements. Actual capacity is validated on the selected hardware. |
````

After:

````text
| NFR.2 | Initial targets: 10 concurrent active users; 5 simultaneously submitted AI requests; 2 concurrent AI requests per user; 2 concurrent local AI executions; ≤ 10 queued AI requests; ≤ 30 s queue wait; 1 concurrent administrative mutation per live database; audio ≤ 120 s and ≤ 20 MB. Load tests at 1, 5, 10 and 20 active users plus overload. Resource-aware scheduling, fairness, bounded queues, explicit queue status, graceful overload rejection, independent core functions available during AI saturation, serialized administrative mutations, scaling by additional workers within the single FastAPI application, and queue wait included in end-to-end measurements. Actual capacity is validated on the selected hardware. |
````

**Change 6** (`@@ -638 +639 @@`)

Before:

````text
| NFR.5 | Engineering standards: Modular Monolith; SOLID and separation of concerns; dependency injection; Python type hints and Pydantic; TypeScript strict mode; Ruff; mypy; ESLint; Prettier; Alembic; pinned dependencies and lockfiles; OpenAPI; version-controlled ADRs; GitHub Actions. Architectural extensibility for providers, ASR engines, catalog metrics, future workspaces and modules (not additional MVP features). Quality gates: backend unit coverage ≥ 80 %; frontend unit coverage ≥ 70 %; defined critical security scenarios covered 100 %; mandatory integration and end-to-end tests 100 % pass; 0 lint errors; 0 static type errors; 0 unresolved high/critical vulnerabilities before delivery; 100 % public API documentation. Coverage scope, exclusions, tools and method are defined in the SDD. Feature branches, independent human review, mandatory CI checks, protected `main`, requirements traceability and controlled architecture changes. |
````

After:

````text
| NFR.5 | Engineering standards: Layered Architecture with Modular Design; SOLID and separation of concerns; dependency injection; Python type hints and Pydantic; TypeScript strict mode; Ruff; mypy; ESLint; Prettier; Alembic; pinned dependencies and lockfiles; OpenAPI; version-controlled ADRs; GitHub Actions. Architectural extensibility for providers, ASR engines, catalog metrics, future workspaces and modules (not additional MVP features). Quality gates: backend unit coverage ≥ 80 %; frontend unit coverage ≥ 70 %; defined critical security scenarios covered 100 %; mandatory integration and end-to-end tests 100 % pass; 0 lint errors; 0 static type errors; 0 unresolved high/critical vulnerabilities before delivery; 100 % public API documentation. Coverage scope, exclusions, tools and method are defined in the SDD. Feature branches, independent human review, mandatory CI checks, protected `main`, requirements traceability and controlled architecture changes. |
````

**Change 7** (`@@ -907 +908 @@`)

Before:

````text
| Q09.12 Backend architecture | Modular Monolith; internal Python function calls | Logical module contracts remain SDD decisions; this is not a microservices design. *D-48 (AD-02, AD-04):* one FastAPI Modular Monolith; typed in-process Python interfaces remain the default between application modules, and the isolated administrative worker is the only exception to in-process module communication, reached by authenticated internal HTTP on a private Docker network. Database protocols, AI provider adapters, independently running operational workers, research processes and observability connections are outside this rule and do not make the system a microservices architecture; their detailed protocols remain pending (§17.3) |
````

After:

````text
| Q09.12 Backend architecture | Layered Architecture with Modular Design, in one FastAPI application; internal Python function calls | Logical module contracts remain SDD decisions; this is not a microservices design. *D-48 (AD-02, AD-04; designation refined by D-52):* one FastAPI application with a Layered Architecture with Modular Design; typed in-process Python interfaces remain the default between application modules, and the isolated administrative worker is the only exception to in-process module communication, reached by authenticated internal HTTP on a private Docker network. Database protocols, AI provider adapters, independently running operational workers, research processes and observability connections are outside this rule and do not make the system a microservices architecture; their detailed protocols remain pending (§17.3) |
````

**Change 8** (`@@ -922 +923 @@`)

Before:

````text
- `live_db_admin`: Admin-only Live Database Management: structure and record inspection, change proposal, DDL and parameterized DML compilation, checks, preview, backup and confirmed execution (D-40, D-41). *D-45 (Q20.8):* sensitive execution runs in an isolated administrative worker/process with its own credential, connection pool and network policy, inside the same Modular Monolith codebase.
````

After:

````text
- `live_db_admin`: Admin-only Live Database Management: structure and record inspection, change proposal, DDL and parameterized DML compilation, checks, preview, backup and confirmed execution (D-40, D-41). *D-45 (Q20.8):* sensitive execution runs in an isolated administrative worker/process with its own credential, connection pool and network policy, inside the same application codebase.
````

**Change 9** (`@@ -928 +929,3 @@`)

Before:

````text
This is a **logical decomposition**, not a mandate to build distributed microservices. A modular monolith is more realistic for a student MVP and avoids needless deployment complexity.
````

After:

````text
This is a **logical decomposition**, not a mandate to build distributed microservices. A Layered Architecture with Modular Design in one FastAPI application, with separate supporting processes and AI services, is more realistic for a student MVP and avoids needless deployment complexity.

**Architecture designation (D-52).** The official designation is **Layered Architecture with Modular Design**. The backend is a single FastAPI application organized into layers (API and access control, application) and the functional modules listed above. The presentation layer (web frontend), the infrastructure and data layer (data stores and local AI services) and supporting processes (isolated administrative worker, data loader, outbox relay, backup, monitoring, research processes) complete the view; the supporting processes run separately from the FastAPI application. The designation changes no module, communication boundary, deployment boundary, API contract or database design.
````

**Change 10** (`@@ -943 +946 @@`)

Before:

````text
| AD-02 | REST `/api/v1/` plus typed internal Python interfaces | One FastAPI Modular Monolith, not microservices; UTF-8 JSON, multipart audio, ISO 8601, JWT, OpenAPI and the standard error format; Answer, Clarify and Abstain are normal outcomes. Exact endpoint and DTO contracts still require design. Typed in-process Python interfaces are the default between application modules of the Modular Monolith; the isolated administrative worker (AD-04) is the only exception to in-process module communication. Database protocols, AI provider adapters, independently running operational workers, research processes and observability connections are outside this rule and are not microservices; their interface contracts remain pending | Q09.12–Q09.13; §17.1–§17.2 |
````

After:

````text
| AD-02 | REST `/api/v1/` plus typed internal Python interfaces | One FastAPI application with a Layered Architecture with Modular Design, not microservices; UTF-8 JSON, multipart audio, ISO 8601, JWT, OpenAPI and the standard error format; Answer, Clarify and Abstain are normal outcomes. Exact endpoint and DTO contracts still require design. Typed in-process Python interfaces are the default between application modules of the FastAPI application; the isolated administrative worker (AD-04) is the only exception to in-process module communication. Database protocols, AI provider adapters, independently running operational workers, research processes and observability connections are outside this rule and are not microservices; their interface contracts remain pending | Q09.12–Q09.13; §17.1–§17.2 |
````

### `docs/architecture/COMPONENT_CATALOG.md`

**Change 1** (`@@ -3 +3 @@`)

Before:

````text
The eleven backend names are canonical §17.1. IDs C01–C11 and supporting subcomponent names are local design identifiers, not requirement IDs or code packages. Application-module calls inside the Modular Monolith are in-process; the isolated administrative worker is the exception. Operational and inference process connections are outside that rule. An operational process/adapter is not an extra application role or microservice.
````

After:

````text
The eleven backend names are canonical §17.1. IDs C01–C11 and supporting subcomponent names are local design identifiers, not requirement IDs or code packages. Application-module calls inside the single FastAPI application are in-process; the isolated administrative worker is the exception. Operational and inference process connections are outside that rule. An operational process/adapter is not an extra application role or microservice.
````

**Change 2** (`@@ -23 +23 @@`)

Before:

````text
## Drawn on pages (detailed views v1.1.2)
````

After:

````text
## Drawn on pages (detailed views v1.1.3)
````

### `docs/architecture/D49_CONFORMANCE_TRACEABILITY.md`

**Change 1** (`@@ -77 +77 @@`)

Before:

````text
| R10 | **Diagram and catalogue conformance.** E66 on p04 and E67 on p05; the page-01 alias groups E21/E66/E67; 67/67 edge coverage. | Engineering v1.1.2 p01/p04/p05; COMMUNICATION_EDGE_CATALOG.csv / .md | VC-40–VC-42; DV-01–DV-07 | V15, V17; M16, M17, M19 | n/a (documentation) |
````

After:

````text
| R10 | **Diagram and catalogue conformance.** E66 on p04 and E67 on p05; the page-01 alias groups E21/E66/E67; 67/67 edge coverage. | Engineering v1.1.3 p01/p04/p05; COMMUNICATION_EDGE_CATALOG.csv / .md | VC-40–VC-42; DV-01–DV-07 | V15, V17; M16, M17, M19 | n/a (documentation) |
````

### `docs/architecture/QA_AND_VALIDATION.md`

**Change 1** (`@@ -4 +4 @@`)

Before:

````text
Scope: Engineering v1.1.2, Academic v1.2.3, Master Pack v1.0.1 (OpenAPI `1.0.0-draft.5`). All results were produced locally with Node 24 and are real outputs. Raw results are kept as JSON under `evidence/`; a fresh run writes to a scratch folder set by `CQ_WORK`.
````

After:

````text
Scope: Engineering v1.1.3, Academic v1.2.4 (D-52 relabelled v1.1.2 / v1.2.3; see §8), Master Pack v1.0.1 (OpenAPI `1.0.0-draft.5`). All results were produced locally with Node 24 and are real outputs. Raw results are kept as JSON under `evidence/`; a fresh run writes to a scratch folder set by `CQ_WORK`.
````

**Change 2** (`@@ -105 +104,0 @@`)

Before:

````text
cd ClearQuery_CQP37_Architecture_v1.1.2/scripts
````

After:

````text
(none: deleted lines)
````

**Change 3** (`@@ -119 +118,3 @@`)

Before:

````text
## 6. Native draw.io validation (9 Dec 2026, AI-assisted session)
````

After:

````text
## 6. Native draw.io validation (9 Dec 2026, AI-assisted session, on v1.1.2 / v1.2.3)

This session was run on the versions before D-52. The check of v1.1.3 / v1.2.4 is in §8.
````

**Change 4** (`@@ -138,2 +139,29 @@`)

Before:

````text
| `diagrams/detailed/ClearQuery_Architecture_v1.1.2.drawio` | `b0c57b407df819bc2dedbee958d397e03caca12a097cdbdd4e312a6e61983ada` |
| `diagrams/academic/ClearQuery_System_Architecture_Academic_v1.2.3.drawio` | `834f7ab5c2a40d2910db0c6802ff24f34d7b929bb8c96a0e2a8642ad11f02423` |
````

After:

````text
| `diagrams/detailed/ClearQuery_Architecture_v1.1.3.drawio` | `51d822aaac9d2edebe9368d84bae89634c05b9308217428fc2f1fae7d1a025b5` |
| `diagrams/academic/ClearQuery_System_Architecture_Academic_v1.2.4.drawio` | `2ec8ec66743bbb921790d66e9768b1ad95c0ff01dce637297b8127d42fa075c2` |

## 8. D-52 designation refinement (30 Dec 2026)

v1.1.3 and v1.2.4 are generated from the same models with label changes only: in the detailed views the p01 application group title, the p02 TB-03 title and the version in the ten page subtitles; in Figure 4.1 the layer 3 title and the subtitle. Cell ids, geometry, styles and connector endpoints are identical to the previous versions. Before the change, the v1.1.2 and v1.2.3 models were rebuilt and reproduced the committed `.drawio` files byte for byte; the new files differ from them in those labels only.

Re-run on the new versions: `check.js` 95 PASS / 1 MANUAL / 0 FAIL, 67/67 edges; `mutate.js` 21/21; `voice_contract_check.js` 46/46; `voice_contract_mutate.js` 29/29; render QA 0 route errors, overflows or label overlaps; visual audit totals unchanged (the same 8 detailed observations, 0 academic).

**Native draw.io check (30 Dec 2026, AI-assisted, free web editor 33.0.9 in device mode, files read from the pushed branch):**

| File | Opens without repair | Pages | Vertices | Edges | Endpoints match the file | Dangling | In-editor audit issues |
|---|---|---|---|---|---|---|---|
| Academic v1.2.4 | Yes | 1 | 29 | 15 | 15 / 15 | 0 | 0 |
| Detailed v1.1.3 | Yes | 10 | 309 | 141 | 141 / 141 | 0 | 0 |

All ten detailed pages lie inside their 2400 × 1350 page. Figure 4.1, p01 and p02 were viewed; the other pages were audited, not viewed. The first run found the page subtitles still reading v1.1.2 and two p01 groups both named "Application modules"; both were fixed and the detailed file was checked again. Every text label of both `.drawio` files is present in the matching PDF and SVG renders. This is not an independent human review.

**Visual and print-size inspection (30 Dec 2026, AI-assisted):** all ten detailed v1.1.3 pages were viewed as PDF renders at 1800 px width. No text is hidden or unreadable and nothing leaves a page. Cosmetic only, unchanged from v1.1.2 because the geometry is identical: a few edge labels touch a box or zone border (for example p01 E44, p02 E19, p08 E22) and some p01 module boxes are adjacent with no gap. This supersedes "the other pages were audited, not viewed" above.

Print size was calculated from the smallest font, not test-printed:

| Figure | Paper and width | Smallest text | Reading |
|---|---|---|---|
| Detailed views (19 px of 2400) | A4 landscape, 277 mm | about 6.2 pt | Too small for comfortable reading |
| Detailed views | A3 landscape, 400 mm | about 9.0 pt | Recommended |
| Figure 4.1 (21 px of 1600) | A4, 160 mm wide | about 6.0 pt (most labels 6.8 pt) | Small; confirm with a physical print |

No physical print test was made.
````

### `docs/architecture/TRACEABILITY.md`

**Change 1** (`@@ -32 +32 @@`)

Before:

````text
| AD-02 | 01, 02, 07 | REST /api/v1 + typed in-process ports I01–I24 (modular monolith) |
````

After:

````text
| AD-02 | 01, 02, 07 | REST /api/v1 + typed in-process ports I01–I24 (one FastAPI application) |
````

**Change 2** (`@@ -153 +153 @@`)

Before:

````text
**Figure 4.1 System Architecture (Composition Viewpoint)** (`diagrams/academic/`). Simplified portrait figure for the chapter body: the layered modular monolith with C01–C11, the eight trust zones and the essential permitted relationships. No edge IDs, endpoints, DTOs or procedures. Pages 01–10 below are the engineering reference (landscape, full page or appendix).
````

After:

````text
**Figure 4.1 System Architecture (Composition Viewpoint)** (`diagrams/academic/`). Simplified portrait figure for the chapter body: the Layered Architecture with Modular Design, with C01–C11, the eight trust zones and the essential permitted relationships. No edge IDs, endpoints, DTOs or procedures. Pages 01–10 below are the engineering reference (landscape, full page or appendix).
````

**Change 3** (`@@ -156 +156 @@`)

Before:

````text
1. **Full System Architecture.** Overview of the eight trust zones, the FastAPI modular monolith with C01–C08 and C10, the operations and research entrypoints C09 and C11, and grouped catalogue aliases.
````

After:

````text
1. **Full System Architecture.** Overview of the eight trust zones, the FastAPI application with C01–C08 and C10, the operations and research entrypoints C09 and C11, and grouped catalogue aliases.
````

### `docs/architecture/diagrams/academic/CHAPTER_4_1_1_COMPOSITION_VIEWPOINT.md`

**Change 1** (`@@ -1 +1 @@`)

Before:

````text
# 4.1.1 Composition Viewpoint (draft v1.2.3 for independent review)
````

After:

````text
# 4.1.1 Composition Viewpoint (draft v1.2.4 for independent review)
````

**Change 2** (`@@ -5 +5 @@`)

Before:

````text
> Status: draft SDD section. It describes the **planned target design**; it does not report implementation, deployment, measurement or test results. The main figure is Figure 4.1 (`ClearQuery_System_Architecture_Academic_v1.2.3.drawio`). Details are in the ten engineering reference diagrams of `ClearQuery_Architecture_v1.1.2.drawio` ("page NN" below), which are not reproduced here.
````

After:

````text
> Status: draft SDD section. It describes the **planned target design**; it does not report implementation, deployment, measurement or test results. The main figure is Figure 4.1 (`ClearQuery_System_Architecture_Academic_v1.2.4.drawio`). Details are in the ten engineering reference diagrams of `ClearQuery_Architecture_v1.1.3.drawio` ("page NN" below), which are not reproduced here.
````

**Change 3** (`@@ -9 +9 @@`)

Before:

````text
ClearQuery is planned as a **layered modular monolith**. One FastAPI application process contains the FastAPI REST layer, Auth and Workspace, and the eight application modules of layer 3. These are separate logical modules that communicate through typed in-process interfaces. Layers 2 and 3 of Figure 4.1 are therefore two layers of the same process, not separate services. The Isolated Admin Worker, the local AI services, the operational tools (Data Loader, Outbox Relay, backup, monitoring) and the research processes run as separate processes outside the monolith. The process sits behind a single web entry point and uses local AI services and two data stores. The figure has five parts: the presentation layer, the API and access control layer, the application layer, the infrastructure and data layer, and the supporting components. The supporting components (operational tools and an isolated research environment) run outside the Live request path.
````

After:

````text
ClearQuery is planned with a **Layered Architecture with Modular Design**. One FastAPI application process contains the FastAPI REST layer, Auth and Workspace, and the eight application modules of layer 3. These are separate logical modules that communicate through typed in-process interfaces. Layers 2 and 3 of Figure 4.1 are therefore two layers of the same process, not separate services. The Isolated Admin Worker, the local AI services, the operational tools (Data Loader, Outbox Relay, backup, monitoring) and the research processes run as separate processes outside that application. The process sits behind a single web entry point and uses local AI services and two data stores. The figure has five parts: the presentation layer, the API and access control layer, the application layer, the infrastructure and data layer, and the supporting components. The supporting components (operational tools and an isolated research environment) run outside the Live request path.
````

**Change 4** (`@@ -18,2 +18,2 @@`)

Before:

````text
| 2 API and access control | Nginx (single entry point); FastAPI REST API and Auth and Workspace, both inside the monolith |
| 3 Application (modular monolith) | Analytics Orchestrator, Schema Design Orchestrator, Approval Service, Metadata Registry, Safe SQL Gateway, Report Archive, Live DB Admin, Security Audit |
````

After:

````text
| 2 API and access control | Nginx (single entry point); FastAPI REST API and Auth and Workspace, both inside the FastAPI application |
| 3 Application (functional modules) | Analytics Orchestrator, Schema Design Orchestrator, Approval Service, Metadata Registry, Safe SQL Gateway, Report Archive, Live DB Admin, Security Audit |
````

**Change 5** (`@@ -39 +39 @@`)

Before:

````text
Nginx, the FastAPI REST layer (part of the monolith), the local AI services, the Isolated Admin Worker, the data stores, the backup and monitoring tools and the research snapshots are supporting infrastructure, not business modules.
````

After:

````text
Nginx, the FastAPI REST layer (part of the FastAPI application), the local AI services, the Isolated Admin Worker, the data stores, the backup and monitoring tools and the research snapshots are supporting infrastructure, not business modules.
````

**Change 6** (`@@ -70 +70 @@`)

Before:

````text
- **Why a modular monolith.** The planned system is built by a small student team and runs as a local demonstration on one machine. A single process with strict module boundaries keeps deployment, debugging and data consistency simple. For an administrative change, one PostgreSQL transaction atomically contains the business mutation, its operation receipt and the outbox event. Delivery of the audit event to MongoDB happens after commit, through the Outbox Relay. It is not part of that transaction, and no distributed transaction across PostgreSQL and MongoDB is used. The modules still have explicit interfaces, so they could be separated later if that ever became necessary.
````

After:

````text
- **Why a layered, modular design in one application.** The planned system is built by a small student team and runs as a local demonstration on one machine. A single process with strict module boundaries keeps deployment, debugging and data consistency simple. For an administrative change, one PostgreSQL transaction atomically contains the business mutation, its operation receipt and the outbox event. Delivery of the audit event to MongoDB happens after commit, through the Outbox Relay. It is not part of that transaction, and no distributed transaction across PostgreSQL and MongoDB is used. The modules still have explicit interfaces, so they could be separated later if that ever became necessary.
````

**Change 7** (`@@ -77 +77 @@`)

Before:

````text
| Concern | Engineering reference (`ClearQuery_Architecture_v1.1.2.drawio`) |
````

After:

````text
| Concern | Engineering reference (`ClearQuery_Architecture_v1.1.3.drawio`) |
````

### `docs/architecture/scripts/academic/a4.js`

**Change 1** (`@@ -5 +5 @@`)

Before:

````text
const OUT = path.resolve(process.argv[2] || path.join(__dirname, '..')), NAME = process.argv[3] || 'ClearQuery_System_Architecture_Academic_v1.2.3';
````

After:

````text
const OUT = path.resolve(process.argv[2] || path.join(__dirname, '..')), NAME = process.argv[3] || 'ClearQuery_System_Architecture_Academic_v1.2.4';
````

### `docs/architecture/scripts/academic/academic_model.js`

**Change 1** (`@@ -1 +1 @@`)

Before:

````text
// Figure 4.1 (v1.2.3; D-49 label only: Schema Design input is voice and text; same components, layout and relationships as v1.2.2): simplified academic System Architecture for SDD Chapter 4.1.1.
````

After:

````text
// Figure 4.1 (v1.2.4: D-52 designation labels; v1.2.3: D-49 label only: Schema Design input is voice and text; same components, layout and relationships as v1.2.2): simplified academic System Architecture for SDD Chapter 4.1.1.
````

**Change 2** (`@@ -26,2 +26,2 @@`)

Before:

````text
// 3 Application: modular monolith
g('L3', 20, 510, 960, 470, '3  Application Layer: Modular Monolith');
````

After:

````text
// 3 Application: functional modules
g('L3', 20, 510, 960, 470, '3  Application Layer (Modular)');
````

**Change 3** (`@@ -68 +68 @@`)

Before:

````text
const P = [{ no: 'Figure 4.1', id: 'a01', title: 'System Architecture', head: ['ClearQuery System Architecture', 'Layered modular monolith · planned target design'], w: W, h: H, nodes, edges }];
````

After:

````text
const P = [{ no: 'Figure 4.1', id: 'a01', title: 'System Architecture', head: ['ClearQuery System Architecture', 'Layered Architecture with Modular Design · planned target design'], w: W, h: H, nodes, edges }];
````

### `docs/architecture/scripts/academic/build.js`

**Change 1** (`@@ -7 +7 @@`)

Before:

````text
const NAME = process.argv[4] || 'ClearQuery_System_Architecture_Academic_v1.2.3';
````

After:

````text
const NAME = process.argv[4] || 'ClearQuery_System_Architecture_Academic_v1.2.4';
````

### `docs/architecture/scripts/academic/render.js`

**Change 1** (`@@ -25 +25 @@`)

Before:

````text
const pdf = path.join(OUT, (process.argv[4] || 'ClearQuery_System_Architecture_Academic_v1.2') + '.pdf');
````

After:

````text
const pdf = path.join(OUT, (process.argv[4] || 'ClearQuery_System_Architecture_Academic_v1.2.4') + '.pdf');
````

### `docs/architecture/scripts/detailed/build.js`

**Change 1** (`@@ -7 +7 @@`)

Before:

````text
const NAME = process.argv[4] || 'ClearQuery_Architecture_v1.1.2';
````

After:

````text
const NAME = process.argv[4] || 'ClearQuery_Architecture_v1.1.3';
````

**Change 2** (`@@ -48 +48 @@`)

Before:

````text
  if (n.kind === 'title') return `<div style="text-align:left"><b style="font-size:34px;color:${NAVY}">${esc(p.no)} · ${esc(p.title)}</b><br/><span style="font-size:${MINF}px;color:#4A5873">${esc(TITLE)}${p.w < 2000 ? " — planned target design (CQP-37 v1.1)" : " — CQP-37 Architecture v1.1.2 · planned target design, not implementation, deployment or test evidence · draft for independent human review"}</span></div>`;
````

After:

````text
  if (n.kind === 'title') return `<div style="text-align:left"><b style="font-size:34px;color:${NAVY}">${esc(p.no)} · ${esc(p.title)}</b><br/><span style="font-size:${MINF}px;color:#4A5873">${esc(TITLE)}${p.w < 2000 ? " — planned target design (CQP-37 v1.1)" : " — CQP-37 Architecture v1.1.3 · planned target design, not implementation, deployment or test evidence · draft for independent human review"}</span></div>`;
````

### `docs/architecture/scripts/detailed/check.js`

**Change 1** (`@@ -9 +9 @@`)

Before:

````text
const xml = fs.readFileSync(path.join(OUT, process.env.CQ_DRAWIO || 'ClearQuery_Architecture_v1.1.2.drawio'), 'utf8');
````

After:

````text
const xml = fs.readFileSync(path.join(OUT, process.env.CQ_DRAWIO || 'ClearQuery_Architecture_v1.1.3.drawio'), 'utf8');
````

### `docs/architecture/scripts/detailed/model.js`

**Change 1** (`@@ -1 +1 @@`)

Before:

````text
// ClearQuery CQP-37 architecture model v1.1.2 (D-49 voice input: E66/E67) — single source for all ten pages.
````

After:

````text
// ClearQuery CQP-37 architecture model v1.1.3 (D-49 voice input: E66/E67; D-52 architecture designation labels) — single source for all ten pages.
````

**Change 2** (`@@ -61 +61 @@`)

Before:

````text
  g('mono', 550, 430, 1010, 380, 'Modular monolith', { refs: ['Instrumented components'] });
````

After:

````text
  g('mono', 550, 430, 1010, 380, 'Layered application', { refs: ['Instrumented components'] });
````

**Change 3** (`@@ -116 +116 @@`)

Before:

````text
  z('tb03', 'TB-03', 30, 110, 1560, 1060, 'TB-03 Application — FastAPI Modular Monolith (one process; typed Python Protocols + Pydantic v2 DTOs; CI-03)');
````

After:

````text
  z('tb03', 'TB-03', 30, 110, 1560, 1060, 'TB-03 Application — FastAPI: Layered Architecture with Modular Design (one process; typed Python Protocols + Pydantic v2 DTOs; CI-03)');
````

### `docs/architecture/scripts/detailed/mutate.js`

**Change 1** (`@@ -6 +6 @@`)

Before:

````text
const FILE = process.env.CQ_DRAWIO || 'ClearQuery_Architecture_v1.1.2.drawio';
````

After:

````text
const FILE = process.env.CQ_DRAWIO || 'ClearQuery_Architecture_v1.1.3.drawio';
````

### `docs/architecture/scripts/detailed/render.js`

**Change 1** (`@@ -25 +25 @@`)

Before:

````text
const pdf = path.join(OUT, (process.argv[4] || 'ClearQuery_Architecture_v1.1.2') + '.pdf');
````

After:

````text
const pdf = path.join(OUT, (process.argv[4] || 'ClearQuery_Architecture_v1.1.3') + '.pdf');
````

### `docs/diagrams/SEQUENCE_DIAGRAM_GUIDE.md`

**Change 1** (`@@ -15 +15 @@`)

Before:

````text
Use the logical services of SPECIFICATION.md §17.1 (one Modular Monolith, not microservices). Show only the lifelines a diagram needs.
````

After:

````text
Use the logical services of SPECIFICATION.md §17.1 (one FastAPI application with a Layered Architecture with Modular Design, not microservices). Show only the lifelines a diagram needs.
````

## 7. Files and hashes

| File | SHA-256 |
|---|---|
| `PROJECT_EVOLUTION.md` | `88f119cbd28f554befe2632b75f31e22c7fb1f394343a2c0ff44f07a96ae877b` |
| `PROJECT_STATUS.md` | `36bd9fbe34f567d97c0dc39796fd0be8f018ae23329b6d74970aa445c1b6d56e` |
| `docs/ARCHITECTURE.md` | `3988492df6b580ff3cc2a6bf56d53ca4dcfe5a93d2de5cd69397ed8b3c8174c6` |
| `docs/README.md` | `4c93b7391092b1be201ab32bfe091eccf1b4ad04244632bc1e9439ccb96c4da2` |
| `docs/SPECIFICATION.md` | `3641a19a9b4a4278604707026905d8da1bcb074f0eca2702a5e3f3741f83fca3` |
| `docs/architecture/COMPONENT_CATALOG.md` | `6c8c381330d1122009fea499d8e379261bfd28259565e4a014b0d145124cf9fb` |
| `docs/architecture/D49_CONFORMANCE_TRACEABILITY.md` | `b48603ebc611a9e816f62ee95c8b923831efdbecb8bcc6266d6eb02c9a763dbf` |
| `docs/architecture/QA_AND_VALIDATION.md` | `e36882548e5425af51c4ab3a35625a74f864a026fcfb8c5530b2478bf158e9c6` |
| `docs/architecture/SHA256SUMS.txt` | `b45377069af01a2fff64d670bd65ddbf28a0284670f77828d67526d774c502b3` |
| `docs/architecture/TRACEABILITY.md` | `f0d147d3ee7f74fbfbf233acc2a490146ea81807e5945140ecc23ae1c9cf1e90` |
| `docs/architecture/diagrams/academic/CHAPTER_4_1_1_COMPOSITION_VIEWPOINT.md` | `3c56093c5fc6f8af495703d17d7100c1fe8ac3a2548e1b34701244a41cd85c19` |
| `docs/architecture/diagrams/academic/ClearQuery_System_Architecture_Academic_v1.2.3.pdf` | `(removed)` |
| `docs/architecture/diagrams/academic/ClearQuery_System_Architecture_Academic_v1.2.4.drawio` | `2ec8ec66743bbb921790d66e9768b1ad95c0ff01dce637297b8127d42fa075c2` |
| `docs/architecture/diagrams/academic/ClearQuery_System_Architecture_Academic_v1.2.4.pdf` | `8ebfa9e85dd0083065253af5263bb2e92801a4142d9236d8b67e75d3d585dffa` |
| `docs/architecture/diagrams/academic/Figure_4.1_System_Architecture.png` | `8d9621ed8450eecc4f5bafe11a573588ded799a10489f1abc70e8779edc23b8a` |
| `docs/architecture/diagrams/academic/Figure_4.1_System_Architecture.svg` | `e013cdfbafc096d749b2d78c3e323615156c56d1a95ffe18dc851a7fb8e58337` |
| `docs/architecture/diagrams/detailed/ClearQuery_Architecture_v1.1.3.drawio` | `51d822aaac9d2edebe9368d84bae89634c05b9308217428fc2f1fae7d1a025b5` |
| `docs/architecture/diagrams/detailed/ClearQuery_Architecture_v1.1.3.pdf` | `3aa67101cd93c77edd876b34c3c15e77514a11b77f4fbf2fce8afff78fe93d65` |
| `docs/architecture/diagrams/detailed/png/01_Full_System_Architecture.png` | `c1ed592aa28f63489beccef10a7abef31f0bc48c3d78ee7d45a6a25410c8c20d` |
| `docs/architecture/diagrams/detailed/png/07_Security_and_Trust_Boundaries.png` | `3ece1c55adfe6f6f843ff3c3c936f63a0f65c57389d7eaf6120ee068feb50ae4` |
| `docs/architecture/diagrams/detailed/png/08_Deployment_and_Infrastructure.png` | `42a92601f923b9701bbcb1b24620327bce0f1edcd63298a8165a72be6e1e6a9b` |
| `docs/architecture/scripts/academic/a4.js` | `8948a8fb1fb82810d3c5ec00ec9cbf6e9b62cea9a3b1bdaaf8be103ba268994d` |
| `docs/architecture/scripts/academic/academic_model.js` | `60dcdaff19f835a477e75aeb9bc50e5c9a0217cb80abe5697ba8c5861add0db3` |
| `docs/architecture/scripts/academic/build.js` | `85cdc7206bb450cac92248d28dc528cceee3f3155454e7f1aa75a6a7f0001cd9` |
| `docs/architecture/scripts/academic/render.js` | `9d82166e2e5ca56a16d4696de8336c015e3c835cbacba8a83a92d37e3b437b51` |
| `docs/architecture/scripts/detailed/build.js` | `fd52b5f1f10248862527dd0074ffcb19dc05d8d944c699c0d606e356b532a70b` |
| `docs/architecture/scripts/detailed/check.js` | `053c52f169aba0d461622e8b3cbd0891117a2016f5ec59ce200e15d480839794` |
| `docs/architecture/scripts/detailed/model.js` | `374f85dbd2246e67b64390d896a703275d163e212c183736fcfe016e7fa80277` |
| `docs/architecture/scripts/detailed/mutate.js` | `cfa508f0e949eee08dc59bc839b7a115ed5a48b5121c3c671120752b6a938e44` |
| `docs/architecture/scripts/detailed/render.js` | `92273d342c3b281593beed62f2fd909f931259c738eba2322f6782ac338709f1` |
| `docs/diagrams/SEQUENCE_DIAGRAM_GUIDE.md` | `db7f468bb541a9ab989027383ff91bf685fd33401e1863c7f981ab6d2c7387b5` |

This record and `CHANGE_PATCH_D-52.diff` are excluded (self-reference). The patch is replayable on `b9957df` with `git apply --binary --index`.

## 8. Review status

Static checks were run by an AI agent. Independent human review is **not performed**; an AI agent does not approve or merge. Not implementation or verification evidence.

## 9. CQP-37 status reconciliation (separate from the terminology change)

This is a status-only correction in `PROJECT_STATUS.md`, approved by the Project Team Leader on 30 December 2026 and carried in the same pull request. It is not part of the D-52 architecture designation and changes no design.

| Item | Evidence |
|---|---|
| Jira status | CQP-37 moved from To Do to Done on 15 December 2026 |
| Architecture design | PR #17 approved on GitHub (`abdallahjr111`, no written review comment) and merged on 9 December 2026 |
| Implementation | None implied |
| Not satisfied: University Drive link | Not recorded on CQP-37 |
| Not satisfied: "Reviewed OK" comment | Not recorded on CQP-37 |

The two missing items are not treated as met. Jira was not changed. `docs/architecture/QA_AND_VALIDATION.md` keeps its 9 December statement that CQP-37 was not Done as a dated record.
