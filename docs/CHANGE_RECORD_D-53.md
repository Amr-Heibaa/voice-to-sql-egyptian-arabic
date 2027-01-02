# Change Record D-53: Java backend and the 60% implementation decisions

## 1. Status and authorization

| Field | Value |
|---|---|
| Decision | D-53 |
| Date | Proposed 31 December 2026; approved 1 January 2027 |
| Decided by | Sayed Abdo (`sayeddabdou`), who asked for it to be recorded here |
| Authorized by | Project Team Leader (`Amr-Heibaa`), final approval on 1 January 2027. The approval covers the items marked "approved" in sections 2 and 3 only |
| Baseline | `81a7871` (branch of pull request 19, D-52) |

This record changes design selections only. Nothing here is implemented, installed, tested or measured.

Not changed: the designation Layered Architecture with Modular Design (D-52), the 11 modules, 67 communication edges, 8 trust zones, public API, functional scope, security boundaries, requirement IDs, title, Abstract and v6 figure.

## 2. Decisions

| ID | Decision | Replaces | Status |
|---|---|---|---|
| D-53.1 | The backend is **Java 21 with Spring Boot**: one application, with layers and modules, not microservices. The Isolated Admin Worker, Outbox Relay, Data Loader and synthetic data generator are also Java | D-43 Q09.1 (Python, FastAPI) and the wording "one FastAPI application" in D-48 and D-52 | Approved |
| D-53.2 | **Python is used only for** the speech-to-text service and the offline evaluation tools. The speech service is a separate FastAPI service, called over HTTP, with no database access | D-43 Q09.1 | Approved |
| D-53.3 | Database access: **Spring JDBC** for the Safe SQL Gateway, **Spring Data JPA** for ordinary application tables, Spring Data MongoDB for documents, Flyway for migrations | D-43 Q09.4 | Approved |
| D-53.4 | The speech model is chosen by a local trial of **Whisper Large-v3, Cohere Transcribe Arabic and Jais-ASR**. The choice uses development recordings only. People who record for the trial do not record the held-out test | D-43 Q09.6 (Whisper Large-v3 fixed in advance) | Approved as a trial. The model is not selected |
| D-53.5 | Dependency rules for the 4 layers (section 4) | Adds detail to D-52 | Approved |
| D-53.6 | SQL that the gateway refuses is not sent back to the model for another try. The request becomes a guided Abstain | Confirms SPECIFICATION.md §8.1 step 10 | Approved |
| D-53.7 | The code lives in a **new, separate repository that holds code only**: `clearquery-app`, private (name note, 1 Jan 2027: it was created as `sayeddabdou/Clear-Query-Grad`). This repository stays the home of the documents | Answers the open question in CONTRIBUTING.md about where code lives; confirmed by the owner | Approved |
| D-53.8 | Order of work for the 60% implementation (section 5) | Order only; no requirement is removed | Approved for the January 60% version only |

**Why Java.** The team knows Java better than Python, and every member has to be able to explain their own code. Speech recognition stays in Python because its libraries are there.

## 3. Library replacements

| D-43 selection | Now | Status |
|---|---|---|
| Pydantic v2 | Jackson and Java records, with Jakarta Bean Validation. Unknown fields are rejected | Approved |
| SQLAlchemy 2.x, Psycopg 3 | Spring Data JPA and Spring JDBC | Approved |
| Alembic | Flyway. JPA does not create or change tables | Approved |
| PyMongo Async | Spring Data MongoDB | Approved |
| SQLGlot | JSqlParser. It only parses. The allowlist of tables and columns and the BIR check are our own code, and they have priority | Approved |
| Pytest, HTTPX (backend) | JUnit 5, MockMvc, Testcontainers, ArchUnit | Approved |
| Ruff, mypy (backend) | Checkstyle, SpotBugs | Approved |
| structlog (backend) | Logback with Micrometer | Approved |
| Python data generator | Java with Datafaker | Approved |

Not changed: React, TypeScript and Vite; PostgreSQL; MongoDB Community Edition; Qwen3 8B on Ollama as the default model and the optional Gemini adapter; Argon2id and JWT; Docker Compose and Nginx; Apache ECharts and React Flow; Vitest and Playwright; Pandas, NumPy, scikit-learn, JiWER and Jupyter for evaluation. Pytest, HTTPX, Ruff, mypy and structlog stay only for the Python parts named in [SPECIFICATION.md](SPECIFICATION.md).

Also approved: Maven as the build tool, PostgreSQL 18 and MongoDB Community Edition 8. The way the application authenticates to the speech service is not approved by this record. A technology that is not marked "approved" here needs its own decision.

## 4. Layer rules

1. A layer never calls a layer above it, and the API layer never calls the infrastructure layer directly.
2. Each application module has a `port` package with its interfaces and records. Modules use each other only through these packages.
3. The infrastructure layer implements those interfaces. This is the only thing it may use from the application layer.
4. The application layer does not import Spring Data, JPA or JDBC classes.
5. Auth and Workspace stays in layer 2 of the figure, because every request passes through it first. In the code, the security filter is in the API layer and the login and permission service is in the application layer.

