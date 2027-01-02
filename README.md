# ClearQuery: Ambiguity-Aware Voice-to-SQL in Egyptian Arabic

**Misr International University (MIU) · Software Engineering graduation project · V3.1 team-approved planning baseline**

| Item | Status (3 December 2026) |
|---|---|
| Official title: *ClearQuery: Ambiguity-Aware Voice-to-SQL in Egyptian Arabic* | **TA approved** (D-33, recorded 24 Oct 2026; replaces *Voice-to-SQL in Egyptian Arabic*, D-29) |
| Abstract | **Student-confirmed final** |
| Six registration form fields | **Finalized** |
| University registration form | **SUBMITTED** (25 Oct 2026) **and ACCEPTED** (Project Team Leader) |
| Expanded-scope academic approval / Q12 | **TA and supervising-professor approval confirmed by the Project Team Leader (D-47).** Separate committee resolution or formal documentary evidence is not established; no approval date or primary artifact was supplied. Registration acceptance and the passed Proposal Discussion are tracked separately; the D-40–D-47 additions are not individually committee-approved |
| Implementation | **10% PoC submitted; completed full system not independently verified.** D-43, changed by D-53, selects the full-system stack and does not establish the historical PoC stack. The January 60% version is being built in the separate private code repository `sayeddabdou/Clear-Query-Grad`; its first skeleton was uploaded on 1 Jan 2027, with sample parts in place of most features |
| Full-system datasets and recordings | Completed artifacts have **not been independently verified**; planned targets remain in the canonical documents |
| Evaluation | Completed project evaluation results have **not been independently verified** |
| Proposal phase (Sprint 0, Jira `CQP`) | **COMPLETED**: Proposal Document, 15-slide Presentation and 10% PoC submitted; Proposal Discussion passed ([docs/SPRINT_0.md](docs/SPRINT_0.md), history) |
| Current phase | **SRS & SDD, in progress** on the D-42–D-54 baseline, with the January 60% version in parallel (Jira epic `CQP-40`) |

Details and approvals: [PROJECT_STATUS.md](PROJECT_STATUS.md).

## Start here

**New team member or AI agent? Read [docs/TEAM_START_HERE.md](docs/TEAM_START_HERE.md) first.**

- **Current phase:** SRS & SDD: prepare, review and finalize the SRS & SDD from the canonical specification through D-54 ([docs/SPECIFICATION.md](docs/SPECIFICATION.md)).
- **January 60% version (in parallel):** the tasks are in Jira, epic `CQP-40`. The code goes only to the separate private repository `sayeddabdou/Clear-Query-Grad`; all documents and decisions stay here.
- **Proposal phase deliverables (completed):** (1) the Proposal Document, an IEEE-style Systematic Literature Review with RQ1–RQ5 and a Proposed Solution ([docs/proposal/](docs/proposal/README.md)); (2) a mandatory **15-slide English** presentation ([docs/presentation/](docs/presentation/README.md)); (3) a minimal working **10% implementation / Proof of Concept** ([docs/poc/POC_KICKOFF.md](docs/poc/POC_KICKOFF.md)). All three were submitted and the Proposal Discussion was passed; these pages are kept as the record of that phase.
- **Proposal-phase tasks (history):** the private Jira project `CQP`, Workstream `CQP-1`. Each issue names the part of the university template it produces and gives the steps and when it is done; no issue contains a ready-made AI prompt. Task map and owners: [docs/SPRINT_0.md](docs/SPRINT_0.md).
- **Workflow:** feature branch → draft pull request → independent human review → merge only with the owner's explicit authorization ([CONTRIBUTING.md](CONTRIBUTING.md)).

