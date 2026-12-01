# Change Record D-41 — Admin Permissions and Designer Role Clarification

| Field | Value |
|---|---|
| Decision | **D-41** |
| Date | 2026-12-01 |
| Authorization source | **Project Team Leader** (decisions A–C and the status facts in §7), confirmed in conversation on 1 Dec 2026; the textual amendment was reviewed by a specialized reviewer (corrections R-01–R-05) and approved for application |
| Type | Targeted scope amendment of permission boundaries plus a status-only update. Not a redesign; no implementation |
| Affected requirement IDs | FR-17, FR-18, FR-20, FR-21, FR-22 (wording; IDs unchanged, nothing renumbered). FR-05, FR-10 and FR-24 unchanged |
| Affected open decisions | Q11 updated; **Q19** and **Q20** added |
| Status | D-41 is **planned** and confirmed by the Project Team Leader. It is **not implemented** and **not separately approved by the committee** |

## 1. Reason

Before the SRS & SDD phase, the Project Team Leader confirmed three decisions. The canonical documents had to be brought into line with them:

- **Decision A, personal report acceptance.** The user alone decides whether to save a result. Saving is the user's personal acceptance; no manager, Designer or Admin approval exists. Unsaved results stay in the conversation history, and saving a revised report adds a new version while earlier versions stay. This was already in SPECIFICATION.md §12.4; only the wording "approved version" (FR-18) and "approved template" (FR-21) implied an approval step and was corrected. It is distinct from the Admin approval of schema design proposals, which is unchanged.
- **Decision B, the Designer.** The Designer is **the team's interpretation of the intermediate technical role suggested by the company representative**. It keeps User capabilities in authorized workspaces and AI Schema Design. It creates, revises and submits schema proposals, including proposed additions, changes and removals of tables, columns, keys, constraints and relationships, and it helps with Business Owner requirements through the existing capabilities. It cannot approve or publish proposals, cannot run live DDL or DML, and cannot open Live Database Management. A Business Owner is a business persona, not a fourth authorization level. Whether the company representative intended the role to have live DDL and/or DML rights is **unconfirmed (Q19)**, so the proposal-only boundary stays.
- **Decision C, Admin database management.** The Admin needs full authorized management of the **synthetic demonstration company** database. D-40 limited Live Database Management to structure (DDL). D-41 adds business records (DML: insert, update, delete) in the same Admin-only mode with the same and extended safeguards. Ask Data stays read-only for every level, including the Admin.

## 2. Reviewer corrections applied (R-01–R-05)

| ID | Correction | Where |
|---|---|---|
| R-01 | The prohibition on model-written SQL is scoped to Live Database Management ("model-written SQL is never executed directly; administrative SQL is compiled deterministically from a validated structured change proposal"). The Ask Data SQL generation, guards and read-only execution (§8.1, §10.2, R5 tests 1–8, FR-05) are untouched | §11.6 Limits, FR-22, §15.4, ARCHITECTURE Part B table, R5 test 14, security gates, AGENTS.md rule 7 |
| R-02 | The Designer is described as the team's interpretation, not as a definition confirmed by the company representative | §4, FR-20, ARCHITECTURE RBAC, PROJECT_EVOLUTION |
| R-03 | A confirmation applies only to the specific validated operation and the affected data shown in the preview; a changed operation needs a new confirmation. Detection, concurrency and the transaction strategy are SDD decisions (Q20) | §11.6 step 6, FR-22, §15.4, ARCHITECTURE Part A and B, R5 test 10, AGENTS.md rule 7 |
| R-04 | The Admin is the only **authorization level** allowed interactive live changes; the operator's controlled loader stays a separate import path and the operator is not a fourth level | O5, §4, §10.3, §11.6, FR-22, ARCHITECTURE, AGENTS.md rule 7 |
| R-05 | Only policy-permitted data needed for the operation reaches the LLM; audit records stay under the existing authorization and privacy rules; masking, audit minimization and retention are SDD decisions (Q20) | §11.6 steps 2, 4 and 8, R5 test 15, Q20 |

## 3. Preserved boundaries (unchanged by D-41)

Official title; the frozen Abstract (README and Form Field 2); the v6 System Overview image; BIR and SRR; ambiguity-aware selective answering and the Answer / Clarify / Abstain policy; Egyptian-Arabic voice and text; the Arabic-to-English and English-to-SQL pipeline; the read-only Ask Data path for every level; Sales, Inventory and HR scope; P0–P4 and S0–S2; the dataset strategy and evaluation methodology; the Schema Design review workflow and "approval publishes metadata only"; the controlled CSV/XLSX loader and the operator's duties; synthetic-only data and the HR field restrictions; hybrid storage; the optional status of report templates; the deferred presentation and literature-review items; the historical registration-package snapshots. Frozen research datasets, benchmark inputs and evaluation snapshots are never changed through Live Database Management. No technology, dependency, code, migration, infrastructure or result was added.

## 4. Pending decisions

- **Q19:** did the company representative intend the Designer to have (a) live schema changes (DDL) and/or (b) live business record changes (DML)? Unconfirmed for both; neither is permitted under the current baseline.
- **Q20 (open SDD decisions):** record identification and bulk-change limits; which record changes count as destructive; backup scope and restore for record changes; editable tables and columns per workspace; concurrency control, stale-preview detection and transaction strategy; isolation of the admin credential from `analyst_ro` and `loader_rw`; separation of evaluation snapshots from the live demo database; sensitive-value masking in previews, prompts and audit records; audit-data minimization; audit retention.
- **Q11** stays open for the threat model and audit retention.
- **Q12** stays open: a separate committee approval of the expanded V3.1 scope, including D-40 and D-41, is not recorded. It is kept distinct from the registration submission (25 Oct 2026), the registration acceptance (confirmed separately by the Project Team Leader, date not provided) and the passed Proposal Discussion.

## 5. Provenance

