# 4.1.1 Composition Viewpoint (draft v1.4.0 for independent review)

*ClearQuery: Ambiguity-Aware Voice-to-SQL in Egyptian Arabic*

> Status: draft SDD section. It describes the **planned target design**; it does not report implementation, deployment, measurement or test results. The main figure is Figure 4.1 (`ClearQuery_System_Architecture_Academic_v1.4.0.drawio`). Details are in the ten engineering reference diagrams of `ClearQuery_Architecture_v1.2.0.drawio` ("page NN" below), which are not reproduced here.

## Architecture pattern

ClearQuery is planned with a **Layered Architecture with Modular Design**. One Spring Boot application, written in Java, contains the REST layer, Auth and Workspace, and the eight application modules of layer 3. These are separate logical modules that communicate through typed in-process interfaces. Layers 2 and 3 of Figure 4.1 are therefore two layers of the same process, not separate services. The Isolated Admin Worker, the local AI services, the operational tools (Data Loader, Outbox Relay, backup, monitoring) and the research processes run as separate processes outside that application. The process sits behind a single web entry point and uses local AI services and two data stores. The figure has six parts: the presentation layer, the API and access control layer, the application layer, the infrastructure and data layer, operational support, and the isolated research environment. The last two are separate areas, and both run outside the Live request path.

## System decomposition

*Figure 4.1: ClearQuery System Architecture (composition viewpoint).*

| Layer | Components in Figure 4.1 |
|---|---|
| 1 Presentation | React web chat interface with three application modes: Ask Data (voice and text), AI Schema Design (voice and text, D-49) and Administration. The business workspaces are Sales, Inventory and HR. |
| 2 API and access control | Nginx (single entry point); Spring Boot REST and Auth and Workspace, both inside the Spring Boot application |
| 3 Application (functional modules) | Analytics Orchestrator, Schema Design Orchestrator, Approval Service, Metadata Registry, Safe SQL Gateway, Report Archive, Live DB Admin, Security Audit |
| 4 Infrastructure and data | Local AI Services (the Speech-to-Text service in Python and the Qwen3 model on Ollama), PostgreSQL with the Transactional Outbox, MongoDB, Isolated Admin Worker |
| Operational support | Data Loader, Outbox Relay, and backup and monitoring tools |
| Isolated research environment | Evaluation Runner with immutable research snapshots |

**Mapping to the canonical modules.** The figure uses readable names. The eleven canonical modules (SPECIFICATION.md §17.1) are all present, and no other business module is added:

| Figure name | Canonical module |
|---|---|
| Auth and Workspace | C01 `auth_workspace` |
| Metadata Registry | C02 `metadata_registry` |
| Analytics Orchestrator | C03 `analytics_orchestrator` |
| Schema Design Orchestrator | C04 `schema_design_orchestrator` |
| Approval Service | C05 `approval_service` |
| Report Archive | C06 `report_archive` |
| Live DB Admin | C07 `live_db_admin` |
| Security Audit | C08 `security_audit` |
| Data Loader | C09 `data_loader` (separate operator entrypoint) |
| Safe SQL Gateway | C10 `safe_sql_gateway` |
| Evaluation Runner | C11 `evaluation_runner` (separate research entrypoint) |

Nginx, the REST layer (part of the Spring Boot application), the local AI services, the Isolated Admin Worker, the data stores, the Transactional Outbox, the Outbox Relay, the backup and monitoring tools and the research snapshots are supporting infrastructure, not business modules.

## Subsystem responsibilities

- **Presentation.** The web UI offers three application modes (Ask Data, AI Schema Design and Administration). It collects questions, design briefs and administrative actions and shows results. It is not a security boundary: every decision is made on the server.
- **API and access control.** Nginx is the only externally reachable entry point. The Spring Boot application exposes the REST API. Auth and Workspace authenticates the user and checks the role (User, Designer, Admin) and the workspace (Sales, Inventory, HR) **before** a request is routed to any module and before any speech or model call.
- **Analytics Orchestrator.** This module carries the project's main contribution. It turns a confirmed Egyptian-Arabic question into a Business Intent Representation (BIR), detects ambiguity, and decides to Answer, Clarify or Abstain. Only an Answer leads to SQL. Clarify and Abstain execute nothing.
- **Safe SQL Gateway.** Checks the generated SQL (a single SELECT over approved views, current authorization) and runs it read-only with time and row limits.
- **Schema Design Orchestrator, Approval Service and Metadata Registry.** A typed or spoken brief (D-49; confirmed transcript) becomes a validated design proposal. The Admin reviews an exact version. Approval records the decision; publication is a separate, explicit, metadata-only step into the Metadata Registry. Nothing here creates database structures.
- **Live DB Admin and Isolated Admin Worker.** Admin-only interactive live changes (DDL and DML) to the synthetic demonstration database. The module turns a structured proposal into a checked, previewed and confirmed operation. The separate worker process is the only path that executes such interactive administrative changes. It is not the only writer: the application writes its own control-plane records (for example jobs, design versions, approvals and catalog metadata), and the operator-controlled Data Loader imports synthetic data through its own authorized path.
- **Report Archive.** Stores history and saved reports.
- **Security Audit.** Produces minimized audit events and gives authorized, read-only access to the audit record. Events are first stored durably in PostgreSQL (an independent audit ingress and a transactional outbox). A separate Outbox Relay then delivers them to the MongoDB audit collection. Security Audit itself only reads MongoDB.
- **Infrastructure and data.** PostgreSQL holds the synthetic Sales, Inventory and HR data, the approved views and the control-plane records. MongoDB holds documents, saved reports and the audit collection, which the Outbox Relay fills. The local AI services run as separate processes without database access. The Speech-to-Text service is written in Python, and the application calls it over internal HTTP. Its model will be selected by comparing three candidates on development data.
- **Operational support.** The Data Loader imports synthetic data under operator control. The Outbox Relay is a separate background process that delivers committed audit events to MongoDB; it retries the delivery only and never repeats the database change. Backup and monitoring tools support operations.
- **Isolated research environment.** The Evaluation Runner works only on immutable research snapshots and has no access to the Live system.

