# ClearQuery · CQP-35 class diagram · v0.5 final (15 Dec 2026)

Proposed design, not implemented. English labels, synthetic data only.

**Status:** approved on 15 Dec 2026 by the Project Team Leader as the official class design baseline (CQP-35). It covers 100 % of the approved scope. Any change goes through the project's change-control process. This is a design, not an implementation.

- Conditionally approved on 15 Dec: the 79 classes, the view split and the three levels.
- The same day, the Team Leader closed Q1–Q5 and the voice trace. This version applies those decisions.
- No design decision is pending, and the design still covers 100 % of the final system.
- The database alignment is recorded for CQP-36. The sequence-diagram cross-check is recorded for CQP-34.

## Files

| File | What it is |
|---|---|
| `ClearQuery_CQP-35_Class_Diagram_v0.5.drawio` | The diagram file, 12 pages |
| `CQP-35_v0.5_Presentation_16x9.pdf` | Presentation level, one 16:9 slide |
| `CQP-35_v0.5_Academic_A3.pdf` | Academic level on A3 |
| `CQP-35_v0.5_Academic_A2.pdf` | Academic level on A2, for larger text |
| `CQP-35_v0.5_Full_A1.pdf` | Full integrated diagram on one A1 sheet |
| `CQP-35_v0.5_Full_4xA3_tiles.pdf` | Full integrated diagram on 4 A3 sheets, joined edge to edge |
| `CQP-35_v0.5_Detailed_Views_A3.pdf` | Views 1–8 on A3, 9 pages |
| `CQP-35_FR_Traceability_v0.5.pdf` | Review response, FR-01–FR-24, NFR.1–NFR.7, security, Team Leader decisions, CQP-36 and CQP-34 items, checks |
| `CQP-35_Class_Walkthrough_v0.5.pdf` | One card per class: purpose, FRs, relationships, what changed since v0.4 |
| `CQP-36_DB_Alignment_from_CQP-35.pdf` | For CQP-36: what database design v0.6 needs for the decisions, checked against the v0.6 SQL and mapping |
| `CQP-34_Cross-Check_with_CQP-35.pdf` | For CQP-34: checklist to compare the sequence diagrams with the class diagram, once they are drawn |

The diagram, all four documents and every check are generated from one source model.

## Pages in the .drawio

1. **Presentation:** 30 classes, names only.
2. **Academic:** 47 classes with their key members.
3. **Full integrated:** all 79 classes and 114 relationships.
4. **Detailed views:** View 1 Access and workspace · 2a Ask Data · 2b Safe SQL gateway · 3 Semantic catalog ·
   4 Conversations and saved reports · 5 Schema design and approval · 6 Live DB admin and audit ·
   7 AI services, voice and jobs · 8 Operator and research tools.

## Team Leader decisions (15 Dec): applied

| # | Decision | In the diagram |
|---|---|---|
| Q1 | `live_change` is an AiJob purpose, for AI draft and preview preparation only. AI jobs never run DDL/DML; only IsolatedAdminWorker executes. | AiJob `purpose {ask_data \| schema_design \| live_change}` and its rule. The "(Q1)" markers are gone. |
| Q2 | EXPIRED is terminal. A fresh preview is a new LiveDatabaseChange with a new operation ID and new confirmations. Earlier operations, confirmations and records are kept. | LiveDatabaseChange and OperationConfirmation rules. |
| Q3 | ReviewState stays an enumeration. | ReviewState «enumeration» (View 5). |
| Q4a | Database design v0.6 is the working reference. | Names and storage follow DB v0.6. |
| Q4b | The use case diagram of 12 Dec (CQP-33) stays the input. | Actors and use cases match it. |
| Q5 | Optional `previous_operation_id`: each operation has 0..1 previous operation, and a previous operation has 0..* successors. It may not point to itself, and the chain has no cycles. It is for traceability only: it passes on no authorization, confirmations or execution eligibility. | New attribute `previous_operation_id: UUID [0..1]`, a "previous operation" self-association (0..* to 0..1) and its rule. It is drawn on View 6 and on the full, academic and presentation pages. |
| Voice | LiveDatabaseChange keeps an ordered link to its clarification transcripts. Clarifications need a target ID and target version, and an operation can have several. Each transcript is used once, in an active session, with fresh authorization and the exact context. Transcript expiry ≤ session expiry. Transcripts stay with their original operation. | "clarified by {ordered}" next to "source transcript", plus the VoiceTranscript and LiveDatabaseChange rules. |

## Recorded for other tickets

- **CQP-36 (database alignment).** The full list is in `CQP-36_DB_Alignment_from_CQP-35.pdf`. In short:
  - **Q1:** ck_ai_jobs_1 must allow `live_change`, and ck_ai_jobs_2 needs the draft and preview actions.
  - **Q5:** add `previous_operation_id` to `governance.live_database_changes`. It needs a foreign key and a self-reference check, is set at insert only and is never changed afterwards.
  - **Voice:** a consumed transcript keeps its binding read-only.
  - **Q3:** the ReviewState row in the class-to-table mapping becomes "Enumeration".
  - **Mapping names:** CQP-35 confirms the names of the 28 mapping rows it draws.
  - **Already in v0.6:** Q2 (EXPIRED has no exit) and most voice rules.
- **CQP-34 (follow-up Q4c).** Once the sequence diagrams are drawn, use `CQP-34_Cross-Check_with_CQP-35.pdf` to check their lifelines, operation names and flows against this diagram.

## Checks

- **Consistency (run on the .drawio pages): PASS, no differences.**
  - Each of the 79 classes is detailed in exactly one view.
  - The full page matches the views member for member.
  - All 114 relationships are drawn, with the same labels and multiplicities as the model.
  - The academic and presentation pages are subsets of the model. Every derived "/" line has a checked path.
  - No pending marker is left on any page.
- **Layout:** no overlaps on any page. The new self-association crosses no other line.
- **Smallest text at 100 % print:**

| Page | Paper | Smallest text |
|---|---|---|
| Views | A3 | 7.15–8.03 pt |
| Full | A1 | 7.03 pt |
| Full | 4 × A3 sheets | 6.96 pt |
| Academic | A3 | 7.0 pt |
| Academic | A2 | 9.96 pt |
| Presentation | 16:9 slide | 7.03 pt |
