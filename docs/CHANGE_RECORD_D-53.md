# Change Record D-53: Java backend and the 60% implementation decisions

## 1. Status and authorization

| Field | Value |
|---|---|
| Decision | D-53 |
| Date | 31 December 2026 |
| Status | **PROPOSED.** It takes effect when the Project Team Leader (`Amr-Heibaa`) approves and authorizes the merge of its pull request |
| Decided by | Sayed Abdo (`sayeddabdou`), who asked for it to be recorded here |
| Team Leader's position | The Team Leader sent the corrected Figure 4.1 and suggested most of the Java libraries below. Formal approval is not recorded yet |
| Supervisor or TA | To be told about the change of stack. No notice or reply is recorded yet |
| Baseline | `81a7871` (branch of pull request 19, D-52, not merged yet) |

This record changes design selections only. Nothing here is implemented, installed, tested or measured.

## 2. Decisions

| ID | Decision | Replaces |
|---|---|---|
| D-53.1 | The backend is **Java 21 with Spring Boot**: one application, with layers and modules, not microservices. The Isolated Admin Worker, Outbox Relay, Data Loader and synthetic data generator are also Java | D-43 Q09.1 (Python, FastAPI) and the wording "one FastAPI application" in D-48 and D-52 |
| D-53.2 | **Python is used only for** the speech-to-text service and the offline evaluation tools. The speech service is a separate FastAPI service, called over HTTP, with no database access | D-43 Q09.1 |
| D-53.3 | Database access: **Spring JDBC** for the Safe SQL Gateway, **Spring Data JPA** for ordinary application tables, Spring Data MongoDB for documents, Flyway for migrations | D-43 Q09.4 |
| D-53.4 | The speech model is chosen by a local trial of **Whisper Large-v3, Cohere Transcribe Arabic and Jais-ASR**. The choice uses development recordings only. People who record for the trial do not record the held-out test | D-43 Q09.6 (Whisper Large-v3 fixed in advance) |
| D-53.5 | Dependency rules for the 4 layers (section 4) | Adds detail to D-52 |
| D-53.6 | SQL that the gateway refuses is not sent back to the model for another try. The request becomes a guided Abstain | Confirms SPECIFICATION.md §8.1 step 10 |
| D-53.7 | The code lives in a **new, separate repository that holds code only**. This repository stays the home of the documents | Answers the open question in CONTRIBUTING.md about where code lives; needs the owner's confirmation |
| D-53.8 | Order of work for the 60% implementation (section 5) | Order only; no requirement is removed |

**Why Java.** The team knows Java better than Python, and every member has to be able to explain their own code. Speech recognition stays in Python because its libraries are there.

## 3. Library replacements

| D-43 selection | Now |
|---|---|
| Pydantic v2 | Jackson and Java records, with Jakarta Bean Validation |
| SQLAlchemy 2.x, Psycopg 3 | Spring Data JPA and Spring JDBC |
| Alembic | Flyway |
| PyMongo Async | Spring Data MongoDB |
| SQLGlot | JSqlParser. It only parses. The allowlist of tables and columns and the BIR check are our own code, and they have priority |
| Pytest, HTTPX (backend) | JUnit 5, MockMvc, Testcontainers, ArchUnit |
| Ruff, mypy (backend) | Checkstyle, SpotBugs |
| structlog | Logback with Micrometer |
| Python data generator | Java with Datafaker |

Not changed: React, TypeScript and Vite; PostgreSQL; MongoDB Community Edition; Qwen3 8B on Ollama as the default model; Argon2id and JWT; Docker Compose and Nginx; Apache ECharts and React Flow; Vitest and Playwright; Pandas, NumPy, scikit-learn, JiWER and Jupyter for evaluation; Pytest for the speech service.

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

All of these stay mandatory parts of the full V3.1 scope. In the 60%, the Outbox Relay runs as a scheduled job inside the Spring Boot application. The approved design, where it runs as a separate process, stays the target.

## 6. Figure 4.1

`architecture/diagrams/academic/Figure_4.1_Java_PROPOSAL.pdf` was prepared by the Team Leader. SHA-256: `c817c606f9b1191be4a2459650181e0127fea4180bcb7f28abe42a2b778897cc`.

Differences from v1.2.4 that belong to this record: Spring Boot REST; Speech-to-Text service (Python); arrows from the Analytics Orchestrator and the Safe SQL Gateway to the Metadata Registry; arrows from the Schema Design Orchestrator and Live DB Admin to the Local AI Services; fuller labels for PostgreSQL and the Report Archive; Operational Support without a layer number. It does not replace v1.2.4 until this decision is approved. Its editable source is not in this repository yet.

## 7. Effect on the database

Checked on 31 December 2026 against database design v0.7 (CQP-36, 16 December 2026). v0.7 is a proposed design. Its files are not in this repository, and its independent human review and final acceptance are still open.

- The architecture and the change to Java add, remove or rename **no table**. PostgreSQL and MongoDB stay.
- The four changes that the class diagram asked for (`diagrams/class/CQP-36_DB_Alignment_from_CQP-35.pdf`) are already in v0.7.
- The PostgreSQL tests of the package were run again in a temporary offline container and gave the same totals, with no failure. This used PostgreSQL 16.9; the design targets PostgreSQL 18. MongoDB was checked statically only. This tests the design, not an implementation.

Small additions requested from CQP-36 for the 60%:

| Addition | Why |
|---|---|
| `iam.accounts.must_change_password` | One-time password of a new account |
| `iam.step_up_grants` | A step-up that works once for five minutes |
| `request_id` and `job_id` in conversation messages | Link a message to its stored result |
| `rows_loaded` and `rows_rejected` in `governance.load_batches` | Row counts of a load |
| `units_sold` metric and a view with the quantity | Named in SPECIFICATION.md, missing in v0.7 |

**Open problem.** Cost, gross profit, margin, stock value and turnover stay hidden until the disclosure check of the design passes. On random test data of about 200,000 sales lines and 400 products, the check had not finished after 282 seconds and was stopped. Proposal: a Java operator command after each load, for store-month and company-month only. The Team Leader and the owner of CQP-36 decide.

## 8. Documents to update after approval

No marked block was edited, so these places still describe the Python backend. Until they are updated, this record is the newer source once it is approved.

| File | What |
|---|---|
| `docs/SPECIFICATION.md` | §10, §13.2 (Q11.10, NFR.2, NFR.5, NFR.6), §17 (Q09.1, Q09.4–Q09.6, Q09.10, Q09.12), §17.1, §17.3 (AD-02, AD-10), §17.4 (CI-03, SB-01, SB-02) |
| `docs/ARCHITECTURE.md` | Part A and the D-43, D-48 and D-52 notes |
| `docs/SECURITY_AND_NFR_VERIFICATION.md`, `docs/EVALUATION_PLAN.md` | Tool names |
| `docs/architecture/` | Component catalogue, interface contracts, security architecture, access policy, traceability, Chapter 4.1.1 and both diagram sets |
| `docs/diagrams/SEQUENCE_DIAGRAM_GUIDE.md`, `README.md` | "FastAPI" wording |
| `CONTRIBUTING.md` | Where the code lives (D-53.7) |

## 9. Open points

- Approval by the Project Team Leader, including the separate code repository (D-53.7) and the Java data generator. The Team Leader had suggested Python for the generator.
- Message to the supervisor or the TA about the new stack.
- The method for the disclosure check (section 7), before the approved views are built.
- Independent review and final acceptance of database design v0.7.
- License, size and hardware needs of the three speech models have to be checked on their official pages before the trial.