## Essential component collaboration

Figure 4.1 shows only these permitted relationships. Two arrows use a logical group boundary: the presentation layer → Nginx, and Auth and Workspace → the application layer (authorization before routing). Every arrow into the infrastructure and data layer starts at a named component, so the figure does not imply general database access by a layer.

1. Presentation → Nginx → Spring Boot REST → Auth and Workspace. Only authorized requests reach the application modules.
2. Analytics Orchestrator, Schema Design Orchestrator and Live DB Admin → Local AI Services, for speech recognition and language-model proposals. Model output is always treated as an untrusted proposal.
3. Analytics Orchestrator → Safe SQL Gateway (Answer decisions only) → PostgreSQL (read-only). Both modules also read the approved catalog from the Metadata Registry.
4. Schema Design Orchestrator → Approval Service (validated version) → Metadata Registry (publication of metadata only).
5. Live DB Admin → Isolated Admin Worker (confirmed Admin DDL/DML) → PostgreSQL. This is the only path for interactive administrative changes to the Live database. Control-plane writes by the application and the Data Loader import are separate, authorized paths.
6. Report Archive → MongoDB (saved reports). Security Audit → MongoDB is labelled "audit read-only": it reads the audit collection. For a live change, Figure 4.1 shows the event path: the change and its audit event are written to PostgreSQL in one transaction, and after the commit the Outbox Relay delivers the event to MongoDB. The arrow from the Transactional Outbox to the relay shows the event flow; the relay opens the connection itself by polling (E48). The independent audit ingress for other events is shown on page 10.
7. Data Loader → PostgreSQL (synthetic import). Evaluation Runner → research snapshots only.

An optional external language-model provider (Gemini) can be enabled for comparison, but it is disabled by default and is not drawn in the figure (see pages 01 and 08).

## Design rationale

- **Why a layered, modular design in one application.** The planned system is built by a small student team and runs as a local demonstration on one machine. A single process with strict module boundaries keeps deployment, debugging and data consistency simple. For an administrative change, one PostgreSQL transaction atomically contains the business mutation, its operation receipt and the outbox event. Delivery of the audit event to MongoDB happens after commit, through the Outbox Relay. It is not part of that transaction, and no distributed transaction across PostgreSQL and MongoDB is used. The modules still have explicit interfaces, so they could be separated later if that ever became necessary.
- **Why not microservices.** At this scale, microservices would add network calls, distributed transactions, service discovery and extra operational work without a matching benefit. The current requirements do not need independent scaling or independent deployment of the modules. The process separations in the design exist for security and operations, not for scaling: the local AI services, the Isolated Admin Worker and the research environment run separately so that model output and research work can never reach the Live database directly, and the operational tools run under their own identities.
- **Security by construction.** Authorization comes before any routing. Analytics is read-only through one gateway. Interactive administrative live changes go only through one isolated worker. Research cannot reach the Live system. These distinctions follow from the read-only and Admin governance rules in ARCHITECTURE.md.
- **Arabic-anchored ambiguity handling.** BIR and the Answer / Clarify / Abstain decision sit inside the Analytics Orchestrator, before any SQL. This keeps the research contribution in one place where it can be evaluated.

## Where the details are

| Concern | Engineering reference (`ClearQuery_Architecture_v1.2.0.drawio`) |
|---|---|
| Full system and module interfaces | pages 01, 02 |
| Ask Data pipeline (BIR, Answer / Clarify / Abstain, SQL gate) | page 03 |
| Schema design, review and publication | page 04 |
| Live Database Management and the isolated worker | page 05 |
| Storage and governance | page 06 |
| Trust boundaries and prohibited paths | page 07 |
| Deployment topology | page 08 |
| Research evaluation | page 09 |
| Audit, backup and recovery | page 10 |

## Limitations

This viewpoint fixes the logical decomposition only. Wire formats, physical schemas, grants, certificates and capacity are open contracts. None of the planned verification checks has been executed. Version 1.4.0 opened without repair prompts in the free draw.io web editor (see ../../QA_AND_VALIDATION.md section 9). This was an AI-assisted session, not an independent human review, which is still pending.
