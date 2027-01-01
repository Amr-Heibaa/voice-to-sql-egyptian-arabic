# Sequence Diagram Guide (starting notes)

> **Read this first.** These are **helper notes**, not a fixed list to copy. They remind whoever takes the sequence-diagram task what the specification already says and what the use case diagram left out on purpose. The final diagrams may need **more** or **fewer** diagrams, lifelines or steps than listed here. Treat this file as an example from the team: review it against [SPECIFICATION.md](../SPECIFICATION.md), correct it where it is wrong, and complete it. Nothing here is implemented.

## 1. Use case vs sequence diagram

| The use case diagram shows | A sequence diagram must also show |
|---|---|
| **What** the system does and **who** takes part | **In what order** it happens and **who calls whom** |
| «include» = always, «extend» = only under a condition | The condition itself as an `alt` / `opt` fragment, and repeats as `loop` |
| User goals and the main system steps | Internal steps hidden in the use case (translation, guards, checks, backup, audit) |

## 2. Suggested lifelines

Use the logical services of SPECIFICATION.md §17.1 (one Spring Boot application with a Layered Architecture with Modular Design, not microservices). Show only the lifelines a diagram needs.

| Lifeline | Role |
|---|---|
| User / Designer / Admin | Human actor |
| Hub UI | Chat-style web interface |
| `auth_workspace` | Login, level and workspace authorization (server side) |
| Speech model (ASR) | Voice to editable Arabic transcript |
| `analytics_orchestrator` | BIR, resolvers, decision policy, translation and its audit, English-to-SQL, output |
| Language model | BIR extraction, translation, SQL generation, schema and change proposals |
| `metadata_registry` | Approved catalog, views and aliases for the workspace |
| `safe_sql_gateway` + PostgreSQL | Guarded read-only execution |
| `report_archive` (MongoDB) | Conversations, saved reports and versions, sidebar |
| `schema_design_orchestrator` | SRR, proposal, deterministic checks, versions |
| `approval_service` | Admin review and publish |
| `live_db_admin` (administrative worker) | Live Database Management compile, preview, backup, execution |
| `security_audit` | Append-only audit (Transactional Outbox) |

## 3. Left out of the use case on purpose → show it here

| Not an oval in the use case | Show it in | Spec source |
|---|---|---|
| Checking workspace access before any model call | SD-01, and as the first step of every other diagram | §8.1 step 1, FR-01 |
| Loading the approved catalog and views | SD-02 | §8.1 step 3 |
| Arabic-to-English translation and its audit (never changes the decision) | SD-02 | §8.1 step 5 |
| Resolvers and the deterministic policy rules | SD-02 | §8.1 steps 4 and 6, §8.4 |
| SQL guards: AST, allowlist, authorization, BIR↔SQL consistency; read-only role, timeout and row cap; a failed guard becomes Abstain | SD-02 | §8.1 steps 9–10 |
| Chart-only refinement that reuses the previous result without new SQL | SD-03 | §8.6 |
| Saved report versions; a reference re-runs the full pipeline unless the stored snapshot is requested | SD-04 | §12.4 |
| Deterministic schema checks and versioning with a diff | SD-05, SD-06 | §11.1 steps 7–8 and 11 |
| Second confirmation for deletes and destructive changes | SD-07 | §11.6 step 6, Q20.3 |
| Confirmation bound to the exact previewed operation (single use, about 5 minutes) | SD-07 | Q20.5 |
| Backup before execution, one transaction, automatic rollback on any failure | SD-07 | §11.6 step 7, Q20.6, Q20.7 |
| Audit records for every request and change | All diagrams (last step) | §8.1 step 11, §11.6 step 8, Q11.2 |

## 4. Suggested sequence diagrams

### SD-01 Log in and select workspace and mode
Covers: Log in, Select workspace and mode, Deny access.
1. Login and session (`auth_workspace`); MFA for the Admin (Q11.6).
2. The user selects a workspace (Sales, Inventory or HR) and a mode (Ask Data, Schema Design, Live Database Management).
3. `alt` not permitted → Deny access **before any model call**; `else` load the approved context.