> This **public** repository (public since 24 Oct 2026, D-36) currently holds **planning documentation only**: the approved V3.1 specification, architecture, dataset strategy, evaluation plan, final registration-form text and the approved system-overview diagram. It contains no source code, no data, no recordings and no results. Nothing described here should be read as implemented, collected, measured or committee-approved.
>
> **Public-repository notice:** everything committed here, including commit metadata, is visible to anyone. Private material (university template, Drive and Overleaf links, paper PDFs, recordings, credentials, e-mail addresses, Jira account IDs) never goes into this repository ([docs/TEAM_START_HERE.md §6](docs/TEAM_START_HERE.md#6-where-things-go-public-vs-private)).

## Abstract

The final, student-approved Abstract (213 words; TA-approved revised short Abstract, as reported by the student). It is reproduced **verbatim** and must not be rewritten, shortened, expanded or translated.

<!-- BEGIN VERBATIM ABSTRACT source="Form Field 2" sha256="00a3a29930ee0382c511fd59cb7df89b76ecb5e13dabe75386546ed9ab80bba0" (hash of the text without its final newline) -->
Managers in small and medium-sized organizations often need quick answers from business databases but depend on technical staff to write SQL queries. However, ambiguous Egyptian-Arabic business questions can cause silent semantic errors, where a technically valid SQL query returns a business answer that does not match the user’s intended meaning.

This project proposes an AI Central Hub for one synthetic demonstration company with three functional, separately authorized workspaces: Sales, Inventory and Human Resources. Users will ask typed or spoken Egyptian-Arabic questions; the system will convert each question into a structured Business Intent Representation grounded in an approved departmental catalog, detect material ambiguity or missing data, and select one of three decisions (Answer, Clarify or Abstain) before generating guarded, read-only SQL whose results come directly from the database.

A second mode will help developers turn incomplete application requirements into proposed relational schemas with explicit assumptions and open questions for human Admin review; approval will not execute database changes.

The primary evaluation will compare this ambiguity-aware approach with a strong, clarification-enabled LLM baseline under matched data and context, measuring business-answer accuracy, silent errors, clarification quality and risk–coverage trade-offs for voice and text questions. Verification will test SQL safety, cross-department access control and the review workflow, while schema proposals will be assessed separately by independent reviewers.
<!-- END VERBATIM ABSTRACT -->

## High-Level System Overview

![V3.1 High-Level System Overview (v6)](assets/System-Overview-3840x2160-v6.png)

*v6, approved by the project team (22 Oct 2026) and the academic supervisor (recorded 23 Oct 2026). Not a university committee approval of the expanded scope. The image is kept byte-identical and must not be redesigned or replaced.*

## V3.1 scope in brief

One **AI Central Hub** for a single, explicitly **synthetic** demonstration company, with two complementary modes. The authoritative wording is Form Field 3 in [docs/REGISTRATION_FORM_FIELDS.md](docs/REGISTRATION_FORM_FIELDS.md) and [docs/SPECIFICATION.md](docs/SPECIFICATION.md) §5.

**Mandatory MVP (planned):**

- **Three functional, separately authorized workspaces: Sales, Inventory and HR.** They share one analytics engine but use department-specific schemas, approved metric catalogs and permissions.
  - **Sales** is the primary research domain (P2-vs-P4 study).
  - **Inventory** covers stock levels, stock movements and reorder thresholds, and hosts the integrated Schema Design → Admin → operator provisioning → analytics scenario.
  - **HR** covers headcount and leave analytics on **invented records only**, with typed and spoken questions and cross-department access denial. It is not an HR management or payroll system.
- **Egyptian-Arabic voice and text questions** with an editable, user-confirmed speech transcript.
- **Ambiguity-aware selective answering:** Business Intent Representation (BIR) grounded in the approved catalog, ambiguity detection on the **original Arabic**, and a deterministic **Answer / Clarify / Abstain** decision with at most one clarification turn, all **before any SQL**.
- **English-to-SQL pipeline (TA-clarified):** an ambiguity-preserving Arabic-to-English translation (derived and audited, never authoritative) feeds English question-to-SQL generation, which runs **only after an Answer decision**.
- **Safe, read-only SQL:** a single SELECT over authorized views, AST/allowlist checks, server-side department authorization, BIR↔SQL consistency checks and a least-privilege read-only database role. Clarify and Abstain execute no SQL. Numbers come from PostgreSQL, not from the model.
- **AI Schema Design with Admin approval:** a developer submits incomplete requirements and receives proposed tables, attributes, keys, relationships, assumptions and open questions. An Admin approves, revises or rejects versioned drafts. **Approval publishes metadata only and never executes DDL**; any database setup is a separate, operator-controlled step in an isolated demo environment.
- **Admin Live Database Management (D-40, D-41):** a separate Admin-only mode. The Admin sees how the live demo-company database is built (tables, relations, ERD) and its records, describes a structural change or a record change (insert, update, delete), and the AI proposes it with a before/after diff or a record-level preview and the exact SQL; it runs only after the Admin confirms, with a backup first and a second confirmation for destructive changes. Ask Data stays read-only for everyone, including the Admin.
- **Suggested clarification, guided abstention and refinement (D-40):** an ambiguous request gets a suggested completed question to confirm or correct; an Abstain never ends the conversation, it explains what is missing and offers a suggestion or a question; a delivered answer can be refined (for example, net sales instead of revenue) without starting over.
- **Chat hub and personal archive (D-40, D-42):** a chat-style interface where each user keeps his conversations and saves the reports he wants, with versions, retrieval and a sidebar. Reusable report templates are deferred beyond the MVP.
- **Hybrid storage (D-40, D-43):** PostgreSQL for department business data; MongoDB Community Edition for control-plane documents.
- Authentication, server-side department authorization and audit logging, with three authorization levels (D-40): **User** (chat and own reports), **Designer** (plus Schema Design; proposes, never approves, publishes or runs live changes) and **Admin** (everything, including direct design editing and Live Database Management of structure and records).
- **Approved technical baseline (D-43, changed by D-53; not implementation evidence):** Java/Spring Boot backend, with Python only for the Speech-to-Text service and the evaluation tools; React/TypeScript/Vite frontend; PostgreSQL and MongoDB Community Edition; the approved AI, visualization, test, API and local Docker Compose selections in [SPECIFICATION.md §17](docs/SPECIFICATION.md#17-approved-technical-implementation-baseline--selected-not-implemented-d-43). Final evaluation LLM version and detailed SDD decisions remain open.

**Excluded from the MVP:** complete ERP, HR or payroll systems; automatic production DDL; autonomous application generation; real personal data; multi-company deployment; live ERP/POS connectors; training or fine-tuning foundation models.

## Analytics pipeline (normative order: SPECIFICATION.md §8.1)

**Egyptian-Arabic Voice → Arabic Text → English Text → English-to-SQL, with Arabic-anchored ambiguity checking:** the confirmed Arabic text stays authoritative for intent, ambiguity detection and the Answer / Clarify / Abstain decision; the English text is a derived, ambiguity-preserving translation used for SQL generation only after an Answer decision.

```text
Egyptian-Arabic voice or text
  -> authorization gate (server; DENY before any model call)
  -> speech-to-text -> editable, user-confirmed Arabic transcript (q_ar, authoritative)
  -> BIR + ambiguity detection on q_ar with the workspace's approved catalog
  -> deterministic decision: Answer | Clarify (max 1 turn, no SQL) | Abstain (no SQL)
       (in parallel: q_ar -> ambiguity-preserving Arabic-to-English translation q_en -> audit only)
  -> Answer only: English question-to-SQL from q_en + resolved BIR (BIR wins on conflict)
  -> guards: AST, allowlist, department authorization, BIR<->SQL consistency
  -> read-only execution -> result, chart, interpretation and SQL trace
```

## Repository map

| Path | Contents |
|---|---|
| [docs/TEAM_START_HERE.md](docs/TEAM_START_HERE.md) | **Onboarding:** reading order, where each member starts, task loop, public vs private, rules for using AI tools |
| [docs/SPRINT_0.md](docs/SPRINT_0.md) | **Sprint 0 index (Proposal phase, completed; history):** three deliverables, milestones, Jira `CQP` task map, owners, dependencies and gates |
| [PROJECT_STATUS.md](PROJECT_STATUS.md) | Current status, approvals and their limits, open decisions, next steps |
| [PROJECT_EVOLUTION.md](PROJECT_EVOLUTION.md) | How the project evolved from the original concept through V2 and V3 to V3.1, with the decision index |
| [AGENTS.md](AGENTS.md) | Rules for AI agents and contributors (read before changing anything) |
| [CLAUDE.md](CLAUDE.md) | Claude Code entry point (imports AGENTS.md) |
| [CONTRIBUTING.md](CONTRIBUTING.md) | Team workflow: feature branch → pull request → human code review → merge; rules for AI coding agents |
| [.github/pull_request_template.md](.github/pull_request_template.md) | Pull request checklist: scope, testing, documentation, security and data, AI assistance disclosure |
| [docs/README.md](docs/README.md) | Documentation index, provenance (SHA-256) and package path map |
| [docs/CHANGE_RECORD_D-31.md](docs/CHANGE_RECORD_D-31.md) | D-31 repository corrections, every edit with before/after text |
| [docs/CHANGE_RECORD_D-32.md](docs/CHANGE_RECORD_D-32.md) | D-32 private GitHub repository creation and its verification |
| [docs/CHANGE_RECORD_D-33.md](docs/CHANGE_RECORD_D-33.md) | D-33 TA-approved official title update, every edit with before/after text |
| [docs/CHANGE_RECORD_D-34.md](docs/CHANGE_RECORD_D-34.md) | D-34 current GitHub collaborator status (active vs pending) |
| [docs/CHANGE_RECORD_D-35.md](docs/CHANGE_RECORD_D-35.md) | D-35 branch protection on `main` (configured, API-verified, enforcement not yet tested) and team workflow |
| [docs/CHANGE_RECORD_D-36.md](docs/CHANGE_RECORD_D-36.md) | D-36 repository visibility changed from private to public: audit, API evidence, protection after the change, remaining risks |
| [docs/CHANGE_RECORD_D-37.md](docs/CHANGE_RECORD_D-37.md) | D-37 registration-form submission confirmed; proposal Sprint 0 planning in the old Jira `SCRUM` project (superseded by D-38) and `docs/proposal/` |
| [docs/CHANGE_RECORD_D-38.md](docs/CHANGE_RECORD_D-38.md) | D-38 repository aligned with the current Jira `CQP` Sprint 0 and the three Proposal Discussion deliverables; team onboarding |
| [docs/CHANGE_RECORD_D-39.md](docs/CHANGE_RECORD_D-39.md) | D-39 Jira `CQP` tasks aligned with the university template, AI prompts removed from Jira, repository guides aligned |
| [docs/CHANGE_RECORD_D-42.md](docs/CHANGE_RECORD_D-42.md) | D-42 scope freeze: Q06, Q07, Q14, Q18 and Q19 resolved; requirement IDs preserved |
| [docs/CHANGE_RECORD_D-43.md](docs/CHANGE_RECORD_D-43.md) | D-43 approved technical selections Q09.1–Q09.13 and Q17; no implementation claim |
| [docs/proposal/](docs/proposal/README.md) | Deliverable 1, Proposal Document: requirements, research questions, document workflow, SLR protocol draft, optional gap-to-solution template, CSV templates |
| [docs/presentation/](docs/presentation/README.md) | Deliverable 2, Presentation: the 15 prescribed slides and their owners |
| [docs/poc/](docs/poc/POC_KICKOFF.md) | Deliverable 3, Proof of Concept: proposed scope, scenarios, component owners, draft interface contract (not implemented) |
| [docs/SPECIFICATION.md](docs/SPECIFICATION.md) | **Canonical V3.1 specification (source of truth)** |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Architecture, demonstration contract and read-only/Admin governance contract |
| [docs/DATASET_STRATEGY.md](docs/DATASET_STRATEGY.md) | Team-approved dataset strategy (DS-1–DS-8, DS-11) |
| [docs/EVALUATION_PLAN.md](docs/EVALUATION_PLAN.md) | Evaluation plan: tracks, metrics, fairness and leakage controls |
| [docs/RESEARCH_EVALUATION_PROTOCOL.md](docs/RESEARCH_EVALUATION_PROTOCOL.md) | D-46 research evaluation protocol refined by D-47: benchmark, experiments, metrics, statistics, targets, SSER classification, transcript privacy, held-out protection, ethics, reproducibility, traceability and planned verification (nothing collected or run) |
| [docs/CHANGE_RECORD_D-47.md](docs/CHANGE_RECORD_D-47.md) | D-47 detailed policy resolution and academic-scope approval provenance |
| [docs/CHANGE_RECORD_D-48.md](docs/CHANGE_RECORD_D-48.md) | D-48 architecture design baseline (AD-01–AD-16) and Zero Mandatory Paid Dependencies (CQP-37) |
| [docs/CHANGE_RECORD_D-49.md](docs/CHANGE_RECORD_D-49.md) | D-49 voice input everywhere, including Schema Design (supersedes the D-42 text-only boundary) |
| [docs/CHANGE_RECORD_D-50.md](docs/CHANGE_RECORD_D-50.md) | D-50 detailed architecture, interfaces and security design (CQP-37) |
| [docs/CHANGE_RECORD_D-52.md](docs/CHANGE_RECORD_D-52.md) | D-52 architecture name: Layered Architecture with Modular Design |
| [docs/CHANGE_RECORD_D-53.md](docs/CHANGE_RECORD_D-53.md) | D-53 Java backend, layer rules and the order of work for the January 60% version |
| [docs/CHANGE_RECORD_D-54.md](docs/CHANGE_RECORD_D-54.md) | D-54 correction of SPECIFICATION.md section 17.3 to match D-49 |
| [docs/REGISTRATION_FORM_FIELDS.md](docs/REGISTRATION_FORM_FIELDS.md) | Final text of the six registration-form fields (form submitted on 25 Oct 2026; text unchanged) |
| [assets/System-Overview-3840x2160-v6.png](assets/System-Overview-3840x2160-v6.png) | Approved high-level system overview (3840 × 2160) |

## Research positioning

The project does **not** claim novelty for Text-to-SQL, AI schema generation, semantic layers, natural-language interfaces or question clarification in general; competitors such as Wren AI, Databricks Genie, Power BI Copilot, Power Apps Copilot and dbdiagram AI already cover parts of this space. The claim under test is narrower: whether explicit, Arabic-anchored business-intent modeling with selective answering reduces silent business-semantic errors in Egyptian-Arabic voice and text questions, compared fairly against a strong clarification-enabled baseline (SPECIFICATION.md §3, §16).

## License, ownership and third-party data

- **No license is granted.** The repository is public (D-36), but no open-source or other separate license has been adopted, and public visibility is not a license. Licensing and ownership of the project materials are **undecided**. GitHub's Terms of Service give GitHub users limited permissions through the service, such as viewing the repository and forking it on GitHub. Those permissions come from GitHub's terms, not from the project; the project grants no additional right to use, copy, modify or redistribute these materials until the team decides.
- **Third-party datasets** (Spider, BIRD Mini-Dev, Gretel, AraSpider, Casablanca, UCI Online Retail II, Contoso and the research benchmarks named in the docs) are **referenced only**. None of them is included in or redistributed through this repository, and the project claims no ownership of them or redistribution rights over them. Each keeps its own license and terms (docs/DATASET_STRATEGY.md §11).
