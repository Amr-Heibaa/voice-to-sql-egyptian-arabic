# Project Status — ClearQuery: Ambiguity-Aware Voice-to-SQL in Egyptian Arabic

**As of:** 3 December 2026 (SRS & SDD phase; D-42 through D-47 confirmed by the Project Team Leader) · **Baseline:** V3.1 team-approved planning baseline · **Source package:** `MIU_VoiceToSQL_V3_1_FINAL_REGISTRATION_READY_2026-10-23.zip` (manifest SHA-256 `a5976cd1e639a2cff3a1e1a45c3e9208b275a411485bf2c0da9cb65d9d858684`; 33/33 files verified)

This is the **live status file**. Status lines inside the document blocks of `docs/` are dated snapshots; when this file and a snapshot differ, this file is current for **status**, and `docs/SPECIFICATION.md` stays the source of truth for **scope and design**. D-31 through D-46 are recorded in their change records and history. **D-47** (3 Dec 2026) approves nine detailed policies resolving the remaining direct D-45/D-46 questions and records the Project Team Leader's confirmation that the Teaching Assistant and supervising professor approved the expanded scope. It does not establish implementation, provider activation, participant recruitment, collected assets, executed tests or results ([docs/CHANGE_RECORD_D-47.md](docs/CHANGE_RECORD_D-47.md)).

## 1. Status summary

