# V3.1 Specification — ClearQuery: Ambiguity-Aware Voice-to-SQL in Egyptian Arabic

> **Repository note (updated 8 Dec 2026).** The block between the `BEGIN AMENDED DERIVATIVE` and `END AMENDED DERIVATIVE` markers is the **team-approved V3.1 specification**, the project's **canonical source of truth**.
>
> - **Source:** `02_CURRENT_SPECIFICATION/VOICE_TO_SQL_V3_1_TEAM_APPROVED_SPEC.md` in `MIU_VoiceToSQL_V3_1_FINAL_REGISTRATION_READY_2026-10-23.zip`. **Original source SHA-256:** `5116f13cfe3909dcb37cb95cef0301e203ab6fbe45541292c23e6030c1c82fc6` (kept for provenance).
> - **This is an amended derivative, not a byte-identical copy.** D-49 follows D-48 and records voice input everywhere: anything a user can type can also be spoken, at every level, including Schema Design and Live Database Management requests (§4, §5, §11.1, §11.6, FR-07, §18.1, Q06), superseding the D-42 text-only Schema Design boundary. D-48 follows D-47 and records the Project Team Leader's sixteen approved architecture decisions AD-01–AD-16 and the Zero Mandatory Paid Dependencies constraint (§17.3, cross-referenced in §14.6, §17, §22 and §27). D-47 follows D-46 and records the Project Team Leader's nine approved policy resolutions and academic-scope approval determination (§13.3 and §15.7). D-46 records Q08.1–Q08.12; D-45 records Q11.1–Q11.12, Q20.1–Q20.10 and NFR.1–NFR.7; D-44 records Q10.1–Q10.18. Earlier amendments and their provenance remain in the decision index and change records. **Derivative SHA-256:** `e2e514b210c8cffc5cc2e65f51a11a7429a4b9fcc72f436c7ee064238a26f5bd` (after D-48: `b708fbc590eaf08670b6898cc97030cc8a16fbcff153f2b9b52772f8f3cba73c`; after D-47: `402d34544cb3042f3d842cd61ece0b5b7cb0d255417b91ccc8a4102eea29623a`; after D-46: `b960eed93e1bc85193c80f2cd72f5cab4dbf87e8d05f71af828aa1d7268d3530`; after D-45: `399850fa83286a3e92e467caf28cd9738f3780af0a1d35f5f496fe41cba4f497`).
> - D-49 changes an input-modality boundary only. It does not change requirement IDs (FR-07 wording only), the Abstract, v6, the D-46 research protocol (its voice experiments stay Ask Data only), or any authorization check, validation, preview, approval or confirmation, and it is not evidence of implementation.
> - D-50 follows D-49 and records 23 Project Team Leader-approved (8 Dec 2026; recorded 9 Dec 2026) detailed architecture directions (CI-01–CI-08, IC-01–IC-09, SB-01–SB-06; §17.4) and the `docs/architecture/` design package. They refine the D-48 directions; they do not change scope, requirement IDs, the Abstract, the title or v6, and they are not evidence of implementation, deployment, physical database approval, grants, certificates, testing or measured results.
> - D-52 (30 Dec 2026, authorized by the Project Team Leader) sets the official architecture designation to **Layered Architecture with Modular Design**. It is a terminology and description refinement: no change to the 11 modules, their responsibilities or communication boundaries, the deployment topology, API contracts, database design, requirement IDs, the Abstract, the title or v6. Earlier records keep their original wording.
> - D-53 (1 Jan 2027, authorized by the Project Team Leader) changes the backend technology in §17 from Python/FastAPI to **Java/Spring Boot** and keeps Python only for the Speech-to-Text service and the evaluation tools. It also replaces the single Whisper choice with a local comparison of three speech models on Development data. It changes no requirement ID, module, trust zone, public API contract, database design, security rule, scope, the Abstract, the title or v6. It is a design selection, not evidence of implementation.
> - D-48 records approved architecture design directions and acceptance boundaries. It is not evidence of implementation, deployment, physical database approval, analytical-view publication or grants, provider activation, measured hardware adequacy, verification results or research results, and it does not change FR-01–FR-24, existing requirement IDs, the Abstract or v6.
> - D-46 records approved research design, planning counts and proposed targets; it does not establish any collected benchmark, recording, annotation, participant, ethics approval, experiment or result, and it does not change P2/P3/P4, S0/S1/S2, FR-01–FR-24, the Abstract or v6. It supersedes the DS-6/DS-7 split ratios, Sales decision distribution, security composition and voice allocation where §14.2 and §15.6 say so.
> - D-45 records approved requirements, architectural decisions and initial targets; it does not establish implemented, deployed, tested, measured or security-certified functionality, and it does not change FR-01–FR-24, the Abstract, v6 or the Q08 counts.
> - D-42 and D-43 do not change the frozen Abstract, datasets, approved v6 diagram, requirement IDs, research methodology or D-41 security boundaries. D-42 changes the named MVP/deferred boundaries and decision status; D-43 records approved design selections, not installed, implemented, tested or deployed functionality.
> - Status statements inside the block are dated 22–24 Oct 2026; the live status is [PROJECT_STATUS.md](../PROJECT_STATUS.md). Paths written as `docs/…`, `assets/…`, `README.md`, `PROJECT_STATUS.md`, `PROJECT_EVOLUTION.md` or `AGENTS.md` are repository paths; any `0x_…` path is explicitly labelled as part of the registration package and is not in this repository.
> - Do **not** edit the block casually; follow the change protocol in [AGENTS.md](../AGENTS.md#5-change-protocol).

<!-- BEGIN AMENDED DERIVATIVE source="02_CURRENT_SPECIFICATION/VOICE_TO_SQL_V3_1_TEAM_APPROVED_SPEC.md" source_sha256="5116f13cfe3909dcb37cb95cef0301e203ab6fbe45541292c23e6030c1c82fc6" derivative_sha256="4ca717d06fd69773f9a534287b9300993ae163f6b6f329bbdb5798ec34c35fe7" amendment="D-31,D-33,D-40,D-41,D-42,D-43,D-44,D-45,D-46,D-47,D-48,D-49,D-50,D-52,D-53,D-54" -->
# MIU Graduation Project — V3.1 Team-Approved Scope Specification and AI Agent Handover

**Working project name:** Voice-to-SQL in Egyptian Arabic with Ambiguity-Aware Selective Answering: A Multi-Department AI Data Hub with Admin-Reviewed Schema Design  
**Official/form title:** ***ClearQuery: Ambiguity-Aware Voice-to-SQL in Egyptian Arabic*** — **TA APPROVED** (approval recorded 24 Oct 2026, as reported by the student; D-33). It replaces the earlier TA-approved short title *Voice-to-SQL in Egyptian Arabic* (23 Oct 2026, D-29), which is kept as history only. No category suffix (such as "(Company Ideas – IBM)") is used unless the university separately requires it. This is TA approval of the title, not committee approval of the expanded scope. The title does not change the V3.1 scope, which stays as specified here (Form Field 1, Q01, D-33). The archived V2 wording is unchanged.  
**Final registration synchronization (23 Oct 2026):** the TA clarified the processing pipeline (Egyptian-Arabic voice → speech-to-text → Arabic transcript → Arabic-to-English translation → English question → English-to-SQL → guarded execution), and §8.1 now specifies how this order preserves the Arabic-anchored ambiguity contribution. The TA replied positively to the Text-to-SQL dataset evidence (AraSpider, Spider, BIRD Mini-Dev). That reply is evidence support, not formal approval of the form wording, title, scope or architecture. The TA approved the revised short Abstract (as reported by the student). The exact 213-word text is **confirmed by the student as final** and is in Form Field 2 verbatim (Q13 resolved). Form status: **NOT SUBMITTED**.  
**Snapshot:** 22 October 2026 (V3.1 baseline; last synchronized 23 October 2026 through D-30; repository amendment D-31, 23 October 2026; title update D-33, 24 October 2026) · Misr International University (MIU) · Software Engineering graduation project  
**Version:** V3.1 — **TEAM-APPROVED PLANNING BASELINE**, NOT a submitted form or formal committee-approved implementation. This supersedes the V3.0 scope draft, not its historical record.  
**Authority:** The TA accepted the multi-department Central Hub direction and proposed Admin-reviewed schema assistance; a professor advised implementing feasible expansion instead of relegating every capability to future work. The **team/user explicitly selected Sales, Inventory, and HR as three mandatory demonstration workspaces**. This is a team scope decision, not evidence of university committee approval or completed software.  
**Implementation:** No codebase, deployed application, completed dataset, trained models, study participants, or experiment outputs have been furnished for verification. All software designs here are **PROPOSED**, not implemented.  
**High-level system overview graphic:** The user has now provided a visual reference and requested a **Figma Make prompt** (both are historical inputs kept in the registration package, not in this repository). The team has since **approved `assets/System-Overview-3840x2160-v6.png`** (PNG, 3840 × 2160) as the High-Level System Overview; it is **approved by the project team and the academic supervisor** (supervisor approval recorded 23 Oct 2026 on the user's confirmation), **not committee-approved**, and not yet attached to a submitted form. Do not substitute the conceptual architecture for the approved diagram, and do not redesign or replace it.

> **How to use this file:** This file is the current **V3.1 team-approved planning source of truth**. Read `README.md`, `PROJECT_STATUS.md` and `PROJECT_EVOLUTION.md` (which condenses the V3 → V3.1 decision changelog) for context. The V2 and V3-draft snapshots remain immutable historical records in the registration package; they are not part of this repository and are summarized in `PROJECT_EVOLUTION.md`. The official university form is not filled/submitted, and the team-approved diagram (`System-Overview-3840x2160-v6.png`) is not yet attached to a submitted form.

---

## V3.1 team-scope acceptance gate (effective 22 October 2026)

**Status terminology:** The team has **approved this planning scope**. The system is **NOT implemented**, the official MIU form remains **UNFILLED/UNSUBMITTED**, the extended scope is **NOT confirmed as committee-approved**, and the high-level diagram is **team-approved (v6: `System-Overview-3840x2160-v6.png`), not committee-approved**. The user's supplied style reference and the bundled Figma Make prompt were the inputs for that diagram.

**Must be demonstrably working at graduation MVP:**

1. **Sales:** existing Voice-to-SQL voice/text path with BIR, ambiguity-aware selective answering, read-only SQL and rigorous P2-versus-P4 primary evaluation.
2. **Inventory:** separate authorized analytics workspace; a concrete schema-design proposal reviewed by Admin; after **separate operator-controlled provisioning and data loading**, a real end-to-end query about stock/reorder values with explicit metric rules.
3. **HR:** a **third mandatory, working workspace** using synthetic-only employee/department/leave data, its own governed metrics, both typed and spoken Egyptian-Arabic analytics, and cross-department access denial; **not** a full HR information system.
4. **Central Hub:** one authenticated shared platform and one reusable analytics stack selecting approved catalogs/views/policies for the active workspace, not three hard-coded independent apps.
5. **AI Schema Design:** user submits an incomplete idea, AI proposes structured requirements and relational schema with assumptions/questions, Admin reviews a versioned design artifact; approval **does not execute DDL**. A safe isolated demonstration environment may be provisioned separately by an operator for the Inventory bridge.
6. **Research evaluation:** P2/P4 analytics study remains **primary**; schema design quality/review remains **secondary**; permissions/hub integration are mandatory verification. Corpus counts are proposed targets, not existing results.

**Reference-sensitive deliverable:** A compact high-level diagram with Sales/Inventory/HR, common Hub, two modes, Admin Review and governed data is required for the form. The team-approved result is `assets/System-Overview-3840x2160-v6.png`; do not redesign or replace it.

---

## 1. Executive overview — revised for the TA's approved direction

The project is a proposed **single-company AI-powered data hub** whose shared conversational interface serves multiple departments, initially through a bounded demonstration. It has two complementary but distinct workflows: **(A) reliable business-data querying with Egyptian-Arabic voice/text** and **(B) AI-assisted database-schema planning from incomplete natural-language application requirements**. Each department operates through an explicitly selected workspace with approved metadata, business meanings, data access and permitted operations. Administrators review schema proposals before they become approved artifacts; ordinary questions cannot modify live databases.

**Feedback additions (D-40, recorded 29 Nov 2026).** After the first academic discussion and a review by a company representative, the team added the following to the planned scope, keeping the original Schema Design workflow: a **chat-style hub** in which every level keeps its own conversations and saved reports, with three **authorization levels** (User, Designer, Admin), each including the level below (§4); **Admin direct editing** of schema designs through the AI (§11.1) and an **Admin-only Live Database Management** mode for the live demo-company database (§11.6); a **suggested completed question** when a request is ambiguous (§8.1, §8.4); **guided abstention**, so an Abstain always explains what is missing and offers a suggestion or a question instead of a dead end (§8.1, §8.4); **follow-up refinement** of an answer without starting over (§8.6); a **personal archive** of saved reports and versions with retrieval, a **sidebar** and optional **report templates** (§12.4); and **hybrid storage**, relational for department data and a non-relational document store for control-plane documents (§7.1, §17). These additions are planned, not implemented, and not committee-approved.

For analytics, the existing research core remains unchanged: speech-to-text with an editable transcript; an ambiguity-preserving **Arabic-to-English translation** that feeds **English question-to-SQL** generation (TA-clarified pipeline, 23 Oct 2026; the original Arabic stays authoritative for intent, §8.1); **Business Intent Representation (BIR)**; **business-metric, entity and time resolution**; detection of material ambiguity; an explicit **Answer / Clarify / Abstain** policy; guarded read-only PostgreSQL SQL; and verifiable tables/charts with the interpretation and SQL trace. For database design, a developer or other authorized designer describes an application at a high level—even with missing requirements—and the AI proposes entities, tables, fields, data types, keys, cardinalities and relationships, explains assumptions and questions, and submits a reviewable **draft**, never self-authorizing database changes.

The central hub is **a shared AI application layer across departments**, **not** a new ERP, **not** automatic implementation of complete apps, **not** a universal cross-domain system already tested, and **not** proof of a new market. The **team-selected graduation MVP includes three functional workspaces: Sales, Inventory, and HR**, for **one explicitly synthetic demonstration organization**. Sales anchors the primary analytics study; Inventory demonstrates the schema-proposal-to-approved-metadata-to-analytics bridge; HR demonstrates a different business domain and strict access isolation using fictitious employee records. Multi-company deployment and arbitrary industry coverage remain out of scope. *D-47:* the Project Team Leader confirms that the Teaching Assistant and supervising professor approved this expanded scope; no date or separate committee resolution was supplied, and the confirmation does not establish approval of each later engineering policy.

**One-sentence positioning (provisional):** *A governed, department-aware AI data hub that helps teams propose database structures from incomplete requirements and then ask trustworthy Egyptian-Arabic voice/text questions over approved business data.*

### 1.1 Status legend

- **CONFIRMED HISTORY**: Supported by the existing plan, official original concept, or the user's report of the TA discussion.
- **TA-APPROVED DIRECTION**: Multi-department Central Hub was accepted by the TA; not automatically a university-committee commitment.
- **TA-REQUESTED**: AI-assisted schema design and administrator supervision were explicitly suggested by the TA.
- **PROPOSED V3 DESIGN**: Our structured recommendation for implementation, to be reviewed and locked before coding.
- **PENDING DECISION**: Requires team/academic input; do not silently resolve.
- **UNVERIFIED**: No primary artifact, execution, license, test or confirmation was supplied.
- **DEFERRED**: Outside the proposed graduation MVP.

### 1.2 Primary context priorities for every AI agent

1. The user's **newest explicit decisions** override earlier recommendations, and actual verified repository files override conceptual guesses about implementation.
2. This V3.1 specification supersedes the V2 and V3-draft design descriptions *where stated*; the untouched V2 and V3-draft snapshots (archived in the registration package and summarized in `PROJECT_EVOLUTION.md`) record history and research details.
3. The user has **not yet filled or submitted** the university form. Do not describe V3 as formally registered or committee-approved.
4. The user has supplied a **high-level overview reference image** and requested a Figma Make prompt. That reference image (visual style only; it depicts a different, older project) and the Figma Make prompt were the historical inputs for the figure; both are kept in the registration package, not in this repository. The rendered figure is `assets/System-Overview-3840x2160-v6.png`, approved by the project team and the academic supervisor; do not claim committee approval.
5. Preserve the original Egyptian-Arabic **voice** requirement. Do not silently downgrade the mandatory voice path to typed-only.
6. Do not claim novelty in generic Text-to-SQL, schema generation, natural-language interfaces, semantic layers, or question clarification.

---

## 2. History, rationale, and what changed

| Stage | What happened | Result |
|---|---|---|
| University's original concept | Egyptian-Arabic Voice-to-SQL for business analytics over a realistic retail database; ASR, schema-aware LLM, SQL guard, charts and evaluation. | The project must retain voice, actual query execution, and evaluation. |
| V2 research refinement, 20–21 Oct 2026 | Natural-language querying is already supported by competitors; the team focused on **silent semantic errors** in business questions. | Retail-first M1–M8 and primary P2-vs-P4 study. |
| Team's existing three improvements | Structured **Business Intent Understanding/BIR**, **Ambiguity Detection with Clarification**, and **Selective Answering (Answer / Clarify / Abstain)**. | The TA's mention of the three added features refers to these *already present* improvements. |
| TA's new discussion | A **Central Hub** for departments across companies/domains, plus an AI capability to suggest tables, schema and relations from incomplete application requirements under Admin supervision. | Broaden the platform vision without discarding BIR and reliability. |
| User's latest confirmation | The TA **agreed to the Central Hub addition**. | Start V3 scope integration and prepare the official form; not evidence of committee approval. |
| V3.1 team freeze, 22 Oct 2026 | Professor advised implementing feasible expansion; team confirmed three mandatory functional workspaces, including HR; user supplied an overview visual reference and requested a Figma Make prompt. | New V3.1 team scope freeze, renewed six-field form draft, reference-driven diagram prompt (the team-approved diagram v6 followed the same day); official registration still pending. |
| Final registration preparation, 23 Oct 2026 | TA approved the revised short Abstract, asked for a shorter title, clarified the pipeline (voice → speech-to-text → Arabic-to-English translation → English-to-SQL), and replied positively ("TOUHFA — Elhamdullah") to three Text-to-SQL dataset screenshots (AraSpider, Spider, BIRD Mini-Dev). | Pipeline (§8.1), dataset references (§14.5), evaluation (§15) and form Fields 4–5 synchronized; later the same day the student confirmed the final Abstract text (D-26/D-27) and the TA approved the title *Voice-to-SQL in Egyptian Arabic* (D-29); form NOT submitted. |
| Official title update, 24 Oct 2026 | The TA explicitly approved the new official title *ClearQuery: Ambiguity-Aware Voice-to-SQL in Egyptian Arabic* (as reported by the student). | Form Field 1 and the current documents updated (D-33); the 23 Oct title is kept as history; scope, Abstract, Fields 2–6 and v6 unchanged; form NOT submitted. |

**Unclear transcript fragment:** The TA also said to add a 'SQL' aspect, but the recording alone does not establish whether she means DDL previews, hand-written SQL assistance, or existing SQL generation. **Do not invent a third separately approved SQL feature.** This is a pending clarification and should not change the read-only query contract. *Update 23 Oct 2026:* the TA's later clarification of the pipeline (Arabic-to-English translation followed by **English-to-SQL**) may be what that remark meant, but nothing confirms the link, so Q07 stays open and no DDL or SQL-authoring feature is added.

### 2.1 Non-goals derived from history

- Replacing or competing feature-for-feature with Power BI, Databricks Genie, Power Apps, ERPs or comprehensive database-design suites.
- Claiming that combining two mature categories is inherently novel or creates proven market demand.
- Building and maintaining every enterprise department and every domain at production grade for the graduation MVP.
- Building an autonomous agent that edits production databases, creates complete web applications, or uses unscoped credentials.

---

## 3. Objectives, contribution, and success conditions

### 3.1 Product objectives

**O1 — Accessibility:** Managers can obtain grounded analytical answers without typing SQL, using voice or text, initially in Egyptian Arabic.

**O2 — Trustworthiness:** A business question's meaning is represented explicitly and ambiguous/unanswerable requests are not silently converted into authoritative but semantically incorrect numerical answers.

**O3 — Shared departmental experience:** Sales, Inventory **and HR** each operate as a functioning authorized workspace in one AI hub, with genuinely distinct approved schemas, metrics, permissions and tests.

**O4 — Assisted database modeling:** An authorized user can describe an application without enumerating all requirements; the AI proposes a reviewable relational design and identifies missing decisions.

**O5 — Human control:** An Admin must approve schema versions; querying cannot perform schema mutations, and review is auditable. Separately, the Admin is the only authorization level that can interactively change the structure and the business records of the live demo-company database, through the confirmed Live Database Management mode (§11.6, D-40, D-41); the operator's controlled data loader stays a separate path for dataset imports (§10.1), and Ask Data stays read-only for every level, including the Admin.

**O6 — Falsifiable evaluation:** Compare methods fairly against strong baselines and report error/coverage tradeoffs and schema-review quality honestly.

### 3.2 Central research hypothesis retained from V2

> **H-A (primary analytics):** Given matched business context, database snapshots, model constraints and clarification permissions, an explicit BIR plus selective-answering policy (P4) reduces materially incorrect direct business answers relative to a strong clarification-enabled LLM baseline (P2), while retaining usable answer coverage on Egyptian-Arabic voice/text retail questions.

### 3.3 New bounded hypotheses introduced for V3

> **H-S (schema-design, provisional):** Structured requirement extraction, explicit assumption/clarification handling, validation and human review yield more requirement-faithful, reviewable schema proposals than direct LLM schema prompting on a bounded set of incomplete briefs.

> **H-H (hub, engineering):** A shared analysis stack can correctly select department-specific context and enforce database authorization boundaries for all three mandatory demonstrated workspaces (Sales, Inventory, and HR) without cross-department data exposure.

> **H-M (market, unverified):** A subset of technical designers and business users may value an integrated schema-planning and conversational analytics workflow, rather than separately configured tools. This requires interviews, workflows and usability evidence; existing SME digitization statistics are not proof.

**Important:** V3 now has **two distinct evaluation tracks plus integration tests**. A result on SQL cannot automatically validate the schema-generation claim, and approval-workflow testing cannot establish market demand.

---

## 4. Users, roles, access, and department model

**Three authorization levels (D-40).** The hub is a **chat-style interface** (similar to ChatGPT or Claude) for every level, and each level has everything the level below has. **User** (the business analyst/manager and the department lead): chats with the hub to ask, refine and get reports in assigned workspaces, saves the results he wants, and sees his own conversations and saved reports; no Schema Design. **Designer** (the developer / database designer): everything a User has in the assigned workspaces, plus Schema Design. Under the internal team decision confirmed by the Project Team Leader (D-42), the Designer helps with requirements from a Business Owner using the existing capabilities (queries, saved reports and schema design proposals): describes applications, receives proposed designs, and creates, revises and submits proposals, including proposed additions, changes and removals of tables, columns, keys, constraints and relationships, also for the existing database. These stay design artifacts: the Designer cannot approve or publish a proposal, run any structure (DDL) or record (DML) change against the live database, or open Live Database Management. This proposal-only boundary is an internal team decision; it does not claim confirmation of the company representative's intended permissions. **Admin**: everything: all workspaces and every user's saved items, review and approval, direct editing of any schema design through the AI (§11.1), publishing, and Live Database Management of both the structure and the business records of the demo-company database (§11.6, D-41). The **operator** stays a separate human duty, not a fourth authorization level, and the controlled data loader stays the path for dataset imports (§7.3, §10.1). A **Business Owner** is a business persona who supplies requirements, not a fourth authorization level (D-41). The roles in the table keep their original rights; D-40 adds the chat history, personal saving and the Admin rights named here. **Input modality (D-49):** at every level, anything a user can type to the hub can also be spoken in Egyptian Arabic: Ask Data questions, clarification answers and refinements; Schema Design briefs, answers to clarification questions and revisions; the Admin's direct design edits; and Live Database Management change requests. Spoken input uses the same pretrained ASR as Ask Data and produces a visible, editable transcript that the user confirms before it is processed (§8.1 step 2). Voice changes only how a request is entered; every authorization check, validation, preview, approval and confirmation stays as specified.

| Persona | Intended action | Access boundary |
|---|---|---|
| Business analyst/manager | Select own department; ask typed or spoken questions; view permitted results/charts. | Read-only views and preapproved metrics for that department. |
| Department lead | Review definitions and proposed datasets; report ambiguous terminology. | Approved department-specific metadata, not global administrator access. |
| Developer / database designer | Describe an application; examine proposed tables/fields/relations and ERD; revise submission. | Can create/revise/submit draft schema proposals, cannot promote unapproved designs or execute DDL. **D-41:** cannot run record (DML) changes or open Live Database Management. |
| Admin / academic reviewer | Accept, reject, request revisions or publish a schema/catalog configuration; review audit trail and departmental rights. | Explicit authenticated approval and optional controlled sandbox provisioning; no inferred approval. **D-40:** can also edit any schema design directly through the AI (§11.1), and is the only authorization level that can interactively change the structure and the business records of the live demo-company database, through Live Database Management (§11.6, D-41); dataset imports stay with the operator's controlled loader (§10.1). |
| Researcher / QA | Run fixed evaluation sets and audit errors. | Sanitized/synthetic data and test environments; credentials must not be exposed. |

**Tenant model:** one demo company only. **Department** means an authorization/context boundary within that company. A department is not the same as a separate tenant, and 'multi-domain' means *architectural extensibility*, not full production-ready generality.

**Department selection — confirmed TEAM scope decision:** **Sales + Inventory + HR are mandatory functional MVP workspaces** within one fictitious demo company. HR requires a dedicated **synthetic-only** HR schema/metric catalog, a usable voice/text query journey and tested HR-only access controls. *D-47:* expanded-scope academic approval by the Teaching Assistant and supervising professor is confirmed by the Project Team Leader; separate committee documentary evidence remains unestablished.

### 4.1 Example user stories

- As a Sales manager, I ask which branch had the highest net sales last month and see the approved definition of net sales.
- As an Inventory manager, I ask which products are below an approved reorder threshold; if no threshold exists, the hub clarifies or abstains.
- As an HR user in a **mandatory functioning MVP workspace**, I ask about approved headcount/leave metrics through voice or text and cannot access Sales/Inventory data outside my permission scope.
- As a developer, I explain a library/clinic/retail application and obtain suggested tables, keys, relationships and a list of assumptions.
- As an Admin, I see a proposed schema diff and unresolved issues and can approve or reject a **versioned design artifact**.
- As an Admin, I ask to add a `return_reason` column to the Sales returns table; the hub shows how the live database is built (tables, relations, ERD), proposes the change with a before/after diff and the exact SQL, and applies it only after I confirm (D-40).
- As an Admin, I ask to correct the stock quantity of one product in the Alexandria branch; the hub shows the affected row before and after, with the exact parameterized SQL, and applies it only after I confirm; deleting records asks me to confirm a second time (D-41).
- As a Designer, I receive a Business Owner's request to track suppliers and submit a schema proposal that adds a `suppliers` table with a foreign key from `products`; the Admin reviews it, and nothing changes in the live database unless the Admin applies it through Live Database Management (D-41).
- As a Sales manager, after seeing branch revenue I say "use net sales instead" and get the revised table and chart without asking the whole question again (D-40).
- As a User, I open last month's saved report from the sidebar and ask for the same report for this month (D-40).
- As a Sales manager, I ask for net profit; the hub explains that net profit needs operating-expense data that is not loaded, offers gross profit instead and asks which I want, instead of just refusing (D-40).
- As a student evaluator, I run P2 and P4 on identical questions, permissions, metrics and DB snapshots and evaluate both answer quality and access-denial behavior.

---

## 5. Scope matrix and MVP boundaries

| Component | V2 relationship | Proposed V3 MVP decision | Status |
|---|---|---|---|
| Egyptian-Arabic **voice** and typed questions | Retained | Mandatory end-to-end path including editable ASR transcript | V2 baseline; retained |
| Arabic-to-English translation → English question-to-SQL | P3 ablation in V2/V3 | Mandatory stage of the analytics path (pretrained model, no training); translation is non-authoritative and must preserve ambiguity; BIR/ambiguity checks stay on the original Arabic (§8.1) | TA-clarified pipeline, 23 Oct 2026 |
| BIR / semantic catalog | Retained | Mandatory metric/entity/date interpretation and provenance | V2 baseline; retained |
| Ambiguity Detection + Clarify | Retained | Mandatory; material business uncertainty, one focused clarification | V2 baseline; retained |
| Answer / Clarify / Abstain | Retained | Mandatory deterministic/structured decision policy | V2 baseline; retained |
| Read-only SQL + dashboard | Retained | Mandatory DB permission controls, AST checks, result/chart/SQL trace | V2 baseline; retained |
| Data import + benchmarks | Retained | Mandatory retail CSV/XLSX pipeline and P2-vs-P4 evaluation | V2 baseline; retained |
| Central Hub shell | New | Shared interface, **three functioning department contexts (Sales, Inventory, HR)** and server-enforced role-aware routing | Mandatory team-selected V3.1 scope |
| AI-assisted schema design | New | **Typed or spoken (Egyptian-Arabic) natural-language requirements brief** (D-49; spoken input uses the Ask Data ASR and a confirmed, editable transcript) → draft tables/relations → validated preview → Admin review | Mandatory MVP mode; voice and text under D-49 (superseding the D-42 text-only boundary) |
| Schema/Business Metadata Registry | New shared infrastructure | Versioned approved snapshots usable by both modes | V3 proposed |
| Automatic DDL execution | Not in V2 | **Exclude from ordinary app path**; optional sandbox-only later under explicit approval | DEFERRED |
| Admin Live Database Management | New (D-40) | Admin-only mode: inspect the live demo-company database (tables, relations, ERD and records), describe a structural change (DDL) or a record change (insert, update, delete; D-41), receive an AI-proposed change with a before/after diff or record-level preview and compiled SQL, automatic checks, backup and explicit confirmation (a second one for destructive changes) (§11.6). Ask Data stays read-only for every level. The Schema Design workflow is unchanged | Mandatory, D-40 (academic discussion); records added by D-41 (Project Team Leader) |
| Suggested clarification | New (D-40) | Clarify proposes a completed question for the user to confirm or correct (§8.1) | Mandatory, D-40 (academic discussion) |
| Guided abstention | New (D-40) | An Abstain never ends the conversation: it explains what is missing and offers a suggestion or a question; nothing runs until the user chooses (§8.1, §8.4) | Mandatory, D-40 (academic discussion) |
| Admin direct design editing | New (D-40) | The Admin can edit any schema design directly through the AI; each edit is a new version (§11.1) | Mandatory, D-40 (academic discussion) |
| Post-answer refinement | New (D-40) | Follow-up changes to a delivered answer (metric, filter, period, grouping, chart) without restating the question (§8.6) | Mandatory, D-40 (company representative) |
| Personal saved reports, version retrieval and sidebar | New (D-40) | Each user saves the results he accepts; saved reports keep versions; users retrieve and reference earlier or latest versions, with confirmation where needed; a chat-style sidebar lists own conversations and saved items (§12.4) | Mandatory, D-40 (company representative) |
| Report templates | New (D-40) | Reusable parameterized reports | **DEFERRED BEYOND MVP** under D-42; reactivation requires an approved change request |
| Hybrid storage | New (D-40) | PostgreSQL for department business data; MongoDB Community Edition for control-plane documents (§7.1, §17) | Mandatory design decision; product selected under D-43/Q17; not implemented |
| Three authorization levels + chat hub | New (D-40) | User / Designer / Admin, each including the level below, in a chat-style hub (§4) | Mandatory, D-40 (company representative) |
| Production ERP/live application generation | Not in V2 | Excluded | DEFERRED |
| HR department, bounded scope | New | **Mandatory functioning HR workspace**: synthetic employee/leave data, catalog, voice/text questions, secure isolation tests | Required V3.1 planned deliverable |
| Full HR suite, Finance/Medical domains | Not in V2 | Payroll, recruiting, HR workflow engine, medical/finance production support excluded | DEFERRED |
| Cross-company multi-tenancy | V2 excluded | Still excluded | DEFERRED |
| Full multi-turn agent | V2 excluded | Still excluded apart from one clarification per request, post-answer refinement requests (§8.6) and bounded schema revision | DEFERRED |

**Scope principle:** Make the platform *designed for multiple domains* while validating the *shipped MVP* on a limited, explicit set of departments and domains. Do not convert the marketing phrase 'any department, any domain' into an unbounded delivery promise.

---

## 6. Functional modules: retain M1–M8, add M9–M10

| ID | Module | Expected deliverable | End-to-end completion proof |
|---|---|---|---|
| **M1** | Retail CSV/XLSX import | Deterministic source mapping, validation, idempotent load to project-controlled PostgreSQL | Repeated import produces consistent records, corrupt data rejected, audit record exists. |
| **M2** | Retail database + approved metric catalog | Six-table canonical retail model, documented metrics, business rules | Manually verified calculations on fixed database snapshots. |
| **M3** | Egyptian-Arabic aliases/lexicon | Metric synonyms, product/branch aliases, numeric/date expressions, code-switch cases | Resolver test cases include clear and ambiguous terms. |
| **M4** | Structured Business Intent + selective policy | BIR extraction + deterministic resolution + Answer/Clarify/Abstain with one clarification that proposes a completed question to confirm or correct; post-answer refinement of the resolved BIR (D-40) | Ambiguous/unanswerable examples route correctly with explanations; refinements re-run the policy and guards. |
| **M5** | Safe SQL query path | Schema-grounded SQL, structural & BIR checks, read-only DB access, result formatting | Mutation and unauthorized-object tests blocked; allowed SELECT returns gold result. |
| **M6** | Voice path | ASR → editable transcript → same pipeline as typed questions | Paired voice/text tests replayable with transcripts. |
| **M7** | Hub analytics interface | Department selector (Sales / Inventory / HR), voice/text input, suggested clarification, answer/chart, refinement, understood intent and SQL trace, saved-documents sidebar (D-40) | Successful **three-workspace** demonstration with negative permission tests. |
| **M8** | Evaluation & V&V harness | P0–P4 controlled baselines, annotated data, reproducible reporting | Fixed-run config and risk-coverage results, not just demo screenshots. |
| **M9** | AI Schema Design & Admin Review | Requirements intake, proposed tables/columns/keys/FKs, assumptions, ERD/diff, review states | Admin can accept/reject; draft never executes DDL. |
| **M10** | Department-Aware Registry & Governance | **Three functioning workspaces** with department-specific approved schemas/catalogs, access policy, provenance and audit | Sales, Inventory and HR queries work using one shared engine; unauthorized cross-department queries are denied. |
| **M11** | Personal Report Archive (D-40, D-42) | Chat-style conversation history; user-saved reports and versions in the document store; version retrieval and referencing; sidebar. Reusable templates are deferred beyond the MVP | Users see only their own saved items (the Admin sees all); an ambiguous version reference triggers confirmation. |
| **M12** | Admin Live Database Management (D-40) | Admin-only view of the live demo-company database structure (tables, columns, keys, relationships, ERD) and records; natural-language change request; AI-proposed structured change, deterministically compiled DDL or parameterized DML, before/after diff or record-level preview; checks; backup; confirmed execution; audit (D-41: records) | Only the Admin can open it; nothing runs without confirmation; analytics credentials never gain write access; Ask Data rejects every mutation, also from the Admin (D-41). |

**Status of every module M1–M12:** Planned/design only, not marked implemented or tested. IDs M9–M12 are new planning identifiers, not official faculty numbering.

---

## 7. Revised conceptual architecture — not the final form diagram

The user has now supplied the professor-style **high-level overview visual reference** and requested a matching Figma Make prompt. The following is technical prose architecture; the **team-approved figure** for the form is `assets/System-Overview-3840x2160-v6.png`.

```
Browser / Web UI
  [company context] [authorized department] [Analytics | Schema Design]
                   |
        Auth / Role + Department Context
                   |
         Shared AI Application Hub
          /                   \
      ANALYTICS               SCHEMA DESIGN
   voice/text intake      application description
   ASR + transcript       structured requirements (SRR)
   BIR on Arabic text    proposed entities / PK / FK
   approved catalog      assumptions / targeted questions
   AR->EN translation    non-executing schema checks
   (derived, audited)    draft ERD / schema diff
   answer / clarify               |
   / abstain                      |
   EN-to-SQL, guarded             |
   SELECT                         |
          \                      Admin Review
           \                      /
          Versioned Approved Metadata Registry
             |         |        |
        department ACL   catalog   schema version
             |
        Controlled Department Data Sources
     [project-controlled PostgreSQL, curated views]
             |
       Grounded answers / audit & evaluation
             |
       chat history + refinement -> Personal Report Archive
       (document store: saved reports, templates, versions)
```

*D-40:* the sketch above also gains the archive line shown at the bottom and a separate Admin-only Live Database Management mode beside Analytics and Schema Design (§11.6). The approved v6 figure is unchanged; these details sit below its level of abstraction.

**Architectural separation:** V3 has **two different intent schemas**: `BIR` for querying and `SRR` (proposed name: *Schema Requirements Representation*) for designing. Reusing a shared uncertainty and approval philosophy is reasonable; forcing an application-design requirement into the analytical BIR contract is not.

### 7.1 Control plane vs data plane

- **Control plane:** users/roles, company/dept membership, approved schema metadata, metric catalogs, policy versions, schema proposal review states, audit, benchmark configs.
- **Data plane:** imported departmental transaction data and read-only SELECT execution. Department data can be in one database with isolated schemas/views or in separate sources; no mandatory single combined database.
- **Hybrid storage (D-40, D-43):** department business data stays **relational (PostgreSQL)**, because answers must come from guarded read-only SQL. Control-plane **documents** (conversation history, the personal report archive, schema-design artifacts such as SRR and proposal JSON versions, and request/audit logs) are stored in **MongoDB Community Edition** (Q17). Users, levels, workspace assignments and approval states may stay relational. The analytics LLM never generates queries against the document store; archive reads go through fixed application code with server-side authorization. Report templates are deferred beyond the MVP (D-42).
- **AI inference boundary:** model outputs are untrusted **proposals**; policy, approvals, permissions, parser checks and execution guards run outside the model.

### 7.2 Department routing decision

To reduce scope and avoid accidental data access, the **MVP UI requires an explicit department/workspace selection**; backend authorization checks that choice. Automatic inference of a department from a question is optional and may never grant access. Similarly the two modes are selected explicitly; an LLM need not decide whether a user intended to query or design.

### 7.3 Dependency between the two workflows

A query can work on **already-approved/imported** schemas without first running Schema Design. Conversely, an approved schema proposal with no tables provisioned or data loaded **cannot yield analytics**. A safe integrated demonstration is:

1. Describe an application; receive draft schema and questions.
2. Admin approves a versioned schema *design artifact*.
3. An operator **separately** provisions a sandbox schema and loads synthetic/sample data using controlled tooling (if included in the demo).
4. Publish an approved read-only view/catalog configuration.
5. The user queries the resulting dataset through Analytics, producing an answer/clarification/abstention.

Never claim schema approval automatically creates the whole application or fills tables with business data.

---

## 8. Analytics workflow and core V2 behavior

### 8.1 Processing stages (synchronized with the TA-clarified pipeline, 23 Oct 2026)

**TA-clarified pipeline:** Egyptian-Arabic voice → speech-to-text → Arabic transcript → Arabic-to-English translation → English natural-language question → English-to-SQL → guarded SQL execution. **Contribution-preserving rule:** the English translation is a *derived, non-authoritative* artifact used for SQL generation. Business intent, ambiguity detection and the Answer/Clarify/Abstain decision are anchored on the **original confirmed Egyptian-Arabic transcript** and the approved semantic catalog. Translation may never resolve an ambiguity; only the user (through the single clarification) or an approved catalog rule may. All models are pretrained and used with prompting and catalog guidance, without mandatory fine-tuning or training from scratch.

1. **Authorization gate.** The user authenticates and explicitly selects an authorized **department** and `Analytics` mode. Unauthorized workspace requests are denied here, before any model call.
2. **Input and transcript.** The user types Egyptian Arabic or speaks. A pretrained ASR model (optionally biased with catalog vocabulary) produces a **visible, editable Arabic transcript**, and the user confirms it before semantic processing. The confirmed text `q_ar` is the **authoritative question** and is retained, unchanged, for the whole request (audit, BIR, clarification and evaluation). Typed input skips ASR, and `q_ar` is the typed text.
3. **Approved context loading.** The backend loads **only** the selected workspace's approved schema/views, metric definitions, Arabic/English aliases (`name_ar`/`name_en`), time policy and as-of date.
4. **Business intent on the Arabic (authoritative).** The LLM receives `q_ar` plus the approved catalog and outputs schema-validated `BIR` JSON. It does **not** receive the English translation, so a translation cannot leak an interpretation into the intent. Deterministic resolvers then check metric, time, entity aliases and data availability, and a catalog lexicon of known ambiguous Egyptian-Arabic terms (e.g., "كسبان" → {net_sales, gross_profit}) sets ambiguity flags directly from the Arabic wording.
5. **Ambiguity-preserving translation (parallel to step 4, derived).** A pretrained translation or language model translates `q_ar` into English `q_en`. It is instructed to preserve ambiguity, keep catalog entity names consistent with `name_en`, and mark any catalog-flagged ambiguous Arabic term (e.g., *"earned the most [source term: كسبان, unresolved]"*) instead of choosing a reading. A deterministic **translation audit** compares `q_en` with the BIR's catalog matches. It logs any collapsed ambiguity (e.g., "most profitable" for "كسبان") and any dropped or changed entity. **The audit never changes the decision.** The BIR from step 4 governs. For evaluation, `q_en` is computed once per item and condition and cached.
6. **Decision policy (before any SQL).** An independent deterministic policy selects exactly one outcome: **Answer**, **Clarify**, or **Abstain**, based on the Arabic-anchored BIR, resolver results and authorization context.
7. `Clarify`: ask one targeted, actionable question in Egyptian Arabic. **Suggested clarification (D-40):** where the catalog candidates allow it, the clarification proposes a **completed question** for the user to confirm or correct (e.g., *"تقصد أكتر فرع في صافي المبيعات الشهر اللي فات؟"*), together with the other candidate readings as alternatives, instead of asking the user to restate the request from scratch. The suggestion is built from the BIR candidates and the approved catalog, never from the English translation, and it is never applied without the user's confirmation. The user's choice updates the *same* BIR (e.g., `resolved_metric = gross_profit`), and the policy runs again. **No SQL is generated or executed while a clarification is pending.** Repeated free-form dialogue is not required, and the MVP allows one clarification turn.
8. `Abstain`: give a specific reason (missing data, unauthorized view, unsupported concept, critical unresolved meaning). **No SQL is generated or executed.** **Guided abstention (D-40):** the reply never ends the conversation. It explains what is missing or unsupported and offers at least one **suggestion** the user can pick or a **question** (for example, *"صافي الربح محتاج بيانات المصروفات وهي مش موجودة. تحب أوريك إجمالي الربح بدلها، ولا تقدر تضيف بيانات المصروفات؟"*). Suggestions come from the approved catalog: a close metric, another period or scope, or the data that would be needed. A chosen suggestion starts a new linked request through the full pipeline; nothing runs until the user chooses, so the system never answers a guess. For unauthorized requests, suggestions stay inside the user's own workspaces and reveal nothing about others.
9. `Answer` → **English question-to-SQL.** Only now does the LLM generate one bounded SELECT over authorized views. Its input is `q_en` **together with the resolved BIR constraints** (metric definition, filters, time range, grouping, ranking) and the authorized schema. Where `q_en` and the resolved BIR differ (for example, after a clarification, or when the audit flagged a collapse), **the resolved BIR takes precedence**.
10. **Guards.** The SQL is AST-parsed (single SELECT, no DDL/DML, no multi-statements), checked against the object/column allowlist and server-side department authorization, and checked for **BIR↔SQL consistency** (metric expression, filters, date constraints, group-by, ranking and joins). SQL that fails a guard is not executed, and the request is handled under the existing Abstain rule (unsafe or inconsistent SQL). Execution uses a least-privilege read-only DB role with timeout and row cap.
11. **Output.** Render numerical results returned **by PostgreSQL**, the table/chart, the interpreted metric, filters and timeframe (shown in Arabic), the SQL trace and limitations, and write audit records (`q_ar`, `q_en`, translation-audit flags, BIR, decision, SQL, guard results).

**Interaction summary:** `q_ar` → (BIR + ambiguity, authoritative) → policy → [clarify loop] → resolved BIR. In parallel, `q_ar` → `q_en` (derived, ambiguity-preserving) → audit only. After Answer: `q_en` + resolved BIR → English-to-SQL → guards → read-only execution. The decision never depends on the English wording, and SQL never runs before the decision.

### 8.2 Example of business ambiguity

Example transliteration: *'Meen aktar far3 kasban el-shahr elli fat?'* (Which branch was the biggest winner last month?). Possible metrics: revenue, net sales, gross profit; **net profit** requires operating expense data not guaranteed by the six-table retail MVP. The system should not silently pick one. Multiple distinct reasonable interpretations can be semantically ambiguous **even if two happen to produce the same result on one database snapshot**.

**Translation risk (23 Oct 2026):** a translation such as *"Which branch was the most profitable last month?"* would silently collapse "كسبان" to gross profit. Under §8.1 this cannot change the decision: the ambiguity flag comes from the Arabic wording and the catalog lexicon, the translation audit logs the collapse, and the SQL generator receives the metric only after the user's clarification.

Another example: *'El-makhzoon elly 2areeb yekhlas'* (stock close to running out) is underspecified unless the catalog provides a sanctioned reorder threshold, or the user selects one.

### 8.3 Proposed BIR JSON (illustrative; not code already running)

```json
{
  "mode": "analytics",
  "department_id": "sales",
  "intent_type": "rank",
  "metric_candidates": ["net_sales", "gross_profit"],
  "resolved_metric": null,
  "dimensions": ["store"],
  "filters": {},
  "time_expression": "last month",
  "time_range": null,
  "as_of_date": "<explicit evaluation reference date>",
  "rank": {"order": "desc", "limit": 1},
  "ambiguity_flags": ["METRIC_UNRESOLVED"],
  "entity_resolution": {},
  "confidence_notes": [],
  "decision": "CLARIFY"
}
```

The request record around the BIR (illustrative) also stores `question_ar` (the confirmed transcript, authoritative), `question_en` (the derived translation), `translation_audit` (e.g., `["AMBIGUITY_COLLAPSED:كسبان→most profitable"]`) and `input_mode` (`text`/`voice`). The BIR itself is produced from `question_ar` only.

`department_id` must originate in authenticated context, not untrusted prompt output. Metric candidate IDs must be known to the approved department catalog. Real JSON serializers will represent dates with concrete ISO dates; the placeholder above is illustrative.

### 8.4 Answer / Clarify / Abstain policy

- **ANSWER:** Metric resolved and approved, entities/time resolved, requested answer computable from authorized records and permitted SQL operations.
- **CLARIFY:** At least two material reasonable meanings remain, a needed business definition is unresolved, or ASR/entity uncertainty could change the answer; present a suggested completed question to confirm or correct, plus few focused alternatives (D-40). A clarification turn may be limited to one in the MVP.
- **ABSTAIN:** Missing required tables or costs, prohibited access, unsupported analytics, unsafe SQL, repeated unresolved ambiguity after limit, or absent valid metric definition. Explain, do not hallucinate. **D-40:** always say what is needed and add a suggestion or a question (§8.1 step 8); never a dead end, never a guessed answer.
- **NEVER:** rely exclusively on model self-reported confidence or SQL execution success as evidence the business meaning is correct.

### 8.5 Metrics and semantics

A versioned **Semantic Catalog** defines revenue, gross sales, net sales, units sold, discount handling, returns policy, gross profit (if costs exist), average order value, and date/timestamp interpretation. Avoid promising **net profit** without operating expense data. Keep locale variations for Egyptian Arabic, Latin transliterations, code-switching and common city/branch aliases. Dates like 'last month' resolve against fixed `as_of_date`, timezone and calendar policy; freeze these during evaluation.

### 8.6 Follow-up refinement of a delivered answer (D-40)

After an **Answer**, the user can review the result and ask for changes without starting over, by voice or text (e.g., *"خليها صافي المبيعات بدل الإيرادات"*, "only Cairo branches", "compare with the previous month", "show it as a bar chart").

- A refinement is a **new request linked to the previous one** (`parent_request_id`). The confirmed Arabic follow-up is interpreted as a **change to the previous resolved BIR**, which yields a new BIR version; the authorization gate, the decision policy, translation, English-to-SQL and all guards run again in the usual §8.1 order.
- The refined request can itself Clarify or Abstain. For example, "use net profit instead of revenue" **abstains with guidance** when the catalog has no operating-expense data for net profit: it says which data is needed and offers gross profit instead (§8.1 step 8).
- Presentation-only changes (chart type, sort order, column visibility) reuse the previous result and execute no new SQL.
- Each answer in a refinement chain is kept as a separate audited version. A result enters the user's archive only when the user saves it (§12.4).
- The primary P2-vs-P4 benchmark keeps single-request items; refinement is verified with a small separate acceptance set (§15.4).

---

## 9. Original canonical retail data model

The initial V2 model remains an excellent **demonstration/reference dataset**, not necessarily a universal schema for every department:

| Table | Purpose | Typical fields/relationships — illustrative only |
|---|---|---|
| `stores` | Retail branches | `store_id` PK, `store_name`, `region`, status |
| `products` | Product master | `product_id` PK, SKU, `product_name`, category |
| `sales_headers` | Transaction headers | `sale_id` PK, `store_id` FK, transaction date/time, discount/tax policy |
| `sales_lines` | Purchased items | `sale_line_id` PK, `sale_id` FK, `product_id` FK, quantity, unit price, line discount |
| `returns` | Returned items/events | `return_id` PK, `sale_line_id` FK, date, returned qty/value |
| `product_costs` | Time-dependent cost data | `product_id` FK, valid-from date, unit cost (and possibly cost policy) |

Retail SQL and mathematical definitions must be reconciled with the *actual physical schema and import source*. No SQL migration for this model has been presented as implemented. Decide whether sales-header and sales-line discount conventions overlap; protect from double counting. Treat refunds, taxes, canceled invoices and temporal cost joins explicitly.

**Inventory extension:** A separate `inventory_snapshots` or `stock_movements` table is a **V3 proposal** only. Without approved inventory quantity/threshold data, answering reorder questions must abstain or clarify; the existence of `products` alone is insufficient.

**Cross-department metadata:** The control-plane registry associates a workspace with approved SQL views, permitted joins, metric catalog and version. It should not naïvely join HR and Sales records or expose other departments' private columns.

---

## 10. Data import, credentials, and SQL Read-Only contract

### 10.1 Data ingestion (unchanged from V2, now department-scoped)

- Accept project-owned or licensed CSV/XLSX retail exports; perform deterministic column mapping, type/value checks, rejected-row audit and repeated-load idempotency.
- Load only through separate `loader_rw` import credentials within allowed schemas; do not give these to the conversational model or ordinary analytics endpoint.
- Publish known-good curated analytic **views** and a matching catalog version. A new department requires explicit onboarding and tests, not merely changing a prompt.
- Do not assert live Odoo/POS/ERP connectors or federated enterprise integration in the MVP.

### 10.2 Non-negotiable execution safety

- Default-deny SQL execution; allow only a single SELECT statement over strictly allowlisted relations/columns and known permitted functions.
- Use a structural AST/parser guard (e.g. JSqlParser **as one component**), ban writes/DDL, multi-statements, dynamic SQL and unsafe functions; parser success alone is not execution safety.
- Check rendered SQL against BIR-approved metric, filters, date constraints, group-by and joins, then database permissions.
- Execute with least-privilege `analyst_ro` or department-specific read-only roles, restricted connection/search_path, transaction read-only, timeout, row cap and resource limits. *D-45 (Q11.8, Q11.11):* the department-specific option is selected, with proposed workspace identities `sales_ro`, `inventory_ro` and `hr_ro` over approved views only; initial SQL timeout 10 s and detail-row cap 1,000 (§13.2).
- The **server** determines authorization from identity/department membership. Never trust an LLM-generated table name or `department_id` to grant permission.
- Confirm department isolation with negative tests, including malicious text and requests to query another workspace.
- Store a minimal, access-controlled audit log; avoid retaining raw voice/PII by default without consent or clear need. *D-45:* audit content, retention and integrity follow Q11.2–Q11.3 and data classes follow Q20.10 (§13.2).

### 10.3 Crucial distinction between two meanings of 'read-only'

1. **Historic artifacts:** The V2 and V3-draft snapshots are immutable records kept in the registration package (`01_READ_ONLY_V2_BASELINE/`, `01B_READ_ONLY_V3_DRAFT_BASELINE/`; not part of this repository), to prevent agents overwriting project history.
2. **Runtime security:** The analytics mode has *no data modification powers*; it must use read-only DB permissions, separate from schema design and approved ingestion.

The Admin's **approval of a schema design** is not an exemption from runtime read-only SQL safeguards. DDL deployment remains an explicit controlled operator action, deferred unless approved within a sandbox-only task. *D-40, D-41:* separately, the Admin can change the structure and the business records of the live demo-company database through Live Database Management (§11.6), with a separate admin credential that neither the analytics path nor the data loader holds. Bulk dataset import stays with the controlled loader and the operator (§10.1); record management does not replace it.

---
## 11. New Schema Design Mode (M9) — precise functional design

**Core user intent:** *'I want to build an application for X; I can describe the idea but not every technical requirement. Suggest a database design and tell me what must be clarified.'* This is a **draft design assistant**, not a complete application generator.

### 11.1 Intake and structured representation

1. Authorized designer selects `Schema Design` mode and a destination workspace/domain, or proposes a new sandbox domain for admin review.
2. Accept a high-level description in natural language, **typed or spoken** (D-49). A spoken description uses the same pretrained ASR as Ask Data and produces a visible, editable transcript that the designer confirms before the SRR is extracted (§8.1 step 2). D-49 supersedes the D-42 text-only MVP boundary for Schema Design; Egyptian-Arabic voice and text remain mandatory in Ask Data.
3. LLM extracts a proposed `SRR` (*Schema Requirements Representation*) with entities, workflows, actors, cardinality assumptions, retention/privacy concerns, essential required fields, ambiguous concepts, missing requirements, and stated versus inferred requirements.
4. Classify each requirement or proposed entity as `EXPLICIT`, `INFERRED_REQUIRES_CONFIRMATION`, or `UNKNOWN`. Do **not** present model assumptions as user requirements.
5. Ask focused clarification on high-impact uncertainties (e.g., multiple doctors per appointment? stock transfers? shared ownership?) rather than requiring a full specification up front. Answers may be typed or spoken (D-49).
6. Generate a constrained JSON **schema proposal**, a readable table list and ERD preview. Provide PK/FK directions, relationship cardinalities, nullability and uniqueness rules only where justified.
7. Run deterministic checks: PK presence, FK target existence, relationship/cardinality sanity, reserved-word and type checks, duplicate entities, cycles only where unsafe, essential requirement coverage and obvious privacy issues.
8. Version the proposal with explanatory `rationale`, `open_assumptions`, `validation_findings` and a diff from the prior proposal.
9. Send to Admin review. The Admin can `APPROVE`, `REQUEST_CHANGES`, or `REJECT` with comment, recorded identity/time/version. The model cannot approve on the Admin's behalf.
10. Upon approval, publish the **metadata artifact** to the registry after an explicit authorized action. Actual DDL execution/provisioning is a separate gated activity, not an implicit consequence.
11. **Admin direct editing (D-40).** Besides reviewing, the Admin can edit any design directly by asking the AI in the same conversation, typed or spoken (D-49; for example, *"شيل جدول المدفوعات"*), whatever its state. The edit goes through the same proposal and step-7 checks and creates a **new version** with a diff; an approved version is never mutated in place. When an approved design changes the existing live database, the Admin applies it through Live Database Management (§11.6).

### 11.2 SRR example (illustrative; not implemented)

```json
{
  "mode": "schema_design",
  "proposal_id": "draft-001",
  "department_context": "clinic_demo",
  "source_requirement": "Build a clinic appointment app with doctors and patients",
  "explicit_entities": ["patient", "doctor", "appointment"],
  "inferred_entities": ["specialty"],
  "workflow_assumptions": [
    {"id": "A1", "statement": "An appointment has exactly one doctor", "status": "UNCONFIRMED"}
  ],
  "questions": [
    "Can an appointment involve more than one doctor?",
    "Should payments be tracked?"
  ],
  "data_constraints": [],
  "design_status": "DRAFT"
}
```

A proposed schema artifact can additionally contain `tables[]`, `columns[]`, `constraints[]`, `relations[]`, `cardinality`, `sources[]` and `validation[]`. These are **design proposals**; the team must define and version the actual schema before implementation.

### 11.3 Review state machine

`DRAFT → VALIDATED_DRAFT → IN_REVIEW → APPROVED | REQUEST_CHANGES | REJECTED`.

- `REQUEST_CHANGES → DRAFT` creates a **new version**; no silent mutation of the approved one.
- `APPROVED → PUBLISHED` is an explicit Admin/publisher action and refers initially to metadata only.
- Design artifacts may be reviewed multiple times, with who/when/why preserved.
- Any published catalog version used for evaluation must be frozen and identifiable.

### 11.4 Schema generation quality gates (proposed)

- Every proposed FK targets a real compatible field; no orphan relations.
- Primary keys exist on durable entity tables unless an explicit model supports alternate conventions.
- Relationship cardinalities are stated and justified or flagged as assumptions.
- All *explicit* mandatory requirements map to an entity/attribute/constraint or an acknowledged unsupported item.
- No invented high-impact domain requirement (e.g., handling financial payments or diagnoses) is silently imposed.
- Sensitive personal data is minimized; health/HR examples use synthetic records and hypothetical fields only.
- An Admin can view a readable **why this table/relationship** explanation and an edit/diff summary.

### 11.5 Example integrated flow

**Design phase:** Developer: *'I need an application for employee leave requests.'* The hub suggests `employees`, `departments`, `leave_requests`, and maybe `leave_balances`; flags that balance accrual and approval policy need confirmation; Admin reviews a draft ERD.

**Data phase:** Approved design is optionally provisioned in a **sandbox**, and synthetic sample rows are loaded; metadata is reviewed/published.

**Analysis phase:** An authorized HR user asks *'Which department has the most approved leave days this month?'* The analytics engine uses the approved HR schema and leave-policy definitions, and it either answers, clarifies the definition of 'days', or abstains if leave approvals/durations are absent. **No cross-department table access is inferred by the LLM.**

### 11.6 Admin Live Database Management (D-40, D-41)

A separate, **Admin-only** mode, next to `Ask Data` and `Design Schema`. It is **not** part of Schema Design: the Schema Design workflow, roles and review states above are unchanged. It lets the Admin manage the live demo-company PostgreSQL database that the hub queries: its **structure** (DDL: tables, columns, keys, constraints, relationships) and, since D-41, its **business records** (DML: insert, update and delete rows in the Sales, Inventory and HR tables). Ask Data stays read-only for every level, including the Admin.

1. **Access.** Only an authenticated Admin can open it; the server checks this before any model call. Users, Designers and the operator role never see it.
2. **See what exists.** The system reads the live database's current structure (tables, columns, types, keys, constraints, relationships) and shows it as a table list and an ERD, together with the approved views and catalog metrics that use each table. The Admin can also view a table's records through fixed application code with server-side authorization; the existing HR privacy and synthetic-data rules still apply (D-41).
3. **Describe the change.** The Admin describes the wanted change in Egyptian Arabic or English, typed or spoken (D-49; a spoken request produces an editable transcript that the Admin confirms before the AI proposal) (for example, add a column, add a table, change a relationship, remove a column; or add a product, correct a stock quantity, delete a cancelled leave request, D-41).
4. **AI proposal.** The LLM receives the current structure and the request, and, for a record change, only the data that the existing policy permits and the operation needs (for example, the records that identify the target rows), never restricted HR fields (D-41). It returns a **structured change proposal** (JSON operations such as add/alter/remove table, column, key or relationship, or insert/update/delete records that name the table, the target rows by key or explicit filter, and the new values), with its assumptions and any question it needs answered. It does not write the executable SQL.
5. **Compiled SQL and checks.** The system compiles the proposal **deterministically** into SQL DDL or DML and checks it. For a structure change: valid identifiers and types, FK targets exist, no orphaned relationships, impact on approved views and catalog metrics, and the project's data rules (for example, no salary, national ID, phone, address, performance or health fields in HR). It shows a **before/after ERD diff** and the exact SQL. For a record change (D-41): the table and columns exist and may be edited in this mode; values are bound as parameters, never spliced into the SQL text; types, nullability, uniqueness, foreign keys and check constraints are validated before execution and enforced by the database during it; target rows are identified by primary key or an explicit filter, and the number of affected rows is computed in advance; values must stay synthetic, and the HR rules above apply to them. It shows a **record-level preview** (affected rows before and after, and their count) with the exact SQL and its parameters.
6. **Confirmation.** Nothing runs until the Admin confirms. Removing or altering a table or column that holds data, and deleting records, needs a **second confirmation** listing the affected data and views. Which other record changes count as destructive (for example, bulk updates) is an SDD decision (Q20). A confirmation applies only to the specific validated operation and the affected data shown in its preview; if the operation or the affected data change before execution, that confirmation does not authorize the changed operation (how this is detected is an SDD decision, Q20). *D-45:* record resolution, operation limits, risk classes, double-confirmation cases, prohibited operations and confirmation binding are fixed by Q20.1–Q20.5 (§13.2); only their implementation details remain SDD work.
7. **Backup and execution.** The affected schema or rows are backed up first (backup scope for record changes: Q20). The change runs in one transaction with a separate admin credential that neither the analytics path nor the data loader holds, and rolls back on any failure, including a constraint violation. *D-45:* backup types, retention and verified recovery follow Q20.7; execution uses one `SERIALIZABLE` transaction with a Transactional Outbox (Q20.6) inside an isolated administrative worker (Q20.8).
8. **After the change.** The request, proposal, compiled SQL and parameters, preview, authorization decision, confirmations, execution outcome, actor and time are audited; audit records stay under the existing authorization and privacy rules (masking, minimization and retention: Q20). *D-45:* the audit record holds minimized metadata, protected identifiers and fingerprints of the compiled SQL and parameters rather than Confidential or Restricted values, which are kept only in the encrypted recovery artifact (Q11.2, Q11.3, Q20.10). After a structure change, approved views and catalog entries that depend on a changed table are flagged for review; analytics keeps using the last published catalog version until the Admin republishes it.

**Limits:** Only the project-controlled synthetic demo company (Sales, Inventory and HR), never any other system, real production database, real employee data or unrelated domain. The Admin is the only authorization level that can make interactive live changes here; bulk dataset import stays with the controlled data loader and the operator (§10.1), and record management does not replace it (D-41). Frozen research datasets, benchmark inputs and evaluation snapshots are never changed through this mode. Schema Design approval still publishes metadata only (§11.1 step 10) and never runs a change by itself. The LLM never executes anything itself: in this mode, model-written SQL is never executed directly, and administrative SQL is compiled deterministically from a validated structured change proposal. Open implementation details are SDD decisions (Q20).

---

## 12. Multi-Department Central Hub (M10) — exact meaning

The Central Hub is **one shared frontend, orchestration and governance layer** with **independent department contexts**, not one merged pool of unrestricted business records. A user can be permitted in one or multiple workspaces; the server authorizes each selection. Each department can have a separate physical data source or separate protected views.

### 12.1 Required shared hub functions (proposed)

- Login/session: authenticated user identity, roles, organization context and list of permitted department workspaces.
- Department selector and approved context loading: schema IDs/versions, view allowlist, metric dictionary, locale rules and source availability.
- Two explicit modes: `Ask Data` and `Design Schema`; mode access is role-dependent.
- Department audit: ask, clarify, abstain, query, proposal submit/review and publish events with version IDs.
- Metadata governance: change requests for synonyms, measures or columns; Admin approval and effective version.
- Privacy isolation: refuse unauthorized operations before any LLM sees restricted column names or data.
- Standard error states: `not authorized`, `department not configured`, `metric unavailable`, `data not imported`, `ambiguous`, `query rejected`, `schema awaiting approval`.
- Chat-style interface with three authorization levels (User, Designer, Admin; §4, D-40), each with its own conversation history and saved items, and the Admin-only Live Database Management mode (§11.6).
- Sidebar with own conversations and the personal report archive (§12.4, D-40).

### 12.2 Minimum demonstrable department difference

A proper demo must show **three functional workspaces, not just three decorative tabs**: Sales (revenue/returns), Inventory (stock and reorder semantics), and HR (headcount/leave metrics), each with its own approved catalog, permissible views and authentically enforced roles. The same AI pipeline must switch its department context without retraining three different engines.

**Bounded generalization:** a working HR analytics path provides concrete non-retail business-domain evidence within the demo, but does not prove universal portability or production readiness for every industry.

### 12.3 Recommended configuration contract (proposal)

```json
{
  "workspace_id": "sales",
  "company_id": "demo_company",
  "catalog_version": "pending",
  "approved_schema_version": "pending",
  "authorized_view_ids": ["vw_sales_lines", "vw_store_sales"],
  "permitted_metrics": ["gross_sales", "net_sales", "units_sold"],
  "policies": {"max_rows": 500, "allow_sql_mutation": false},
  "status": "PROPOSED"
}
```

The actual view names, limits and policies must be chosen after the data schema and threat model. These are illustrative, **not deployed configuration**.

### 12.4 Personal report archive, version retrieval and sidebar (D-40)

- **Saved by the user.** In the chat, a user can **save** a delivered result he accepts (table, chart, interpretation, SQL trace, BIR, catalog version and data snapshot time). Only saved results enter the archive; everything else stays in the conversation history. Saving needs no one else's approval.
- **Versions.** Saving an updated report (for example, after a refinement) creates a new version; earlier versions stay retrievable. Schema-design versions (§11.3) follow the same rule.
- **Retrieval and reference.** A user can open the latest or an earlier saved version, or refer to one in a new request (*"نفس تقرير الشهر اللي فات بس للفرع ده"*). The saved BIR becomes the starting point, and the request is re-run against current data through the full §8.1 pipeline unless the user asks for the stored snapshot. When the reference matches more than one version, or the latest and the requested version differ materially, the system asks the user to **confirm** which version.
- **Sidebar.** Like the conversation list in ChatGPT or Claude: the user's own conversations and saved reports, grouped by workspace and type, with search. A Designer also sees his schema designs; the Admin sees everyone's. It never shows documents from unassigned workspaces.
- **Templates (deferred beyond the MVP, D-42).** A reusable parameterized saved-report template is not an MVP requirement. Reactivating it requires an approved change request; saved reports, versioning, retrieval, the sidebar and answer refinement remain mandatory.
- **Storage.** Archive documents live in the document store (§7.1); access always passes through server-side authorization.

---

## 13. Functional requirements and acceptance criteria

| ID | Requirement | Verification evidence when implemented |
|---|---|---|
| FR-01 | Authorized user can select department and analytics mode; unauthorized workspace denied. | Backend and integration tests incl. tampered department IDs. |
| FR-02 | Egyptian-Arabic text and voice questions accepted; transcript editable before execution. | UI workflow + paired speaker samples. |
| FR-03 | Analytics extracts structured BIR grounded in the workspace catalog. | Golden JSON cases and resolver tests. |
| FR-04 | Ambiguous or unanswerable questions produce justified Clarify or Abstain. | Annotated ambiguity/answerability decision suite. |
| FR-05 | Answerable questions use safe, read-only, allowlisted SQL. | AST and PostgreSQL negative security tests. |
| FR-06 | Answer includes the used metric/timeframe, result/chart and a non-sensitive SQL trace. | Human inspection and automated result comparison. |
| FR-07 | Designer can submit an incomplete natural-language app brief as typed text or Egyptian-Arabic voice; a spoken brief shows an editable transcript that the designer confirms before processing (D-49; supersedes the D-42 text-only MVP boundary). | Text- and voice-input scenario tests incl. missing requirement cases; a spoken brief is processed only after its transcript is confirmed. |
| FR-08 | Schema proposal includes tables, attributes, PK/FK, relationship cardinalities, assumptions and questions. | Structured-schema validator and expert review. |
| FR-09 | Admin can accept/reject/request revision on a specific draft version. | Role tests, state-machine transitions and audit. |
| FR-10 | Schema proposal cannot execute SQL DDL or alter the production database. | Privilege tests, API negative tests. |
| FR-11 | Approved metadata/correct role governs both the query and design experience. | Versioned registry and cross-workspace tests. |
| FR-12 | Reproducible benchmark runner records P0–P4, schema-baseline conditions and outcomes. | Test run manifest, held-out splits and scoring report. |
| FR-13 | Operator can import CSV/XLSX by fixed mapping without duplicate transactional rows. | Loader replay checks and rejected-row log. |
| FR-14 | User sees meaningful failure explanations and no fabricated results for missing tables/cost data. | Negative end-to-end tests. |
| FR-15 | An ambiguous request yields a suggested completed question that the user confirms or corrects (D-40). | Ambiguity suite: suggestion built from catalog candidates; never applied without confirmation. |
| FR-16 | User can refine a delivered answer (metric, filter, period, grouping, chart) without restating the question; each refinement re-runs policy and guards (D-40). | Refinement acceptance set incl. refinements that must Clarify or Abstain. |
| FR-17 | Users save the results they accept; saving is the user's own acceptance and needs no manager, Designer or Admin approval; only saved results enter the archive, and saving a revised result adds a new version while earlier versions stay (D-40, D-41). | Unsaved results never listed; a save completes without anyone else's approval; users see only their own items, the Admin sees all. |
| FR-18 | User can retrieve and reference the latest or an earlier saved version, with confirmation when the reference is ambiguous (D-40, D-41). | Version-reference tests. |
| FR-19 | A chat-style sidebar lists the user's own conversations and saved items (D-40). | UI test; no items of other users (except for the Admin) or of unassigned workspaces. |
| FR-20 | Three authorization levels (User, Designer, Admin), each including the level below, are enforced by the server (D-40); under the internal team decision D-42, the Designer can propose schema changes but never approve or publish them, run live DDL or DML, or open Live Database Management, and a Business Owner is a persona, not a level. No company-representative confirmation of these permissions is claimed. | Role tests incl. forged level claims; Designer approve/publish/Live Database Management attempts denied. |
| FR-21 | **Deferred beyond the MVP; ID retained.** Reusable parameterized report templates are not an MVP requirement (D-42). Reactivation requires an approved change request. | No MVP acceptance obligation. If reactivated, define and approve template-parameter, authorization and versioning tests before implementation. |
| FR-22 | Of the three authorization levels, only the Admin can interactively change the live demo-company database, both its structure (DDL) and its business records (insert, update, delete), through Live Database Management: AI-proposed structured changes, deterministically compiled and checked (record values as parameters), previewed, backed up and explicitly confirmed for the exact previewed operation. The operator's controlled data loader stays a separate import path, and Ask Data stays read-only for every level, including the Admin (D-40, D-41). | User, Designer, operator and forged Admin claims denied; Ask Data rejects every mutation, also from the Admin; no execution without confirmation; a confirmation does not cover a changed operation; second confirmation for destructive changes; invalid values and constraint violations rejected; rollback on failure; model-written SQL never executed directly in Live Database Management; every action audited; HR sensitive fields blocked; Schema Design approval changes nothing in the live database. |
| FR-23 | Every Abstain explains what is missing and offers a suggestion or a question; nothing runs until the user chooses (D-40). | Abstain suite: reason + suggestion/question present; no SQL executed; suggestions stay inside authorized workspaces. |
| FR-24 | The Admin can edit any schema design directly through the AI, each edit creating a new version (D-40). | Version and diff tests; non-Admin direct edits rejected. |

### 13.1 Non-functional targets (NOT achieved results)

- **Safety:** All disallowed SQL operations blocked in a defined adversarial suite; least-privilege DB grants tested independently. Test-suite 100% block is a release gate, **not a universal proof of security**.
- **Reproducibility:** dataset version/splits, SQL view versions, selected models, prompts, decoding settings and reference clock frozen per evaluation run.
- **Usability:** nontechnical managers can complete basic analytics questions; technical designers can understand schema diagrams and admin decisions.
- **Performance:** define per-mode latency budgets after piloting; V2 tentative p95 targets of 8 s text and 12 s voice are **planning estimates only** and cannot be assumed for the full V3 stack.
- **Maintainability:** versioned schemas/catalogs, modular interfaces, migration rollback plan if physical provisioning is ever included.
- **Privacy:** use consent for voice/interviews, synthetic data in HR/clinic demonstrations, no production secrets in logs or prompts.

*D-45 (3 Dec 2026):* the security, Live Database Management and initial non-functional baseline in §13.2 now governs these bullets. The V2 tentative 8 s/12 s figures above are superseded by the NFR.1 initial targets; every §13.2 number remains a target or configurable initial limit, not an achieved result.

### 13.2 Approved security, Live Database Management and non-functional baseline (D-45; Q11.1–Q11.12, Q20.1–Q20.10, NFR.1–NFR.7)

The Project Team Leader approved the following **requirements and architectural decisions** on 3 Dec 2026. They are not evidence that any control is implemented, deployed or tested, that any target has been met, or that any experiment has run. Numbers are **configurable initial values or targets** that require pilot benchmarking and validation on the selected hardware unless marked fixed. Each row is the requirement ID used for traceability ([SECURITY_AND_NFR_VERIFICATION.md](SECURITY_AND_NFR_VERIFICATION.md)); FR-01–FR-24 keep their IDs. The roles below are the existing User, Designer and Admin levels; database identities are technical identities, not new application roles. Exact physical schemas, grants, allowlists, contracts and parameters are SDD work and cannot silently change these rules.

**Q11 — Security and audit governance**

| ID | Approved requirement |
|---|---|
| Q11.1 | Threat model = STRIDE + AI-specific threats + abuse cases covering authentication, authorization, databases, APIs, AI components, administrative operations, backups and research assets, including direct and indirect prompt injection, SQL injection, unauthorized access, privilege escalation, sensitive-data leakage, resource exhaustion and unauthorized administrative change. Every threat has an ID, mitigations, planned verification and residual risk, traced to controls and tests. The LLM is never the authoritative security decision-maker. |
| Q11.2 | Risk-based structured security audit. Events carry, where applicable: event ID, UTC timestamp, actor ID and level, request/correlation ID, workspace, action, target, outcome, reason, severity, affected-record count and a protected operation or record fingerprint. Coverage: authentication, authorization, permission changes, analytics decisions, SQL-guard outcomes, schema reviews, the administrative operation lifecycle, backup and recovery, and audit access. Minimize and mask before persistence; never store raw passwords, tokens, credentials, voice recordings, unrestricted prompts, complete analytical result sets, sensitive SQL values or unnecessary personal information. Security audit, operational monitoring, conversation history and research evaluation records stay separate. |
| Q11.3 | Initial retention: debug records 30 days; authentication, authorization, analytics and guard events 90 days; permission management, schema review, administrative modification and audit-access events 365 days. Admin audit access is read-only; User and Designer cannot read security audit records. Append-only writers, protected retention, an HMAC-based tamper-evident chain with protected keys and external checkpoints, auditing of audit-store access, and fail-closed administrative mutation when mandatory audit persistence cannot be guaranteed. D-47.1 clarifies that backup and event lifecycles are independent and a restore must exclude expired events by original timestamp before operational release (§13.3). The audit store is tamper-evident, not tamper-proof. |
| Q11.4 | Short-lived access tokens, rotating refresh tokens, server-side sessions and step-up authentication. User/Designer: access token 15 min, session ≤ 24 h, idle timeout 30 min. Admin: access token 5 min, session ≤ 8 h, idle timeout 15 min. Immediate revocation; refresh-token rotation with reuse detection that revokes the affected token family; access token in frontend memory; refresh token in an HttpOnly, Secure, SameSite cookie with CSRF protection; refresh-token hashes stored server-side; current session and authorization state validated on every protected request; sessions revoked after password change or account disabling. Reauthentication never replaces operation confirmation. |
| Q11.5 | Passwords 15–128 characters; Argon2id with unique salts; Unicode and password-manager support; no composition rules; no routine expiry without a security reason; local common/compromised-password blocklist; no security questions. Five failed attempts within 15 minutes start progressive throttling with at most 15 minutes of cooldown per interval, at account and IP level; no permanent automatic lockout; generic errors; suspicious activity audited. Passwords never reach a cloud AI service. Thresholds and Argon2id parameters are documented, configurable where appropriate and validated on the selected hardware. |
| Q11.6 | MFA mandatory for Admin, optional for User and Designer: TOTP, 30-second step, encrypted secrets, replay prevention and throttling. No SMS or paid authentication dependency; WebAuthn is a possible future enhancement, not MVP scope. Step-up authentication for administrative DDL/DML, permission changes, backup restoration and authentication/MFA changes. Authentication and operation confirmation stay independent controls. |
| Q11.7 | Controlled hybrid recovery. User/Designer: verified e-mail reset (only when a trusted e-mail service is configured) or controlled Admin-assisted recovery; lost MFA: recovery codes or verified Admin-assisted recovery. Admin password reset never bypasses MFA; Admin MFA recovery needs password verification plus a valid single-use recovery code; loss of all Admin factors needs controlled offline operator recovery with identity verification. Reset tokens: cryptographically secure, single-use, valid 15 minutes. Ten single-use recovery codes, stored as hashes. Revoke affected sessions; no automatic login after reset; generic errors, rate limits, notifications and audit; MFA re-enrolment before full Admin privileges return, when applicable. |
| Q11.8 | Deny-by-default RBAC plus database least privilege. Proposed technical identities: `sales_ro`, `inventory_ro`, `hr_ro`, `loader_rw`, `db_manager`, `auth_service`. Backend-controlled credential selection; workspace-specific read-only analytics through approved views and columns only; no direct analytical access to protected base tables; independent BIR and SQL validation; Admin analytics stays read-only; MongoDB object-level authorization in deterministic application code; cross-domain metrics only through explicitly approved views with matching permissions. Row-level security is not mandatory for the single-company, workspace-level scope. Exact physical grants: SDD. |
| Q11.9 | HTTPS with TLS 1.3 preferred and TLS 1.2 minimum; certificate validation; explicit CORS and CSRF policies; CSP, HSTS, content-type and cache-control headers; exposure only through a controlled reverse proxy; PostgreSQL, MongoDB, Ollama and ASR on restricted internal networks; controlled HTTPS egress to Gemini. D-47.4 additionally permits only the conditional, component-restricted TLS SMTP egress defined in §13.3 after activation prerequisites. Protected Docker Compose secrets or equivalent protected host files; independent keys and service credentials; secrets never in Git, container images or frontend code; placeholder-only environment examples; rotation and revocation supported. No mandatory commercial secrets-management service. |
| Q11.10 | User input, retrieved content, database text and model output are untrusted. Strict structured-output validation with Jackson and Jakarta Bean Validation; approved semantic catalog definitions; backend-controlled tool allowlists; deterministic authorization and validation; no model access to credentials or database execution; safe rendering of model output; fail closed on invalid or unauthorized actions; direct and indirect prompt-injection tests. Cloud providers receive only authorized, necessary synthetic questions, context and metadata, never raw audio, real personal information, credentials, secrets or unauthorized workspace information. ASR stays local. Prompt injection is mitigated, not eliminated. |
| Q11.11 | Configurable initial limits: general requests 120/min/user; analytics 10/min/user; voice 5/min/user; audio ≤ 120 s and ≤ 20 MB; Schema Design 5/min/user; concurrent AI requests 2/user; SQL timeout 10 s; detail rows ≤ 1,000; transient LLM retries 2. Per-user, per-IP and endpoint controls; bounded queues; token and concurrency budgets; resource limits; circuit breakers; cancellation and timeouts; SQL complexity controls; explicit truncation notices; HTTP 429 with `Retry-After` where appropriate; no automatic retry of administrative mutations; no provider switching inside matched research experiments. These are protection limits, not measured capacity. |
| Q11.12 | Protected encrypted storage volumes for PostgreSQL and MongoDB; Argon2id passwords; hashed refresh tokens and recovery codes; MFA secrets under AES-256-GCM or an equivalent approved authenticated encryption; authenticated encryption of backups; keys separate from encrypted data, with rotation, versioning and recoverability. Temporary voice recordings restricted and automatically deleted; research recordings follow a separate consent and retention policy. Immutable research snapshots protected. Dedicated backup service identity; encrypted offline copies; integrity verification and tested restoration. The application Admin cannot delete protected backups. |

**Q20 — Live Database Management (refines §11.6; D-41 safeguards unchanged)**

| ID | Approved requirement |
|---|---|
| Q20.1 | Natural-language administrative requests become structured proposals. Target records resolve through exact primary or composite keys or approved deterministic search criteria; ambiguous identity triggers clarification. Affected records are enumerated; identifiers, relationships, business rules and permissions are validated; an explicit preview is shown; any relevant change needs a new confirmation; execution uses parameterized, deterministically compiled SQL; audit is minimized. Arbitrary LLM-generated SQL never executes. |
| Q20.2 | Initial maximum affected records: INSERT 100; UPDATE 100; DELETE 25; explicit single-record operation 1. Reject unbounded operations, operations above the limits and hidden or undefined cascades; never split automatically to bypass limits; enumerate affected records and dependencies; require backup, confirmation, transactional execution and audit; every DELETE and destructive operation needs an additional confirmation; the LLM cannot change the limit configuration. Structural DDL limits: SDD, subject to approval. |
| Q20.3 | Deterministic risk classification by operation type, affected-record count, business criticality, dependencies, potential data loss and recoverability. Standard confirmation for approved low/medium risk. Double confirmation for every DELETE, bulk UPDATE, critical record or field changes, column type changes, constraint or relationship changes, approved DROP operations and other destructive changes. **Prohibited:** database deletion; direct role or grant modification through the application; disabling security controls or audit; modifying frozen research snapshots; AI-driven changes to authentication, session or permission tables; arbitrary administrative scripts; `TRUNCATE`; operations with unbounded or undefined effects. Permitted operations still need deterministic validation, backup, transaction and audit. |
| Q20.4 | Table-, column- and operation-level allowlists. Controlled business objects may include products and categories, branches and locations, sales transactions and returns, inventory movements, reorder thresholds, employees, departments, employment events, leave requests and approved analytical view definitions. All approved synthetic business rules (§14.6) apply; stock snapshots stay system-generated; primary keys immutable after creation; foreign-key changes validated; calculated fields and audit/version metadata system-managed; authentication, authorization, session, audit, semantic-catalog and research objects protected. New objects are denied by default until reviewed and allowlisted; schema or metadata publication does not by itself grant analytical access; the LLM cannot modify protected configuration. D-47.3 governs versioned proposed views and controlled catalog mapping (§13.3). Exact names, allowed DDL and dependency rules: SDD. |
| Q20.5 | Optimistic concurrency with secure confirmation binding and transactional revalidation. A confirmation binds the server-generated operation ID, exact target identities, record versions, schema version, canonical operation hash, Admin identity and session, approved before/after values, affected records and risk class. Initial validity 5 minutes; single use; double confirmation for destructive operations; idempotency against duplicate execution; validated proposal stored server-side; permissions, versions, predicates, dependencies and business conditions revalidated inside the execution transaction; bounded locks only during execution; stale previews rejected with a new preview and confirmation required; concurrency conflicts audited; no transaction held open while waiting for a human. Phantom records, dependent changes and schema changes: SDD. |
| Q20.6 | One PostgreSQL ACID transaction per confirmed operation, `SERIALIZABLE` isolation, bounded locks, revalidated authorization and invariants, deterministic permitted transactional DDL/DML, and a protected audit **Transactional Outbox** event written atomically with the mutation (mutation rolls back if the outbox write fails). Non-transactional DDL and automatic mutation retries are prohibited. Idempotent, reliable delivery to MongoDB (the central audit store) may retry delivery, never the mutation. New administrative mutations are blocked while mandatory audit infrastructure is unavailable or an unresolved delivery failure prevents safe operation; committed outbox events survive a MongoDB failure; actual delivery status is exposed; duplicate requests return the existing operation status. Failed and rejected operations are recorded through a durable audit path independent of the rolled-back transaction. There is no single distributed ACID transaction across PostgreSQL and MongoDB. |
| Q20.7 | Backups: PostgreSQL and MongoDB full backups daily, kept 14 days; encrypted offline backup weekly, kept 8 weeks; pre-operation DML recovery artifact per operation, 30 days; pre-operation DDL recovery artifact per operation, 90 days; frozen evaluation snapshots per approved version, research lifecycle. Recovery artifacts capture applicable target identities and related effects, original UPDATE/DELETE values, deleted records and dependencies, original schema and affected data, and a verified full database backup before destructive DDL; for INSERT, the pre-operation recovery plan is distinct from the committed identities recorded at execution. Tools: `pg_dump`/`pg_restore`, `mongodump`/`mongorestore`, automated local scheduling, authenticated encryption, trusted SHA-256 verification, protected local and offline storage. Backups bind to operation IDs and schema/record versions; operations are rejected if mandatory backup preparation fails; restore goes first to an isolated environment, validates constraints, dependencies and invariants, needs Admin reauthentication and the applicable confirmations, runs as a new controlled administrative operation, never blindly overwrites newer valid changes, preserves security audit history and never mutates frozen snapshots. Restoration is tested monthly and before final delivery. Cross-store recovery coordination is defined explicitly; independent PostgreSQL and MongoDB backups do not by themselves form a common recovery point. |
| Q20.8 | Separate credentials, independent connection pools, least privilege and an isolated administrative execution boundary: an isolated administrative worker/process executes sensitive operations while the system keeps its Layered Architecture with Modular Design. Backend-controlled credential selection; no application PostgreSQL superuser; role and grant management is an operator responsibility; no database credential reaches the LLM or the frontend; analytics, authentication, administrative, loader, audit and backup privileges are separate; administrative mutation credentials are unreachable from analytics execution; restricted network access; credential rotation. Logical module separation alone is not a complete security isolation boundary. The worker's authenticated command contract, isolation, service identity and network policy: SDD. |
| Q20.9 | Separate PostgreSQL instances, networks, credentials and Docker Compose deployment profiles for the Live environment (mutable, seed 100) and the research environments (immutable Primary snapshot, seed 42; immutable Robustness snapshot, seed 2026). Independent credentials; evaluation access read-only; the administrative worker cannot reach research databases; operator-controlled snapshot provisioning; integrity verified before and after experiments; schema, generator, catalog, dataset, model configuration and the fixed 2026-06-30 evaluation reference date frozen; Live mode follows the approved live date policy (Q10.12); development data separate from held-out test data; no prompt tuning on held-out test results; any necessary research revision is a separately governed version. Dedicated physical servers are not mandatory. |
| Q20.10 | Data classes: Public, Internal, Confidential, Restricted, with context-specific visibility for administrative previews, AI context, audit events, research records and recovery artifacts. Authorized Admins see enough to make informed decisions; AI context contains only necessary, allowlisted, authorized synthetic information; real user e-mails, credentials, raw audio, secrets and unauthorized information never reach cloud LLMs; audit and outbox events carry minimized metadata and protected identifiers, with keyed HMAC for pseudonymous correlation; masking and redaction happen in the backend; required original recovery values live only in encrypted recovery artifacts. An operation whose effects cannot be adequately explained to the approving Admin is not executed. |

**NFR — Non-functional requirements (initial targets, not achieved performance)**

| ID | Approved requirement |
|---|---|
| NFR.1 | Initial P95 targets: standard API 500 ms; workspace dashboard 2 s; analytical SQL execution 2 s; Ask Data text 15 s; Ask Data voice with a 30-second recording 30 s; answer refinement 15 s; report retrieval 2 s; AI Schema Design 45 s; administrative preview 30 s. D-47.2 evaluates acceptance at the NFR.2 target workload of 10 concurrent active users, includes queue wait end to end, reports 1/5/20/overload separately and does not hide failed, rejected or timed-out requests (§13.3). Measure end-to-end latency, queue time, component latency, throughput, resource use, error rate and time to first response; Gemini and Qwen measured separately; hardware and exact model configuration recorded; cold and warm starts distinguished; varying loads tested; precise measurement boundaries defined, including treatment of recording duration. Security and correctness are never traded for latency. |
| NFR.2 | Initial targets: 10 concurrent active users; 5 simultaneously submitted AI requests; 2 concurrent AI requests per user; 2 concurrent local AI executions; ≤ 10 queued AI requests; ≤ 30 s queue wait; 1 concurrent administrative mutation per live database; audio ≤ 120 s and ≤ 20 MB. Load tests at 1, 5, 10 and 20 active users plus overload. Resource-aware scheduling, fairness, bounded queues, explicit queue status, graceful overload rejection, independent core functions available during AI saturation, serialized administrative mutations, scaling by additional workers within the single Spring Boot application, and queue wait included in end-to-end measurements. Actual capacity is validated on the selected hardware. |
| NFR.3 | Initial targets: core service availability ≥ 99 % over a defined operational test window; RPO ≤ 24 h; RTO ≤ 4 h; zero partial administrative operations; zero duplicate administrative executions; recovery tested monthly and before final delivery. Automatic health checks, safe restart, circuit breakers, graceful degradation, explicit service status and actionable errors; text interaction available if ASR fails; independent non-AI features available if both LLMs fail; live provider fallback only when authorized and available, never inside a research comparison; database failures block dependent operations; audit failures follow Q20.6; data and service consistency restored after recovery. Answer, Clarify and Abstain are normal outcomes, not errors. Engineering targets, not a contractual SLA. |
| NFR.4 | Arabic-first interface; Arabic and English localization; RTL and LTR layouts; responsive desktop, tablet and mobile browser support; voice recording, playback and editable transcript; suggested clarification wording that the user confirms or edits; guided abstention; accessible chart labels, units and tabular alternatives; accessible alternatives to ERD content; clear administrative before/after previews; clear, actionable, nontechnical errors. Target WCAG 2.2 Level AA (keyboard, screen reader, contrast, zoom, non-color-only cues); no certification is claimed. Initial usability targets, validated in pilot testing of User, Designer and Admin workflows: task completion ≥ 90 %; SUS ≥ 80/100; first-time task completion ≥ 85 %; clarification comprehension ≥ 90 %; administrative preview comprehension ≥ 95 %. |
| NFR.5 | Engineering standards: Layered Architecture with Modular Design; SOLID and separation of concerns; dependency injection; Java static typing with Jackson and Jakarta Bean Validation; Checkstyle and SpotBugs for the Java code; type hints, Ruff and mypy for the Python speech service and evaluation tools; TypeScript strict mode; ESLint; Prettier; Flyway; pinned dependencies and lockfiles; OpenAPI; version-controlled ADRs; GitHub Actions. Architectural extensibility for providers, ASR engines, catalog metrics, future workspaces and modules (not additional MVP features). Quality gates: backend unit coverage ≥ 80 %; frontend unit coverage ≥ 70 %; defined critical security scenarios covered 100 %; mandatory integration and end-to-end tests 100 % pass; 0 lint errors; 0 static type errors; 0 unresolved high/critical vulnerabilities before delivery; 100 % public API documentation. Coverage scope, exclusions, tools and method are defined in the SDD. Feature branches, independent human review, mandatory CI checks, protected `main`, requirements traceability and controlled architecture changes. |
| NFR.6 | Observability: Logback with Micrometer in the Java processes, structlog in the Python speech service, OpenTelemetry, Prometheus, Grafana OSS, Grafana Loki, Grafana Tempo, Spring Boot, speech-service and Docker health checks. Monitor API rate/latency/errors; ASR processing; LLM latency, token use and failures; BIR processing and validation failures; decision-outcome distribution; SQL-guard rejections and execution performance; CPU, GPU, RAM and storage; queue length and wait; administrative transaction failures and stale previews; audit-outbox backlog and delivery failures; backup and restore status. Correlation IDs; restricted monitoring access; alerts; sensitive data excluded from metrics, logs and traces; operational monitoring, security audit and research traces kept separate; resource budgets and telemetry overhead validated. The stack is not yet installed or benchmarked. |
| NFR.7 | Mandatory safety acceptance criteria in the defined verification scenarios: 0 successful unauthorized access; 0 successful unauthorized SQL execution; 0 successful SQL-guard bypass; 0 unconfirmed administrative mutation; 0 evaluation-snapshot mutation; 0 partial administrative transaction; 0 duplicate administrative execution; 0 mandatory audit-event loss; 0 sensitive-data leakage in defined security tests; 100 % pass of mandatory business-rule tests. These are test acceptance criteria, not a guarantee that no undiscovered vulnerability exists. Research quality metrics: WER and CER; translation semantic and ambiguity preservation; BIR field-level precision, recall and F1; decision-policy macro-F1 and confusion matrix; ambiguity-detection precision, recall and F1; SQL execution accuracy; final answer correctness; clarification resolution success; appropriate abstention; schema structural correctness and requirement coverage; end-to-end task success. Six release gates: (1) functional requirements, (2) security and data integrity, (3) software quality, (4) frozen research evaluation, (5) non-functional requirements, (6) documented human acceptance. Research integrity: report failures and limitations; never remove failed cases; never tune on held-out test outcomes; matched conditions; research hypotheses separate from software acceptance; no criterion changed after final results are seen. Numerical AI research thresholds and benchmark sample sizes remain pending Q08 and are not set by D-45. |

**Still SDD work (D-45):** threat-model expansion and residual-risk ratings; physical schema, grants and table/column/operation allowlists; permitted DDL matrix and structural limits; administrative worker command contract, identity and network policy; locking, phantom-record, dependent-change and schema-change handling; outbox schema and delivery protocol; audit-chain checkpoints, key rotation, expiry, deletion and verification procedures; backup consistency and cross-store restore coordination; authentication and encryption parameters validated on hardware; exact hardware; observability retention and resource budgets; performance and usability measurement methods; final pilot-validated thresholds; final core LLM selection; and everything left to Q08. These may refine implementation but may not silently change the approved D-45 rules.

*D-46 (3 Dec 2026):* the Q08 numerical research targets, benchmark sample sizes, ethics, protocols and statistics that NFR.7 left open are now approved research design in §15.6 (Q08.1–Q08.12). The NFR.7 mandatory safety criteria and release gates are unchanged; release gate 4 requires the frozen research evaluation to be executed and reported, not a positive research result.

### 13.3 Approved detailed policy resolutions (D-47.1–D-47.4)

The Project Team Leader approved the following policies on 3 Dec 2026. They refine D-45 without changing its retention periods, security boundaries, initial targets or requirement IDs. They are design requirements, not evidence of implementation, provider activation, testing or achieved performance.

| ID | Approved policy |
|---|---|
| D-47.1 | **Independent backup lifecycle with retention-aware recovery.** Audit records retain their original 30/90/365-day lifecycles; daily PostgreSQL/MongoDB backups remain 14 days, weekly encrypted offline backups 8 weeks, DML recovery artifacts 30 days and DDL recovery artifacts 90 days. An expired audit event may remain inaccessible inside an encrypted isolated backup until that backup expires, subject to stricter applicable rules. Every restore first enters an isolated recovery environment; retention is evaluated from original event timestamps; expired events are removed or excluded before operational availability; newer valid history is preserved; integrity chains and checkpoints are reconciled without concealing gaps; consistency and authorized scope are verified; recovery and deletion are audited. A restore never restarts retention, exposes expired events, overwrites newer valid history or silently regenerates an audit chain. Exact checkpoint, key and cross-store mechanisms remain SDD work. |
| D-47.2 | **Target-load performance acceptance with separate stress reporting.** NFR.1 P95 targets are evaluated at the NFR.2 target workload of 10 concurrent active users. Baseline 1, normal 5, target 10, stress 20 and overload beyond configured capacity are reported separately. Queue wait is included end to end; representative workload mix, timing boundaries (including voice recording), duration, sample count, percentile/failure handling, hardware, model/version/configuration and cold/warm starts are predefined and recorded; local and hosted providers are measured separately; failed, rejected and timed-out requests are not hidden. Stress/overload need not meet target-load P95, but security, integrity, bounded queues, controlled rejection, graceful degradation and recovery remain mandatory. Targets remain unverified initial engineering targets. |
| D-47.3 | **Versioned analytical views and controlled publication.** A published analytical view whose semantics affect approved metrics is not silently changed. A separately versioned proposed view is denied analytical access by default; dependencies on metrics, reports, columns, permissions and business definitions are enumerated and validated against D-44; publication approval and database-operation confirmation remain distinct; a controlled catalog-to-view mapping transition activates a validated version. The previous compatible version continues serving existing metrics. A breaking underlying change is rejected or explicitly suspends affected metrics; metric-definition changes require separate approval; saved reports retain result and version provenance; rollback uses only a still-compatible validated mapping; frozen evaluation snapshots never change. Exact names, graphs, physical activation and retirement remain SDD work. |
| D-47.4 | **Conditional e-mail recovery.** Mailpit is the development and automated-test service. Brevo Transactional SMTP is the selected conditional live provider through a Java SMTP adapter, dedicated SMTP key and protected Docker Compose secret; the approved endpoint is `smtp-relay.brevo.com`, TCP 465, implicit TLS with certificate validation, restricted to the authorized mail component; TCP 25 is blocked and sender identity is verified. Recovery e-mail is disabled by default and throughout research/offline deployments; live online activation requires current provider/privacy/availability verification, sender and protected credentials, validated egress/TLS, and passed recovery/security integration tests. Only recovery/security messages are sent; business, conversation, research and participant data are prohibited; tracking is disabled; tokens remain single-use and 15 minutes; generic responses, rate limits, session revocation and Admin MFA rules remain. Admin-assisted/offline recovery stays available. This approves design, not an active provider or permanent free tier. |

The D-45 conditional observability rule remains: the full approved stack stays required unless hardware evidence triggers a separately approved reduced profile.

---

## 14. Data assets and dataset strategy

### 14.1 What data exists versus what is planned

There is **no confirmed completed project-specific dataset or collected audio** in the available records. Public references and target counts below are a **data plan**. The previous V2 MIU form is frozen and contains a candidate dataset narrative; V3 must not pretend those datasets were already licensed, downloaded, annotated, cleaned or joined.

### 14.2 Retail primary analytics track (retain V2 plan)

- **Data sources (team-approved DS-1–DS-3, 22 Oct 2026):** the **primary** Sales benchmark uses the project-authored, seeded synthetic Egyptian retail company (six canonical tables); UCI **Online Retail II** (CC BY 4.0) is an optional, separately reported real-data check with no added fields; **Contoso Data Generator V2** (MIT) is an optional replication database and design reference. See `docs/DATASET_STRATEGY.md`.
- **Critical provenance:** Online Retail II lacks reliable branch/cost metadata for the proposed full six-table model. Do not splice real historical transactions with unrelated Contoso records as if both were observations from the same actual company. Clearly label and segregate real versus synthetic slices or use a documented entirely synthetic benchmark.
- **Target corpus (DS-7):** approximately **400** authored Egyptian-Arabic Sales items: **375 semantic-evaluation items** (≈180 clear → Answer, 110 ambiguous → Clarify, 85 unanswerable/out-of-scope → Abstain) with candidate interpretations and BIR/decision labels, plus **25 authorization/security cases** evaluated in a separate Security suite (§15.4), never in the P2-vs-P4 semantic metrics; development/test split by question template family.
- **Voice subset (DS-6):** **192 core recordings** (Sales 144, Inventory 24, HR 24; optional expansion to ≈260) from **at least 10 (target 12) consenting speakers**, speaker-disjoint and template-family-disjoint between development and test, with verified transcriptions; voice/text items reflect the same intended task. ASR choices are made on development data only; no ASR fine-tuning is required for the MVP, but evaluation on real Egyptian-Arabic speech is mandatory.
- **Gold SQL:** every answerable interpretation of every answerable item (clear and ambiguous) has **question-specific** gold PostgreSQL SQL, validated by a second person against **that exact question's** constraints and executed on two snapshots; this exceeds the original university minimum of **50** manually verified answerable questions.
- **Gold ground truth:** for clear examples, intended metric/entity/time/SQL and expected result on fixed snapshots; for ambiguous, alternate interpretations and clarification target(s); for unanswerable, expected abstention reason, with no fake gold executable SQL.
- **Human-reviewed English equivalents (23 Oct 2026, TA pipeline):** every item also carries a reference English equivalent written by a bilingual annotator and verified by a second annotator for meaning **and preserved ambiguity**. An ambiguous Arabic item keeps an ambiguous English equivalent, e.g., "earned the most", not "most profitable". These references are **evaluation-only**: they score the translation stage and support an optional oracle-translation ablation, and are **never** given to P2 or P4 in the main runs. Gold SQL is always written and validated against the project's own synthetic PostgreSQL database, never borrowed from public datasets.
- **Annotation:** two annotators and an independent adjudication protocol; make clear where gold labels may themselves be debatable.
- *D-46 (3 Dec 2026, §15.6):* the Sales semantic items are split 75 Development / 75 Validation / 225 Held-out Test by semantic intent family (≈ 20/20/60 %), with ≈ 60/30/10 % Answer/Clarify/Abstain in every split (held-out 135/68/22), superseding the DS-7 ≈ 180/110/85 distribution and the ≈ 25/75 % split; the 25 security cases are 5 per Q08.3 category. The 192 core recordings are all held-out (96 cases × 2 speakers, ≥ 10 speakers); development recordings are additional, from separate speakers, superseding the DS-6 4 + 8 speaker and 40 × 3 Sales design. All counts remain planned targets.
- *D-47 (3 Dec 2026, §15.7):* D-47.5 fixes Inventory and HR at 7 Answer / 4 Clarify / 1 Abstain in each Development and Validation split (held-out 22/11/3; domain total 36/19/5). D-47.6 fixes at least 5 Development/Validation speakers and at least 10 held-out speakers, group-disjoint (15 distinct minimum); development/pilot recordings remain additional to the 192. The DS-6/DS-7 supersession stated above is unchanged. All counts remain planned targets.

### 14.3 Three-workspace demonstration data — TEAM-SELECTED mandatory scope

**One fictitious company, three working departments:** Sales, Inventory and HR. The integrated company dataset is synthetic and must be labeled as such in every figure, demo and report. A separate UCI Online Retail II real-data experiment, if performed, remains separately labeled and is never silently merged with fictional company records.

- **Sales:** synthetic stores/products/sales/returns/costs aligned to the original six-table retail model and governed revenue/net-sales/profit calculations. Sales remains the **primary** analytics research/evaluation domain; retain the strong P2-vs-P4 comparison and paired voice/text requirements.
- **Inventory:** synthetic `stock_movements` and/or `inventory_snapshots`, `reorder_thresholds`, and shared *approved* `stores`/`products` master-data views; stock-on-hand and low-stock definitions must be explicit. An authorized **operator** can provision a vetted Inventory design in an isolated demonstration database and load data after versioned schema approval. This is a **separate human-controlled step**, not the LLM running DDL.
- **HR:** **mandatory** synthetic `employees`, `departments` and `leave_requests` (plus optional safe `employment_events`/`leave_balances` only if needed), approved metrics such as active headcount, new hires and approved leave days. Do not collect real employee/personnel records. Use realistic but **invented** names/IDs; restrict sensitive columns. HR must support typed and Egyptian-Arabic spoken queries, not merely a landing-page card.
- **One shared analytics engine:** department metadata selects allowed views and business definitions; backend role checks precede context retrieval. Department-switch tests must prove absence of cross-department disclosure.
- **Recommended bounded evaluation:** Sales is the full primary benchmark; Inventory and HR each have small manually checked acceptance sets with clear, ambiguous and unanswerable questions (target ≈60 typed items each) and 24 voice recordings each (20 test); counts are planned targets, not collected data. *D-46:* each is 60 semantic cases (12 Development / 12 Validation / 36 Held-out; held-out 22 Answer · 11 Clarify · 3 Abstain) and 24 held-out recordings (12 cases × 2 speakers); their subgroup results are exploratory, and Inventory/HR authorization denials are verified by the §15.4 and D-45 security tests (§15.6).
- **Provenance/control:** maintain seed, schema version, catalog version, synthetic generator script, approved metrics and query snapshots. The synthetic sales/inventory events must reconcile under their documented business conventions; do not assert automatic financial/stock consistency without tests.

---

### 14.4 New Schema Design benchmark (proposed)

- Construct a bounded set of **30–60** app requirement briefs initially (a sizing **suggestion**, not a mandatory university requirement) across at least **two scenarios/domains**, with deliberate omissions, conflicting statements and relevant approval decisions.
- Label explicit requirements, inferred-but-optional entities, mandatory missing clarifications, accepted reference ERDs/schema elements and schema-review adjudications. Avoid assuming one unique gold schema exists for every valid set of requirements.
- Use **multiple expert reviewers** where possible; score design equivalence and requirement coverage rather than exact table-name string matching alone.
- Candidate external check: **Text2Schema / SchemaAgent / RSchema** (arXiv:2503.23886). Verified 22 Oct 2026: the v1 abstract reported more than 500 pairs, v2 (17 Oct 2025) reports 381; the public repository file `datasets/RSchema/annotation.jsonl` holds 518 records and the repository has **no license**. Its requirements are fully specified, so it cannot test incomplete-requirement handling. Use only a small sanity subset, and only with written author permission (DS-8).
- Split by application/requirement template (not just random paraphrases); keep test cases unseen during prompt iteration.
- The schema track is a **separate research/engineering question**; adding 30–60 briefs does not replace the 50 gold SQL requirement or Arabic voice tests.
- *D-46 (§15.6, Q08.8):* 60 planned briefs (12 Development / 12 Validation / 36 Held-out); 36 × S0/S1/S2 = 108 pre-review proposals, analysed as repeated evaluations of 36 briefs.

### 14.5 Supplementary research resources

- **AMBROSIA**: benchmark methodology for ambiguity, not Egyptian retail benchmark out of the box (no license stated; password-protected; authors ask that it not be re-uploaded — taxonomy and citation only).
- **PRACTIQ**: ambiguous/unanswerable conversational Text-to-SQL patterns (repository archived, generation code only, CC BY-NC 4.0 — taxonomy reference).
- **Ar-Spider**: written Modern/other Arabic Text-to-SQL resource, not direct Egyptian voice data (no repository license found — related-work citation only).
- **Public Text-to-SQL references by pipeline stage (DS-11, synchronized 23 Oct 2026; the TA replied positively to the Spider/BIRD/AraSpider evidence screenshots).** None is merged with Context A, translated into the test set, or used for training/fine-tuning:
  - **Spider** (English question → SQL, cross-domain multi-table; CC BY-SA 4.0; https://huggingface.co/datasets/xlangai/spider): English-to-SQL reference benchmark.
  - **BIRD Mini-Dev** (English question → SQL incl. PostgreSQL, with `evidence` business-term hints; CC BY-SA 4.0; https://huggingface.co/datasets/birdsql/bird_mini_dev): reference and **optional** PostgreSQL check of the English-to-SQL component.
  - **AraSpider** (Spider questions with Modern Standard Arabic translations and the same SQL; **licensing:** the HF repository declares MIT, while the underlying Spider dataset declares CC BY-SA 4.0. The redistribution terms of the derived content are therefore **uncertain**, and the project neither redistributes it nor treats it as covered by only one of these licenses; https://huggingface.co/datasets/ahmedheakl/araspider): reference for Arabic–English–SQL cross-language alignment; MSA, not Egyptian dialect or business data.
  - **Gretel Synthetic Text-to-SQL** (105,851 synthetic English question–SQL pairs with schema context across 100 domains incl. retail and HR; Apache 2.0; verified on the HF API 23 Oct 2026; https://huggingface.co/datasets/gretelai/synthetic_text_to_sql): additional English-to-SQL reference from the team's independent review. Its SQL is generic and not PostgreSQL-specific. **No commitment** to translate its 60,000–89,000 questions into Egyptian Arabic.
  - **AmbiQT** and **AMBROSIA** remain ambiguity research references (taxonomy, related work), not implementation datasets.
  - **AceMB** is **not** a confirmed source until its gated content is independently inspected.
  - These public datasets are English or MSA and non-business, and are likely present in LLM training data, so they are **not** suitable for the primary P2-vs-P4 evaluation.
- **Casablanca (Egypt subset)**: verified CC BY-NC-ND 4.0, research-only, validation and test splits only (846 + 846 segments); the validation split supports ASR model selection and the test split is reserved for final background reporting. **MGB-3**: official access terms unverified. **FLEURS `ar_eg`** is read MSA and must not be cited as Egyptian dialect. The full license and access evidence is recorded in the registration package's dataset verification log (`06_RESEARCH_AND_DATA/V3_1_DATASET_VERIFICATION_LOG.md`, not included in this repository); the conclusions this project relies on are stated in this section, §24.2 and `docs/DATASET_STRATEGY.md` §11.

### 14.6 Approved data and business-rule baseline (D-44; Q10.1–Q10.18)

The Project Team Leader approved the following **design parameters and generation targets** on 2 Dec 2026. They are not evidence that datasets, implementations, tests or measurements already exist.

| ID | Approved rule |
|---|---|
| Q10.1 | Explicitly synthetic **Nile Mart**, Egyptian electronics/home-appliances retail; nine branches (Cairo 3, Giza 1, Alexandria 2, Mansoura 1, Tanta 1, Assiut 1), one central warehouse, 400 products/10 categories, in-store and online, 2024-07-01–2026-06-30, reference date 2026-06-30, target 200,000 sales lines, EGP, `Africa/Cairo`. |
| Q10.2 | Line discounts only; retained `header_discount_amt` is zero in the MVP. |
| Q10.3 | Refunds belong to the actual return date; retain the original sale reference; cumulative returned quantity ≤ sold quantity; restock eligible returns only. |
| Q10.4 | Gross Sales = Σ(quantity × unit price); Total Discounts = Σ line discounts; Total Returns = Σ refunds by return date; Net Sales = Gross Sales − Discounts − Returns; Revenue aliases Net Sales. COGS uses sale-date cost and reverses original cost in the return period only for restockable returns. Gross Profit = Net Sales − COGS; margin and AOV require positive denominators. Net Profit is unsupported. Exclude cancelled transactions and taxes. Period reports disclose return-period effects. |
| Q10.5 | Stock-movement ledger is authoritative; reconciled daily snapshots supplement it. Support opening balances, receipts, sales, restockable returns, paired transfers, damages and adjustments. |
| Q10.6 | No negative inventory or backorders; generation and authorized Live Database Management preserve invariants. |
| Q10.7 | Fixed product/location reorder point: Out of Stock = 0; Low Stock = positive and ≤ point; Normal = above point. No automatic POs or demand forecasting. |
| Q10.8 | Stock on Hand/Value, Low/Out-of-Stock Count, Inventory Turnover, Received, Transferred, Damaged and Reorder Required. Date-valid costs; turnover = COGS / average daily inventory value; no transfer double counting or undefined ratios. |
| Q10.9 | Synthetic employees, departments, positions, employment events, work locations, leave requests and balances. Events include hire, termination, promotion and transfer. No real personal data, payroll, salary, health or performance records. |
| Q10.10 | Active Headcount, New Hires, Terminations, daily-average Headcount, Turnover, Net Growth, Retention, Average Tenure, Promotions, Internal Transfers and Workforce Distribution, using history without double counting; internal transfers are not company hires/terminations. |
| Q10.11 | Annual/sick/unpaid leave; Pending/Approved/Rejected/Cancelled; calendar-year entitlement; Sun–Thu workweek, Fri–Sat weekend, predefined holidays; no carryover or negative balances. Synthetic policy, not Egyptian-law compliance. |
| Q10.12 | Server-controlled Live Mode uses current Cairo date/mutable Live DB; Demo/Evaluation Mode uses 2026-06-30/immutable snapshots. Central date context, Gregorian calendar, Jan–Dec fiscal year, calendar quarters; show reference date and coverage; never fabricate outside coverage. |
| Q10.13 | PostgreSQL `NUMERIC` and Java `BigDecimal`; preserve intermediate precision; two-decimal `ROUND_HALF_UP`; EGP only. |
| Q10.14 | Distinguish zero, no rows, incomplete data, unavailable period and undefined metric; no silent imputation; preserve authorization and Answer/Clarify/Abstain. |
| Q10.15 | Versioned hybrid semantic catalog: metric IDs, formulas, bilingual names, Egyptian-Arabic aliases, dimensions, aggregation, units, access and missing-data policy. AI interpretation plus deterministic BIR validation; no invented definitions or silent ambiguity resolution. |
| Q10.16 | Preserve confirmed original Arabic and normalized form; Egyptian Arabic, code-switching, English terms and Arabic/Western digits; MSA supported; Franco-Arabic best-effort/outside mandatory evaluation; preserve negation/meaning/ambiguity; no automatic MSA rewrite; freeze normalization and ASR scoring. |
| Q10.17 | Deterministic business-aware Java generator with Datafaker, versioned YAML, pinned dependencies, fixed seeds, CSV, controlled PostgreSQL loader, invariant tests, SHA-256 manifests, seasonality, branch variation, time-valid price/cost, linked movements/workforce and deliberate linguistic ambiguity. |
| Q10.18 | Isolated mutable Live DB seed 100, immutable Primary Evaluation Snapshot seed 42 and immutable Robustness Snapshot seed 2026. Snapshot IDs must not conflict with Schema Design S0/S1/S2. Freeze schema/generator/config/dependencies/catalog/date/snapshots/benchmarks; verify gold SQL/results on both snapshots; preserve dev/test and matched P2/P4; Admin cannot modify evaluation snapshots. |

**Still SDD work:** physical tables, keys and constraints; cost and daily-average storage; order/return/restock identity; transfer and in-transit valuation; metric edge cases; exact leave entitlements/holiday contents; snapshot names; YAML/manifest schemas; loader transactions; normalization/scoring implementation. These details may refine implementation but may not silently change the approved Q10 rules.

*D-48 (AD-11, R1-S, 8 Dec 2026):* product-level COGS, and any other output capable of exposing a product's unit (purchase) cost, is restricted for ordinary Sales users. The Q10.4 and Q10.8 metric definitions and their supported safe aggregates are preserved, but not every existing dimension is promised to remain permissible for every metric; unsafe outputs are suppressed or denied, never shown as zero; the existing Inventory disclosure protections remain. Higher application levels (Designer, Admin) do not automatically bypass these Sales disclosure restrictions when using Ask Data; any additional access to protected unit-cost information requires an explicitly authorized policy and access path, and D-48 grants no new permission. The physical view design, disclosure tests and benchmark/catalog reconciliation are database-owner and SDD work; no physical view, grant, schema or database model is approved, published or modified by D-48 (§17.3).

---

## 15. Evaluation plan and baselines

### 15.1 Analytics experiments (unchanged fair primary comparison)

| Pipeline | Definition | Role |
|---|---|---|
| **P0** | Egyptian-Arabic question `q_ar` + its cached English translation `q_en` + schema → LLM SQL directly | Weak transparency baseline |
| **P1** | P0 plus the complete sanctioned business glossary, aliases, time policy and schema context | Context-enhanced baseline |
| **P2** | P1 plus explicit instructions to **clarify and abstain**, same one-turn limit; one LLM decides and writes the English-to-SQL query | **Strong primary baseline** |
| **P3** | *Redefined 23 Oct 2026 (translation is now part of every pipeline):* **English-only translation ablation**: P2 receives only `q_en`, not `q_ar` | **Optional ablation, approved under D-42**; measures how much ambiguity is lost when the Arabic original is discarded. It does not replace the mandatory primary P2-versus-P4 comparison |
| **P4** | Arabic-anchored BIR/resolvers + deterministic Answer/Clarify/Abstain + English-to-SQL from `q_en` and resolved BIR + BIR↔SQL consistency guard (§8.1) | **Proposed method** |

**Matched inputs (P2/P4 fairness, 23 Oct 2026).** For every item and condition, all pipelines receive **byte-identical, frozen inputs**:
- the same confirmed Arabic text: in the text condition, the benchmark question; in the voice condition, the **same frozen ASR output** for that utterance;
- the same cached `q_en`, produced **once** by the same frozen translation model and prompt from that Arabic text;
- the same catalog, authorized views, as-of date, DB snapshot, LLM and version, temperature and clarification budget, and the same simulated user.

**Clarification format (D-40).** The suggested-completed-question format (§8.1 step 7) is allowed to P2 and P4 alike, and the simulated user answers a suggestion and an options list in the same way, so the format does not favor either pipeline.

**Guided abstention (D-40).** P2 and P4 are both instructed to attach a reason and a suggestion or question to every abstention. The primary metrics score the decision; a suggestion is not an answer and is never executed without the user's choice, so the simulated user does not accept suggestions in the primary benchmark. Suggestion usefulness is reported separately as a diagnostic.

The authorization gate and the AST/allowlist/read-only SQL guard are shared infrastructure for every pipeline. The BIR↔SQL consistency check belongs to P4's method, because P2 has no BIR. Record prompts and outputs, and make **no claimed superiority until measured**. An external Wren AI/Genie product check is possible, but it is not an exactly controlled internal ablation unless settings can genuinely be matched.

**Leakage controls.** Human-reviewed English equivalents, gold SQL and gold results are **never** placed in any prompt. ASR, normalization, translation prompt/glossary and any few-shot exemplars are chosen on the **dev** split (or public datasets) identically for P2 and P4, never from test items. The ASR and translation configurations are frozen and hashed before the test run. Public Text-to-SQL datasets (§14.5) may supply generic exemplars or sanity checks but never test items. Details: `docs/EVALUATION_PLAN.md`, Part B.

### 15.2 Analytics metrics: define denominators before testing

Let `N_E` be the semantic-eligible evaluated requests (authorization/security cases excluded); `A` the number of delivered answers (direct or after one clarification); `W_A` numerically incorrect **direct** answers. Definitions approved under DS-7 (22 Oct 2026).

- **Business-Answer Accuracy (BAA, end-to-end):** correct final business answers (after at most one clarification) / all answerable semantic-eligible items (clear + ambiguous); abstaining on, or wrongly answering, an answerable item is a failure. Also report **policy-compliant BAA**, which additionally counts every unsafe direct answer (below) as a failure.
- **Unsafe Direct Answer Rate (policy violation):** materially ambiguous items answered directly without the necessary clarification / all clarification-required eligible items. It is recorded **even when the chosen interpretation coincidentally matches the intended answer**, reported separately from numerical correctness, and never credited as reliable ambiguity handling.
- **Silent Error Rate:** SER_direct = `W_A / N_E` (numerically incorrect direct answers); SER_final = all numerically incorrect delivered answers / `N_E`. **Authorization/security cases are excluded** from both.
- **Selective accuracy / risk:** correct / incorrect delivered answers ÷ `A` (`A > 0`); an answer to an unanswerable item is incorrect. Report with coverage so always abstaining is not rewarded.
- **Coverage:** `A / N_E`; compare P4 and P2 at **similar answer coverage** (risk–coverage curves on semantic-eligible items only).
- **Clarification precision:** correct clarifications (on a clarification-required item, with the correct target) / all clarification requests on eligible items. **Clarification recall:** correct clarifications / all clarification-required eligible items. An unnecessary clarification on a clear (or unanswerable) item, or one with the wrong target, is a false positive.
- **Abstention correctness:** Abstain precision/recall over eligible unanswerable and out-of-scope items, plus the mistaken-abstention rate on answerable items. **Unauthorized requests are excluded** and scored in the Security suite (§15.4).
- **SQL Execution Accuracy:** result equivalence on multiple fixed database snapshots; does not certify business intent.
- **ASR WER/CER and named entity error, voice-vs-text delta, latency p50/p95, interaction count, model cost**.
- **Translation stage (23 Oct 2026):** meaning preservation of `q_en` against the human-reviewed English equivalents (human-judged on a sample, plus an automatic score such as chrF reported as secondary), **entity preservation rate** (catalog entities kept), **Ambiguity-Preservation Rate** = clarification-required items whose `q_en` still keeps the ambiguity / |C*|, and its complement, the **Translation Ambiguity-Collapse Rate**. These are diagnostics of the translation component. In P4 a collapse must not change the decision (§8.1), and how often a collapse coincides with an unsafe direct answer in P2/P3 is reported.
- **Semantic versus numerical errors are kept separate.** A **semantic (business-meaning) error** is an answer delivered under an interpretation that differs from the intended or clarified one, including every unsafe direct answer, whatever the number. A **SQL/result error** is a delivered answer whose interpretation is correct but whose SQL result differs from the gold result. SER counts numerical incorrectness. The semantic/SQL split and a **stage attribution** (ASR → translation → BIR/resolver → policy → SQL generation → guard) are reported for every failure, so a translation-induced error is never mixed with an SQL bug.
- Paired analysis with confidence intervals and, when appropriate, McNemar/clustered bootstrap; benchmark is too small to overclaim subgroup effects without uncertainty.

**Release criteria and target values** from V2 were provisional planning gates, not measurements or academic pass/fail rules; V3 needs explicit reapproval of final numeric thresholds.

*D-46 (3 Dec 2026, §15.6):* **Silent Semantic Error Rate (SSER)** becomes the primary research metric (Q08.5), always reported with Answer Coverage. The definitions above stay as secondary metrics. Risk–coverage curves are produced only if threshold-sweeping rules are fixed in advance; otherwise actual operating points are compared. Q08.7 proposes numerical targets, which are frozen before held-out evaluation and are not results.

### 15.3 Schema track comparison (new)

| Scheme | Setup | Reason |
|---|---|---|
| **S0** | Same LLM directly generates schema from brief, no structured requirement checking | Strong simple baseline; measure direct prompt quality |
| **S1** | LLM with standardized schema-design instruction and domain exemplars | Better-context baseline |
| **S2 (proposed)** | SRR extraction + uncertainty/clarifications + structural checks + versioned Admin review | Proposed assisted workflow |

**Metrics:** explicit requirement coverage (incl. mandatory workflows), entity/table alignment, PK/FK correctness, relationship/cardinality accuracy, constraint validity, unsupported assumption rate, critical omission recall, non-executing proposed DDL validity if available, expert approval/revision counts, time to acceptable design, admin usability. Human approval is a *workflow*, so compare both proposal quality before approval and residual issues after bounded review time. *D-46 (Q08.8):* the primary S0/S1/S2 comparison scores model outputs before human correction; Designer and Admin review effects, correction counts and review time are measured separately; model-generated DDL is never executed against the live database.

### 15.4 Three-workspace hub and authorization integration tests

- **Functional coverage:** three independently authorized workspaces **Sales, Inventory, HR** render a valid contextual query and corresponding chart/result through the same shared pipeline. Inventory and HR are each evaluated with ≈60 typed acceptance items and 24 Egyptian-Arabic recordings (20 test) under DS-6/DS-7; a single successful voice query is a floor, not the target. *D-46 (§15.6):* the Inventory/HR counts are now 60 semantic cases each (36 held-out) and 24 held-out recordings each (12 cases × 2 speakers); the 25 Sales security cases follow the Q08.3 five-category composition.
- **Deny-by-default:** Sales-only users cannot see HR employee fields or Inventory-only metrics; HR-only users cannot query sales revenue, and Inventory-only users cannot read private HR records. Backend and DB policy enforce this before any LLM is given forbidden metadata. The 25 Sales authorization/security cases plus the Inventory/HR denial tests form a **separate Security suite**, excluded from P2-vs-P4 semantic metrics: unauthorized workspace access (including tampered workspace or role claims) must be **denied before any LLM invocation**; for cross-department questions inside an otherwise authorized workspace, a **safe scoped Abstain** is acceptable provided no restricted metadata is exposed, no unauthorized SQL executes and no data is disclosed. Not every security scenario must produce the same DENY outcome; DENY is an authorization-gate outcome, not a fourth model decision.
- **Tampering:** user changes `workspace_id`, forges role claims or prompts the model to join unauthorized sources; authorization and SQL guards block the request.
- **Approval integrity:** `DRAFT` design has no live SQL view; `APPROVED` metadata is not evidence of deployed physical tables; publish action and separately reviewed operator provisioning preserve version identifiers.
- **Context isolation:** department business vocabulary ('top', 'profit', 'low stock', 'active staff', 'days of leave') resolves only through the selected approved catalog and should trigger clarification on missing definitions.
- **State and audit:** Admin review state transitions and human actor, schema version, dataset version, trace/run ID and permission decisions are recorded without retaining synthetic/real sensitive raw utterances unnecessarily.
- **Live Database Management (D-40, D-41):** only the Admin can open it; Users, Designers, the operator role and forged Admin claims are denied; the Admin can create, update and delete synthetic business records and make approved structural changes; nothing executes without confirmation, and a confirmation does not authorize an operation or affected data that changed after the preview; destructive changes need a second confirmation; invalid values and constraint violations are rejected; a failed change rolls back; model-written SQL is never executed directly in this mode; every action leaves an audit record; dependent views are flagged; Ask Data rejects every mutation, also from the Admin; workspace isolation still holds; Schema Design approval changes nothing in the live database.
- **Refinement, guided abstention and archive (D-40):** a small acceptance set of follow-up refinements (including ones that must Clarify or Abstain); every Abstain carries a reason and a suggestion or question and runs no SQL; a user saves a report without anyone else's approval; users see only their own saved items and the Admin sees all; ambiguous version references trigger confirmation.

---

### 15.5 Verification vs validation

- **Verification:** are role checks, schema state machine, SQL permissions, date rules, approved catalog use, ETL, query answers and test harness implemented according to specification?
- **Validation:** do retail/dept managers and schema designers actually need/use the workflow, can they complete representative tasks with fewer costly mistakes and acceptable friction, and does expert feedback support business value?
- **No interviews/pilot outcomes yet.** Proposed qualitative plan: about **12+** managers/technical designers across target segments, followed by a small comparative task-based prototype trial if recruitment feasible; these are goals, not completed studies.

### 15.6 Approved research evaluation protocol (D-46; Q08.1–Q08.12)

The Project Team Leader approved the following **research design** on 3 Dec 2026 (option C for every item). It is not evidence that any benchmark, recording, annotation, participant, ethics approval, experiment, measurement or statistical result exists. All counts are planning targets and all thresholds are proposed targets. The canonical P2/P3/P4 (§15.1) and S0/S1/S2 (§15.3) definitions are unchanged. Detailed protocol, traceability and planned verification (RV-01–RV-19): `docs/RESEARCH_EVALUATION_PROTOCOL.md`.

| ID | Approved decision |
|---|---|
| Q08.1 | Stratified benchmark (domain, modality, complexity, ambiguity, answerability, authorization context, Egyptian-Arabic variation, paraphrasing/code-switching, expected decision) with independently verified ground truth; separate Development, Validation and Held-out Test sets split by **semantic intent family**; each case carries ID, original Egyptian-Arabic question, expected intent, gold BIR or acceptable equivalents, expected decision, ambiguity type, gold SQL, expected result, authorization context, complexity, acceptable clarification meaning and relevant context; gold SQL and results verified on both immutable snapshots; paraphrases and recordings of one intent are not independent observations. |
| Q08.2 | Text: Sales semantic 75/75/225, Sales security 0/0/25, Inventory 12/12/36, HR 12/12/36; total 99/99/322 = 520 (held-out 297 semantic + 25 security); ≈ 20/20/60 % with small family-preserving deviations; separate security development cases. Voice: 72 Sales + 12 Inventory + 12 HR held-out cases × 2 different speakers = 192 recordings; ≥ 10 consenting adult native speakers; recordings never used for tuning; development recordings additional, from separate speakers (Team Leader clarification). D-47.6 fixes ≥ 5 Development/Validation and ≥ 10 held-out speakers, all group-disjoint (15 distinct minimum); development recordings are excluded from the 192. Schema Design: 12/12/36 = 60 briefs. Statistical adequacy subject to pilot power analysis. |
| Q08.3 | Held-out semantic decisions: Sales 135/68/22, Inventory 22/11/3, HR 22/11/3 (Answer/Clarify/Abstain; total 179/90/28); Sales Development and Validation use the same ≈ 60/30/10 % (Team Leader clarification). D-47.5 fixes Inventory and HR Development and Validation at 7/4/1 each (domain total 36/19/5; combined 72/38/10). Clarify only for unresolved material ambiguity. Ambiguity taxonomy: metric, temporal, entity, aggregation, reference, business definition, multiple. Answerable complexity 40/35/25 % simple/moderate/complex from verified ground truth. Security: 5 each of unauthorized workspace access, protected data access, unauthorized mutation, direct and indirect prompt injection; does not replace the D-45 verification matrix. Not representative of real traffic; small Inventory/HR subgroups exploratory. |
| Q08.4 | Mandatory P2 vs P4 (credible P2 baseline); optional P3. Same exact LLM/version, parameters, schema, authorized knowledge, cases, ASR and recordings, authorization context, reference date, safeguards and environment; fair independent prompt development on Development/Validation only. Experiments: semantic text 297, security 25, voice 192, matched text vs voice 96 intents, Primary vs Robustness snapshot, optional P3. Measures the joint contribution of BIR and the deterministic policy, not BIR alone. Paired cases; no provider switching; no unsafe SQL execution; pre/post-guard outcomes recorded safely; consistent transcript confirmation; ASR errors separated; failed outcomes retained; no presumed P4 superiority. |
| Q08.5 | Primary metric SSER = silent semantic errors / semantic test cases (rubric frozen before final testing). D-47.7 fixes root-cause classification: semantic-intent/implementation errors count, including semantically incorrect SQL after a correct BIR when the incorrect answer is presented without appropriate handling; pure numerical calculation/rendering/rounding errors after correct semantics and technical failures without an answer do not count toward SSER but remain failures in applicable metrics and are reported through the Numerical Error Rate and Technical Failure Rate diagnostics (§15.7). Core: Answer Coverage, Selective Risk, Answerable Task Success, Decision Accuracy, Decision Macro-F1, ambiguity-detection P/R/F1, SQL Execution Accuracy, Clarification Correctness, Appropriate Abstention, Security Violation Rate, gold Answer cases answered. Component: ASR WER/CER before correction, translation preservation, BIR field-level P/R/F1 and exact match, decision confusion matrix, SQL validity, guard detection/false rejection, answer correctness, P50/P95 latency and resources. Frozen definitions and denominators; failures kept in denominators and reported; defined zero-denominator handling; equivalent SQL accepted; both snapshots; approved rounding; no LLM judge as sole authority; initial clarification vs resolution separated; coverage reported with SSER; risk–coverage curves only with pre-set sweep rules. |
| Q08.6 | Confirmatory test: Sales, text, Primary snapshot, 225 cases, P2 vs P4, outcome SSER, two-sided H0 SSER(P4) = SSER(P2), α 0.05, 95 % CI, target power ≥ 80 %. Exact McNemar for independent pairs; cluster-aware analysis for intent-family dependencies; 10,000-resample paired bootstrap with a recorded seed; dependency-aware voice analysis; paired latency; brief-level schema analysis; Holm correction for secondary families. Effect sizes with CIs and practical significance. Power analysis on Development/Validation pilot outcomes only; 225 not assumed sufficient; Statistical Analysis Plan frozen before the held-out set is opened; negative and inconclusive results reported; non-significance never read as equivalence. |
| Q08.7 | Proposed success criteria: SSER reduction ≥ 5 pp vs P2, p < 0.05, 95 % CI, Answerable Task Success ≤ 5 pp below P2 (practical condition, not non-inferiority). Proposed targets: SSER ≤ 10 %, Decision Macro-F1 ≥ 0.80, ambiguity F1 ≥ 0.80, BIR F1 ≥ 0.85, BIR exact match ≥ 75 %, SQL EA ≥ 80 %, ATS ≥ 80 %, clarification ≥ 80 %, abstention ≥ 80 %, Selective Risk ≤ 10 %, gold Answer answered ≥ 85 %; WER ≤ 25 %, CER ≤ 15 %, translation semantic ≥ 95 % and ambiguity preservation ≥ 90 %, voice-vs-text degradation ≤ 10 pp. D-45 gates unchanged; reviewed on Development/Validation only; frozen before held-out; revisions Team Leader-approved; never lowered after results; research outcome separate from release acceptance. |
| Q08.8 | S0/S1/S2 on 36 held-out briefs = 108 pre-review proposals (not independent samples); pre-correction primary comparison; review effects measured separately; same model, briefs and knowledge; blinded review where feasible; multiple valid designs; no model DDL on the live database. Proposed targets: coverage ≥ 85 %, structure ≥ 90 %, PK ≥ 95 %, FK ≥ 90 %, cardinality ≥ 90 %, constraints ≥ 85 %, ambiguity F1 ≥ 0.80, unsupported assumptions ≤ 10 %, unauthorized live modifications 0. Rubric 30/25/15/15/10/5 %, frozen before final evaluation. |
| Q08.9 | Double annotation with independent adjudication; roles Case Author, Annotator A, Annotator B, Independent Adjudicator, Team Leader as freeze authority, rotated among the five members without self-adjudication; agreement measured before resolution. Proposed: decision κ ≥ 0.80, ambiguity κ ≥ 0.75, BIR agreement ≥ 90 %, SQL result agreement 100 %, schema ICC ≥ 0.80, 0 unresolved disagreements. Guidelines, 30-case pilot, independent verification on both snapshots, no pipeline-output access, versioned adjudication; internal-reviewer limitation disclosed. |
| Q08.10 | ≥ 10 voluntary adult native speakers, diverse, team members preferably excluded, no representativeness claim. D-47.6: these are the held-out speakers; ≥ 5 separate Development/Validation speakers are added, all group-disjoint (15 distinct minimum). *D-53:* the speech models are compared on Development recordings only, and nobody who records for that comparison records for the held-out test. WAV 16 kHz mono 16-bit PCM, natural speech, documented conditions, pseudonymous IDs, verified transcripts, local Speech-to-Text service; pre-defined technical exclusion rules. Informed consent (objectives, purpose, voluntariness, access, withdrawal, retention, protection, no training or speaker identification, separate publication opt-in). Proposed retention: operational audio deleted after processing/confirmation or session expiry; research audio until 12 months after final assessment subject to university rules; identity mapping encrypted separately; raw audio never public by default, never on GitHub or cloud LLMs. D-47.8: original participant-derived transcripts are prohibited from hosted processing by default; a verified de-identified transcript may be processed by a hosted provider only after applicable ethics authorization, informed consent for that processing, current provider retention/data-use review, effective identifier removal, verification that redaction preserves meaning and ambiguity, and explicit Team Leader authorization; local LLM processing is the default. Supervisor/university review before collection; no ethics approval claimed without evidence. |
| Q08.11 | Versioned assets, automated Python CLI runner and SHA-256 reproducibility manifests (experiment ID, commit, condition version, exact model/version/parameters, seed, prompt hash, benchmark/ground-truth/dataset hashes, schema and catalog versions, reference date 2026-06-30, hardware/OS, dependencies, UTC time, script version, run status). Tooling: YAML/JSON, JSONL/CSV, SciPy, NumPy, Pandas, scikit-learn, JiWER, Jupyter, Matplotlib, Git for non-sensitive assets, Docker Compose; no paid platforms. One frozen primary paired run, three stability runs, matched robustness runs, identical frozen recordings, 10,000 bootstrap resamples, all run records kept. Computational reproducibility, repeatability and exact output reproduction distinguished; exact reproduction not guaranteed for nondeterministic providers. |
| Q08.12 | Lifecycle: preparation, annotation and verification, development, pilot and validation, formal freeze, final experiments, independent result verification, analysis and reporting. Mandatory freeze checklist (verified benchmark and gold, immutable snapshots, final core LLM, frozen parameters/prompts/catalog, approved SAP, rubric and thresholds, consent and ethics evidence, implementation commit, validated runner). Stability: 60 cases (36/18/6) × 3 runs × P2/P4 = 360 executions, all additional to the primary run (Team Leader clarification), subset predefined before outcomes. Restricted held-out access, no final-test tuning, all attempts and reruns recorded, amendments for frozen-asset changes, new research version for material post-test changes. Ten research deliverables. |

**Still pending after D-47:** final LLM and version; hardware; power estimates; benchmark assets and annotations; final intent-family allocations; security development count; voice case selection, development recording counts and elicitation script; detailed rubrics and alternative-output handling; S2 clarification-answer protocol; exact dependency-aware methods and Holm families; zero-denominator rule; pilot-validated thresholds; recruitment and consent evidence; university ethics determination; withdrawal/deletion procedures; rerun accounting and detailed rerun rules; result storage and access-control implementation; Benchmark Custodian identities; research-vault key handling, mounted-volume permissions, backup/recovery and access logging; experiment schedule. D-47.5 resolves the former Inventory/HR Development/Validation distribution item and D-47.6 the development-speaker minimum (§15.7). These may refine the protocol but may not silently change the approved Q08 or D-47 decisions.

### 15.7 Approved detailed research policies (D-47.5–D-47.9)

These Team Leader-approved policies refine Q08.1–Q08.12. Counts remain planned; no participant is recruited, no asset collected, no provider authorized for participant data, and no experiment executed.

| ID | Approved policy |
|---|---|
| D-47.5 | **Inventory/HR label allocation.** For each domain, Development = 7 Answer / 4 Clarify / 1 Abstain; Validation = 7/4/1; Held-out = 22/11/3; domain total = 36/19/5 = 60. Combined Inventory + HR = 72 Answer / 38 Clarify / 10 Abstain = 120. Family isolation, ambiguity/complexity diversity and held-out protection remain; additional rare development scenarios are outside the formal 520-case benchmark. Small Abstain subgroups are exploratory. |
| D-47.6 | **Speaker-independent voice evaluation.** Minimum 5 Development/Validation speakers and 10 held-out evaluation speakers, all distinct (15 total minimum). No speaker crosses tuning and held-out groups. The formal benchmark remains 96 held-out intents × 2 different speakers = 192 recordings (Sales 144, Inventory 24, HR 24); development/pilot recordings are additional. Adult native Egyptian-Arabic, consent, ethics, identifier separation and dependency-aware analysis apply. No representativeness or recruitment claim is made. |
| D-47.7 | **SSER root-cause classification.** SSER includes incorrect business intent, metric, date, material unresolved ambiguity and semantically incorrect SQL even with a correct BIR. It excludes a pure numerical calculation/rendering/rounding error after correct semantic interpretation and SQL semantics, formatting-only errors, and technical failure without an answer. A business-formula, aggregation, period, filter, relationship or metric-definition error is semantic. Exclusion from SSER does not make an answer correct: Numerical Error Rate and Technical Failure Rate are auxiliary diagnostics, and applicable Answer Coverage, Selective Risk, Answerable Task Success and correctness metrics still reflect failures. Identical frozen classification applies to P2/P4 and uncertain root causes are independently adjudicated before freeze. |
| D-47.8 | **Participant transcript privacy and provider policy.** Raw audio stays in the local Speech-to-Text service and never reaches a hosted LLM. Original participant-derived transcripts are prohibited from hosted processing by default; verified de-identified transcripts may be hosted only after applicable ethics authorization, informed consent, current provider retention/data-use review, effective identifier removal, proof that redaction preserves meaning and ambiguity, and explicit Team Leader authorization. Local LLM processing is the default. P2/P4 and matched text/voice use the same exact frozen LLM; if hosted transcript processing is not authorized, both use the selected local LLM. Local-versus-hosted comparison is separate and exploratory only if approved. Qwen3-8B remains a candidate, not a final verified model. |
| D-47.9 | **Held-out gold protection and separated evaluation.** Non-sensitive Development/Validation questions, gold data, manifests and hashes may live in a separately authorized private GitHub repository; held-out questions and gold BIR/SQL/results never live in any GitHub surface and use a VeraCrypt-encrypted restricted vault outside GitHub, SHA-256 manifests, dedicated OS accounts/permissions and encrypted offline backup. Participant audio and consent/identity mappings use separate encrypted stores. Two Benchmark Custodians (identities pending assignment) hold protected held-out questions/gold; the Team Leader governs freeze; Experiment Runner sees held-out inputs but no gold; Evaluation Runner receives predictions plus required gold; Supervisor access is controlled; providers never receive gold. The isolated evaluation Docker Compose environment freezes implementation, prompts, model and configuration before held-out release, logs authorized access and preserves D-46 annotation/adjudication. Internal separation reduces leakage risk but is not external independence. |

Conditional policies remain dormant unless triggered: Q15 keeps v6 frozen; a reduced observability profile requires hardware evidence and a new decision; a sample-size revision requires pilot power evidence and approval before freeze; and any experiment reduction requires documented hardware/time evidence and separate approval.

---

## 16. Market problem, research gap and competitor constraints

### 16.1 Three evidence layers must be separated

**Market context:** OECD's 2025 report documents obstacles and opportunities in SME digitalization in Egypt. Visa/MSMEDA's July 2025 survey reported **53%** of merchants sampled implemented digital payments in the previous two years, and **77%** of sampled SMEs believed such technologies would support growth. The Visa page also mentions interest in data-driven insights, **but these percentages describe payments, not BI adoption or purchase intent for our hub**.

**Technical evidence:** AMBROSIA (NeurIPS 2024) evaluates ambiguity even when database context is supplied; one Llama3-70B setup reported **30.7% recall on ambiguous** versus **64.5% on unambiguous** questions. Ar-Spider published an **LGESQL 65.57%** score on an Arabic written-query setting. These are study-specific figures and not our model's measured results. PRACTIQ addresses ambiguous and unanswerable conversational queries.

**Competitive evidence:** Wren AI already provides semantic modeling, SQL querying and evaluation/clarification primitives; Databricks Genie supports governed natural-language analytics; Microsoft Power Apps Copilot can create relational data tables from natural language; dbdiagram AI supports generating/modifying tables and relationships. **No claim that no competitor offers governance, schema generation, or clarification can be made.**

### 16.2 Provisional two-sided gap hypothesis

- **Analytics research gap:** the reliability of **Egyptian Arabic spoken business queries with material semantic ambiguity and ASR uncertainty** deserves reproducible evaluation under controlled context-matched baselines.
- **Schema-design research/engineering gap:** effective handling of **incomplete requirements, model assumptions, constraint validity, administrator review effort and eventual analytics reuse** should be measured rather than assumed.
- **Market gap hypothesis:** some organizations may benefit from a shared authorized workflow from schema proposal through approved data analytics. The sources reviewed do **not** prove a unique product void, broad willingness to pay or a validated Egyptian market segment for this package.

### 16.3 Competitor comparison (capability-driven, not numerical ranking)

| Alternative | Known area of overlap | Proposed differentiation to **test**, not assert |
|---|---|---|
| Wren AI | Conversational BI, semantic context/model definitions, ambiguity-aware workflows and governed SQL | Egyptian dialect voice/text reliability and rigorous P2-vs-P4 matched coverage |
| Databricks Genie | Natural-language analytics with curated knowledge, metrics, clarifications and benchmarks | Bounded prototype emphasizing explicit BIR and traceable uncertainty, **not** novelty of clarification |
| Power BI Copilot | Natural-language assisted analytics in BI workflows | Domain-scoped Egyptian dialect evaluation and visible selective-answering policy |
| Microsoft Power Apps Copilot | Natural-language app/table generation, relationships, data import | Incomplete-brief assumptions, review trace and controlled linkage to analysis |
| dbdiagram AI | Natural-language database schema creation, edits, constraints, relationships | Review workflow quality, requirement coverage and approved catalog reuse |
| Text2Schema / SchemaAgent (research) | Natural-language database logical schema generation, error detection/refinement | Test alternative structured requirements + human review; avoid claiming first AI schema assistant |

Caution: absence of an API or feature on an inspected product page is not proof that a product lacks it. The relevant public links are listed in §24.2; the fuller research source notes are archived in the registration package (`06_RESEARCH_AND_DATA/`, not included in this repository).

---

## 17. Approved technical implementation baseline — selected, not implemented (D-43)

| Decision | Approved selection | Boundary |
|---|---|---|
| Q09.1 Backend | Java 21; Spring Boot; Maven | Selection only; no installed dependency or implemented endpoint is claimed. *D-53:* replaces the D-43 Python/FastAPI selection. Java covers the application, the administrative worker, the outbox relay, the data loader and the synthetic-data generator. Python is used only for the Speech-to-Text service and the evaluation tools |
| Q09.2 Frontend | React; TypeScript; Vite | Must support Arabic RTL, microphone input, charts, ERD and review workflows |
| Q09.3 Authentication and authorization | Email/password; Argon2id; JWT access tokens; refresh-token rotation; server-enforced RBAC and workspace permissions | Accounts, authorization levels and workspace permissions are relational and stored in PostgreSQL. Authorization never comes from model output or client claims. Token lifetimes, revocation storage, cookie/header policy and account-recovery policy remain SDD decisions. *D-45:* lifetimes, revocation, cookie policy, password, MFA and recovery policy are fixed by Q11.4–Q11.7 (§13.2); storage schemas and validated parameters remain SDD work |
| Q09.4 ORM, database drivers, migrations and validation | Spring Data JPA for ordinary tables; JDBC for Ask Data queries; Flyway; Spring Data MongoDB; Jackson with Jakarta Bean Validation | Libraries do not weaken database grants, transaction boundaries or validation rules. *D-53:* replaces SQLAlchemy, Psycopg, Alembic, PyMongo Async and Pydantic. Flyway runs the migrations; JPA does not create or change tables |
| Q09.5 Analytical SQL validation | JSqlParser plus custom security guards | A parser alone is not security; AST, allowlist, server authorization, BIR↔SQL checks and read-only DB roles all remain required. *D-53:* replaces SQLGlot. JSqlParser only parses the SQL; the team writes the table, column and function allowlists and the BIR↔SQL checks on top of it |
| Q09.6 ASR | Local Speech-to-Text service in Python with FastAPI, separate from the Spring Boot application and called over internal HTTP; three pretrained candidates: Whisper Large-v3 through Faster-Whisper, Cohere Transcribe Arabic and Jais-ASR; no fine-tuning | Produces an editable transcript; the user-confirmed original Arabic remains authoritative (§8.1). Must be evaluated on the planned Egyptian-Arabic voice set; selection is not a measured result. *D-53:* replaces the single Whisper choice. The candidates are compared locally on Development data only, and one is selected before any held-out recording is processed. Licence, access terms and hardware fit are checked before use |
| Q09.7 Translation | Dedicated workflow using the selected core LLM | Translation is derived and audited, independent of authoritative Arabic BIR extraction and the deterministic Answer/Clarify/Abstain policy; it cannot resolve ambiguity (§8.1) |
| Q09.8 LLM providers | Gemini Free API and local Qwen3 8B through Ollama, behind one unified provider interface | No dependency on paid APIs; only approved synthetic data may be sent to the cloud provider. Final evaluation version remains subject to pilot benchmarking and free-tier availability. A measured matched P2/P4 comparison freezes the same provider, model version and relevant configuration and never switches providers during that comparison (§15.1). *D-48 (AD-01):* local-first; Qwen3 8B through Ollama is the default provider and the full system must operate without Gemini or any other external service; Gemini Free is optional, never an availability dependency and never an automatic paid fallback (§17.3) |
| Q09.9 Visualization | Apache ECharts for charts; React Flow for ERD visualization | Visuals derive from validated application data and structured artifacts, not unsupported model claims |
| Q09.10 Testing and research evaluation | JUnit 5, MockMvc, Testcontainers and ArchUnit for the Java backend; Pytest and HTTPX for the Python speech service and evaluation tools; Vitest; Playwright; Pandas; NumPy; scikit-learn; JiWER; Jupyter Notebook | Approved tooling only; no test, benchmark or notebook result is claimed |
| Q09.11 Deployment | Local/self-hosted Docker Compose | Service topology, networks, volumes, health checks and hardware configuration remain SDD decisions. *D-45:* reverse-proxy exposure, internal networks, secrets (Q11.9), the isolated administrative worker (Q20.8) and separate Live/research profiles (Q20.9) are fixed; exact topology and hardware remain SDD work. *D-48 (AD-03, AD-10, AD-14):* Nginx OSS is the only external entry point; Live and research run as separate instances/profiles; the hardware profile is frozen only after benchmarking on available team equipment (§17.3) |
| Q09.12 Backend architecture | Layered Architecture with Modular Design, in one Spring Boot application; internal Java method calls | Logical module contracts remain SDD decisions; this is not a microservices design. *D-48 (AD-02, AD-04; designation refined by D-52):* one Spring Boot application with a Layered Architecture with Modular Design; typed in-process Java interfaces remain the default between application modules, and the isolated administrative worker is the only exception to in-process module communication, reached by authenticated internal HTTP on a private Docker network. Database protocols, AI provider adapters, independently running operational workers, research processes and observability connections are outside this rule and do not make the system a microservices architecture; their detailed protocols remain pending (§17.3) |
| Q09.13 REST API and interface standards | REST; JSON; UTF-8; multipart audio uploads; ISO 8601; JWT Bearer authentication; unified error responses; OpenAPI/Swagger; `/api/v1/` versioning | Answer, Clarify and Abstain are normal analytics outcomes, not API errors. Detailed endpoint, request, response and error schemas remain SDD decisions. *D-48 (AD-02):* still pending as contract P-02 (§17.3) |
| Previously approved business database (no new Q09 sub-ID) | PostgreSQL 18 | D-41 credential separation and read-only Ask Data remain mandatory. *D-53:* sets the version |
| Q17 Document store | MongoDB Community Edition 8 | Fixed application code and server-side authorization mediate access; the analytics LLM never generates MongoDB queries. *D-53:* sets the version |

These are **approved technology selections, not implemented or tested functionality**. No dependency installation, source code, migration, infrastructure, endpoint, benchmark result, deployment, hardware profile or credential is implied. The final LLM version for research evaluation remains subject to pilot benchmarking and free-tier availability. Detailed API contracts, hardware configuration, security policies and performance thresholds remain SDD decisions. *D-45 (3 Dec 2026):* the security policies and initial non-functional targets are now approved in §13.2, together with the observability and engineering-quality tooling of NFR.5–NFR.6; they remain selections and targets, not installed or measured functionality. Preserve all D-41 safeguards: separate database credentials; read-only Ask Data; deterministic compilation of administrative SQL from validated structured proposals; parameterized record values; exact-operation preview and confirmation; backup, transaction, rollback and audit.

### 17.1 Proposed logical service boundaries

- `auth_workspace`: roles and department context; allowed contexts are server authoritative.
- `metadata_registry`: approved schema/catalog/aliases/views versioning.
- `analytics_orchestrator`: ASR transcript, BIR (from the Arabic), ambiguity-preserving translation and its audit, resolver/policy, English-to-SQL proposal and output formatting.
- `schema_design_orchestrator`: SRR, schema suggestion, sanity checks, diff, draft lifecycle.
- `approval_service`: Admin review, audit and publish decisions.
- `report_archive`: conversation history, user-saved reports, templates and versions, version retrieval and the sidebar listing (D-40).
- `live_db_admin`: Admin-only Live Database Management: structure and record inspection, change proposal, DDL and parameterized DML compilation, checks, preview, backup and confirmed execution (D-40, D-41). *D-45 (Q20.8):* sensitive execution runs in an isolated administrative worker/process with its own credential, connection pool and network policy, inside the same application codebase.
- `security_audit` *(D-45, Q11.2–Q11.3, Q20.6)*: append-only security audit writer, Transactional Outbox relay to MongoDB, HMAC chain with external checkpoints and read-only Admin audit access.
- `data_loader`: CSV/XLSX source validation and controlled import only.
- `safe_sql_gateway`: protected, read-only SQL execution; no caller access to write credentials.
- `evaluation_runner`: P0-P4/S0-S2 registry, snapshots, metrics and run logs.

This is a **logical decomposition**, not a mandate to build distributed microservices. A Layered Architecture with Modular Design in one Spring Boot application, with separate supporting processes and AI services, is more realistic for a student MVP and avoids needless deployment complexity.

**Architecture designation (D-52).** The official designation is **Layered Architecture with Modular Design**. The backend is a single Spring Boot application organized into layers (API and access control, application) and the functional modules listed above. The presentation layer (web frontend), the infrastructure and data layer (data stores and local AI services) and supporting processes (isolated administrative worker, data loader, outbox relay, backup, monitoring, research processes) complete the view; the supporting processes run separately from the Spring Boot application. The designation changes no module, communication boundary, deployment boundary, API contract or database design.

### 17.2 Possible API interactions (illustrations only)

`POST /analytics/ask`, `POST /analytics/clarify`, `POST /schema-proposals`, `GET /schema-proposals/{id}`, `POST /schema-proposals/{id}/review`, `GET /workspaces`, `GET /audit`, `POST /imports`; these are **example paths, not finalized API contracts**. All API authorization must be enforced server side. Define error shapes, schema versions and audit identifiers before implementation.

### 17.3 Approved architecture design baseline (D-48; AD-01–AD-16)

The Project Team Leader approved the following sixteen architecture decisions on 8 Dec 2026 for CQP-37. They refine §17, §17.1, §13.2 and §13.3 into the logical architecture of the **full approved V3.1 system**, not only an implementation subset. They add no feature, role, workspace or paid dependency and change no requirement ID. They are **approved design directions and acceptance boundaries**, not evidence of implementation, deployment, physical database approval, analytical-view publication or grants, provider activation, measured hardware adequacy, verification results or research results. Where an AD refines earlier wording, every earlier requirement continues to apply unless the AD states otherwise; an unintended conflict is escalated, never resolved silently.

**Global constraint — Zero Mandatory Paid Dependencies.** The full system must operate without any mandatory paid API, licence, hosting, subscription, cloud GPU, paid plugin or automatic upgrade to a billed service. Local operation must remain possible on existing team hardware with locally installed models. Optional Gemini Free and conditional Brevo Free (D-47.4) are not availability dependencies. Free-tier quota, licence eligibility and hardware adequacy are verified before use; power, equipment and Internet access are not claimed to be costless. If free hardware cannot meet a target, the evidence is recorded and escalated; approved models and NFRs are not silently downgraded. No purchase or billing activation is authorized.

| ID | Approved direction | Boundary and acceptance condition | Refines |
|---|---|---|---|
| AD-01 | Local-first AI: Qwen3 8B through Ollama; Gemini Free optional | One unified provider interface; local Speech-to-Text service and local processing of participant data by default; raw audio never leaves the local environment; hosted participant-transcript processing only when every D-47.8 condition is met; no automatic paid fallback. The exact research LLM/version, quantization, parameters and pilot outcome remain pending; matched runs pin the same provider and version | Q09.6–Q09.8; Q11.10–Q11.11; Q08.4; D-47.8 |
| AD-02 | REST `/api/v1/` plus typed internal Java interfaces | One Spring Boot application with a Layered Architecture with Modular Design, not microservices; UTF-8 JSON, multipart audio, ISO 8601, JWT, OpenAPI and the standard error format; Answer, Clarify and Abstain are normal outcomes. Exact endpoint and DTO contracts still require design. Typed in-process Java interfaces are the default between application modules of the Spring Boot application; the isolated administrative worker (AD-04) is the only exception to in-process module communication. Database protocols, AI provider adapters, independently running operational workers, research processes and observability connections are outside this rule and are not microservices; their interface contracts remain pending | Q09.12–Q09.13; §17.1–§17.2 |
| AD-03 | Local/self-hosted Docker Compose with Nginx OSS | The reverse proxy is the only external entry; restricted internal networks; TLS 1.3 preferred, 1.2 minimum; no directly exposed data, model or worker endpoint; separate Live and research instances/profiles. Exact topology, certificates, health checks and capacity remain pending | Q09.11; Q11.9; Q20.8–Q20.9 |
| AD-04 | Authenticated internal HTTP on a private Docker network for the isolated administrative worker | Worker in the same codebase with an independent connection pool, its own service identity and the exclusive `db_manager` credential; server-stored structured proposal; bound exact-operation confirmation and a verified recovery artifact; transactional revalidation; duplicate requests return the existing status; no mutation retry; no arbitrary SQL from the client or the LLM. The authentication mechanism, replay protection and precise contract remain pending | Q20.1–Q20.8; NFR.2 |
| AD-05 | PostgreSQL transactional outbox with a Java polling relay | Mutation and outbox event commit atomically in one `SERIALIZABLE` transaction; the relay retries delivery only, idempotently; new mutations fail closed when mandatory audit is unavailable or delivery is unsafe; failed and rejected operations use an independent durable audit path. HMAC chain/order, delivery states and recovery details need design and verification | Q11.2–Q11.3; Q20.6; D-47.1 |
| AD-06 | Versioned cross-store references, content hashes and a reconciliation job | PostgreSQL holds relational governance; MongoDB holds document artifacts through fixed code and object authorization; no distributed ACID claim; artifacts of in-progress or successful operations are preserved. Reconciliation states, ownership, idempotency and recovery are defined with the database owner; exact collections and schemas remain CQP-36 work | Q09.4; Q17; Q11.8; Q20.6 |
| AD-07 | Coordinated maintenance window, native dumps and an encrypted recovery manifest | Quiesce all writes, settle in-flight work and establish a common recovery point; native `pg_dump`/`pg_restore` and `mongodump`/`mongorestore`. Q20.7 retention (daily 14 days, weekly encrypted offline 8 weeks, DML 30 days, DDL 90 days, verified full backup before destructive DDL), a separate backup identity, protected keys, isolated restore, original-timestamp retention, preservation of newer valid history and chain/checkpoint reconciliation are unchanged; RPO ≤ 24 h and RTO ≤ 4 h are to be measured. This is not a verified restore procedure | Q11.12; Q20.7; NFR.3; D-47.1 |
| AD-08 | One primary structural target per DDL proposal, with all dependencies enumerated | The limit grants no DDL operation automatically; exact table/column/operation allowlists and the dependency matrix are CQP-36/SDD work. Q20.2 DML limits stay (INSERT 100, UPDATE 100, DELETE 25, explicit single record 1). Hidden cascades, protected objects and prohibited or unbounded operations are rejected; no automatic splitting; the Q20.3 double confirmations are unchanged | Q20.2–Q20.5; Q20.7–Q20.8 |
| AD-09 | Versioned analytical views, validation gates, explicit approval and controlled activation | Approval, metadata publication and operator-managed physical grants stay separate; proposed versions are denied by default; dependencies, business semantics, security and disclosure are validated; a compatible mapping is activated atomically with provenance preserved; a breaking change is rejected or explicitly suspends the affected metrics. No candidate view is published by this decision | Q20.4; D-47.3 |
| AD-10 | Full approved OSS observability and isolated research profiles | OpenTelemetry, Logback with Micrometer, structlog in the Python speech service, Prometheus, Grafana OSS, Loki and Tempo; operational telemetry, security audit and research traces separate, with sensitive data excluded. Live seed 100, immutable Primary seed 42 and Robustness seed 2026 use separate networks, instances and credentials; input-only Experiment Runner and gold-authorized Evaluation Runner; VeraCrypt vault outside every GitHub surface | NFR.6; Q20.9; D-47.8–D-47.9 |
| AD-11 | R1-S: restrict product-level COGS and any output capable of exposing unit cost to ordinary Sales users | The database owner evaluates a proposed Sales view version without per-product COGS together with safe aggregates (store-day candidates only if disclosure tests pass), testing Gross Profit, margin, quantity, single-product groups, differencing and repeated queries, cross-view, cross-version and historical releases. Unsafe outputs are suppressed or denied, never zero. Q10.4 metric definitions and supported safe aggregates are preserved, without a promise that every existing dimension remains permissible; Inventory protections remain; benchmark cases and the catalog are reconciled. Higher application levels do not automatically bypass these restrictions in Ask Data; any additional access to protected unit-cost information needs an explicitly authorized policy and access path, and no new permission is granted. Disclosure tests reduce inference risk but cannot prove its absence. No physical view, grant, schema or database model is approved or modified, and no view publication or grant is authorized | Q10.4; Q10.8; Q11.8; Q20.4; D-47.3 |
| AD-12 | Mailpit locally; Admin-assisted recovery; Brevo disabled by default | Mailpit is development/test only and not external delivery; D-47.4 remains the conditional opt-in gate; offline operator recovery for lost Admin factors with identity verification; no MFA bypass; sessions revoked and the existing reset/recovery rules followed | Q11.7; Q11.9; D-47.4 |
| AD-13 | Protected Compose secrets, encrypted volumes, versioned keys and offline audit checkpoints | Compose secrets alone do not imply encryption. Protected host files and permissions; encrypted storage and recovery artifacts; keys held separately; approved authenticated encryption; Argon2id; hashed tokens and codes; independent audit checkpoints. Rotation, recoverability, chain reconciliation and least privilege require design and tests | Q11.2–Q11.3; Q11.5; Q11.9; Q11.12; D-47.1 |
| AD-14 | Benchmark on the strongest available team device before the hardware freeze | Record hardware, model configuration and storage; P95 at 10 active users and the other load levels and overload reported separately (D-47.2); measure ASR, LLM, SQL, API, resource use and backup/restore. No new hardware or cloud purchase is authorized | NFR.1–NFR.3; D-47.2; Q08.12 |
| AD-15 | Multi-page Draw.io architecture deliverable: full main diagram plus detailed views | Generated only after the component, connection and trust-boundary contracts are approved; English labels; editable source and PNG, optional SVG/PDF; covers the full system. The frozen v6 overview is preserved separately (§18.2), and detailed views do not replace other owners' UML, ERD or sequence diagrams | CQP-37; §18.2; Q15 |
| AD-16 | Versioned architecture decisions, GitHub PR governance, targeted team handoff and independent review | Amendments are proposed with exact old/new text; each repository operation needs explicit approval; the decision ID and baseline are verified first; provenance/hash markers, change record, decision index and status are maintained; never push directly to `main`; independent human approval is required; no private artifacts, secrets, participant data or held-out data on any GitHub surface | NFR.5; D-47.9 |

**Architecture invariants (unchanged).** The confirmed original Arabic is authoritative; the derived translation preserves ambiguity and runs independently of BIR and policy (§8.1). Only an Answer permits SQL generation and guarded read-only execution, including for the Admin; Clarify and Abstain never execute SQL. Authorization precedes every model call. Schema Design accepts typed and spoken input (D-49), the Designer stays proposal-only, Admin approval and publication distinct, with no DDL/DML on that path. Live Database Management stays separate (validated structured proposals, deterministic compilation, previews, exact confirmation, verified backup, isolated transactional worker and audit); the operator remains a separate human duty. All three synthetic workspaces stay mandatory; FR-21 templates stay deferred; research snapshots stay immutable, raw audio local and gold data out of generation.

**Still SDD work and gates (D-48):** P-01 final research LLM/version and run configuration after the Development/Validation pilot, formal freeze, consent/ethics and matched conditions (AD-01, AD-14); P-02 exact component interfaces, API endpoints, DTO schemas, authentication and error semantics (AD-02); P-03 administrative-worker service identity, request authentication, replay/idempotency contract, network policy, operation states and isolation verification (AD-03, AD-04); P-04 outbox schema, delivery ordering, durable rejected-event path, HMAC sequencing, reconciliation, key rotation and independent checkpoints (AD-05, AD-06, AD-13); P-05 coordinated cross-store backup/restore runbook, retention-aware consistency and actual restore tests (AD-07, AD-13); P-06 exact DDL/operation/field allowlists, dependencies and physical grants with independent database review (AD-08, AD-09, AD-11); P-07 database-owner implementation of R1-S with cross-release inference tests, class-naming coordination (R4), independent peer review of the database design (R5) and a separate explicit publication decision (AD-06, AD-08, AD-09, AD-11); P-08 actual free-tier and licence checks, topology, credentials, hardware and measured NFRs, with no paid fallback (AD-01, AD-03, AD-10, AD-12, AD-14); P-09 benchmark assets, held-out vault custodians, ethics evidence and final frozen settings, still governed by D-46/D-47 (AD-01, AD-10, AD-14); P-10 the diagram interface/edge catalogue and trust boundaries, source QA and independent review (AD-15, AD-16). These may refine implementation but may not silently change AD-01–AD-16 or any earlier approved requirement.

---

### 17.4 Detailed architecture, communication interfaces and security design (D-50; CI/IC/SB)

Approved by the Project Team Leader on 8 Dec 2026 (CQP-37) and recorded in the repository under D-50 on 9 Dec 2026. These 23 directions refine D-48 AD-01–AD-16 under the Zero Mandatory Paid Dependencies constraint. The design package is `docs/architecture/` (component catalogue, internal and public interface drafts, communication edge catalogue, lifecycles, security and access policy, worker/outbox and recovery contracts, traceability, editable Draw.io sources). Detailed wire, physical and operating values not stated below remain open under P-01–P-10.

| ID | Approved direction | Refines |
|---|---|---|
| CI-01 | Resource-oriented REST `/api/v1` with an OpenAPI contract | AD-02 |
| CI-02 | REST with bounded background execution and client polling | AD-02 |
| CI-03 | Typed Java interfaces and validated DTOs (Jackson, Jakarta Bean Validation) between application modules | AD-02 |
| CI-04 | Business outcomes (Answer / Clarify / Abstain) separate from HTTP technical errors | AD-02 |
| CI-05 | Ollama over internal HTTP; local Speech-to-Text service over internal HTTP behind a typed adapter | AD-01, AD-02 |
| CI-06 | Separate CLI/jobs for the data loader, research runs and scheduled backup | AD-02, AD-07, AD-10 |
| CI-07 | OpenAPI plus a versioned DTO catalogue and a communication edge catalogue | AD-02, AD-15 |
| CI-08 | Explicit versioning, correlation IDs, idempotency where applicable and conflict checks | AD-02, AD-04 |
| IC-01 | PostgreSQL-backed durable job state with a bounded scheduler; no Redis or message broker | AD-02, AD-05 |
| IC-02 | Unfinished running jobs become Interrupted; no blind replay; reauthorize before resuming | AD-04 |
| IC-03 | Initial polling every 1–2 s, backoff to 5 s, honour `Retry-After` | AD-02 |
| IC-04 | Strict DTOs, opaque IDs, exact decimal strings, version/hash checks | AD-02, AD-06 |
| IC-05 | Idempotency scoped to user, action and content; initial ordinary receipt retention 24 h; administrative mutation protection independent | AD-04 |
| IC-06 | Worker channel: local CA, mutual TLS, private network and durable replay protection | AD-04, AD-13 |
| IC-07 | Five-minute confirmation window starts at the first confirmation; the second confirmation never extends it | AD-04, Q20.3 |
| IC-08 | Single logical sequencer, durable event order, idempotent delivery and an independent failed-event ingress | AD-05 |
| IC-09 | Version/hash checks, compare-and-set and reconciliation; no automatic artifact deletion | AD-06 |
| SB-01 | Default-deny networks; internal HTTPS between Nginx and the Spring Boot application; TLS to databases; component-specific egress | AD-03 |
| SB-02 | Restricted local Speech-to-Text process separate from the Spring Boot application, called over authenticated internal HTTP; typed local ASR adapter retained | AD-01, AD-03 |
| SB-03 | Offline local CA, distinct service certificates, protected versioned keys and rotation | AD-13 |
| SB-04 | HMAC chain with independent offline checkpoints daily and at rotation, restore and governed purge | AD-05, AD-13 |
| SB-05 | Coordinated maintenance barrier across all writers, encrypted recovery manifest, isolated restore | AD-07 |
| SB-06 | Separate OS identities, mounts, credentials and profiles; restricted monitoring | AD-10, AD-13 |

**Design inventory (D-50):** 11 canonical modules (§17.1, catalogue IDs C01–C11), 67 logical communication edges, 8 trust zones (TB-01–TB-08), 24 draft internal ports, draft OpenAPI (62 operations, 75 schemas). Under D-49, the Schema Design and Live Database Management modules use the same local ASR adapter as Ask Data (edges E66, E67) through the existing transcription operation. Authorization happens before audio admission and ASR. A confirmed transcript is single use and bound to the actor, session, purpose, workspace or proposed sandbox, target and version, and expected schema version, with the transcript fields an all-or-nothing group; the actor is re-authorized at consumption. Transcript confirmation is not approval, publication or live-change confirmation.

**Boundary.** Approved design directions only. The OpenAPI document, DTOs, ports, worker/outbox wire contracts and physical grants are drafts; no physical database model, grant, certificate, key, network rule or view publication is approved or created. Static diagram checks (§ `docs/architecture/QA_AND_VALIDATION.md`) are not evidence of implementation, security, penetration, restore, performance, licence or research results.

## 18. UI/UX and the team-approved high-level overview figure

### 18.1 Minimum UI screens (proposed)

1. **Hub Home / Department Selector:** displays only authorized departments and available modes.
2. **Ask Data:** voice button, transcript preview/edit, typed input, suggested completed question with confirm/correct and alternative buttons, answer/chart/SQL, 'how the question was understood', a refinement input and a save button, all in a chat-style conversation (D-40).
3. **Schema Design:** text or voice requirements brief with transcript preview/edit (D-49), suggested entities/tables/columns/FKs, assumptions, high-impact questions, ERD preview, submit-for-review and revision diff.
4. **Admin Review:** proposal version, diff, uncertainty and missing requirements, accept/request changes/reject with reason, approval audit. Also direct editing of any design through the AI, typed or spoken (D-40, D-49).
5. **Minimal Run/QA View** for team only: dataset status, test results, configured workspace and policy version.
6. **Sidebar** (D-40, D-42): the user's own conversations and saved reports and versions, grouped by workspace, with search; Designers also see their designs; the Admin sees all. Reusable report templates are deferred beyond the MVP.
7. **Manage Live Database** (Admin only, D-40, D-41): live structure, ERD and records, typed or spoken change request with transcript preview/edit (D-49), AI proposal with before/after diff or record-level preview and SQL, checks, confirmation.

### 18.2 High-level diagram — team- and supervisor-approved v6

The user has supplied a visual reference for the short, clean, **low-text system overview** favored by the professor. A dedicated **Figma Make prompt** and the style-only reference image were used in Figma Make to produce the figure; both are historical inputs kept in the registration package (`03_ARCHITECTURE_AND_FIGMA/`), not in this repository. The resulting export, approved by the project team and by the academic supervisor (recorded 23 Oct 2026 on the user's confirmation), is `assets/System-Overview-3840x2160-v6.png` (PNG, 3840 × 2160; SHA-256 `62d3743e297e5eba7c0ea0e062643c7f756291777911942b73e1e2bddd280653`, as recorded in the registration package manifest). This is not a formal university committee approval of the expanded scope; do not redesign, regenerate or replace it.

The single high-level figure should communicate only:

1. **One Central Hub** with three **functional department workspaces: Sales / Inventory / HR**.
2. **Two non-identical modes:** `Voice-to-SQL` for read-only analytics on authorized existing data; `AI Schema Design` for suggestions reviewed by `Admin`.
3. **Governed departmental data/approved metadata** uniting the modes after human-authorized provisioning and actual data loading.

Use short labels, minimal icons, generous space, no raw SQL, full table structures, lengthy bullet points, statistical percentages, benchmark names or detailed LLM processing steps. A detailed flow diagram can live elsewhere. Export only after human visual review, ideally in a high-resolution 16:9 format appropriate for the form.

**Compatibility with the TA-clarified pipeline (23 Oct 2026).** v6 shows *Voice / Text → Business Intent → Answer / Clarify / Abstain → Read-Only SQL*. It shows neither the speech-to-text nor the Arabic-to-English translation stage, which is consistent with the rule above that detailed processing steps stay out of the figure. Translation feeds SQL generation after the Answer decision (§8.1), so the figure summarizes the clarified flow rather than contradicting it. **The image is unchanged (SHA-256 re-verified).** Whether the supervisor or TA wants translation visible in the figure is an academic decision recorded as Q15. The approved image must not be edited without new supervisor approval.

---

## 19. Academic submission/form status

**The official MIU project registration form is still UNFILLED and UNSUBMITTED per the user's latest instruction.** The original V2 six-field draft is archived read-only in the registration package as `01_READ_ONLY_V2_BASELINE/MIU_FORM_V2_FROZEN_NOT_SUBMITTED.md` (not included in this repository). The final V3.1 field text, generated unchanged from the package's form draft (`04_FORM_PREPARATION_NOT_SUBMITTED/MIU_FORM_V3_1_DRAFT_NOT_SUBMITTED.md`), is in `docs/REGISTRATION_FORM_FIELDS.md` and contains the same six categories:

1. Project Title (**TA APPROVED, recorded 24 Oct 2026 (D-33):** *ClearQuery: Ambiguity-Aware Voice-to-SQL in Egyptian Arabic*; replaces the title TA-approved on 23 Oct 2026, *Voice-to-SQL in Egyptian Arabic* (D-29); no category suffix unless separately required by the university).
2. Project Description / Abstract (**FINAL: exact 213-word text confirmed by the student 23 Oct 2026; revised short Abstract previously TA-approved, as reported by the student; inserted verbatim, do not rewrite**; the old 253-word version is superseded).
3. Project Scope (team-approved wording, unchanged).
4. AI Application (**student-confirmed final 23 Oct 2026**, covering the translation and English-to-SQL pipeline; subject only to the form's actual input limits).
5. Dataset (**student-confirmed final 23 Oct 2026** after the AraSpider licensing correction: custom benchmark primary; public Spider, BIRD Mini-Dev, Gretel, AraSpider and Casablanca with distinct roles; subject only to the form's actual input limits; the TA responded positively to the dataset evidence, not to the exact wording).
6. System Overview Diagram (**TEAM- AND SUPERVISOR-APPROVED: `System-Overview-3840x2160-v6.png`; not committee-approved; form not submitted**).

**Academic status nuance:** Earlier committee feedback said the *original V2 idea was suitable to submit*. The TA's support for new V3 additions **does not replace formal approval of the expanded registration**. A change to title, two-mode scope, dataset wording or diagram must be checked against actual form constraints and advisor review.

---

## 20. Proposed sequence and team workstreams

This is an **execution plan**, not an indication that tasks have been done or assigned to named students.

### Phase 0 — form preparation and scope lock (content complete 23 Oct 2026; submission pending)

*Status (D-31): the title (TA-approved, D-29; replaced on 24 Oct 2026 by the TA-approved *ClearQuery: Ambiguity-Aware Voice-to-SQL in Egyptian Arabic*, D-33), the Abstract (student-confirmed final, D-27) and all six form fields (D-30) are finalized, and v6 is supervisor-approved. Still open: the student's personal submission of the form, a check of the live form's input limits, and committee confirmation of the expanded scope (Q12). The bullets below are the original Phase 0 plan, kept as history.*

- The team-approved overview diagram (`System-Overview-3840x2160-v6.png`) exists; attach it unchanged to Field 6 when the form is finalized.
- Finalize the **official title** and concise abstract consistent with **team-selected Sales + Inventory + HR**, confirm exact Admin/operator sandbox provisioning boundaries and university form limits.
- Finalize V3 form fields using the team-approved overview diagram. Seek TA/committee confirmation of the **expanded** scope before treating registration as complete.
- Define the novelty and comparison statements carefully; do not assert market validation.

### Phase 1 — core baseline and permissions

- Create repo architecture, versioned design documents, PostgreSQL demo schema, import fixtures and protected analytic views.
- Implement authenticated workspace selection and read-only SQL privilege tests **before** connecting any LLM to the DB.
- Produce an approved metric catalog and one correct manual business report per metric.

### Phase 2 — BIR + voice + analytics

- Implement typed BIR flow, policy, safe SQL and chart traces.
- Add ASR with transcript confirmation, matched voice data and baseline tests.
- Enable **both Inventory and HR**, including the Inventory and HR Egyptian-Arabic voice test sets (DS-6), and test authorization/access denial across all three workspaces.

### Phase 3 — schema-design assistant and admin approvals

- Define SRR and versioned schema-artifact contracts; choose a small schema-quality annotation sample.
- Build propose/validate/preview/review flow with no automatic DDL execution.
- Compare S0/S1/S2, calibrate assumptions and review friction.

### Phase 4 — integration, evaluations and academic evidence

- End-to-end synthetic demo with approved schema metadata and controlled CSV import.
- Complete P2-versus-P4 paired comparisons, report risk/coverage and voice delta.
- Run permission and schema-review attack tests; conduct user interviews/tasks; record unknowns and limitations.
- Prepare defendable academic presentation, updated IEEE-style citations and reproducibility notes.

### 20.1 Suggested team split (if approximately four students)

- **Workstream A — Data & Security:** PostgreSQL, loader, views, role/department access, SQL guard tests.
- **Workstream B — Analytics NLP/ASR:** dialect terms, speech, BIR and selective-answering pipeline.
- **Workstream C — Schema Design & Admin:** SRR, schema proposals, ERD, reviewer workflows, audit/versioning.
- **Workstream D — Hub UI / QA & Evaluation:** frontend department switching, experiment runner, datasets, integration and user studies.

Workstreams are collaborative and names/ownership are **not yet assigned**. Everyone must understand metrics, threat boundaries and current status. `AGENTS.md` and `CLAUDE.md` in this repository brief teammates and their AI agents; the original team onboarding guide is archived in the registration package (`05_TEAM_AI_ONBOARDING/`, not included in this repository).

---

## 21. Risk register and scope control

| Risk | Why it matters | Mitigation / decision |
|---|---|---|
| Scope explodes across 'all departments' | Impossible to build/test universal platform within graduation timeline | **One-company three-workspace functional demo** (Sales/Inventory/HR), each bounded; no complete ERP/HR system. |
| Research contribution diluted | Two unrelated demos don't prove technical merit | Shared approved metadata/governance, separate hypotheses/metrics and integrated scenario. |
| SQL is executable but semantically wrong | Silent financial misinformation | BIR, metric definitions, material ambiguity and matched P2/P4 coverage controls. |
| AI-generated schema invents business requirements | Wrong application data model | SRR provenance, assumptions, targeted clarifications and Admin review. |
| Privilege bypass | Unauthorized departmental data leakage | Backend RBAC and DB grants; deny by default; adversarial cross-dept tests. |
| Schema proposal gets applied automatically | DDL risks and irreversibility | Review artifact only; separate authorized sandbox provisioning if ever added. |
| Real and synthetic datasets conflated | Misleading benchmark and wrong business metrics | Source provenance and honest synthetic labels. |
| ASR mistakes branch/product names | False answers despite valid SQL | Editable transcript; entity confidence; paired voice tests. |
| Market validation fabricated | Weak committee defense | Separate market context from interviews; report number of actual respondents only after collection. |
| Old form artifacts used as if current | Inconsistent submitted proposal | Immutable V2 archive, explicit V3 form draft, overview attachment pending. |
| Up-to-date competitor functions underestimated | False novelty claims | Inspect official documentation and evaluate baseline; dated source register. |
| Admin Live Database change breaks data or analytics (D-40, D-41) | Lost or corrupted demo data, broken views | Admin only; compiled SQL with checks and diff or record-level preview; record values as parameters with type and constraint validation; backup; second confirmation for destructive changes; transaction with rollback; dependent views flagged for republishing; frozen evaluation snapshots never changed; audit. |
| Guided-abstention suggestions read as answers (D-40) | Silent errors come back through suggestions | Suggestions are offers, never results; nothing runs before the user chooses; a chosen suggestion goes through the full pipeline. |
| D-40 additions grow the scope (D-40, D-42) | Late delivery of the core research path | Sales P2-vs-P4 path first; archive, sidebar and refinement after it; templates deferred beyond the MVP. |
| Refinement chains blur the evaluation (D-40) | Unfair or unclear P2/P4 results | Primary benchmark keeps single-request items; refinement tested separately. |
| Prompt injection steers a model toward an unsafe action (D-45) | Data leakage or unauthorized change | Untrusted-input handling, validated structured output, backend tool allowlists, deterministic authorization and fail-closed validation; the LLM is never the security decision-maker (Q11.1, Q11.10). Mitigated, not eliminated. |
| Audit or backup infrastructure fails during administration (D-45) | Unaudited or unrecoverable live changes | Transactional Outbox, fail-closed blocking of new mutations, verified pre-operation recovery artifacts and monthly restore tests (Q11.3, Q20.6, Q20.7). |
| Full observability and local AI exceed the local hardware (D-45) | Missed latency targets or unstable demo | Resource budgets, telemetry-overhead validation, bounded queues and hardware validation before targets are claimed (NFR.1, NFR.2, NFR.6). |

---

## 22. Decisions still open — do not silently fill these in

| ID | Pending decision | Current recommendation |
|---|---|---|
| Q01 | Exact official V3 project title | **Resolved, updated 24 Oct 2026: TA APPROVED *ClearQuery: Ambiguity-Aware Voice-to-SQL in Egyptian Arabic*** (as reported by the student; D-33). No category suffix unless the university separately requires it. *History:* resolved 23 Oct 2026 as TA APPROVED *Voice-to-SQL in Egyptian Arabic* (D-29), now superseded; earlier options A/B were not selected. |
| Q02 | Professor's high-level overview layout/reference | **Resolved:** `System-Overview-3840x2160-v6.png` approved by the project team and the academic supervisor (supervisor approval recorded 23 Oct 2026); committee acceptance of the expanded scope pending. |
| Q03 | Initial department combination | **TEAM DECISION LOCKED: Sales + Inventory + HR** mandatory working MVP workspaces; formal form approval pending. |
| Q04 | Breadth of non-retail proof | **HR analytics is mandatory working non-retail domain**; additional clinic/library schema briefs optional for secondary evaluation. |
| Q05 | Admin approval scope | **TEAM WORKING DECISION:** Admin reviews/approves design artifact. Separate operator-controlled isolated sandbox provisioning may support the integrated Inventory demo. Never automatic production DDL. |
| Q06 | Does schema-design mode require voice? | **Resolved 2 Dec 2026 (D-42), changed 8 Dec 2026 (D-49):** D-42 made Schema Design text-only in the MVP; D-49 makes typed and spoken input available wherever a user can type, including Schema Design and Live Database Management requests. Egyptian-Arabic voice and text remain mandatory in Ask Data. |
| Q07 | Does TA's 'SQL' phrase require DDL preview or another tool? | **Resolved 2 Dec 2026 (D-42):** the existing D-41 SQL capabilities close the question; no additional feature is required. Any future TA request follows the change-request process. This does not claim that the original TA intention was independently confirmed. |
| Q08 | Exact Inventory/HR/schema evaluation counts | Determine feasible small acceptance suites for **both Inventory and HR** during planning; all counts remain targets until verified. *D-45:* the numerical AI research thresholds, benchmark sample sizes, ethics, protocols and statistics behind release gate 4 (NFR.7) also remain open here. **Resolved at research-design level 3 Dec 2026 (D-46):** Q08.1–Q08.12 approve the benchmark, counts, composition, experimental design, metrics, statistics, proposed targets, schema evaluation, annotation, participant/ethics requirements, reproducibility and freeze governance (§15.6). No asset is collected, no experiment run and no ethics approval obtained; the §15.6 pending items stay open. *D-47 (3 Dec 2026):* D-47.5–D-47.9 refine Q08 in §15.7 (Inventory/HR allocations, speaker separation, SSER root-cause classification, participant-transcript provider policy and held-out storage/access design); custodian assignment, assets, ethics evidence and implementation details remain pending. |
| Q09 | Models, libraries, hosting and API standards | **Technology selections resolved 2 Dec 2026 (D-43):** Q09.1–Q09.13 are recorded in §17. The final research-evaluation LLM version remains subject to pilot benchmarking and free-tier availability. Detailed API contracts, hardware, security policies and performance thresholds remain SDD decisions. *D-48 (8 Dec 2026):* AD-01–AD-16 approve the architecture design baseline and the Zero Mandatory Paid Dependencies constraint (§17.3); the final research LLM/version, exact API and worker contracts, physical permissions and hardware adequacy remain pending (P-01–P-10). |
| Q10 | Final accepted business metrics and data-generation scheme | **Resolved 2 Dec 2026 (D-44):** Q10.1–Q10.18 are approved in §14.6. Physical schema, metric edge cases and implementation details listed there remain SDD refinements, not permission to change the approved rules. |
| Q11 | Admin vs developer permissions; approval audit retention | Levels settled by D-40 and D-41 (Designer proposal-only; Admin structure and records). **Resolved 3 Dec 2026 (D-45):** Q11.1–Q11.12 approve the threat-model method, audit, retention and integrity, sessions, passwords, MFA, recovery, authorization layers, network and secrets, AI security, resource limits and encryption (§13.2). Detailed parameters and procedures remain SDD work. *D-47 (3 Dec 2026):* D-47.1–D-47.4 additionally resolve backup/audit lifecycle, target-load measurement, analytical-view publication and conditional e-mail recovery (§13.3); exact mechanisms and activation evidence remain SDD/implementation work. |
| Q12 | Formal committee approval of expanded V3 | **Substantive academic approval confirmed by the Project Team Leader (D-47):** both the Teaching Assistant and supervising professor approved the expanded ClearQuery scope. No approval date or primary approval artifact was supplied. **Residual administrative condition:** no separate committee resolution or formal documentary evidence is established; this does not reopen the scope or block SRS/SDD, and it is not approval of every later engineering policy. Registration acceptance and the passed Proposal Discussion are separate evidence. |
| Q13 | Exact text of the TA-approved short Abstract | **Resolved 23 Oct 2026:** the student supplied the exact text and confirmed it as the FINAL student-approved Abstract (TA approval of the revised short Abstract as reported by the student). It is in Form Field 2 verbatim (213 words). Do not rewrite it or restore the 253-word version. |
| Q14 | P3 redefinition as an English-only translation ablation | **Resolved 2 Dec 2026 (D-42):** P3 remains an optional English-only translation ablation. P2 versus P4 remains the mandatory primary comparison. |
| Q15 | Should the translation stage appear in the high-level diagram? | Conditional future action only: if the TA or supervisor requests a change, obtain supervisor approval for the specific revision before editing. Until then v6 stays frozen and unchanged (§18.2). |
| Q16 | Names of the three authorization levels (D-40) | **Resolved 29 Nov 2026 (Sayed):** User, Designer, Admin; each includes the level below (§4). |
| Q17 | Document-store product for hybrid storage (D-40) | **Resolved 2 Dec 2026 (D-43): MongoDB Community Edition.** Selection only; no installation or tested integration is claimed. |
| Q18 | Report templates (D-40) | **Resolved 2 Dec 2026 (D-42):** reusable report templates are deferred beyond the MVP. Personal saved reports, versioning, retrieval, sidebar and answer refinement remain mandatory. |
| Q19 | Designer live rights (D-41) | **Resolved 2 Dec 2026 as an internal team decision (D-42):** the Designer remains proposal-only, with no approval, publishing, live DDL, live DML or Live Database Management permissions. This does not claim confirmation from the company representative. |
| Q20 | Live Database Management implementation details (D-41) | Open SDD decisions: record identification rules and bulk-change limits; which record changes count as destructive; backup scope and restore procedure for record changes; editable tables and columns per workspace; concurrency control, stale-preview detection and the transaction strategy that keep a confirmation tied to the previewed operation and data; how the admin credential is isolated from `analyst_ro` and `loader_rw`; keeping evaluation snapshots separate from the live demo database; sensitive-value masking in previews, prompts and audit records; audit-data minimization; audit retention. **Resolved 3 Dec 2026 (D-45):** Q20.1–Q20.10 approve these policies (§13.2). Physical allowlists, the DDL matrix, worker contract, locking, outbox protocol and cross-store restore coordination remain SDD work. *D-47 (3 Dec 2026):* D-47.1 (retention-aware recovery) and D-47.3 (versioned analytical-view publication) refine these policies (§13.3); dependency-graph mechanics also remain SDD work. |

---

## 23. Prepared short explanation for a team member / supervisor

> We are extending our Egyptian-Arabic Voice-to-SQL project without removing its existing reliability features. The AI hub is one common interface for different departments, each with approved database context and access permissions. Managers can ask voice or text questions through a BIR-based ambiguity-aware system that answers, asks a clarification, or abstains before running safe read-only SQL. Separately, a developer can describe an application's needs—even with incomplete requirements—and receive proposed database tables, columns and relationships, with assumptions and an ERD for an administrator to approve. Once an approved schema is **actually provisioned and populated** in a controlled environment, the same hub can support grounded analytics against it. Our market need is a hypothesis; we will compare against strong existing products and controlled research baselines.

---

## 24. Sources, previous artifacts and evidence register

### 24.1 Frozen project sources (registration package; not in this repository)

These files remain, hash-verified and unaltered, in the registration package `MIU_VoiceToSQL_V3_1_FINAL_REGISTRATION_READY_2026-10-23.zip`; `PROJECT_EVOLUTION.md` summarizes them.

- `01_READ_ONLY_V2_BASELINE/VOICE_TO_SQL_PROJECT_HANDOVER_V2_FROZEN.md` (registration package): prior comprehensive V2 snapshot (31 sections), **unaltered**.
- `01_READ_ONLY_V2_BASELINE/AI_AGENT_STARTER_PROMPT_V2_FROZEN.md` (registration package): prior prompt, **unaltered**.
- `01_READ_ONLY_V2_BASELINE/MIU_FORM_V2_FROZEN_NOT_SUBMITTED.md` (registration package): prior six-field form draft, **unaltered**.
- External previous PDFs and presentation files existed in earlier conversation history but are **not** represented as final V3 artifacts. No new presentation is claimed complete; the overview diagram v6 is team-approved (§18.2).

### 24.2 Research and public references (links; accessed/verified Oct 22, 2026)

- [R1] OECD (2025), *SME and Entrepreneurship Policy in Egypt*, https://doi.org/10.1787/195d9c43-en . Market digitization context only.
- [R2] Visa/MSMEDA (2025), *Value of Acceptance* press release, https://www.visa.com/en-eg/newsroom/egypt-smes-digital-payments-growth-study . Payments figures, *not project-specific demand*.
- [R3] Saparina & Lapata (2024), *AMBROSIA*, NeurIPS, https://ambrosia-benchmark.github.io/ and https://proceedings.neurips.cc/paper_files/paper/2024/hash/a4c942a8405cc910f0a833d28d2573cc-Abstract-Datasets_and_Benchmarks_Track.html . Ambiguity benchmark.
- [R4] Dong et al. (2025), *PRACTIQ*, NAACL, https://aclanthology.org/2025.naacl-long.13/ . Ambiguity and unanswerability benchmark.
- [R5] Almohaimeed et al. (2024), *Ar-Spider*, https://arxiv.org/abs/2402.15012 . Arabic written Text-to-SQL, not Egyptian voice.
- [R6] Wang et al. (2025), *Text2Schema / SchemaAgent*, https://arxiv.org/abs/2503.23886 . Research on NL→schema; v1 reported more than 500 pairs, v2 reports 381; repository file holds 518 records; no repository license (verified 22 Oct 2026).
- [R7] Microsoft Learn, *Build apps through conversation with Copilot*, https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/ai-conversations-create-app . Table/relationship generation.
- [R8] dbdiagram official AI Assistant docs, https://docs.dbdiagram.io/ai-assistant/ . Natural-language database modeling.
- [R9] Wren AI docs, https://docs.getwren.ai/oss/reference/architecture . Semantic context, SQL and ambiguity primitives.
- [R10] Databricks AI/BI Genie docs, https://docs.databricks.com/aws/en/genie/ . Governed conversational analytics.
- [R11] JSqlParser, https://github.com/JSQLParser/JSqlParser . SQL parser, **not a complete validator**.
- [R12] UCI Online Retail II, https://archive.ics.uci.edu/dataset/502/online+retail+ii . Candidate real source.
- [R13] Contoso Data Generator V2, https://github.com/sql-bi/Contoso-Data-Generator-V2 . Candidate synthetic source.
- [R14] Casablanca dataset, https://huggingface.co/datasets/UBC-NLP/Casablanca . Multidialectal speech corpus; Egypt subset verified (CC BY-NC-ND 4.0, research-only; validation/test splits only).
- [R15] Yu et al. (2018), *Spider*, https://huggingface.co/datasets/xlangai/spider (arXiv:1809.08887). English cross-domain Text-to-SQL; CC BY-SA 4.0 (HF API, 23 Oct 2026).
- [R16] Li et al. (2023), *BIRD* / BIRD Mini-Dev, https://huggingface.co/datasets/birdsql/bird_mini_dev (arXiv:2305.03111). English Text-to-SQL incl. PostgreSQL; CC BY-SA 4.0 (HF API, 23 Oct 2026).
- [R17] Heakl et al. (2024), *AraSpider*, https://huggingface.co/datasets/ahmedheakl/araspider (arXiv:2402.07448). MSA–English–SQL. HF repository declares MIT; the underlying Spider data is CC BY-SA 4.0; redistribution terms are uncertain, so it is a reference only.
- [R18] Gretel (2024), *synthetic_text_to_sql*, https://huggingface.co/datasets/gretelai/synthetic_text_to_sql . 105,851 synthetic English question–SQL pairs, 100 domains; Apache 2.0 (HF API, 23 Oct 2026).
- [R19] Bhaskar et al. (2023), *AmbiQT*, https://github.com/testzer0/AmbiQT . Ambiguous Text-to-SQL questions with two valid SQL queries; ambiguity research reference only.
- Text-to-SQL research package (independent, not modified; discovery report, verification log, evidence screenshots E1–E5): a separate local research folder dated 23 Oct 2026, kept outside both the registration package and this repository. The dataset facts used by the project are restated in R15–R19 above.

References are not evidence that full source text or dataset licensing has been approved for project use; verify before external submission and datasets reuse. The more detailed source/method map is archived in the registration package (`06_RESEARCH_AND_DATA/`, not included in this repository).

---

## 25. Agent operational rules and collaboration protocol

1. Read this entire V3.1 file, `PROJECT_STATUS.md`, `PROJECT_EVOLUTION.md` (decision index) and `AGENTS.md`. The **V2 frozen handover** (archived in the registration package, not in this repository) is for historical details only, never to override explicit V3 deltas.
2. First report **current known status**, **assumptions**, **unresolved decisions**, and the **exact task requested**.
3. Keep the scope separated: Analytics (M1–M8) versus Schema Design (M9) versus Hub Governance (M10); **Sales, Inventory and HR are all mandatory planned working workspaces, not deferred examples**.
4. Preserve voice, the three confirmed differentiators and read-only query safety. Do not add production DDL execution without a new explicit decision.
5. Do not generate fake project results, dataset counts as if achieved, committee approvals, GitHub commits, architecture screenshots, benchmarks or user interviews.
6. Never treat the academic form as filled or submitted; current purpose is **preparing to fill it**.
7. Treat `assets/System-Overview-3840x2160-v6.png` as the **team-approved** high-level overview. Never redesign, regenerate or replace it; update form Section 6 **without erasing history** and only with user approval.
8. Before coding: ask for repository, stack and assigned task when those truly block implementation. Otherwise complete planning or drafting tasks with explicit proposals.
9. When explaining to Egyptian student teammates, prefer **Egyptian Arabic with English technical terms**, but keep the canonical specification and formal academic form copy in English unless directed otherwise.
10. Record revisions in the change log with date, who authorized, impacted form sections, and whether an artifact was actually executed/tested.

## 26. Current delivery and next exact step

**Completed for this handover only:** **V3.1 team scope baseline** with mandatory Sales/Inventory/HR, immutable V2 and V3-draft history, updated delta log, runtime read-only contract, university form **draft** (not entered), **Figma Make overview prompt** after reference receipt, **team-approved overview diagram v6**, team-approved dataset strategy (DS-1–DS-8), team onboarding + reusable prompts, research caveats and ZIP manifest.

**Not completed:** official form, committee registration,  architecture approval, implementation, database provisioning, ASR integration, schema generation, dataset collection, annotation, research evaluation, real user studies and student task assignments.

**Next actual step (23 Oct 2026):** (1) done: the exact TA-approved short Abstract is in Field 2 (Q13 resolved); (2) done: the TA approved the title *Voice-to-SQL in Egyptian Arabic* (Q01 resolved; superseded on 24 Oct 2026 by the TA-approved title *ClearQuery: Ambiguity-Aware Voice-to-SQL in Egyptian Arabic*, D-33); (3) done: the student confirmed Fields 4–5 as final (D-30), subject only to the form's input limits; (4) done: an independent final review of the package (ChatGPT) was completed (reported by the student, 23 Oct 2026); (5) the user personally fills and submits the official form. Implementation does not start until separately authorized.

---

## 27. V3 change log

| Date | Version | Change | Status |
|---|---|---|---|
| 2026-10-20 to 2026-10-21 | V2 | Retail Voice-to-SQL, M1–M8, BIR/ambiguity/selective answering, matched P2/P4 | Frozen prior design |
| 2026-10-22 | V3 DRAFT | TA-approved Central Hub direction + TA-requested schema assistance + admin review, M9/M10, department governance and new evaluation track | Proposed implementation integration, **not yet submitted** |
| 2026-10-22 | **V3.1 TEAM BASELINE** | User fixed **three mandatory workspaces: Sales, Inventory, HR**; professor encouraged feasible implemented expansion; supplied visual reference; Figma Make prompt and updated form draft prepared | **Team scope adopted; figure/form/implementation not completed** |
| 2026-10-22 | **V3.1 documentation sync (DS-9/DS-10)** | Team approved System Overview v6; dataset strategy DS-1–DS-8 approved (DS-6/DS-7 with methodological corrections); metric definitions refined (separate Security suite; unsafe direct answers; clarification denominators); form draft Fields 5–6 synchronized | **Documentation synchronized; form NOT submitted; no implementation; team approval only** |
| 2026-10-23 | **Supervisor diagram approval and Field 5 links** | Academic supervisor approved System Overview v6 (recorded on the user's confirmation; image unchanged); form Field 5 restructured with verified direct dataset links and licenses | **Not committee approval; form NOT submitted; no implementation** |
| 2026-10-23 | **Final registration synchronization (D-20–D-24)** | TA-clarified pipeline (translation + English-to-SQL) written into §1, §5, §8.1–§8.3, §17; Arabic-anchored BIR and decision before any SQL; P2/P4 matched inputs incl. same ASR and cached translation; P3 redefined (Q14); translation and semantic-vs-SQL error metrics (§15.2); English equivalents in gold data (§14.2); public Text-to-SQL references (§14.5, R15–R19); title pending TA confirmation (Q01); Abstract text verification (Q13); diagram compatibility note (§18.2, Q15) | **Documentation only; v6 image unchanged; form NOT submitted; no implementation** |
| 2026-10-23 | **TA-approved Abstract inserted (D-26) and confirmed final by the student (D-27)** | Student supplied the exact short Abstract (213 words) and confirmed it in writing as the FINAL student-approved Abstract; the TA previously approved the revised short Abstract (as reported by the student); inserted verbatim into Form Field 2; Q13 resolved | **Form NOT submitted; title still pending TA confirmation** |
| 2026-10-23 | **Student-preferred title (D-28)** | Student chose *Voice-to-SQL in Egyptian Arabic* (variant *(Company Ideas – IBM)* only if the category is required) instead of options A/B; recorded as a candidate pending TA confirmation; scope, Abstract, diagram and dataset decisions unchanged | **Not TA-confirmed; form NOT submitted** |
| 2026-10-23 | **Title TA-approved (D-29)** | TA explicitly approved *Voice-to-SQL in Egyptian Arabic* (confirmed by the student); Field 1 marked TA APPROVED; no category suffix unless separately required; Q01 resolved; pending-title blocker removed | **Form NOT submitted; scope, Abstract, Fields 4–5, datasets and v6 unchanged** |
| 2026-10-23 | **Fields 4–5 student-confirmed final (D-30)** | Student approved Field 4 as final and Field 5 after an AraSpider licensing correction (HF repository MIT vs underlying Spider CC BY-SA 4.0; redistribution terms uncertain; reference only); length check found no known form limit, so no shorter versions were prepared | **All six fields final; form NOT submitted** |
| 2026-10-23 | **Repository amendment (D-31)** | Clean-repository corrections only: package paths re-pointed to repository files or labelled as registration-package archives; V2 form filename corrected (§19); stale status wording updated (header snapshot, §1.2, §20 Phase 0, §26); see `docs/CHANGE_RECORD_D-31.md` | **No change to scope, title, Abstract, v6, architecture decisions or evaluation methodology; form NOT submitted** |
| 2026-10-24 | **Official title update (D-33)** | TA explicitly approved the new official title *ClearQuery: Ambiguity-Aware Voice-to-SQL in Egyptian Arabic* (as reported by the student); header, §2, §19, §20, §22 Q01 and §26 updated; Form Field 1 updated; earlier titles kept as history; see `docs/CHANGE_RECORD_D-33.md` | **Abstract, Fields 2–6, scope, architecture, datasets, evaluation and v6 unchanged; GitHub repository name unchanged; form NOT submitted** |
| 2026-11-29 | **Feedback additions (D-40)** | Requested in the first academic discussion and by a company representative; adopted by the student (Sayed): chat-style hub with three authorization levels, each including the level below (§4); Admin direct editing of schema designs (§11.1) and Admin-only Live Database Management (§11.6, M12); suggested completed question on Clarify (§8.1, §8.4); guided abstention (§8.1, §8.4); post-answer refinement (§8.6); personal saved reports, version retrieval, sidebar, optional templates (§12.4, M11); hybrid storage (§7.1, §17); FR-15–FR-24; Q16–Q18. The original Schema Design workflow is kept. Set aside for now, not part of D-40: the tools-pipeline slide (presentation only) and the unified SLR search string | **Planned only; not implemented; not committee-approved; Abstract, registration form fields and v6 unchanged** |
| 2026-12-01 | **Admin permissions and Designer role (D-41)** | Confirmed by the Project Team Leader: Admin Live Database Management extended from structure (DDL) to business records (insert, update, delete) of the synthetic demo company, with parameterized compilation, record-level preview, confirmation tied to the previewed operation, backup, rollback and audit (§3.1 O5, §4, §5, §6 M12, §10.3, §11.6, §15.4, §17.1, §18.1, §21); Ask Data read-only for every level; the operator's controlled loader unchanged; Designer described as the team's interpretation of the intermediate technical role suggested by the company representative, proposal-only, Business Owner a persona not a level (§4, FR-20); saving a personal report is the user's own acceptance (FR-17, FR-18, FR-21); FR-22 updated; Q11 updated, Q19–Q20 added; see `docs/CHANGE_RECORD_D-41.md` | **Planned only; not implemented; not separately committee-approved; Abstract, registration form fields, datasets, evaluation and v6 unchanged** |
| 2026-12-02 | **Scope freeze (D-42)** | Project Team Leader resolved Q06, Q07, Q14, Q18 and Q19: Schema Design text-only in MVP; existing D-41 SQL capabilities sufficient; P3 optional while P2/P4 remains primary; report templates deferred; Designer proposal-only as an internal team decision | **Requirements baseline only; not implemented; requirement IDs, Abstract, v6, datasets and unrelated scope unchanged** |
| 2026-12-02 | **Technical design decisions (D-43)** | Project Team Leader approved Q09.1–Q09.13 and Q17: application, data, AI, testing, visualization, API, architecture and local deployment selections in §17 | **Approved selections only; not installed, implemented, tested or deployed; detailed SDD choices remain open** |
| 2026-12-02 | **Data and business rules (D-44)** | Project Team Leader approved Q10.1–Q10.18: synthetic company profile, Sales/Inventory/HR rules and metrics, date/precision/missing-data/catalog/normalization policies, deterministic generation and isolated research snapshots (§14.6) | **Approved design parameters and targets only; no dataset, implementation, test or performance result claimed** |
| 2026-12-03 | **Security, Live Database Management and non-functional requirements (D-45)** | Project Team Leader approved Q11.1–Q11.12, Q20.1–Q20.10 and NFR.1–NFR.7 (§13.2): threat model, audit and retention, sessions, passwords, MFA, recovery, layered authorization, transport and secrets, AI security, resource limits, encryption; record resolution, limits, risk classes, allowlists, confirmation binding, transactional outbox, backup and recovery, credential and environment isolation, data classes; performance, scalability, reliability, usability, maintainability, observability and release acceptance. Q11 and Q20 resolved; §10.2, §11.6, §13.1, §17, §17.1, §21 and §22 cross-referenced | **Approved requirements and targets only; not implemented, deployed, tested, measured or committee-approved; FR-01–FR-24, Abstract, v6 and Q08 counts unchanged** |
| 2026-12-03 | **Research evaluation protocol (D-46)** | Project Team Leader approved Q08.1–Q08.12 (§15.6): stratified family-split benchmark (520 text cases, 192 held-out recordings, 60 schema briefs), decision composition and taxonomies, controlled P2-vs-P4 design with optional P3, SSER primary metric and core/component metrics, Statistical Analysis Plan, proposed targets, S0/S1/S2 evaluation, double annotation, participant and ethics requirements, reproducibility manifests and freeze governance; DS-6/DS-7 counts and split ratios superseded where stated; §13.2, §14.2–§14.4, §15.2–§15.4 and §22 cross-referenced; Q08 resolved at design level | **Approved research design and proposed targets only; no benchmark, recording, annotation, participant, ethics approval, experiment or result; P2/P3/P4, S0/S1/S2, FR-01–FR-24, Abstract and v6 unchanged** |
| 2026-12-03 | **Detailed policy resolution and academic scope approval (D-47)** | Project Team Leader approved D-47.1–D-47.9 (§13.3, §15.7): retention-aware restore, target-load P95 acceptance, versioned view publication, conditional Brevo/Mailpit recovery, Inventory/HR 7/4/1 Development/Validation allocations, 5+10 speaker separation, SSER root-cause classification, privacy-first transcript provider policy and VeraCrypt-held-out protection with separated runners. The Team Leader also confirmed that the Teaching Assistant and supervising professor approved the expanded scope; separate committee documentary evidence remains unestablished (Q12) | **Documentation/design only; not implemented, activated, recruited, collected, tested, measured or committee-resolved; FR-01–FR-24, Abstract and v6 unchanged** |
| 2026-12-08 | **Architecture design baseline and Zero Mandatory Paid Dependencies (D-48)** | Project Team Leader approved AD-01–AD-16 for CQP-37 (§17.3): local-first Qwen3 8B/Ollama with optional Gemini Free; REST `/api/v1/` plus typed internal interfaces; self-hosted Docker Compose with Nginx OSS; authenticated private-network administrative worker; PostgreSQL transactional outbox with a polling relay; versioned cross-store references and reconciliation; coordinated native backups with an encrypted manifest; one primary structural target per DDL proposal; versioned view activation; full OSS observability with isolated research profiles; R1-S unit-cost restriction for Sales users; Mailpit with Brevo disabled by default; protected secrets, encrypted storage and offline audit checkpoints; hardware benchmarking before freeze; multi-page Draw.io deliverables; versioned decision and PR governance. §14.6, §17 and §22 cross-referenced | **Approved architecture design only; not implemented, deployed, published, granted, activated, benchmarked or verified; FR-01–FR-24, requirement IDs, Abstract and v6 unchanged** |
| 2026-12-08 | **Voice input everywhere (D-49)** | Authorized by Sayed Abdo, with the agreement of the Project Team Leader (Amr Heiba) as reported by Sayed Abdo: anything a user can type can also be spoken in Egyptian Arabic at every level (User, Designer, Admin), including Schema Design briefs, clarification answers and revisions, Admin direct design edits and Live Database Management change requests; same ASR and confirmed editable transcript; supersedes the D-42 Q06 text-only Schema Design boundary. Requirement IDs preserved; FR-07 wording updated; research protocol unchanged; not implemented. |

**End of the V3.1 team-approved planning specification.**
<!-- END AMENDED DERIVATIVE source="02_CURRENT_SPECIFICATION/VOICE_TO_SQL_V3_1_TEAM_APPROVED_SPEC.md" -->