### SD-02 Ask Data: Answer, Clarify or Abstain
Covers: Ask data question, Speak input, Confirm or edit transcript, Analyze question intent, Apply decision policy, Get answer, Generate safe SQL, Confirm suggested question, Review abstain reason.
1. `opt` voice: ASR → editable transcript → the user confirms (§8.1 step 2).
2. Load the approved context (step 3).
3. The Language model extracts the BIR from the **confirmed Arabic** only; resolvers check metric, time, entities and data (step 4).
4. In parallel, translation to English and its audit (step 5).
5. The deterministic policy picks one outcome (step 6). `alt`:
   - **Clarify:** a suggested completed question; the user confirms or corrects; the policy runs again (one clarification turn in the MVP). No SQL.
   - **Abstain:** the reason plus a suggestion or a question; nothing runs until the user chooses. No SQL.
   - **Answer:** English-to-SQL from the English question plus the resolved BIR → guards → `alt` a guard fails → Abstain; `else` read-only execution → table or chart, metric, timeframe, SQL trace.
6. Audit record.

### SD-03 Refine an answer
Covers: Refine answer. A new request linked to the previous one; the BIR changes and the **whole SD-02 path runs again** (it can also Clarify or Abstain). `opt` chart-only change: reuse the previous result, no new SQL (§8.6).

### SD-04 Save, browse and open a report
Covers: Save report, Browse sidebar, Open or reference report, Confirm which version. Saving a revised result creates a new version. `alt` the reference matches several versions → Confirm which version. A reference in a new question re-runs SD-02 from the saved BIR (§12.4).

### SD-05 Schema Design: brief to published metadata
Covers: Submit app brief, Answer clarification questions, Generate schema proposal, View schema proposal, Revise proposal, Submit for review, Review draft version, Publish approved metadata.
1. Brief, typed or spoken (D-49, pending PR #15) → SRR → requirements classified as explicit, inferred or unknown (§11.1 steps 2–4).
2. `opt` focused clarification questions (step 5).
3. Proposal JSON plus table list and ERD → deterministic checks → new version with a diff (steps 6–8).
4. Submit → Admin review `alt` APPROVE / REQUEST_CHANGES (new draft version) / REJECT (step 9, §11.3).
5. `opt` approved → publish **metadata only**; no DDL runs (step 10, FR-10).

### SD-06 Admin edits a design directly
Covers: Edit design directly. Through the AI, the same proposal and checks as SD-05, a **new version** with a diff; an approved version is never changed in place (§11.1 step 11, FR-24).

### SD-07 Live Database Management change
Covers: View live database, Request database change, Answer clarification questions, Generate change proposal, Compile and check SQL, Preview change, Confirm change, Back up and execute.
1. Admin-only access check before any model call (§11.6 step 1).
2. Live structure (ERD) and records (step 2).
3. Change request, typed or spoken (step 3; voice per D-49).
4. The Language model returns a **structured proposal, not SQL**; `opt` it asks a question when the target is ambiguous (step 4, Q20.1).
5. Deterministic compilation to DDL or parameterized DML, then checks and limits (step 5, Q20.2).
6. Preview: before/after ERD or record-level diff and the exact SQL.
7. `alt` the Admin cancels → nothing runs; `else` confirm (bound to this exact operation).
8. `opt` delete or destructive change → **second confirmation** listing the affected data (Q20.3).
9. Backup → one transaction in the administrative worker → `alt` any failure → **automatic rollback**, nothing changes (step 7).
10. Audit; dependent views and catalog entries are flagged for review (step 8).

### SD-08 (optional) Admin reviews the audit trail and manages departmental rights
Read-only audit access (Q11.3); permission changes are audited and need step-up authentication (Q11.2, Q11.6).

## 5. Practical tips

- Number each step with its spec step (for example "§8.1 step 6") so the reviewer can check it.
- Keep labels in English and use the project terms: BIR, Answer / Clarify / Abstain, workspace, Admin.
- One diagram per main flow is enough; use `alt` / `opt` / `loop` instead of separate diagrams for every branch.
- Do not describe anything as implemented, tested or measured.