An ArchUnit test is planned to check these rules.

## 5. What is in the 60% implementation

- **In the 60%:** login and workspaces, Ask Data by voice and text for Sales, Inventory and HR, BIR with Answer / Clarify / Abstain, translation and its audit, the Safe SQL Gateway, refinement, conversations, saved reports, security audit with the outbox, the synthetic data and the data loader.
- **After it:** AI Schema Design and its approval, Live Database Management, Admin MFA, password recovery by e-mail, encryption at rest, backup and monitoring screens, and the research evaluation.

All of these stay mandatory parts of the full V3.1 scope. In the 60%, the Outbox Relay runs as a scheduled job inside the Spring Boot application. The approved design, where it runs as a separate process, stays the target. This order and the scheduled job are approved for the January 60% version only.

### Minimum Working Data Loader

FR-13 does not change. The loader is delivered in two steps, so that development, integration tests and the demonstration do not wait for the full version.

**Step 1, minimum loader, delivered with the first synthetic data (CQP-60).** One Java command that:

1. loads the generated CSV files for Sales, Inventory and HR, in a small size and in the full size;
2. uses a fixed mapping from file to table and an order that respects the foreign keys;
3. compares the SHA-256 of each file with the manifest first, and stops on a difference;
4. loads everything in one transaction, so a failure leaves the tables empty (changed by [D-56](CHANGE_RECORD_D-56.md));
5. writes one `COMMITTED` row in `governance.load_batches` for each workspace, with its coverage dates;
6. refuses tables that already contain data, so a second run adds no rows (changed by [D-56](CHANGE_RECORD_D-56.md));
7. connects with a login that has only the `loader_rw` role;
8. prints the number of rows for each table.

To reset, the database is built again with the migrations and loaded again.

**Step 2, full loader for FR-13 (CQP-63):** XLSX files, the rejected-row log with line number and reason, the import history, and detection of a file that was already loaded. FR-13 is met only after this step.

## 6. Evaluation uses the production components

P2 and P4 reuse the production Java components they need, from the same build as the product. A separate research runtime or a thin evaluation adapter is allowed. A second implementation of a pipeline, or business logic in the runner or the adapter, is not.

| Production component | P2 | P4 |
|---|---|---|
| Authorization gate | yes | yes |
| Approved catalog and date context | yes | yes |
| LLM adapter, with provider and model pinned | yes | yes |
| Translation (`q_en` is produced once and frozen) | yes | yes |
| BIR extraction and ambiguity detection | no | yes |
| Answer, Clarify or Abstain policy | no, the model decides in one turn | yes |
| SQL generation | the P2 prompt decides and writes the SQL | from `q_en` and the resolved BIR |
| SQL guard and read-only execution | yes | yes |
| BIR↔SQL consistency check | no, P2 has no BIR | yes |

The "no" entries come from the definition of P2 in SPECIFICATION.md section 15.1. The P2 prompt and its one-turn arrangement exist only for research and stay outside the product paths. Scoring and statistics stay in Python, because they read the results and do not run a pipeline. RV-06 now also checks that paired runs used the same application build. The exact interface between the runner and Java is SDD work.

## 7. Diagrams

| File | SHA-256 |
|---|---|
| Figure 4.1 v1.4.0, `architecture/diagrams/academic/Figure_4.1_System_Architecture.png` | `de76706bab92e2671818f3175968296c9767eebc6860a9c1b9302cf590fd86c4` |
| Figure 4.1 v1.4.0, draw.io source | `b10fc265abe922902e1c1cbcc6e984687a7a7a74523120b5032977176dd7744e` |
| Detailed views v1.2.0, draw.io source | `ff110a1b771d39ec99483b7d3eb9d2f697125aad73539c90101341fbe88b124d` |

Differences of Figure 4.1 from v1.2.4: Spring Boot REST; Speech-to-Text service (Python); arrows from the Analytics Orchestrator and the Safe SQL Gateway to the Metadata Registry; arrows from the Schema Design Orchestrator and Live DB Admin to the Local AI Services; the audit-event path through the Transactional Outbox and the Outbox Relay; fuller labels for PostgreSQL and the Report Archive; Operational Support without a layer number. All connections were already in the edge catalogue.

Checks and accepted observations are in [architecture/QA_AND_VALIDATION.md](architecture/QA_AND_VALIDATION.md), section 9.

## 8. Effect on the database

Checked on 31 December 2026 against database design v0.7 (CQP-36, 16 December 2026). v0.7 is a proposed design. Its files are not in this repository, and its independent human review and final acceptance are still open.