| Area | Status | Notes |
|---|---|---|
| Official title: *ClearQuery: Ambiguity-Aware Voice-to-SQL in Egyptian Arabic* | **TA APPROVED** | D-33 (recorded 24 Oct 2026, as reported by the student); exact wording, no suffix unless the university requires one; replaces *Voice-to-SQL in Egyptian Arabic* (D-29, 23 Oct 2026), kept as history |
| Abstract | **STUDENT-CONFIRMED FINAL** | 213 words; D-26/D-27; never rewrite it |
| Six registration form fields | **FINALIZED** | All six fields are final (§2) |
| University registration form | **SUBMITTED (25 Oct 2026) AND ACCEPTED** | Submitted personally by the student (D-37); acceptance confirmed by the Project Team Leader on 1 Dec 2026 (acceptance date not provided). The D-40–D-47 additions came after registration and are not individually committee-approved; D-47 separately records TA and supervising-professor approval of the expanded scope |
| Feedback additions to the scope (D-40) | **ADOPTED BY THE TEAM, PLANNED (29 Nov 2026)** | Requested in the first academic discussion and by a company representative; adopted by Sayed: a chat-style hub with three authorization levels (User, Designer, Admin; each includes the level below) and personal saved reports with versions, sidebar and optional templates; Admin direct editing of schema designs; an Admin-only Live Database Management mode (the Admin sees how the live demo-company database is built and changes its structure through AI-proposed, compiled, checked, backed-up and Admin-confirmed changes); suggested clarification; guided abstention (an Abstain always explains what is missing and offers a suggestion or question); post-answer refinement; and hybrid storage. The original Schema Design workflow is kept (SPECIFICATION.md §4, §5, §7.1, §8.1, §8.6, §11.1, §11.6, §12.4). Set aside for now: the tools-pipeline slide and the unified SLR search string. Not implemented; not committee-approved |
| Admin permissions and Designer role (D-41) | **CONFIRMED BY THE PROJECT TEAM LEADER, PLANNED (1 Dec 2026)** | Admin Live Database Management covers structure and business records with the approved safeguards; Ask Data stays read-only; the operator loader stays separate; saving a report is the user's own acceptance. D-42 subsequently closed Q19 as an internal proposal-only Designer decision. Not implemented |
| Scope freeze (D-42) | **CONFIRMED BY THE PROJECT TEAM LEADER (2 Dec 2026)** | Schema Design text-only in MVP; existing D-41 SQL capabilities sufficient; P3 optional and P2/P4 primary; templates deferred; Designer proposal-only by internal team decision. Not implemented |
| Technical design baseline (D-43) | **APPROVED SELECTIONS (2 Dec 2026), NOT IMPLEMENTED** | Python/FastAPI; React/TypeScript/Vite; PostgreSQL; MongoDB Community Edition; approved libraries, AI providers, visualization, testing, Modular Monolith, REST standards and Docker Compose. Final evaluation LLM version and detailed SDD choices remain open |
| Data and business rules (D-44) | **APPROVED DESIGN PARAMETERS (2 Dec 2026), NOT GENERATED OR MEASURED** | Q10.1–Q10.18: Nile Mart profile, Sales/Inventory/HR rules and metrics, date/precision/missing-data/catalog/normalization policies, deterministic generator and isolated Live/Primary/Robustness contexts |
| Security, Live Database Management and NFRs (D-45) | **APPROVED REQUIREMENTS AND INITIAL TARGETS (3 Dec 2026), NOT IMPLEMENTED, TESTED OR MEASURED** | Q11.1–Q11.12, Q20.1–Q20.10 and NFR.1–NFR.7 (SPECIFICATION.md §13.2); threat register and planned verification in [docs/SECURITY_AND_NFR_VERIFICATION.md](docs/SECURITY_AND_NFR_VERIFICATION.md). Not security-certified; targets require pilot and hardware validation. Depends on D-44 (PR #9), which was merged into `codex/docs/d-42-d-43-baseline-sync` and was not on `main` when D-45 was drafted |
| Research evaluation protocol (D-46) | **APPROVED RESEARCH DESIGN AND PLANNING TARGETS (3 Dec 2026), NOT COLLECTED, RUN OR MEASURED** | Q08.1–Q08.12 (SPECIFICATION.md §15.6; [docs/RESEARCH_EVALUATION_PROTOCOL.md](docs/RESEARCH_EVALUATION_PROTOCOL.md)): 520 text cases, 192 held-out recordings, 60 schema briefs, SSER primary metric, Statistical Analysis Plan, proposed targets, annotation, ethics, reproducibility and freeze governance. No benchmark, recording, annotation, participant, ethics determination, final LLM, experiment or result exists; pending specifications in the protocol §15 |
| Detailed policy resolution (D-47) | **APPROVED DOCUMENTATION AND DESIGN POLICIES (3 Dec 2026), NOT IMPLEMENTED OR TESTED** | D-47.1–D-47.9: retention-aware recovery; P95 acceptance at 10 users; versioned analytical views; conditional Brevo/Mailpit recovery design; Inventory/HR allocations; 5 development + 10 held-out speakers; SSER root-cause classification; privacy-first transcript processing; VeraCrypt-based held-out research storage and separated runners. Two Benchmark Custodians remain to be assigned before freeze |
| Current phase | **SRS & SDD — IN PROGRESS** | Immediate priority: prepare, review and finalize the SRS & SDD on the canonical D-42/D-43/D-44/D-45/D-46 baseline. No full SRS or SDD deliverable is recorded in this repository yet |
| Academic approval of the expanded V3.1 scope | **CONFIRMED BY PROJECT TEAM LEADER (D-47)** | The Team Leader confirms that both the Teaching Assistant and the supervising professor approved the expanded ClearQuery scope. No approval date, written correspondence, signature, meeting minute or separate committee resolution was supplied |
| Separate committee/formal approval evidence | **NOT ESTABLISHED (Q12 residual)** | This is an administrative evidence condition, not an unresolved substantive scope decision and not a blocker to SRS/SDD documentation |
| Implementation (code, database, UI, models) | **10% PoC SUBMITTED; COMPLETED FULL SYSTEM NOT INDEPENDENTLY VERIFIED** | The submitted PoC and the full system are distinct. D-43 selects the full-system stack; it does not establish the historical PoC stack or prove installed dependencies, implemented endpoints, passed tests or deployment |
| Full-system datasets (synthetic company, benchmark, annotations, gold SQL) | **COMPLETED DATASETS NOT INDEPENDENTLY VERIFIED** | Canonical documents describe planned datasets and targets; do not infer completion or non-activity without evidence |
| Voice recordings | **COMPLETED RECORDING SET NOT INDEPENDENTLY VERIFIED** | Consent, controlled storage and any required ethics process remain mandatory; no recording files belong in Git |
| Evaluation | **COMPLETED EVALUATION RESULTS NOT INDEPENDENTLY VERIFIED** | Do not claim measured results until evidence, run manifests and frozen configurations are reviewed |
| User interviews / validation studies | **COMPLETED STUDY RESULTS NOT INDEPENDENTLY VERIFIED** | Market need remains an unverified hypothesis (H-M) unless evidence is supplied |
| Sprint 0 — Proposal Discussion readiness | **COMPLETED: PROPOSAL PHASE PASSED** (Project Team Leader, 1 Dec 2026) | Proposal Document, 15-slide Presentation and 10% PoC submitted; Proposal Discussion passed. The text below is the 27 Oct 2026 planning snapshot (D-38, 25 Oct 2026; D-39, 27 Oct 2026), kept as history; the Jira item states were not re-read: Jira project **ClearQuery - Graduation Project** (`CQP`, Business / Project Management), Workstream `CQP-1`, 25 tasks (`CQP-2`–`CQP-26`), 5 QA sub-tasks (`CQP-27`–`CQP-31`), 18 Blocks links; all To Do (27 Oct 2026). The Proposal Document tasks follow the template section by section, and no task contains a ready-made AI prompt ([docs/CHANGE_RECORD_D-39.md](docs/CHANGE_RECORD_D-39.md)). Three required deliverables: Proposal Document, 15-slide English Presentation, 10% PoC; none completed. The Proposal Discussion period starts on 10 Nov 2026. Index: [docs/SPRINT_0.md](docs/SPRINT_0.md) |
| Previous proposal plan (D-37) | **SUPERSEDED** (D-38) | The old Jira project `SCRUM` (Epic `SCRUM-5`, 18 tasks, 5 QA subtasks, 38 links) is no longer authoritative for current planning; [docs/CHANGE_RECORD_D-37.md](docs/CHANGE_RECORD_D-37.md) stays as history |
| Shared private workspace | **DECIDED: University Drive; SETUP PENDING** | Decided by the owner on 25 Oct 2026. The folder and its access settings are not yet created; no link is published here |
| GitHub repository | **PUBLIC (D-36, 24 Oct 2026)** | https://github.com/Amr-Heibaa/voice-to-sql-egyptian-arabic; visibility `PUBLIC` since 24 Oct 2026 (about 16:48 UTC), changed by the owner's authorization after a public-release audit, Git history preserved ([docs/CHANGE_RECORD_D-36.md](docs/CHANGE_RECORD_D-36.md)). Created **private** on 23 Oct 2026 (D-32); branch `main`; initial commit `c05bd5a` ([docs/CHANGE_RECORD_D-32.md](docs/CHANGE_RECORD_D-32.md)); repository name unchanged by the D-33 title update |
| GitHub collaborators | **4 ACTIVE (write)** (read 25 Oct 2026, D-37; re-read unchanged for D-38) | Owner `Amr-Heibaa` (admin). Active with write access: `sayeddabdou`, `selimmmm7`, `abdallahjr111`, `GeorgeBassem-dev`. The invitation to `GeorgeBassem-dev` recorded as pending in D-34 has since been accepted; there are no pending invitations. All invitations were sent from the owner account ([docs/CHANGE_RECORD_D-34.md](docs/CHANGE_RECORD_D-34.md)) |
| Branch protection on `main` | **CONFIGURED, API-VERIFIED (D-35, 24 Oct 2026); enforcement NOT YET TESTED** | Pull request required; 1 approval from someone other than the author; stale approvals dismissed; conversations must be resolved; force pushes and deletion blocked; applies to administrators while configured (no bypass allowances; an administrator can still change the settings); no CI checks required yet. Settings read back through the GitHub REST and GraphQL APIs; no push to `main` has been attempted, so a real enforcement test has **not** been performed ([docs/CHANGE_RECORD_D-35.md](docs/CHANGE_RECORD_D-35.md)). Re-read after the change to public on 24 Oct 2026: unchanged ([docs/CHANGE_RECORD_D-36.md](docs/CHANGE_RECORD_D-36.md)) |
| Team workflow | **APPROVED (D-35, 24 Oct 2026)** | Feature branch → pull request → human code review → merge; rules for AI coding agents ([CONTRIBUTING.md](CONTRIBUTING.md)) |
| License | **NONE** | No LICENSE file; no open-source or other separate license adopted; licensing and ownership undecided. Public visibility (D-36) is not a license: GitHub's Terms of Service give GitHub users limited permissions through the service (for example, viewing and forking on GitHub), but the project grants no additional right to reuse, copy, modify or redistribute the materials |

**V3.1 scope (core unchanged; D-40 additions in SPECIFICATION.md §5):** one AI Central Hub with **three mandatory workspaces: Sales, Inventory and HR**; ambiguity-aware selective answering (BIR, Answer / Clarify / Abstain); **Egyptian-Arabic Voice → Arabic Text → English Text → English-to-SQL, with Arabic-anchored ambiguity checking**; safe read-only SQL; **AI Schema Design with Admin review** (approval publishes metadata only, never DDL).

## 2. Registration form fields

| Field | Status | Approval and limits |
|---|---|---|
| 1. Project Title: *ClearQuery: Ambiguity-Aware Voice-to-SQL in Egyptian Arabic* | Final | **TA approved** (recorded 24 Oct 2026, as reported by the student; D-33). Replaces the title TA-approved on 23 Oct 2026, *Voice-to-SQL in Egyptian Arabic* (D-29). No category suffix unless the university separately requires it. The title does not change the V3.1 scope |
| 2. Project Description (Abstract) | Final | 213 words; TA approved the revised short Abstract (as reported by the student); exact text **confirmed final by the student** (D-26/D-27). Never rewrite it |
| 3. Project Scope | Final | Team-approved wording |
| 4. AI Application | Final | Student-confirmed (D-30); 357 words / 2,563 characters |
| 5. Dataset | Final | Student-confirmed after the AraSpider licensing correction (D-30); 581 words / 4,452 characters |
| 6. System Overview Diagram | Final | `assets/System-Overview-3840x2160-v6.png`, **team- and academic-supervisor-approved**; not committee-approved |

Exact text: [docs/REGISTRATION_FORM_FIELDS.md](docs/REGISTRATION_FORM_FIELDS.md).

**Practical checks left for the student when filling the live form:** actual input limits (Field 5 is the longest; any shortening needs the student's approval first), Arabic-script support, where the title and category are entered, and re-opening the dataset links once.

## 3. What is approved, and what each approval does not mean

| Item | Approved by | Not |
|---|---|---|
| V3.1 scope (one hub; Sales, Inventory and HR mandatory; Schema Design with Admin approval; read-only SQL; no automatic DDL) | Project team (22 Oct 2026); TA and professor supportive in conversation | Not formal committee approval |
| System Overview v6 | Project team (22 Oct) + academic supervisor (recorded 23 Oct) | Not committee approval of the expanded scope |
| Title *ClearQuery: Ambiguity-Aware Voice-to-SQL in Egyptian Arabic* | TA (recorded 24 Oct 2026, as reported by the student; D-33) | Not committee approval of the scope. The earlier title *Voice-to-SQL in Egyptian Arabic* (TA-approved 23 Oct, D-29) is superseded |
| Short Abstract | TA (as reported by the student) + student confirmation of the exact text | — |
| Fields 4–5 wording | Student (23 Oct) | The TA's positive reply on the dataset evidence is support for the evidence, not approval of the exact wording |
| TA-clarified pipeline (translation + English-to-SQL) | TA clarification (23 Oct) | The contribution-preserving processing order (SPECIFICATION.md §8.1) is the team's documentation of it |
| Dataset strategy DS-1–DS-8 (DS-11 synchronized) | Project team | Planning decisions only; nothing collected |

## 4. Open decisions (from SPECIFICATION.md §22)

| ID | Open item | Current position |
|---|---|---|
| Q06 | Does Schema Design mode need voice? | **Resolved D-42:** text-only MVP; voice deferred; Ask Data voice/text unchanged |
| Q07 | Meaning of the TA's earlier "SQL aspect" remark | **Resolved D-42:** D-41 SQL capabilities are sufficient; no new feature; no claim about independently confirmed TA intent |
| Q08 | Evaluation counts, research thresholds, sample sizes, ethics, protocols and statistics | **Resolved at research-design level D-46 and refined by D-47.5–D-47.9:** Inventory/HR Development and Validation are 7/4/1 each; speaker groups are 5 Development/Validation and 10 held-out; SSER classification, transcript-provider policy and held-out storage/access design are approved. Assets, custodian identities, ethics determination, final LLM, power estimates, pilot-validated thresholds and the remaining protocol §15 implementation details stay pending |
| Q09 | Models, libraries, hosting, API standards | **Selections resolved D-43 (Q09.1–Q09.13).** Final evaluation LLM version, detailed contracts, hardware, security policies and performance thresholds remain SDD work |
| Q10 | Final business metrics and data-generation scheme | **Resolved D-44:** Q10.1–Q10.18 approved. Physical schema, metric edge cases and implementation details remain SDD refinements and cannot silently change the approved rules |
| Q11 | Admin vs developer permissions; audit retention | **Resolved D-45 and refined by D-47.1–D-47.4:** retention-aware recovery, target-load performance measurement, versioned-view publication and conditional e-mail recovery are approved. Exact mechanisms and activation evidence remain SDD/implementation work |
| Q12 | Academic/formal approval of the expanded scope | **Substantive academic approval confirmed by the Team Leader (D-47):** both the Teaching Assistant and supervising professor approved the expanded ClearQuery scope. **Residual:** no separate committee resolution or formal documentary evidence was supplied; do not invent it or describe D-40–D-47 as individually committee-approved |
| Q14 | P3 redefined as an English-only translation ablation | **Resolved D-42:** optional; P2 versus P4 remains the mandatory primary comparison |
| Q15 | Should translation appear in the diagram? | Conditional future action only: if the TA or supervisor requests a change, obtain supervisor approval for the specific revision before editing. Until then v6 remains frozen |
| Q16 | Names of the three authorization levels (D-40) | **Resolved 29 Nov 2026 (Sayed):** User, Designer, Admin; each includes the level below |
| Q17 | Document-store product for hybrid storage (D-40) | **Resolved D-43:** MongoDB Community Edition |
| Q18 | Report templates (D-40) | **Resolved D-42:** deferred beyond MVP; saved reports, versions, sidebar and refinement remain mandatory |
| Q19 | Designer live rights (D-41) | **Resolved internally D-42:** proposal-only; no approval, publishing, live DDL, live DML or Live Database Management; no company-representative confirmation claimed |
| Q20 | Live Database Management implementation details (D-41) | **Resolved D-45 and refined by D-47.1/D-47.3:** retention-aware recovery and versioned analytical-view publication are approved. Physical allowlists, DDL matrix, worker contract, locking, outbox protocol, dependency-graph mechanics and cross-store restore coordination remain SDD work |

**Sprint 0 open decisions (D-38)**

*Recorded during Sprint 0 (27 Oct 2026 snapshot). Their final outcomes are not recorded here; S0-D1 (code location), S0-D5, S0-D6 and S0-D7 still apply until updated.*

| ID | Open item | Current position |
|---|---|---|
| S0-D1 | Where PoC source code lives: this public repository or a separate private repository | **Open, owner decision.** `CQP-1` plans a private code repository; no repository has been created. Code is published here only with the owner's explicit approval |
| S0-D2 | Supervisor confirmation of the proposed PoC scope (the university gives no "10%" checklist) | Pending (`CQP-22` Phase A) |
| S0-D3 | PoC Interface Contract v1.0 | Draft only; frozen at Gate G-A (28 Oct 2026) by four owner comments on `CQP-22` |
| S0-D4 | PoC stack, ASR, translation and LLM choices | Historical Sprint 0 item; superseded for the full-system design by D-43. Final evaluation LLM version still depends on pilot benchmarking and availability |
| S0-D5 | GitHub handles of Sayed and George | `sayeddabdou` and `GeorgeBassem-dev` are active collaborators, but their mapping to the members is not yet confirmed by the owner |
| S0-D6 | University Drive folder and access settings | Pending (Amr) |
| S0-D7 | Publishing direct Jira links in this public repository | Not approved; issue keys only |

Other pending items: ethics/consent review for recordings; optional permission requests (MGB-3, ArzEn, RSchema authors); AceMB unconfirmed until its gated content is inspected.

## 5. Next steps

1. **SRS & SDD (current):** prepare, review and finalize the SRS & SDD from the canonical D-42–D-47 baseline. D-47 resolves the nine direct policy questions and confirms academic scope approval; remaining work is the Q12 formal-evidence residual, conditional Q15, the still-pending research specifications in [docs/RESEARCH_EVALUATION_PROTOCOL.md](docs/RESEARCH_EVALUATION_PROTOCOL.md) §15, D-44 physical-schema/metric edge cases, and D-45/D-47 implementation mechanics. These are not automatically unresolved scope decisions. **Done:** registration form submitted and accepted; Proposal Document, Presentation and 10% PoC submitted; Proposal Discussion passed (Project Team Leader, 1 Dec 2026). *History, Sprint 0 internal checkpoints (27 Oct plan; [docs/SPRINT_0.md](docs/SPRINT_0.md)):*
   - 26–28 Oct: RQs (27 Oct); criteria, databases and search strings shown to the supervisor; recording sheet, extraction and quality columns, Overleaf setup; PoC scope and Interface Contract.
   - **28 Oct:** proposed PoC contract Gate G-A.
   - 29 Oct–1 Nov: searches, screening and quality scores.
   - **1 Nov:** corpus freeze (included papers fixed, PRISMA final) and text-only walking skeleton (Checkpoint C1).
   - 2–4 Nov: Table I, Tables II and III, Results RQ1–RQ4 and Section V.
   - 4–7 Nov: short RQ5 answer, Proposed Solution, Introduction, Discussion, Conclusion and Abstract; PoC component integration.
   - **8 Nov:** internal completion target, including the final review of the document.
   - 9 Nov: rehearsal and contingency checks.
   - **10 Nov:** the university Proposal Discussion period begins.
2. **Repository:** done. The GitHub repository was created as private and pushed after independent review (D-32), and made public on 24 Oct 2026 after a public-release audit (D-36). Collaborators are managed by the owner; the current state is recorded in D-34. Since D-35, `main` is protected: every change goes through a pull request approved by someone other than its author ([CONTRIBUTING.md](CONTRIBUTING.md)). A controlled enforcement test is still open, and the GitHub repository description still uses the earlier title (D-36 open items).
3. **Implementation:** the full application does not start until separately authorized. The Sprint 0 PoC was submitted for the Proposal Discussion; any further code follows separate authorization and the owner's decision on where code lives (S0-D1). The planned sequence is SPECIFICATION.md §20 (Phase 1: repo architecture, PostgreSQL demo schema, read-only privilege tests before any LLM is connected).

## 6. Update rule

When a status changes (for example, the form is submitted), update this file with the date, the change and who confirmed it, and add a dated entry to [PROJECT_EVOLUTION.md](PROJECT_EVOLUTION.md#5-decision-index). Never mark anything submitted, approved, implemented, collected or measured without the user's explicit confirmation.