D-41 is applied on top of the D-40 derivatives. The original package hashes stay in `source_sha256`; `derivative_sha256` and `amendment` are updated in each marker and in [README.md](README.md#provenance). **No block is byte-identical to its source.** Applying the block replacements in §8.1, in order, to the block text after D-40 reproduces the current block exactly. Hashes are SHA-256 of the lines strictly between the `BEGIN` and `END` markers (LF line endings).

| Block | After D-40 (SHA-256) | After D-41 (SHA-256) | Marker |
|---|---|---|---|
| `docs/SPECIFICATION.md` | `26cadb9455d10c623406fa1bf55fff8c4df1ae4435194547b96212c77920989b` | `63410431633bb5db92814a6d86210d6be338cb2e24269d64c9914110c00d8e47` | `amendment="D-31,D-33,D-40,D-41"` |
| `docs/ARCHITECTURE.md` Part A | `df6d038a1c9306059c61b7c738848953bcb393b6ddda9388407e6032aa030a79` | `335685caa699d4d31ca33e06a879582a43d1afbdbe4183c6a690995d625cf37e` | `amendment="D-31,D-40,D-41"` |
| `docs/ARCHITECTURE.md` Part B | `91395cb22bc7ade639c50c74f23dce90d1fd7d97e6d574fd773a46cee925c952` | `5f1d32b849289d10e4c19e8453b92d8b47b587f2d667ca343963d5ce30fe6df5` | `amendment="D-31,D-40,D-41"` |

## 6. Updated authorization matrix (planned, not implemented)

| Capability | User | Designer | Admin | Operator (human duty, not a level) |
|---|---|---|---|---|
| Ask Data in assigned workspaces (read-only SELECT) | Yes | Yes | Yes, all workspaces; still read-only | — |
| Refine and save own reports (saving = own acceptance, no approval) | Yes | Yes | Yes; also sees everyone's saved items | — |
| AI Schema Design: create, revise, submit proposals | No | Yes | Yes, and direct editing of any design | — |
| Approve, request changes, reject, publish schema metadata | No | No | Yes (metadata only, never DDL) | — |
| Live Database Management: structure (DDL) | No | No (Q19a) | Yes, confirmed, compiled, backed up, audited | No |
| Live Database Management: records (DML) | No | No (Q19b) | Yes, parameterized, previewed, confirmed, backed up, audited | No |
| Controlled CSV/XLSX dataset import | No | No | Not through Live Database Management | Yes (`data.load`, `loader_rw`) |
| Isolated sandbox provisioning after design approval | No | No | Not an Admin-level right | Yes (separate human step) |

Roles can still be combined by explicit backend authorization (ARCHITECTURE.md Part A); the table shows what each level grants by itself.

## 7. Status-only update (no scope or design change)

Confirmed by the Project Team Leader on 1 Dec 2026: the registration form was submitted (25 Oct 2026) and **accepted** (acceptance confirmed separately, not inferred from the Proposal Discussion); the Proposal Document, the 15-slide Presentation and the 10% Proof of Concept were **submitted**; the Proposal Discussion was **passed**; the current phase is **SRS & SDD**. Separate committee approval of the expanded V3.1 scope stays **open (Q12)**. No dates, grades or acceptance dates beyond these were provided, and none are recorded. After the final specialized review, two status-only editorial corrections were made (Q12 kept explicitly open in PROJECT_STATUS.md, README.md, AGENTS.md, CLAUDE.md, TEAM_START_HERE.md and PROJECT_EVOLUTION.md; the PoC index row in docs/README.md); the entries in §8 show the final text. The canonical blocks were not changed by these corrections. The full ClearQuery system is **not implemented**; the PoC was a minimal prototype, and its code is not in this repository. The 27 Oct 2026 Sprint 0 snapshot stays as history. Status lines inside the canonical blocks are dated snapshots by rule and were not edited. These edits are listed in §8.3.

## 8. Exact before and after text

### 8.1 Canonical blocks (scope and design)

Applied in this order; each "before" text occurred exactly once when it was replaced.

#### S-02 — `docs/SPECIFICATION.md`

§3.1 O5: Admin manages structure and records interactively; loader separate; Ask Data read-only (Decision C, R-04).

**Before:**

~~~~text
Separately, only the Admin can change the structure of the live demo-company database, through the confirmed Live Database Management mode (§11.6, D-40).
~~~~

**After:**

~~~~text
Separately, the Admin is the only authorization level that can interactively change the structure and the business records of the live demo-company database, through the confirmed Live Database Management mode (§11.6, D-40, D-41); the operator's controlled data loader stays a separate path for dataset imports (§10.1), and Ask Data stays read-only for every level, including the Admin.
~~~~


#### S-03a — `docs/SPECIFICATION.md`

§4: Designer as the team's interpretation of the intermediate technical role; proposal-only (Decision B, R-02).

**Before:**

~~~~text
**Designer** (the developer / database designer): everything a User has, plus Schema Design: describes applications, receives proposed designs and requests changes, including changes to the existing database; approving a design is the Admin's decision, never the Designer's.
~~~~

**After:**

~~~~text
**Designer** (the developer / database designer; the team's interpretation of the intermediate technical role suggested by the company representative, D-41): everything a User has in the assigned workspaces, plus Schema Design. The Designer helps with requirements from a Business Owner using the existing capabilities (queries, saved reports and schema design proposals): describes applications, receives proposed designs, and creates, revises and submits proposals, including proposed additions, changes and removals of tables, columns, keys, constraints and relationships, also for the existing database. These stay design artifacts: the Designer cannot approve or publish a proposal, run any structure (DDL) or record (DML) change against the live database, or open Live Database Management. Whether the company representative intended the role to have either of those live rights is unconfirmed (Q19); until it is clarified, the Designer stays proposal-only.
~~~~


#### S-03b — `docs/SPECIFICATION.md`

§4: Admin manages structure and records; operator not a level; Business Owner a persona (Decisions B, C; R-04).

**Before:**

~~~~text
publishing, and Live Database Management (§11.6). The **operator** stays a separate human duty (§7.3).
~~~~

**After:**

~~~~text
publishing, and Live Database Management of both the structure and the business records of the demo-company database (§11.6, D-41). The **operator** stays a separate human duty, not a fourth authorization level, and the controlled data loader stays the path for dataset imports (§7.3, §10.1). A **Business Owner** is a business persona who supplies requirements, not a fourth authorization level (D-41).
~~~~


#### S-04a — `docs/SPECIFICATION.md`

§4 table, developer row: no DML, no Live Database Management (Decision B).

**Before:**

~~~~text
Can create/revise draft schema proposals, cannot promote unapproved designs or execute DDL.
~~~~

**After:**

~~~~text
Can create/revise/submit draft schema proposals, cannot promote unapproved designs or execute DDL. **D-41:** cannot run record (DML) changes or open Live Database Management.
~~~~


#### S-04b — `docs/SPECIFICATION.md`

§4 table, Admin row: structure and records; loader separate (Decision C, R-04).

**Before:**

~~~~text
is the only role that can change the structure of the live demo-company database, through Live Database Management (§11.6).
~~~~

**After:**

~~~~text
is the only authorization level that can interactively change the structure and the business records of the live demo-company database, through Live Database Management (§11.6, D-41); dataset imports stay with the operator's controlled loader (§10.1).
~~~~


#### S-05 — `docs/SPECIFICATION.md`

§4.1: two user stories (record change; Designer proposal from Business Owner requirements).

**Before:**

~~~~text
and applies it only after I confirm (D-40).
~~~~

**After:**

~~~~text
and applies it only after I confirm (D-40).
- As an Admin, I ask to correct the stock quantity of one product in the Alexandria branch; the hub shows the affected row before and after, with the exact parameterized SQL, and applies it only after I confirm; deleting records asks me to confirm a second time (D-41).
- As a Designer, I receive a Business Owner's request to track suppliers and submit a schema proposal that adds a `suppliers` table with a foreign key from `products`; the Admin reviews it, and nothing changes in the live database unless the Admin applies it through Live Database Management (D-41).
~~~~


#### S-06 — `docs/SPECIFICATION.md`

§5 scope matrix: Live Database Management covers records (Decision C).

**Before:**

~~~~text
| Admin-only mode: inspect the live demo-company database (tables, relations, ERD), describe a structural change, receive an AI-proposed change with a before/after diff and compiled SQL, automatic checks, backup and explicit confirmation (a second one for destructive changes) (§11.6). The Schema Design workflow is unchanged | Mandatory, D-40 (academic discussion) |
~~~~

**After:**

~~~~text
| Admin-only mode: inspect the live demo-company database (tables, relations, ERD and records), describe a structural change (DDL) or a record change (insert, update, delete; D-41), receive an AI-proposed change with a before/after diff or record-level preview and compiled SQL, automatic checks, backup and explicit confirmation (a second one for destructive changes) (§11.6). Ask Data stays read-only for every level. The Schema Design workflow is unchanged | Mandatory, D-40 (academic discussion); records added by D-41 (Project Team Leader) |
~~~~


#### S-07 — `docs/SPECIFICATION.md`

§6 M12: records, parameterized DML, Ask Data read-only for the Admin (Decision C).

**Before:**

~~~~text
| Admin-only view of the live demo-company database structure (tables, columns, keys, relationships, ERD); natural-language change request; AI-proposed structured change, compiled SQL and before/after diff; checks; backup; confirmed execution; audit | Only the Admin can open it; nothing runs without confirmation; analytics credentials never gain write access. |
~~~~

**After:**

~~~~text
| Admin-only view of the live demo-company database structure (tables, columns, keys, relationships, ERD) and records; natural-language change request; AI-proposed structured change, deterministically compiled DDL or parameterized DML, before/after diff or record-level preview; checks; backup; confirmed execution; audit (D-41: records) | Only the Admin can open it; nothing runs without confirmation; analytics credentials never gain write access; Ask Data rejects every mutation, also from the Admin (D-41). |
~~~~


#### S-08 — `docs/SPECIFICATION.md`

§10.3: structure and records; credential separate from analytics and loader; loader unchanged (Decision C, R-04).

**Before:**

~~~~text
*D-40:* separately, the Admin can change the structure of the live demo-company database through Live Database Management (§11.6), with a separate admin credential that the analytics path never holds.
~~~~

**After:**

~~~~text
*D-40, D-41:* separately, the Admin can change the structure and the business records of the live demo-company database through Live Database Management (§11.6), with a separate admin credential that neither the analytics path nor the data loader holds. Bulk dataset import stays with the controlled loader and the operator (§10.1); record management does not replace it.
~~~~


#### S-09.1 — `docs/SPECIFICATION.md`

§11.6 heading.

**Before:**

~~~~text
### 11.6 Admin Live Database Management (D-40)
~~~~

**After:**

~~~~text
### 11.6 Admin Live Database Management (D-40, D-41)
~~~~


#### S-09.2 — `docs/SPECIFICATION.md`

§11.6 intro: structure (DDL) and business records (DML); Ask Data read-only (Decision C).

**Before:**

~~~~text
It lets the Admin change the **structure** of the live demo-company PostgreSQL database that the hub queries.
~~~~

**After:**

~~~~text
It lets the Admin manage the live demo-company PostgreSQL database that the hub queries: its **structure** (DDL: tables, columns, keys, constraints, relationships) and, since D-41, its **business records** (DML: insert, update and delete rows in the Sales, Inventory and HR tables). Ask Data stays read-only for every level, including the Admin.
~~~~


#### S-09.3 — `docs/SPECIFICATION.md`

§11.6 step 2: record viewing through fixed code; privacy rules apply (Decision C, R-05).

**Before:**

~~~~text
together with the approved views and catalog metrics that use each table.
~~~~

**After:**

~~~~text
together with the approved views and catalog metrics that use each table. The Admin can also view a table's records through fixed application code with server-side authorization; the existing HR privacy and synthetic-data rules still apply (D-41).
~~~~


#### S-09.4 — `docs/SPECIFICATION.md`

§11.6 step 3: record-change examples.

**Before:**

~~~~text
(for example, add a column, add a table, change a relationship, remove a column).
~~~~

**After:**

~~~~text
(for example, add a column, add a table, change a relationship, remove a column; or add a product, correct a stock quantity, delete a cancelled leave request, D-41).
~~~~


#### S-09.5 — `docs/SPECIFICATION.md`

§11.6 step 4: minimal policy-permitted data to the LLM; record operations (Decision C, R-05).

**Before:**

~~~~text
The LLM receives the current structure and the request and returns a **structured change proposal** (JSON operations such as add/alter/remove table, column, key or relationship), with its assumptions
~~~~

**After:**

~~~~text
The LLM receives the current structure and the request, and, for a record change, only the data that the existing policy permits and the operation needs (for example, the records that identify the target rows), never restricted HR fields (D-41). It returns a **structured change proposal** (JSON operations such as add/alter/remove table, column, key or relationship, or insert/update/delete records that name the table, the target rows by key or explicit filter, and the new values), with its assumptions
~~~~


#### S-09.6a — `docs/SPECIFICATION.md`

§11.6 step 5: DDL or DML compilation (Decision C).

**Before:**

~~~~text
The system compiles the proposal **deterministically** into SQL DDL and checks it:
~~~~

**After:**

~~~~text
The system compiles the proposal **deterministically** into SQL DDL or DML and checks it. For a structure change:
~~~~


#### S-09.6b — `docs/SPECIFICATION.md`

§11.6 step 5: record-level checks and preview (Decision C).

**Before:**

~~~~text
It shows a **before/after ERD diff** and the exact SQL.
~~~~

**After:**

~~~~text
It shows a **before/after ERD diff** and the exact SQL. For a record change (D-41): the table and columns exist and may be edited in this mode; values are bound as parameters, never spliced into the SQL text; types, nullability, uniqueness, foreign keys and check constraints are validated before execution and enforced by the database during it; target rows are identified by primary key or an explicit filter, and the number of affected rows is computed in advance; values must stay synthetic, and the HR rules above apply to them. It shows a **record-level preview** (affected rows before and after, and their count) with the exact SQL and its parameters.
~~~~


#### S-09.7 — `docs/SPECIFICATION.md`

§11.6 step 6: second confirmation for deletes; confirmation tied to the previewed operation (Decision C, R-03).

**Before:**

~~~~text
Removing or altering a table or column that holds data needs a **second confirmation** listing the affected data and views.
~~~~

**After:**

~~~~text
Removing or altering a table or column that holds data, and deleting records, needs a **second confirmation** listing the affected data and views. Which other record changes count as destructive (for example, bulk updates) is an SDD decision (Q20). A confirmation applies only to the specific validated operation and the affected data shown in its preview; if the operation or the affected data change before execution, that confirmation does not authorize the changed operation (how this is detected is an SDD decision, Q20).
~~~~


#### S-09.8 — `docs/SPECIFICATION.md`

§11.6 step 7: backup of schema or rows; credential separate from analytics and loader (Decision C, R-04).

**Before:**

~~~~text
The affected schema is backed up first. The change runs in one transaction with a separate admin credential that the analytics path never holds, and rolls back on failure.
~~~~

**After:**

~~~~text
The affected schema or rows are backed up first (backup scope for record changes: Q20). The change runs in one transaction with a separate admin credential that neither the analytics path nor the data loader holds, and rolls back on any failure, including a constraint violation.
~~~~


#### S-09.9 — `docs/SPECIFICATION.md`

§11.6 step 8: audit content within privacy rules (Decision C, R-05).

**Before:**

~~~~text
The request, proposal, SQL, confirmations, actor and time are audited. Approved views and catalog entries that depend on a changed table are flagged for review;
~~~~

**After:**

~~~~text
The request, proposal, compiled SQL and parameters, preview, authorization decision, confirmations, execution outcome, actor and time are audited; audit records stay under the existing authorization and privacy rules (masking, minimization and retention: Q20). After a structure change, approved views and catalog entries that depend on a changed table are flagged for review;
~~~~


#### S-09.10 — `docs/SPECIFICATION.md`

§11.6 Limits: synthetic demo only; loader kept; frozen data untouched; model-written SQL not executed directly in this mode (Decision C, R-01, R-04).

**Before:**

~~~~text
**Limits:** structure only (DDL); loading or editing business rows stays with the controlled data loader (§10.1). Only the demo company's database, never any other system. The LLM never executes anything itself.
~~~~

**After:**

~~~~text
**Limits:** Only the project-controlled synthetic demo company (Sales, Inventory and HR), never any other system, real production database, real employee data or unrelated domain. The Admin is the only authorization level that can make interactive live changes here; bulk dataset import stays with the controlled data loader and the operator (§10.1), and record management does not replace it (D-41). Frozen research datasets, benchmark inputs and evaluation snapshots are never changed through this mode. Schema Design approval still publishes metadata only (§11.1 step 10) and never runs a change by itself. The LLM never executes anything itself: in this mode, model-written SQL is never executed directly, and administrative SQL is compiled deterministically from a validated structured change proposal. Open implementation details are SDD decisions (Q20).
~~~~


#### S-10.17 — `docs/SPECIFICATION.md`

FR-17: saving is the user's own acceptance (Decision A).

**Before:**

~~~~text
| FR-17 | Users save the results they accept; only saved results enter the archive, with versions (D-40). | Unsaved results never listed; users see only their own items, the Admin sees all. |
~~~~

**After:**

~~~~text
| FR-17 | Users save the results they accept; saving is the user's own acceptance and needs no manager, Designer or Admin approval; only saved results enter the archive, and saving a revised result adds a new version while earlier versions stay (D-40, D-41). | Unsaved results never listed; a save completes without anyone else's approval; users see only their own items, the Admin sees all. |
~~~~


#### S-10.18 — `docs/SPECIFICATION.md`

FR-18: "approved version" corrected to "saved version" (Decision A).

**Before:**

~~~~text
the latest or an earlier approved version, with confirmation when the reference is ambiguous (D-40).
~~~~

**After:**

~~~~text
the latest or an earlier saved version, with confirmation when the reference is ambiguous (D-40, D-41).
~~~~


#### S-10.20 — `docs/SPECIFICATION.md`

FR-20: Designer proposal-only; Business Owner a persona (Decision B, R-02).

**Before:**

~~~~text
| FR-20 | Three authorization levels (User, Designer, Admin), each including the level below, are enforced by the server (D-40). | Role tests incl. forged level claims. |
~~~~

**After:**

~~~~text
| FR-20 | Three authorization levels (User, Designer, Admin), each including the level below, are enforced by the server (D-40); the Designer can propose schema changes but never approve or publish them or run live DDL or DML, and a Business Owner is a persona, not a level (D-41). | Role tests incl. forged level claims; Designer approve/publish/Live Database Management attempts denied. |
~~~~


#### S-10b — `docs/SPECIFICATION.md`

FR-21: "approved template" corrected to "saved template"; templates stay optional (Decision A).

**Before:**

~~~~text
User can create a report from an approved template (D-40).
~~~~

**After:**

~~~~text
User can create a report from a saved template (D-40, D-41).
~~~~


#### S-10.22 — `docs/SPECIFICATION.md`

FR-22: DDL and DML in Live Database Management (Decision C, R-01, R-03, R-04).

**Before:**

~~~~text
| FR-22 | Only the Admin can change the live database structure, through AI-proposed, compiled, checked, backed-up and explicitly confirmed changes (D-40). | Non-Admin access denied; no execution without confirmation; second confirmation for destructive changes; rollback on failure; HR sensitive fields blocked. |
~~~~

**After:**

~~~~text
| FR-22 | Of the three authorization levels, only the Admin can interactively change the live demo-company database, both its structure (DDL) and its business records (insert, update, delete), through Live Database Management: AI-proposed structured changes, deterministically compiled and checked (record values as parameters), previewed, backed up and explicitly confirmed for the exact previewed operation. The operator's controlled data loader stays a separate import path, and Ask Data stays read-only for every level, including the Admin (D-40, D-41). | User, Designer, operator and forged Admin claims denied; Ask Data rejects every mutation, also from the Admin; no execution without confirmation; a confirmation does not cover a changed operation; second confirmation for destructive changes; invalid values and constraint violations rejected; rollback on failure; model-written SQL never executed directly in Live Database Management; every action audited; HR sensitive fields blocked; Schema Design approval changes nothing in the live database. |
~~~~


#### S-11a — `docs/SPECIFICATION.md`

§15.4: planned Live Database Management verification (Decision C, R-01, R-03).

**Before:**

~~~~text
- **Live Database Management (D-40):** only the Admin can open it; Users, Designers and forged level claims are denied; nothing executes without confirmation; destructive changes need a second confirmation; a failed change rolls back; dependent views are flagged.
~~~~

**After:**

~~~~text
- **Live Database Management (D-40, D-41):** only the Admin can open it; Users, Designers, the operator role and forged Admin claims are denied; the Admin can create, update and delete synthetic business records and make approved structural changes; nothing executes without confirmation, and a confirmation does not authorize an operation or affected data that changed after the preview; destructive changes need a second confirmation; invalid values and constraint violations are rejected; a failed change rolls back; model-written SQL is never executed directly in this mode; every action leaves an audit record; dependent views are flagged; Ask Data rejects every mutation, also from the Admin; workspace isolation still holds; Schema Design approval changes nothing in the live database.
~~~~


#### S-11b — `docs/SPECIFICATION.md`

§15.4: saving needs no other approval (Decision A).

**Before:**

~~~~text
users see only their own saved items and the Admin sees all;
~~~~

**After:**

~~~~text
a user saves a report without anyone else's approval; users see only their own saved items and the Admin sees all;
~~~~


#### S-12 — `docs/SPECIFICATION.md`

§17.1 live_db_admin: records and parameterized DML (Decision C).

**Before:**

~~~~text
`live_db_admin`: Admin-only Live Database Management: structure inspection, change proposal, DDL compilation, checks, backup and confirmed execution (D-40).
~~~~

**After:**

~~~~text
`live_db_admin`: Admin-only Live Database Management: structure and record inspection, change proposal, DDL and parameterized DML compilation, checks, preview, backup and confirmed execution (D-40, D-41).
~~~~


#### S-13 — `docs/SPECIFICATION.md`

§18.1 screen 7: records and record-level preview (Decision C).

**Before:**

~~~~text
7. **Manage Live Database** (Admin only, D-40): live structure and ERD, change request, AI proposal with before/after diff and SQL, checks, confirmation.
~~~~

**After:**

~~~~text
7. **Manage Live Database** (Admin only, D-40, D-41): live structure, ERD and records, change request, AI proposal with before/after diff or record-level preview and SQL, checks, confirmation.
~~~~


#### S-14 — `docs/SPECIFICATION.md`

§21 risk row: record-level mitigations (Decision C).

**Before:**

~~~~text
| Admin Live Database change breaks data or analytics (D-40) | Lost demo data, broken views | Admin only; compiled SQL with checks and diff; backup; second confirmation for destructive changes; transaction with rollback; dependent views flagged for republishing; audit. |
~~~~

**After:**

~~~~text
| Admin Live Database change breaks data or analytics (D-40, D-41) | Lost or corrupted demo data, broken views | Admin only; compiled SQL with checks and diff or record-level preview; record values as parameters with type and constraint validation; backup; second confirmation for destructive changes; transaction with rollback; dependent views flagged for republishing; frozen evaluation snapshots never changed; audit. |
~~~~


#### S-15a — `docs/SPECIFICATION.md`

§22 Q11: levels settled; threat model and retention still open.

**Before:**

~~~~text
| Q11 | Admin vs developer permissions; approval audit retention | Freeze threat model and policy before coding. |
~~~~

**After:**

~~~~text
| Q11 | Admin vs developer permissions; approval audit retention | Levels settled by D-40 and D-41 (Designer proposal-only; Admin structure and records); audit retention and the threat model are still to be frozen before coding. |
~~~~


#### S-15b — `docs/SPECIFICATION.md`

§22: new open decisions Q19 (Designer live DDL/DML intent) and Q20 (SDD details).

**Before:**

~~~~text
| Q18 | Report templates (D-40) | Optional; build only if feasible without unnecessary complexity. |
~~~~

**After:**

~~~~text
| Q18 | Report templates (D-40) | Optional; build only if feasible without unnecessary complexity. |
| Q19 | Did the company representative intend the intermediate (Designer) role to have live rights: (a) direct live schema changes (DDL), and/or (b) direct live business record changes (DML)? (D-41) | Unconfirmed for both. Under the current baseline neither is permitted: the Designer stays proposal-only, and only the Admin uses Live Database Management. |
| Q20 | Live Database Management implementation details (D-41) | Open SDD decisions: record identification rules and bulk-change limits; which record changes count as destructive; backup scope and restore procedure for record changes; editable tables and columns per workspace; concurrency control, stale-preview detection and the transaction strategy that keep a confirmation tied to the previewed operation and data; how the admin credential is isolated from `analyst_ro` and `loader_rw`; keeping evaluation snapshots separate from the live demo database; sensitive-value masking in previews, prompts and audit records; audit-data minimization; audit retention. |
~~~~


#### S-16 — `docs/SPECIFICATION.md`

§27 change log: D-41 row.

**Before:**

~~~~text
**Planned only; not implemented; not committee-approved; Abstract, registration form fields and v6 unchanged** |
~~~~

**After:**

~~~~text
**Planned only; not implemented; not committee-approved; Abstract, registration form fields and v6 unchanged** |
| 2026-12-01 | **Admin permissions and Designer role (D-41)** | Confirmed by the Project Team Leader: Admin Live Database Management extended from structure (DDL) to business records (insert, update, delete) of the synthetic demo company, with parameterized compilation, record-level preview, confirmation tied to the previewed operation, backup, rollback and audit (§3.1 O5, §4, §5, §6 M12, §10.3, §11.6, §15.4, §17.1, §18.1, §21); Ask Data read-only for every level; the operator's controlled loader unchanged; Designer described as the team's interpretation of the intermediate technical role suggested by the company representative, proposal-only, Business Owner a persona not a level (§4, FR-20); saving a personal report is the user's own acceptance (FR-17, FR-18, FR-21); FR-22 updated; Q11 updated, Q19–Q20 added; see `docs/CHANGE_RECORD_D-41.md` | **Planned only; not implemented; not separately committee-approved; Abstract, registration form fields, datasets, evaluation and v6 unchanged** |
~~~~


#### A-02 — `docs/ARCHITECTURE.md`

Part A: Live Database Management covers records; confirmation of the exact operation; loader separate (Decision C, R-03, R-04).

**Before:**

~~~~text
**Admin Live Database Management (D-40):** a separate Admin-only mode, not part of Schema Design. The Admin sees how the live demo-company database is built (tables, relations, ERD), describes a structural change, receives an AI-proposed structured change that the system compiles into SQL and checks, reviews the before/after diff, and confirms; a backup is taken first and destructive changes need a second confirmation (spec §11.6).
~~~~

**After:**

~~~~text
**Admin Live Database Management (D-40, D-41):** a separate Admin-only mode, not part of Schema Design. The Admin sees how the live demo-company database is built (tables, relations, ERD) and its records, describes a structural change or a record change (insert, update, delete), receives an AI-proposed structured change that the system compiles into SQL (record values as parameters) and checks, reviews the before/after diff or record-level preview, and confirms that exact operation; a backup is taken first, destructive changes need a second confirmation, and the change runs in one audited transaction with rollback (spec §11.6). Ask Data stays read-only for every level, including the Admin; dataset imports stay with the operator's controlled loader.
~~~~


#### A-03a — `docs/ARCHITECTURE.md`

Part A RBAC: designer proposal-only (Decision B).

**Before:**

~~~~text
- `designer`: create/revise Schema Design artifacts only.
~~~~

**After:**

~~~~text
- `designer`: create/revise/submit Schema Design artifacts only, including proposed changes to the existing database as design artifacts; no approval, publishing, live DDL or live DML (D-41).
~~~~


#### A-03b — `docs/ARCHITECTURE.md`

Part A levels: Designer interpretation; Admin structure and records; operator and Business Owner not levels (Decisions B, C; R-02, R-04).

**Before:**

~~~~text
**Designer** = `designer` (everything a User has, plus Schema Design; approval stays with the Admin); **Admin** = `admin` (everything, including every user's saved items, direct editing of any schema design through the AI, and **Live Database Management**, `db.manage`, spec §11.6). Each level includes the level below. `operator` stays a separate human duty.
~~~~

**After:**

~~~~text
**Designer** = `designer` (everything a User has, plus Schema Design; the team's interpretation of the intermediate technical role suggested by the company representative, helping with Business Owner requirements through the existing capabilities; approval, publishing and live DDL or DML stay outside it, D-41); **Admin** = `admin` (everything, including every user's saved items, direct editing of any schema design through the AI, and **Live Database Management** of structure and records, `db.manage`, spec §11.6, D-41). Each level includes the level below. `operator` stays a separate human duty, not a fourth level. A Business Owner is a business persona, not a role (D-41).
~~~~


#### A-04a — `docs/ARCHITECTURE.md`

Part B: Ask Data SELECT-only for every level, including the Admin (Decision C).

**Before:**

~~~~text
| SELECT only, vetted view/object set, guarded DB role |
~~~~

**After:**

~~~~text
| SELECT only, vetted view/object set, guarded DB role; for every level, including the Admin (D-41) |
~~~~


#### A-04b — `docs/ARCHITECTURE.md`

Part B: db.manage covers structure and records (Decision C, R-01, R-03, R-04).

**Before:**

~~~~text
| Change the structure of the live demo-company database | Admin only (D-40) | `db.manage` | Live Database Management mode only: AI-proposed structured change compiled into SQL, checks, before/after diff, backup, explicit confirmation (second if destructive), one transaction with rollback, separate admin credential; never LLM text, never another system |
~~~~

**After:**

~~~~text
| Interactively change the structure or the business records of the live demo-company database | Admin only (D-40, D-41) | `db.manage` | Live Database Management mode only: AI-proposed structured change deterministically compiled into SQL DDL or parameterized DML, checks, before/after diff or record-level preview, backup, explicit confirmation of that exact operation (second if destructive), one transaction with rollback, separate admin credential, audit; model-written SQL never executed directly; never Ask Data, never another system. Dataset imports stay with the operator's `data.load` path |
~~~~


#### A-05 — `docs/ARCHITECTURE.md`

Rule R1: admin credential separate from analyst_ro and loader_rw (Decision C).

**Before:**

~~~~text
Keep the data loader's `loader_rw` separate. A parser alone does not establish security.
~~~~

**After:**

~~~~text
Keep the data loader's `loader_rw` separate. A parser alone does not establish security. *D-41:* the admin credential of Live Database Management is separate from `analyst_ro` and from `loader_rw`; neither the analytics path nor the loader ever holds it.
~~~~


#### A-06a — `docs/ARCHITECTURE.md`

Rule R5 test 10: structural or record-level; confirmation tied to the preview (R-03).

**Before:**

~~~~text
10. *(D-40)* No live-database change runs without the Admin's confirmation, from text not compiled from a structured proposal, or without a prior backup; a destructive change needs a second confirmation; a failed change rolls back.
~~~~

**After:**

~~~~text
10. *(D-40, D-41)* No live-database change, structural or record-level, runs without the Admin's confirmation of that exact previewed operation, from text not compiled from a structured proposal, or without a prior backup; a confirmation does not authorize an operation or affected data that changed after the preview; a destructive change needs a second confirmation; a failed change rolls back.
~~~~


#### A-06b — `docs/ARCHITECTURE.md`

Rule R5 tests 12–15 (Decision C, R-01, R-05).

**Before:**

~~~~text
only the Admin can edit a schema design directly.
~~~~

**After:**

~~~~text
only the Admin can edit a schema design directly.
12. *(D-41)* Ask Data rejects every mutation (INSERT, UPDATE, DELETE, DDL), also for an authenticated Admin.
13. *(D-41)* Record changes bind values as parameters; invalid types or values and constraint violations are rejected and leave no partial change.
14. *(D-41)* In Live Database Management, model-written SQL (in a proposal, a request or a record value) is never executed directly; only administrative SQL compiled deterministically from a validated structured change proposal can run.
15. *(D-41)* Every Live Database Management action leaves an audit record (request, proposal, compiled SQL and parameters, authorization decision, confirmations, outcome, actor, time) within the existing authorization and privacy rules; Schema Design approval changes nothing in the live database.
~~~~


#### A-07 — `docs/ARCHITECTURE.md`

Part B gates: LDM-scoped model-written SQL rule (R-01).

**Before:**

~~~~text
- Operator-only isolated schema provisioning is separated from Analytics credentials; no LLM-supplied CREATE/ALTER/DROP may execute.
~~~~

**After:**

~~~~text
- Operator-only isolated schema provisioning is separated from Analytics credentials; no LLM-supplied CREATE/ALTER/DROP may execute. *D-41:* in Live Database Management, model-written SQL (DDL or DML) is never executed directly; administrative SQL is compiled deterministically from a validated structured change proposal.
~~~~


### 8.2 Notes, markers, provenance and other files (D-41 content)

#### S-01a — `docs/SPECIFICATION.md`

Header note: four amendments.

**Before:**

~~~~text
Three repository amendments apply:
~~~~

**After:**

~~~~text
Four repository amendments apply:
~~~~


#### S-01b — `docs/SPECIFICATION.md`

Header note: D-41 provenance and new derivative hash.

**Before:**

~~~~text
keeping the original Schema Design workflow; its before/after text is the D-40 commit diff. **Derivative SHA-256:** `26cadb9455d10c623406fa1bf55fff8c4df1ae4435194547b96212c77920989b` (after D-31 and D-33 only: `ce28cdbff729b1d38bb69ce296efc572f492d406368ed8a507cd666ccc48a1f0`).
~~~~

**After:**

~~~~text
keeping the original Schema Design workflow; its before/after text is the D-40 commit diff; **D-41** (1 Dec 2026, Project Team Leader) extended Admin Live Database Management from structure (DDL) to business records (DML), clarified the Designer as the proposal-only intermediate technical role and confirmed that saving a personal report is the user's own acceptance ([CHANGE_RECORD_D-41.md](CHANGE_RECORD_D-41.md)). **Derivative SHA-256:** `63410431633bb5db92814a6d86210d6be338cb2e24269d64c9914110c00d8e47` (after D-31, D-33 and D-40: `26cadb9455d10c623406fa1bf55fff8c4df1ae4435194547b96212c77920989b`; after D-31 and D-33 only: `ce28cdbff729b1d38bb69ce296efc572f492d406368ed8a507cd666ccc48a1f0`).
~~~~


#### S-01c — `docs/SPECIFICATION.md`

Header note: D-41 leaves Abstract, datasets, evaluation and v6 unchanged.

**Before:**

~~~~text
Earlier titles appear only as dated history.
~~~~

**After:**

~~~~text
Earlier titles appear only as dated history. D-41 changes only the permission boundaries listed above; the Abstract, datasets, evaluation and the v6 diagram stay unchanged.
~~~~


#### S-01d — `docs/SPECIFICATION.md`

Block marker: derivative hash and amendment list.

**Before:**

~~~~text
derivative_sha256="26cadb9455d10c623406fa1bf55fff8c4df1ae4435194547b96212c77920989b" amendment="D-31,D-33,D-40" -->
~~~~

**After:**

~~~~text
derivative_sha256="63410431633bb5db92814a6d86210d6be338cb2e24269d64c9914110c00d8e47" amendment="D-31,D-33,D-40,D-41" -->
~~~~


#### A-01a — `docs/ARCHITECTURE.md`

Repository note: D-41.

**Before:**

~~~~text
The original Schema Design workflow is kept. The D-40 before/after text is the D-40 commit diff.
~~~~

**After:**

~~~~text
**D-41** (1 Dec 2026) extends Live Database Management to business records (DML), keeps the Designer proposal-only and keeps Ask Data read-only for every level ([CHANGE_RECORD_D-41.md](CHANGE_RECORD_D-41.md)). The original Schema Design workflow is kept. The D-40 before/after text is the D-40 commit diff.
~~~~


#### A-01b — `docs/ARCHITECTURE.md`

Repository note: Part A hash.

**Before:**

~~~~text
derivative SHA-256 `df6d038a1c9306059c61b7c738848953bcb393b6ddda9388407e6032aa030a79` (after D-31 only:
~~~~

**After:**

~~~~text
derivative SHA-256 `335685caa699d4d31ca33e06a879582a43d1afbdbe4183c6a690995d625cf37e` (after D-31 and D-40: `df6d038a1c9306059c61b7c738848953bcb393b6ddda9388407e6032aa030a79`; after D-31 only:
~~~~


#### A-01c — `docs/ARCHITECTURE.md`

Repository note: Part B hash.

**Before:**

~~~~text
derivative SHA-256 `91395cb22bc7ade639c50c74f23dce90d1fd7d97e6d574fd773a46cee925c952` (after D-31 only:
~~~~

**After:**

~~~~text
derivative SHA-256 `5f1d32b849289d10e4c19e8453b92d8b47b587f2d667ca343963d5ce30fe6df5` (after D-31 and D-40: `91395cb22bc7ade639c50c74f23dce90d1fd7d97e6d574fd773a46cee925c952`; after D-31 only:
~~~~


#### A-01d — `docs/ARCHITECTURE.md`

Part A marker.

**Before:**

~~~~text
derivative_sha256="df6d038a1c9306059c61b7c738848953bcb393b6ddda9388407e6032aa030a79" amendment="D-31,D-40" -->
~~~~

**After:**

~~~~text
derivative_sha256="335685caa699d4d31ca33e06a879582a43d1afbdbe4183c6a690995d625cf37e" amendment="D-31,D-40,D-41" -->
~~~~


#### A-01e — `docs/ARCHITECTURE.md`

Part B marker.

**Before:**

~~~~text
derivative_sha256="91395cb22bc7ade639c50c74f23dce90d1fd7d97e6d574fd773a46cee925c952" amendment="D-31,D-40" -->
~~~~

**After:**

~~~~text
derivative_sha256="5f1d32b849289d10e4c19e8453b92d8b47b587f2d667ca343963d5ce30fe6df5" amendment="D-31,D-40,D-41" -->
~~~~


#### G-06a — `docs/README.md`

Index: SPECIFICATION modules and amendments.

**Before:**

~~~~text
modules M1–M11, processing order, SQL safety, Schema Design, hub, requirements, data, evaluation, risks, open decisions. **Source of truth** | Amended derivative (D-31, D-33, D-40) |
~~~~

**After:**

~~~~text
modules M1–M12, processing order, SQL safety, Schema Design, hub, requirements, data, evaluation, risks, open decisions. **Source of truth** | Amended derivative (D-31, D-33, D-40, D-41) |
~~~~


#### G-06b — `docs/README.md`

Index: ARCHITECTURE amendments.

**Before:**

~~~~text
| Two amended derivatives (D-31, D-40) |
~~~~

**After:**

~~~~text
| Two amended derivatives (D-31, D-40, D-41) |
~~~~


#### G-06c — `docs/README.md`

Index: SPRINT_0 is history (status, P-05).

**Before:**

~~~~text
| [SPRINT_0.md](SPRINT_0.md) | **Current** Sprint 0 index:
~~~~

**After:**

~~~~text
| [SPRINT_0.md](SPRINT_0.md) | Sprint 0 index (Proposal phase, completed; kept as history):
~~~~


#### G-06d — `docs/README.md`

Index: D-41 change record.

**Before:**

~~~~text
| [CHANGE_RECORD_D-39.md](CHANGE_RECORD_D-39.md) | Jira `CQP` tasks aligned with the university template; AI prompts removed from Jira; repository guides aligned (D-39; no scope or design change) | Record |
~~~~

**After:**

~~~~text
| [CHANGE_RECORD_D-39.md](CHANGE_RECORD_D-39.md) | Jira `CQP` tasks aligned with the university template; AI prompts removed from Jira; repository guides aligned (D-39; no scope or design change) | Record |
| [CHANGE_RECORD_D-41.md](CHANGE_RECORD_D-41.md) | Admin Live Database Management of structure and records, Designer role clarification and personal report saving; exact before/after text (D-41); Proposal-phase completion and SRS & SDD phase (status only) | Record |
~~~~


#### G-06e — `docs/README.md`

Block types: current amendment lists and D-41 record.

**Before:**

~~~~text
the `amendment` attribute lists them (`D-31`, `D-31,D-33`, `D-31,D-40` or `D-31,D-33,D-40`).
~~~~

**After:**

~~~~text
the `amendment` attribute lists them (`D-31`, `D-31,D-33`, `D-31,D-40,D-41` or `D-31,D-33,D-40,D-41`).
~~~~


#### G-06f — `docs/README.md`

Block types: D-41 record.

**Before:**

~~~~text
the D-40 changes are the D-40 commit diff (no separate change record, at Sayed's instruction).
~~~~

**After:**

~~~~text
the D-40 changes are the D-40 commit diff (no separate change record, at Sayed's instruction); the D-41 changes are in [CHANGE_RECORD_D-41.md](CHANGE_RECORD_D-41.md).
~~~~


#### G-06g — `docs/README.md`

Provenance: SPECIFICATION hash.

**Before:**

~~~~text
Amended derivative (D-31, D-33, D-40): `26cadb9455d10c623406fa1bf55fff8c4df1ae4435194547b96212c77920989b` (after D-31 and D-33:
~~~~

**After:**

~~~~text
Amended derivative (D-31, D-33, D-40, D-41): `63410431633bb5db92814a6d86210d6be338cb2e24269d64c9914110c00d8e47` (after D-31, D-33 and D-40: `26cadb9455d10c623406fa1bf55fff8c4df1ae4435194547b96212c77920989b`; after D-31 and D-33:
~~~~


#### G-06h — `docs/README.md`

Provenance: ARCHITECTURE Part A hash.

**Before:**

~~~~text
Amended derivative (D-31, D-40): `df6d038a1c9306059c61b7c738848953bcb393b6ddda9388407e6032aa030a79` (after D-31 only:
~~~~

**After:**

~~~~text
Amended derivative (D-31, D-40, D-41): `335685caa699d4d31ca33e06a879582a43d1afbdbe4183c6a690995d625cf37e` (after D-31 and D-40: `df6d038a1c9306059c61b7c738848953bcb393b6ddda9388407e6032aa030a79`; after D-31 only:
~~~~


#### G-06i — `docs/README.md`

Provenance: ARCHITECTURE Part B hash.

**Before:**

~~~~text
Amended derivative (D-31, D-40): `91395cb22bc7ade639c50c74f23dce90d1fd7d97e6d574fd773a46cee925c952` (after D-31 only:
~~~~

**After:**

~~~~text
Amended derivative (D-31, D-40, D-41): `5f1d32b849289d10e4c19e8453b92d8b47b587f2d667ca343963d5ce30fe6df5` (after D-31 and D-40: `91395cb22bc7ade639c50c74f23dce90d1fd7d97e6d574fd773a46cee925c952`; after D-31 only:
~~~~


#### G-06j — `docs/README.md`

How to verify: D-41 blocks.

**Before:**

~~~~text
For `D-40` blocks, the D-40 commit diff then reproduces the current block.
~~~~

**After:**

~~~~text
For `D-40` blocks, the D-40 commit diff then reproduces the block as it was after D-40; for `D-41` blocks, the replacements in [CHANGE_RECORD_D-41.md](CHANGE_RECORD_D-41.md), applied after the D-40 diff, reproduce the current block.
~~~~


#### G-01a — `AGENTS.md`

Rule 4: Live Database Management of structure and records.

**Before:**

~~~~text
Admin direct design editing, Admin-only Live Database Management, suggested clarification
~~~~

**After:**

~~~~text
Admin direct design editing, Admin-only Live Database Management of structure and records (D-41), suggested clarification
~~~~


#### G-01b — `AGENTS.md`

Rule 6: read-only analytics for every level.

**Before:**

~~~~text
**Read-only analytics:** a single SELECT
~~~~

**After:**

~~~~text
**Read-only analytics, for every level including the Admin:** a single SELECT
~~~~


#### G-01c — `AGENTS.md`

Rule 7: D-40/D-41 exception (R-01, R-03, R-04).

**Before:**

~~~~text
**D-40 exception, Admin only:** in the separate Live Database Management mode, the Admin can change the structure of the live demo-company database; the LLM only proposes a structured change, the system compiles and checks the SQL, takes a backup, and runs it only after the Admin confirms.
~~~~

**After:**

~~~~text
**D-40/D-41 exception, Admin only:** in the separate Live Database Management mode, the Admin, as the only authorization level allowed to make interactive live changes, can change the structure (DDL) and the business records (insert, update, delete; D-41) of the synthetic demo-company database. The LLM only proposes a structured change; the system compiles it deterministically (record values as parameters), checks and previews it, takes a backup, and runs it only after the Admin confirms that exact operation (a second confirmation for destructive changes). In Live Database Management, model-written SQL is never executed directly; administrative SQL is compiled from the validated structured proposal. The Designer stays proposal-only; the operator's controlled data loader stays the path for dataset imports.
~~~~


#### G-01d — `AGENTS.md`

§5: next decision D-42.

**Before:**

~~~~text
The next decision is **D-41**;
~~~~

**After:**

~~~~text
The next decision is **D-42**;
~~~~


#### G-03a — `README.md`

Live Database Management summary (Decision C).

**Before:**

~~~~text
**Admin Live Database Management (D-40):** a separate Admin-only mode. The Admin sees how the live demo-company database is built (tables, relations, ERD), describes a structural change, and the AI proposes it with a before/after diff and the exact SQL; it runs only after the Admin confirms, with a backup first and a second confirmation for destructive changes.
~~~~

**After:**

~~~~text
**Admin Live Database Management (D-40, D-41):** a separate Admin-only mode. The Admin sees how the live demo-company database is built (tables, relations, ERD) and its records, describes a structural change or a record change (insert, update, delete), and the AI proposes it with a before/after diff or a record-level preview and the exact SQL; it runs only after the Admin confirms, with a backup first and a second confirmation for destructive changes. Ask Data stays read-only for everyone, including the Admin.
~~~~


#### G-03b — `README.md`

Levels summary (Decisions B, C).

**Before:**

~~~~text
**Designer** (plus Schema Design) and **Admin** (everything, including direct design editing and Live Database Management).
~~~~

**After:**

~~~~text
**Designer** (plus Schema Design; proposes, never approves, publishes or runs live changes) and **Admin** (everything, including direct design editing and Live Database Management of structure and records).
~~~~


#### G-04a — `PROJECT_EVOLUTION.md`

Decision index: D-41 and status entry.

**Before:**

~~~~text
(no separate change record, at Sayed's instruction) |
~~~~

**After:**

~~~~text
(no separate change record, at Sayed's instruction) |
| D-41 | 1 Dec | **Permission clarification (confirmed by the Project Team Leader):** (A) saving a personal report is the user's own acceptance; no manager, Designer or Admin approval; "approved version" (FR-18) and "approved template" (FR-21) corrected to "saved". (B) The Designer is the team's interpretation of the intermediate technical role suggested by the company representative: User capabilities in authorized workspaces, Schema Design, and creating, revising and submitting proposals (including adding, changing or removing tables, columns, keys, constraints and relationships) to help with Business Owner requirements; no approval, publishing, live DDL or DML, or Live Database Management; Business Owner is a persona, not a fourth level; whether the representative intended live DDL and/or DML rights is unconfirmed (Q19). (C) Admin Live Database Management extended from structure (DDL) to business records (insert, update, delete) of the synthetic demo company, so the Admin can fully manage the demo data, with deterministic compilation (parameterized values), record-level preview, confirmation of the exact operation, backup, rollback and audit; Ask Data stays read-only for every level; the operator's controlled loader, Schema Design approval (metadata only), synthetic-only and HR rules, research scope and evaluation unchanged; SDD details pending (Q20). Not implemented; not separately committee-approved. [docs/CHANGE_RECORD_D-41.md](docs/CHANGE_RECORD_D-41.md) |
| — | 1 Dec | **Status (Project Team Leader):** registration form accepted; Proposal Document, Presentation and 10% PoC submitted; Proposal Discussion passed; the project is in the SRS & SDD phase; separate committee approval of the expanded scope stays open (Q12). Recorded in PROJECT_STATUS.md; no dates beyond those already recorded were provided |
~~~~


#### G-04b — `PROJECT_EVOLUTION.md`

Next decision D-42.

**Before:**

~~~~text
New decisions continue from **D-41**
~~~~

**After:**

~~~~text
New decisions continue from **D-42**
~~~~


#### P-01b — `PROJECT_STATUS.md`

Note: D-41.

**Before:**

~~~~text
to the specification and architecture; its before/after text is the D-40 commit diff.
~~~~

**After:**

~~~~text
to the specification and architecture; its before/after text is the D-40 commit diff. Amendment **D-41** (1 Dec 2026, Project Team Leader) extended Admin Live Database Management to business records, kept the Designer proposal-only and confirmed that saving a personal report is the user's own acceptance ([docs/CHANGE_RECORD_D-41.md](docs/CHANGE_RECORD_D-41.md)).
~~~~


#### P-01g — `PROJECT_STATUS.md`

D-41 and current-phase rows.

**Before:**

~~~~text
unified SLR search string. Not implemented; not committee-approved |
~~~~

**After:**

~~~~text
unified SLR search string. Not implemented; not committee-approved |
| Admin permissions and Designer role (D-41) | **CONFIRMED BY THE PROJECT TEAM LEADER, PLANNED (1 Dec 2026)** | Admin Live Database Management now covers structure (DDL) and business records (insert, update, delete) of the synthetic demo company, with deterministically compiled and parameterized SQL, preview, confirmation of the exact operation, backup, rollback and audit; Ask Data read-only for every level; the operator's controlled loader unchanged; Designer proposal-only (Q19 open); saving a report is the user's own acceptance. Not implemented; not separately committee-approved |
| Current phase | **SRS & SDD — IN PROGRESS** (Project Team Leader, 1 Dec 2026) | Immediate priority: prepare, review and finalize the SRS & SDD on the canonical specification, including D-41. No SRS or SDD content is recorded in this repository yet |
~~~~


#### P-01h — `PROJECT_STATUS.md`

Q11 row.

**Before:**

~~~~text
| Q11 | Admin vs developer permissions; audit retention | Freeze the threat model before coding |
~~~~

**After:**

~~~~text
| Q11 | Admin vs developer permissions; audit retention | Levels settled by D-40 and D-41; audit retention and the threat model still to be frozen before coding |
~~~~


#### P-01j — `PROJECT_STATUS.md`

Q19 and Q20 rows.

**Before:**

~~~~text
| Q18 | Report templates (D-40) | Optional; only if feasible without unnecessary complexity |
~~~~

**After:**

~~~~text
| Q18 | Report templates (D-40) | Optional; only if feasible without unnecessary complexity |
| Q19 | Did the company representative intend the Designer to have (a) live DDL and/or (b) live DML rights? (D-41) | Unconfirmed for both; neither is permitted under the current baseline |
| Q20 | Live Database Management implementation details (D-41) | Open SDD decisions (SPECIFICATION.md §22): record identification and bulk limits, destructive record changes, backup scope, editable columns, concurrency and stale previews, credential isolation, evaluation-snapshot separation, masking, audit minimization and retention |
~~~~


### 8.3 Status-only edits (§7)

#### P-03a — `AGENTS.md`

§1 item 2: SPRINT_0 is history (status).

**Before:**

~~~~text
Then [docs/TEAM_START_HERE.md](docs/TEAM_START_HERE.md) and [docs/SPRINT_0.md](docs/SPRINT_0.md) for the current milestone and task map.
~~~~

**After:**

~~~~text
Then [docs/TEAM_START_HERE.md](docs/TEAM_START_HERE.md). [docs/SPRINT_0.md](docs/SPRINT_0.md) is the record of the completed Proposal phase.
~~~~


#### P-03b — `AGENTS.md`

§2: registration accepted, Proposal Discussion passed (status).

**Before:**

~~~~text
- University registration form: **SUBMITTED on 25 Oct 2026** (owner-confirmed, D-37). Formal committee approval of the expanded scope: **not obtained**.
~~~~

**After:**

~~~~text
- University registration form: **SUBMITTED on 25 Oct 2026**; its **acceptance** was confirmed separately by the Project Team Leader (1 Dec 2026). Proposal Discussion: **PASSED**. Separate committee approval of the expanded scope, including D-40 and D-41: **open (Q12)**.
~~~~


#### P-03c — `AGENTS.md`

§2: full system not started; PoC submitted (status).

**Before:**

~~~~text
- Implementation: **NOT STARTED**. Custom datasets and recordings: **PLANNED, not collected**. Evaluation: **NOT STARTED**.
~~~~

**After:**

~~~~text
- Full system implementation: **NOT STARTED** (only the minimal 10% PoC was built and submitted for the Proposal Discussion). Custom datasets and recordings: **PLANNED, not collected**. Evaluation: **NOT STARTED**.
~~~~


#### P-03d — `AGENTS.md`

§2: current phase SRS & SDD (status).

**Before:**

~~~~text
- Current milestone: **Sprint 0, Proposal Discussion readiness** (D-38), tracked in the private Jira project `CQP` ([docs/SPRINT_0.md](docs/SPRINT_0.md)). Its three deliverables (Proposal Document, 15-slide Presentation, minimal PoC) are **not completed**; the PoC is **not implemented**, and its scope is the team's proposal pending supervisor confirmation. The old Jira project `SCRUM` (D-37) is superseded.
~~~~

**After:**

~~~~text
- Current phase: **SRS & SDD** (Project Team Leader, 1 Dec 2026): prepare, review and finalize the SRS & SDD from the canonical specification. The Proposal phase (Sprint 0, D-38, Jira `CQP`; Proposal Document, 15-slide Presentation, 10% PoC) is **completed**; [docs/SPRINT_0.md](docs/SPRINT_0.md) keeps it as history.
~~~~


#### P-04 — `CLAUDE.md`

Stage line (status).

**Before:**

~~~~text
(registration form submitted on 25 Oct 2026 but committee acceptance not confirmed; implementation NOT started; Sprint 0 for the 10 Nov Proposal Discussion is tracked in Jira `CQP` (D-38), with the Proposal Document, the 15-slide Presentation and a minimal PoC all not completed)
~~~~

**After:**

~~~~text
(registration form submitted and its acceptance confirmed by the Project Team Leader; Proposal Document, Presentation and 10% PoC submitted and the Proposal Discussion passed; separate committee approval of the expanded scope still open (Q12); current phase SRS & SDD; full system implementation NOT started; D-41 is the current team requirements baseline)
~~~~


#### P-05a — `README.md`

Status table date (status).

**Before:**

~~~~text
| Item | Status (25 October 2026) |
~~~~

**After:**

~~~~text
| Item | Status (1 December 2026) |
~~~~


#### P-05b — `README.md`

Registration row (status).

**Before:**

~~~~text
| University registration form | **SUBMITTED** (25 Oct 2026, owner-confirmed; committee acceptance not confirmed) |
~~~~

**After:**

~~~~text
| University registration form | **SUBMITTED** (25 Oct 2026) **and ACCEPTED** (Project Team Leader) |
~~~~


#### P-05c — `README.md`

Committee row (status).

**Before:**

~~~~text
| Formal committee approval of the expanded V3.1 scope | **Not obtained** |
~~~~

**After:**

~~~~text
| Formal committee approval of the expanded V3.1 scope | **Open (Q12)**: not recorded. Registration acceptance and the passed Proposal Discussion are tracked separately; the D-40/D-41 additions are not committee-approved |
~~~~


#### P-05d — `README.md`

Implementation row (status).

**Before:**

~~~~text
| Implementation | **NOT STARTED** |
~~~~

**After:**

~~~~text
| Implementation | **Full system NOT STARTED**; the minimal 10% PoC was submitted for the Proposal Discussion |
~~~~


#### P-05e — `README.md`

Sprint 0 row (status).

**Before:**

~~~~text
| Sprint 0 — Proposal Discussion readiness | **Planned in Jira project `CQP`; all 30 work items To Do** (D-38; tasks follow the university template since D-39; [docs/SPRINT_0.md](docs/SPRINT_0.md)) |
| Proposal Document, 15-slide Presentation, 10% Proof of Concept | **NOT completed**; the PoC is **NOT implemented** |
~~~~

**After:**

~~~~text
| Proposal phase (Sprint 0, Jira `CQP`) | **COMPLETED**: Proposal Document, 15-slide Presentation and 10% PoC submitted; Proposal Discussion passed ([docs/SPRINT_0.md](docs/SPRINT_0.md), history) |
| Current phase | **SRS & SDD, in progress** |
~~~~


#### P-05f — `README.md`

Start here: current phase (status).

**Before:**

~~~~text
- **Current milestone:** Sprint 0 — Proposal Discussion readiness. The university's Proposal Discussion **period** begins on **10 November 2026**; the team's internal completion target is 8 Nov. Next internal gate: **PoC Interface Contract, Gate G-A, 28 Oct 2026**.
~~~~

**After:**

~~~~text
- **Current phase:** SRS & SDD: prepare, review and finalize the SRS & SDD from the canonical specification ([docs/SPECIFICATION.md](docs/SPECIFICATION.md), including D-41).
~~~~


#### P-05g — `README.md`

Start here: deliverables completed (status).

**Before:**

~~~~text
- **Three required deliverables:**
~~~~

**After:**

~~~~text
- **Proposal phase deliverables (completed):**
~~~~


#### P-05h — `README.md`

Start here: deliverables submitted (status).

**Before:**

~~~~text
None is completed.
~~~~

**After:**

~~~~text
All three were submitted and the Proposal Discussion was passed; these pages are kept as the record of that phase.
~~~~


#### P-05i — `README.md`

Start here: tasks are history (status).

**Before:**

~~~~text
- **Tasks:** the private Jira project `CQP`, Workstream `CQP-1`.
~~~~

**After:**

~~~~text
- **Proposal-phase tasks (history):** the private Jira project `CQP`, Workstream `CQP-1`.
~~~~


#### P-05j — `README.md`

Docs table: SPRINT_0 is history (status).

**Before:**

~~~~text
**Current Sprint 0 index:**
~~~~

**After:**

~~~~text
**Sprint 0 index (Proposal phase, completed; history):**
~~~~


#### P-06 — `CONTRIBUTING.md`

Current stage (status).

**Before:**

~~~~text
> **Current stage:** Sprint 0, Proposal Discussion readiness (D-38; tasks in Jira `CQP`, index in [docs/SPRINT_0.md](docs/SPRINT_0.md)). Implementation is **NOT STARTED**; the university registration form is **SUBMITTED** (25 Oct 2026, owner-confirmed) but committee acceptance is not confirmed ([PROJECT_STATUS.md](PROJECT_STATUS.md)).
~~~~

**After:**

~~~~text
> **Current stage:** SRS & SDD (Project Team Leader, 1 Dec 2026). The Proposal phase is completed (registration form accepted; Proposal Document, Presentation and 10% PoC submitted; Proposal Discussion passed). Full system implementation is **NOT STARTED** ([PROJECT_STATUS.md](PROJECT_STATUS.md)).
~~~~


#### P-07a — `docs/TEAM_START_HERE.md`

Registration row (status).

**Before:**

~~~~text
| University registration form | Submitted 25 Oct 2026 (owner-confirmed) |
~~~~

**After:**

~~~~text
| University registration form | Submitted 25 Oct 2026 and accepted (Project Team Leader) |
~~~~


#### P-07b — `docs/TEAM_START_HERE.md`

Committee row (status).

**Before:**

~~~~text
| Committee approval of the expanded scope | **Pending** |
~~~~

**After:**

~~~~text
| Proposal Discussion | **Passed** (Project Team Leader, 1 Dec 2026) |
| Committee approval of the expanded scope | **Open (Q12)**; the D-40/D-41 additions are not committee-approved |
~~~~


#### P-07c — `docs/TEAM_START_HERE.md`

Deliverables row (status).

**Before:**

~~~~text
| Proposal Document, Presentation, PoC | **Not completed**; Sprint 0 work is To Do |
~~~~

**After:**

~~~~text
| Proposal Document, Presentation, 10% PoC | **Submitted** (Proposal phase completed) |
~~~~


#### P-07d — `docs/TEAM_START_HERE.md`

Current phase row (status).

**Before:**

~~~~text
| Full application implementation, custom datasets, recordings, evaluation | **Not started** |
~~~~

**After:**

~~~~text
| Full application implementation, custom datasets, recordings, evaluation | **Not started** |
| Current phase | **SRS & SDD, in progress** |
~~~~


#### P-08a — `docs/SPRINT_0.md`

History banner (status).

**Before:**

~~~~text
# Sprint 0 — Proposal Discussion Readiness (Jira CQP)
~~~~

**After:**

~~~~text
# Sprint 0 — Proposal Discussion Readiness (Jira CQP)

> **Update (1 Dec 2026, Project Team Leader):** the Proposal phase is completed: the Proposal Document, the Presentation and the 10% PoC were submitted and the Proposal Discussion was passed. This page is kept as the record of that phase; its status lines are the dated 25–27 Oct snapshot. The current phase is SRS & SDD ([PROJECT_STATUS.md](../PROJECT_STATUS.md)).
~~~~


#### P-08b — `docs/proposal/README.md`

History banner (status).

**Before:**

~~~~text
# Proposal Workspace — Sprint 0 (ClearQuery: Ambiguity-Aware Voice-to-SQL in Egyptian Arabic)
~~~~

**After:**

~~~~text
# Proposal Workspace — Sprint 0 (ClearQuery: Ambiguity-Aware Voice-to-SQL in Egyptian Arabic)

> **Update (1 Dec 2026, Project Team Leader):** the Proposal phase is completed: the Proposal Document, the Presentation and the 10% PoC were submitted and the Proposal Discussion was passed. This page is kept as the record of that phase; its status lines are the dated 25–27 Oct snapshot. The current phase is SRS & SDD ([PROJECT_STATUS.md](../../PROJECT_STATUS.md)).
~~~~


#### P-08c — `docs/proposal/README.md`

SPRINT_0 is history (status).

**Before:**

~~~~text
**Current** Sprint 0 index:
~~~~

**After:**

~~~~text
Sprint 0 index (completed; history):
~~~~


#### P-08d — `docs/presentation/README.md`

History banner (status).

**Before:**

~~~~text
# Presentation Guide — Proposal Discussion (Sprint 0)
~~~~

**After:**

~~~~text
# Presentation Guide — Proposal Discussion (Sprint 0)

> **Update (1 Dec 2026, Project Team Leader):** the Proposal phase is completed: the Proposal Document, the Presentation and the 10% PoC were submitted and the Proposal Discussion was passed. This page is kept as the record of that phase; its status lines are the dated 25–27 Oct snapshot. The current phase is SRS & SDD ([PROJECT_STATUS.md](../../PROJECT_STATUS.md)).
~~~~


#### P-08e — `docs/poc/POC_KICKOFF.md`

History banner (status).

**Before:**

~~~~text
# Proof of Concept Kickoff — Sprint 0 (10% Implementation)
~~~~

**After:**

~~~~text
# Proof of Concept Kickoff — Sprint 0 (10% Implementation)

> **Update (1 Dec 2026, Project Team Leader):** the Proposal phase is completed: the Proposal Document, the Presentation and the 10% PoC were submitted and the Proposal Discussion was passed. This page is kept as the record of that phase; its status lines are the dated 25–27 Oct snapshot. The current phase is SRS & SDD ([PROJECT_STATUS.md](../../PROJECT_STATUS.md)). The submitted PoC is a minimal prototype, not the full ClearQuery system; its code is not in this repository.
~~~~


#### P-01a — `PROJECT_STATUS.md`

As-of line (status).

**Before:**

~~~~text
**As of:** 29 November 2026 (D-40 scope additions; the Sprint 0 rows below are still the 27 October snapshot)
~~~~

**After:**

~~~~text
**As of:** 1 December 2026 (Proposal phase completed; SRS & SDD phase; D-41 permission clarification; all confirmed by the Project Team Leader)
~~~~


#### P-01c — `PROJECT_STATUS.md`

Registration row (status).

**Before:**

~~~~text
| **SUBMITTED (25 Oct 2026)** | Submitted personally by the student; confirmed by the owner on 25 Oct 2026 (D-37). Submission is not acceptance: formal committee acceptance of the expanded scope is still pending (Q12) |
~~~~

**After:**

~~~~text
| **SUBMITTED (25 Oct 2026) AND ACCEPTED** | Submitted personally by the student (D-37); acceptance confirmed by the Project Team Leader on 1 Dec 2026 (acceptance date not provided). The D-40 and D-41 additions came after registration and are not separately committee-approved |
~~~~


#### P-01d — `PROJECT_STATUS.md`

Committee row (status).

**Before:**

~~~~text
| Formal committee approval of the expanded V3.1 scope | **NOT OBTAINED** | Open decision Q12; TA, professor and supervisor support is not committee registration |
~~~~

**After:**

~~~~text
| Formal committee approval of the expanded V3.1 scope | **OPEN (Q12)** | Kept separate from the registration and the Proposal Discussion: the form was submitted on 25 Oct 2026 (D-37); its acceptance was confirmed separately by the Project Team Leader on 1 Dec 2026 (date not provided); the Proposal Discussion was passed. None of these is recorded as a separate committee approval of the expanded V3.1 scope, and the later D-40 and D-41 additions are not committee-approved |
~~~~


#### P-01e — `PROJECT_STATUS.md`

Implementation row (status).

**Before:**

~~~~text
| **NOT STARTED** | No codebase, no deployment, no stack or model selected (Q09). A minimal Proof of Concept is **planned** in Sprint 0 (`CQP-22`–`CQP-26`); it is **not implemented** and its scope is an internal proposal pending supervisor confirmation ([docs/poc/POC_KICKOFF.md](docs/poc/POC_KICKOFF.md)) |
~~~~

**After:**

~~~~text
| **FULL SYSTEM NOT STARTED; 10% PoC SUBMITTED** | The minimal Proof of Concept was submitted for the Proposal Discussion (Project Team Leader, 1 Dec 2026); its code is not in this repository (S0-D1). The full ClearQuery system (all workspaces, Schema Design, the D-40/D-41 features, evaluation) is not implemented; no production stack or model is recorded as selected here (Q09) |
~~~~


#### P-01f — `PROJECT_STATUS.md`

Sprint 0 row (status).

**Before:**

~~~~text
| Sprint 0 — Proposal Discussion readiness | **PLANNED IN JIRA `CQP`; NOT STARTED** (D-38, 25 Oct 2026; task descriptions aligned with the university template on 27 Oct 2026, D-39) | Current and authoritative: Jira project
~~~~

**After:**

~~~~text
| Sprint 0 — Proposal Discussion readiness | **COMPLETED: PROPOSAL PHASE PASSED** (Project Team Leader, 1 Dec 2026) | Proposal Document, 15-slide Presentation and 10% PoC submitted; Proposal Discussion passed. The text below is the 27 Oct 2026 planning snapshot (D-38, 25 Oct 2026; D-39, 27 Oct 2026), kept as history; the Jira item states were not re-read: Jira project
~~~~


#### P-01i — `PROJECT_STATUS.md`

Q12 row (status).

**Before:**

~~~~text
| Q12 | Formal committee approval of the expanded scope | Pending |
~~~~

**After:**

~~~~text
| Q12 | Formal committee approval of the expanded scope | **Open.** Registration submitted (25 Oct 2026) and its acceptance confirmed separately by the Project Team Leader (1 Dec 2026, date not provided); Proposal Discussion passed. A separate committee approval of the expanded V3.1 scope, including D-40 and D-41, is not recorded |
~~~~


#### P-01k — `PROJECT_STATUS.md`

Sprint 0 open decisions are history (status).

**Before:**

~~~~text
**Sprint 0 open decisions (D-38)**
~~~~

**After:**

~~~~text
**Sprint 0 open decisions (D-38)**

*Recorded during Sprint 0 (27 Oct 2026 snapshot). Their final outcomes are not recorded here; S0-D1 (code location), S0-D5, S0-D6 and S0-D7 still apply until updated.*
~~~~


#### P-01l — `PROJECT_STATUS.md`

Next steps item 1 (status).

**Before:**

~~~~text
1. **Registration form:** done; submitted on 25 Oct 2026 (owner-confirmed, D-37). Committee acceptance of the expanded scope is awaited. **Sprint 0:** deliver the Proposal Document, the 15-slide English Presentation and the minimal PoC before the Proposal Discussion period that starts on 10 Nov 2026 ([docs/SPRINT_0.md](docs/SPRINT_0.md)). Internal checkpoints (targets, not university deadlines):
~~~~

**After:**

~~~~text
1. **SRS & SDD (current):** prepare, review and finalize the SRS & SDD from the canonical specification (D-41 baseline), resolving the SDD decisions Q19–Q20 where needed. **Done:** registration form submitted and accepted; Proposal Document, Presentation and 10% PoC submitted; Proposal Discussion passed (Project Team Leader, 1 Dec 2026). *History, Sprint 0 internal checkpoints (27 Oct plan; [docs/SPRINT_0.md](docs/SPRINT_0.md)):*
~~~~


#### P-01m — `PROJECT_STATUS.md`

Next steps item 3 (status).

**Before:**

~~~~text
The Sprint 0 PoC components (`CQP-23`–`CQP-26`) follow Gate G-A and the owner's decision on where the code lives (S0-D1).
~~~~

**After:**

~~~~text
The Sprint 0 PoC was submitted for the Proposal Discussion; any further code follows separate authorization and the owner's decision on where code lives (S0-D1).
~~~~


#### G-06k — `docs/README.md`

Index: PoC submitted; code not in this repository; contract not formally approved (status).

**Before:**

~~~~text
Deliverable 3, Proof of Concept: proposed scope, scenarios, owners, draft interface contract. **Not implemented; contract not approved** |
~~~~

**After:**

~~~~text
Deliverable 3, Proof of Concept: proposed scope, scenarios, owners, draft interface contract. **The 10% PoC was submitted for the Proposal Discussion (Project Team Leader, 1 Dec 2026); its code is not in this repository. The full system is not implemented, and the draft interface contract was not formally approved** |
~~~~


## 9. Validation

Commands run in Git Bash on 1 Dec 2026, after the edits were applied, and re-run before the commit. Results as observed:

| Check | Command (summary) | Result |
|---|---|---|
| Block hashes before D-41 | `sed` between markers, `sha256sum` | SPECIFICATION `26cadb94…`, Part A `df6d038a…`, Part B `91395cb2…`: matched the recorded D-40 values |
| Block hashes after D-41 | same | `63410431…8e47`, `335685ca…f37e`, `5f1d32b8…6df5`; each equals its marker, [README.md](README.md#provenance) and §5 |
| Reproduction | the `HEAD` (D-40) files plus the §8.1 replacements, in order, then hashed | All three blocks reproduced exactly (42 replacements, each found exactly once) |
| v6 image | `sha256sum assets/System-Overview-3840x2160-v6.png` | `62d3743e…0653`, unchanged |
| README Abstract | verbatim block, without its final newline, `sha256sum` | `00a3a299…bba0`, unchanged |
| Untouched canonical files | `git diff --quiet HEAD -- docs/REGISTRATION_FORM_FIELDS.md docs/DATASET_STRATEGY.md docs/EVALUATION_PLAN.md assets/` | No change |
| Line endings | search for CR in every changed file | None (LF only) |
| Leftover wording | `grep` for "structure only (DDL)", "next decision is D-41", "approved template", "earlier approved version" | None outside this record |

No application code, tests, database or CI exist, so none were run. The planned verification in SPECIFICATION.md §15.4 and ARCHITECTURE.md rule R5 describes future tests, not results.