- The architecture and the change to Java add, remove or rename **no table**. PostgreSQL and MongoDB stay.
- The four changes that the class diagram asked for (`diagrams/class/CQP-36_DB_Alignment_from_CQP-35.pdf`) are already in v0.7.
- The PostgreSQL tests of the package were run again in a temporary offline container and gave the same totals, with no failure. This used PostgreSQL 16.9; the design targets PostgreSQL 18. MongoDB was checked statically only. This tests the design, not an implementation.

Small additions requested from CQP-36 for the 60% (proposed, not approved by this record):

| Addition | Why |
|---|---|
| `iam.accounts.must_change_password` | One-time password of a new account |
| `iam.step_up_grants` | A step-up that works once for five minutes |
| `request_id` and `job_id` in conversation messages | Link a message to its stored result |
| `rows_loaded` and `rows_rejected` in `governance.load_batches` | Row counts of a load |
| `units_sold` metric and a view with the quantity | Named in SPECIFICATION.md, missing in v0.7 |

**Open problem.** Cost, gross profit, margin, stock value and turnover stay hidden until the disclosure check of the design passes. On random test data of about 200,000 sales lines and 400 products, the check had not finished after 282 seconds and was stopped. Proposal: a Java operator command after each load, for store-month and company-month only. The Team Leader and the owner of CQP-36 decide.

## 9. Updated documents and marked blocks

The Python backend wording was updated in `SPECIFICATION.md`, `ARCHITECTURE.md`, `SECURITY_AND_NFR_VERIFICATION.md`, `EVALUATION_PLAN.md`, `DATASET_STRATEGY.md`, `RESEARCH_EVALUATION_PROTOCOL.md`, `diagrams/SEQUENCE_DIAGRAM_GUIDE.md`, the files of `architecture/`, and the root `README.md`. The location of the code (D-53.7) was updated in `CONTRIBUTING.md` and `PROJECT_STATUS.md`. The D-43 text stays in its own record, and its replaced rows are marked in SPECIFICATION.md section 17.

| Block | Before | After |
|---|---|---|
| SPECIFICATION | `685422ea03f81b9f9c0b84014d2fbfabe6f6b7ce1b97e81234e9df6e79aafc43` | `0056c7dc760cc72712d547344113eff2dd5487a6145b0ca45b71a32d46945f32` |
| ARCHITECTURE Part A | `11202a6a66067c17558d9d90b6ee1b8fb661db0664a62b9d944296ced10dc3bd` | `4624699d530ca7d763f014ecfad6a244cf732545adb14fbc40beaed4557d216d` |
| ARCHITECTURE Part B | `390658ff433a62595f03fcbfa637af9d3459eb99c5fd04ef47649a737fbc3dae` | `dca49c63ddd3400a5b25dfb40d592f0a6fa4a545b32836703fc930546cbcf5a0` |
| DATASET_STRATEGY | `0fc73feba43439b509fd24b392fd99c0ba5240b546aafece7627f7be4eb0ce78` | `dccdb7baf3d2e1ada75bc9a0384f4013cc13f4daaf4e5129258ed774ce1b42ec` |

The source hashes do not change.

## 10. Earlier versions of this proposal

The earlier versions are kept. When they differ from this record, this record applies.

| Earlier version | Where it is kept | Effect of this record |
|---|---|---|
| Figure-only proposal, 31 Dec 2026 | Team Leader's working copy, SHA-256 `ffc958041fe51774188e01cc120493f00cc6804e8e516e87e592aba82f995b0e` | Replaced. Its audit-event path is part of Figure 4.1 v1.4.0 |
| First version of this record, 31 Dec 2026 | Pull request 20, commit `409e8b8b09`, SHA-256 `0836948c39f5d675908d82105c46b004d80f51962a88b45c00e4136faaf5e39f` | Extended here |
| `Figure_4.1_Java_PROPOSAL.pdf` | Pull request 20, commit `409e8b8b09`, SHA-256 `c817c606f9b1191be4a2459650181e0127fea4180bcb7f28abe42a2b778897cc` | Removed from the folder. Figure 4.1 v1.4.0 has the same content |
| Java proposal, revision 2, 31 Dec 2026 | Team Leader's working copy, SHA-256 `a225deddfde9f79cbd3f4572c1c0ac24595e6319dc2c9be8e659fd562942e89f` | Replaced |
| Java proposal, revision 3, 31 Dec 2026 | Team Leader's working copy, SHA-256 `19bf54e85d74d6bcf9a0f37d7bd23c8a839e54859685b534e53a293a3f57ae2c` | Combined with this record |

## 11. Open points

- The database additions marked "proposed" in section 8.
- The way the application authenticates to the speech service.
- The method for the disclosure check (section 8), before the approved views are built.
- Independent review and final acceptance of database design v0.7.
- License, size and hardware needs of the three speech models have to be checked on their official pages before the trial.
- The sentence in SPECIFICATION.md section 17.3 that says Schema Design "stays typed-only". It disagrees with D-49 and is corrected separately.
- The class diagram (CQP-35) still names Whisper. Its owner updates it.
- A print of Figure 4.1 on paper and an independent human review. The checks so far were run by an AI tool.
