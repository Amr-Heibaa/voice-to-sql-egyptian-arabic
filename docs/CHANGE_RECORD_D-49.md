# Change Record D-49 — Voice Input Everywhere

## 1. Authorization and baseline

| Field | Value |
|---|---|
| Decision | D-49 |
| Date | 8 December 2026 |
| Authorized by | **Sayed Abdo** (team member; GitHub `sayeddabdou`), in the AI session on 8 Dec 2026. Sayed Abdo reports that the Project Team Leader and repository owner, Amr Heiba (`Amr-Heibaa`, admin), agrees. That agreement is recorded as reported; no separate written approval is quoted here, and the independent human pull-request review remains required |
| Baseline | `9edd50f699ec28fc940d4a363fa97b8f9ac47771` (`main`, merge of PR #14 / D-48) |
| Branch | `docs/d-49-voice-input-everywhere` |
| Trigger | Use case diagram review for the SRS & SDD (Chapter 3): every input a user can type should also be possible by voice |

## 2. Decision

1. **Voice input everywhere.** At every level (User, Designer, Admin), anything a user can type to the hub can also be spoken in Egyptian Arabic: Ask Data questions, clarification answers and refinements; Schema Design briefs, answers to clarification questions and revisions; the Admin's direct design edits; and Live Database Management change requests.
2. **Same voice path.** Spoken input uses the same pretrained ASR as Ask Data and produces a visible, editable transcript that the user confirms before it is processed (SPECIFICATION.md §8.1 step 2).
3. **Nothing else changes.** Voice changes only how a request is entered. Every authorization check, validation, preview, approval and confirmation (including the Live Database Management second confirmation) stays as specified.
4. **Supersedes** the D-42 Q06 boundary "Schema Design text-only in the MVP; voice deferred". The other D-42 decisions (Q07, Q14, Q18 templates deferred, Q19 Designer proposal-only) are unchanged.
5. **Status note (same session):** the SRS & SDD is the university's 60% milestone, but its content and diagrams cover the **whole** V3.1 project scope, not 60% of it. Recorded in PROJECT_STATUS.md (current phase).

## 3. What D-49 does not change

- Requirement IDs: FR-01–FR-24 keep their IDs; only the FR-07 wording and acceptance text change.
- The frozen Abstract (it does not name an input type for the Schema Design mode), the v6 diagram, the title.
- The D-46 research protocol: the voice experiments, recordings and counts stay Ask Data only; no Schema Design or Live Database Management recordings are added to any benchmark. DATASET_STRATEGY.md (schema briefs "in Egyptian Arabic (text) if Q06 permits") is unchanged on purpose because it describes benchmark briefs, not product input.
- D-41/D-45 security boundaries, Live Database Management safeguards, Ask Data read-only rules, the operator loader path.
- AGENTS.md's "next decision" sentence (it still names D-48 and is updated only with separate authorization, as D-48 §4 records). Only the D-42 clause of AGENTS.md rule 4 is updated, so the repository rules do not contradict the specification.
- Nothing is implemented, recorded, tested or measured.

## 4. Exact before and after text

Generated from `git diff -U0 9edd50f` of the files below. Hunk headers give old/new line numbers.

### `AGENTS.md`

**Change 1** (`@@ -33 +33 @@`)

Before:

````text
4. **Full V3.1 scope stays intact:** Sales, Inventory and HR are all mandatory functioning workspaces; ambiguity-aware selective answering (BIR, ambiguity detection, Answer / Clarify / Abstain); the TA-clarified English-to-SQL pipeline; safe read-only SQL; AI Schema Design with Admin approval; and the D-40 additions (chat-style hub with User / Designer / Admin levels, personal saved reports with sidebar, Admin direct design editing, Admin-only Live Database Management of structure and records (D-41), suggested clarification, guided abstention, post-answer refinement and hybrid storage). **D-42:** Schema Design is text-only in the MVP and reusable templates are deferred; Ask Data voice/text, saved reports, versions, sidebar and refinement remain mandatory; the Designer is proposal-only by internal team decision. **D-43:** the stack in SPECIFICATION.md §17 is approved full-system design, not implementation evidence and not evidence of the historical PoC stack. **D-44:** Q10.1–Q10.18 are the approved data/business-rule baseline and generation targets, not existing-data statistics. **D-45:** Q11.1–Q11.12, Q20.1–Q20.10 and NFR.1–NFR.7 are the approved security, Live Database Management and non-functional requirements and initial targets (SPECIFICATION.md §13.2), not evidence of implemented, tested, measured or certified controls. **D-46:** Q08.1–Q08.12 are the approved research evaluation protocol (SPECIFICATION.md §15.6): planning counts and proposed targets, not collected benchmarks, recordings, annotations, recruited participants, ethics approval, executed experiments or results; never tune on, or commit to this public repository, held-out cases or gold data. **D-47:** D-47.1–D-47.9 resolve the remaining retention, performance, view-publication, e-mail-recovery, benchmark-allocation, speaker-separation, SSER, transcript-privacy and held-out-asset policies; they are approved documentation and design decisions, not implementation, provider activation, recruitment, collection, testing or measured evidence. **Do not silently drop, downgrade (for example, voice to typed-only in Ask Data), expand or otherwise alter the approved scope.**
````

After:

````text
4. **Full V3.1 scope stays intact:** Sales, Inventory and HR are all mandatory functioning workspaces; ambiguity-aware selective answering (BIR, ambiguity detection, Answer / Clarify / Abstain); the TA-clarified English-to-SQL pipeline; safe read-only SQL; AI Schema Design with Admin approval; and the D-40 additions (chat-style hub with User / Designer / Admin levels, personal saved reports with sidebar, Admin direct design editing, Admin-only Live Database Management of structure and records (D-41), suggested clarification, guided abstention, post-answer refinement and hybrid storage). **D-42:** reusable templates are deferred; **D-49:** anything a user can type can also be spoken, at every level, including Schema Design (superseding D-42's text-only Schema Design MVP); Ask Data voice/text, saved reports, versions, sidebar and refinement remain mandatory; the Designer is proposal-only by internal team decision. **D-43:** the stack in SPECIFICATION.md §17 is approved full-system design, not implementation evidence and not evidence of the historical PoC stack. **D-44:** Q10.1–Q10.18 are the approved data/business-rule baseline and generation targets, not existing-data statistics. **D-45:** Q11.1–Q11.12, Q20.1–Q20.10 and NFR.1–NFR.7 are the approved security, Live Database Management and non-functional requirements and initial targets (SPECIFICATION.md §13.2), not evidence of implemented, tested, measured or certified controls. **D-46:** Q08.1–Q08.12 are the approved research evaluation protocol (SPECIFICATION.md §15.6): planning counts and proposed targets, not collected benchmarks, recordings, annotations, recruited participants, ethics approval, executed experiments or results; never tune on, or commit to this public repository, held-out cases or gold data. **D-47:** D-47.1–D-47.9 resolve the remaining retention, performance, view-publication, e-mail-recovery, benchmark-allocation, speaker-separation, SSER, transcript-privacy and held-out-asset policies; they are approved documentation and design decisions, not implementation, provider activation, recruitment, collection, testing or measured evidence. **Do not silently drop, downgrade (for example, voice to typed-only in Ask Data), expand or otherwise alter the approved scope.**
````

### `PROJECT_EVOLUTION.md`

**Change 1** (`@@ -143,0 +144 @@`)

Before:

````text
(none: inserted line)
````

After:

````text
| D-49 | 8 Dec | **Voice input everywhere (authorized by Sayed Abdo; Project Team Leader agreement as reported by Sayed Abdo):** anything a user can type can also be spoken in Egyptian Arabic at every level (User, Designer, Admin), including Schema Design briefs, clarification answers and revisions, Admin direct design edits and Live Database Management change requests; same ASR and confirmed editable transcript; checks, previews, approvals and confirmations unchanged. Supersedes the D-42 Q06 text-only Schema Design MVP boundary; FR-07 wording updated, requirement IDs preserved; D-46 research protocol, Abstract and v6 unchanged; not implemented. Also records that the SRS & SDD (60% milestone) covers the whole project scope. [docs/CHANGE_RECORD_D-49.md](docs/CHANGE_RECORD_D-49.md) |
````

**Change 2** (`@@ -145 +146 @@`)

Before:

````text
New decisions continue from **D-49** (change protocol: [AGENTS.md](AGENTS.md#5-change-protocol), whose "next decision" sentence still names D-48 and is updated only with separate authorization; see [docs/CHANGE_RECORD_D-48.md](docs/CHANGE_RECORD_D-48.md) §4).
````

After:

````text
New decisions continue from **D-50** (change protocol: [AGENTS.md](AGENTS.md#5-change-protocol), whose "next decision" sentence still names D-48 and is updated only with separate authorization; see [docs/CHANGE_RECORD_D-48.md](docs/CHANGE_RECORD_D-48.md) §4).
````

### `PROJECT_STATUS.md`

**Change 1** (`@@ -3 +3 @@`)

Before:

````text
**As of:** 8 December 2026 (SRS & SDD phase; D-42 through D-48 confirmed by the Project Team Leader) · **Baseline:** V3.1 team-approved planning baseline · **Source package:** `MIU_VoiceToSQL_V3_1_FINAL_REGISTRATION_READY_2026-10-23.zip` (manifest SHA-256 `a5976cd1e639a2cff3a1e1a45c3e9208b275a411485bf2c0da9cb65d9d858684`; 33/33 files verified)
````

After:

````text
**As of:** 8 December 2026 (SRS & SDD phase; D-42 through D-48 confirmed by the Project Team Leader; D-49 authorized by Sayed Abdo with the Team Leader's agreement as reported by Sayed Abdo) · **Baseline:** V3.1 team-approved planning baseline · **Source package:** `MIU_VoiceToSQL_V3_1_FINAL_REGISTRATION_READY_2026-10-23.zip` (manifest SHA-256 `a5976cd1e639a2cff3a1e1a45c3e9208b275a411485bf2c0da9cb65d9d858684`; 33/33 files verified)
````

**Change 2** (`@@ -17 +17 @@`)

Before:

````text
| Scope freeze (D-42) | **CONFIRMED BY THE PROJECT TEAM LEADER (2 Dec 2026)** | Schema Design text-only in MVP; existing D-41 SQL capabilities sufficient; P3 optional and P2/P4 primary; templates deferred; Designer proposal-only by internal team decision. Not implemented |
````

After:

````text
| Scope freeze (D-42) | **CONFIRMED BY THE PROJECT TEAM LEADER (2 Dec 2026)** | Schema Design text-only in MVP (superseded by D-49); existing D-41 SQL capabilities sufficient; P3 optional and P2/P4 primary; templates deferred; Designer proposal-only by internal team decision. Not implemented |
````

**Change 3** (`@@ -24 +24,2 @@`)

Before:

````text
| Current phase | **SRS & SDD — IN PROGRESS** | Immediate priority: prepare, review and finalize the SRS & SDD on the canonical D-42–D-48 baseline. No full SRS or SDD deliverable is recorded in this repository yet |
````

After:

````text
| Voice input everywhere (D-49) | **AUTHORIZED BY SAYED ABDO (8 Dec 2026), WITH THE PROJECT TEAM LEADER'S AGREEMENT AS REPORTED BY SAYED ABDO; NOT IMPLEMENTED** | Anything a user can type can also be spoken in Egyptian Arabic, at every level (User, Designer, Admin): Ask Data, refinements, Schema Design briefs, clarification answers and revisions, Admin direct design edits and Live Database Management change requests; same ASR and confirmed editable transcript; every check, preview, approval and confirmation unchanged. Supersedes the D-42 Q06 text-only Schema Design boundary ([docs/CHANGE_RECORD_D-49.md](docs/CHANGE_RECORD_D-49.md)) |
| Current phase | **SRS & SDD — IN PROGRESS** | Immediate priority: prepare, review and finalize the SRS & SDD on the canonical D-42–D-49 baseline. The SRS & SDD is the university's 60% milestone, but its content and diagrams cover the **whole** V3.1 project scope, not 60% of it (Sayed Abdo, 8 Dec 2026). No full SRS or SDD deliverable is recorded in this repository yet |
````

**Change 4** (`@@ -74 +75 @@`)

Before:

````text
| Q06 | Does Schema Design mode need voice? | **Resolved D-42:** text-only MVP; voice deferred; Ask Data voice/text unchanged |
````

After:

````text
| Q06 | Does Schema Design mode need voice? | **Resolved D-42, changed D-49 (8 Dec 2026):** typed and spoken input wherever a user can type, including Schema Design; Ask Data voice/text unchanged |
````

### `README.md`

**Change 1** (`@@ -16 +16 @@`)

Before:

````text
| Current phase | **SRS & SDD, in progress** on the D-42–D-48 baseline |
````

After:

````text
| Current phase | **SRS & SDD, in progress** on the D-42–D-49 baseline |
````

**Change 2** (`@@ -24 +24 @@`)

Before:

````text
- **Current phase:** SRS & SDD: prepare, review and finalize the SRS & SDD from the canonical specification through D-48 ([docs/SPECIFICATION.md](docs/SPECIFICATION.md)).
````

After:

````text
- **Current phase:** SRS & SDD: prepare, review and finalize the SRS & SDD from the canonical specification through D-49 ([docs/SPECIFICATION.md](docs/SPECIFICATION.md)).
````

**Change 3** (`@@ -126,0 +127 @@`)

Before:

````text
(none: inserted line)
````

After:

````text
| [docs/CHANGE_RECORD_D-49.md](docs/CHANGE_RECORD_D-49.md) | D-49 voice input everywhere, including Schema Design (supersedes the D-42 text-only boundary) |
````

### `docs/ARCHITECTURE.md`

**Change 1** (`@@ -3 +3 @@`)

Before:

````text
> **Repository note (updated 8 Dec 2026).** This file joins two current architecture documents from the final registration package. D-31, D-40 and D-41 are documented in the earlier change records. **D-42** freezes the text-only Schema Design MVP boundary and the proposal-only Designer as an internal team decision. **D-43** approves the technical architecture baseline. **D-44** fixes Q10.1–Q10.18 data and business rules. **D-45** and **D-46** are documented in their change records. **D-47** adds the approved policy architecture for backup/restore, versioned analytical views, conditional e-mail, evaluation privacy and held-out-gold separation. **D-48** adds the approved architecture design baseline AD-01–AD-16 (Part A). All preserve D-41 security boundaries.
````

After:

````text
> **Repository note (updated 8 Dec 2026).** This file joins two current architecture documents from the final registration package. D-31, D-40 and D-41 are documented in the earlier change records. **D-42** freezes the text-only Schema Design MVP boundary and the proposal-only Designer as an internal team decision. **D-43** approves the technical architecture baseline. **D-44** fixes Q10.1–Q10.18 data and business rules. **D-45** and **D-46** are documented in their change records. **D-47** adds the approved policy architecture for backup/restore, versioned analytical views, conditional e-mail, evaluation privacy and held-out-gold separation. **D-48** adds the approved architecture design baseline AD-01–AD-16 (Part A). **D-49** makes typed and spoken input available wherever a user can type, including Schema Design (superseding the D-42 text-only boundary). All preserve D-41 security boundaries.
````

**Change 2** (`@@ -28 +28 @@`)

Before:

````text
<!-- BEGIN AMENDED DERIVATIVE source="03_ARCHITECTURE_AND_FIGMA/ARCHITECTURE_V3_1.md" source_sha256="78b9b9d456ed6ec251c576e0afc5f8e884a82c2f0e72091a8caec2d1843d043a" derivative_sha256="c5c39bb962a2defdaf98b27a7a15f537ec4cdc3e74ecb8315a381ef8f39997e4" amendment="D-31,D-40,D-41,D-42,D-43,D-44,D-45,D-46,D-47,D-48" -->
````

After:

````text
<!-- BEGIN AMENDED DERIVATIVE source="03_ARCHITECTURE_AND_FIGMA/ARCHITECTURE_V3_1.md" source_sha256="78b9b9d456ed6ec251c576e0afc5f8e884a82c2f0e72091a8caec2d1843d043a" derivative_sha256="ef27dd40ff6f9304f8394395c216556cf64ef9576dbc11ab634701fec9666c00" amendment="D-31,D-40,D-41,D-42,D-43,D-44,D-45,D-46,D-47,D-48,D-49" -->
````

**Change 3** (`@@ -45 +45 @@`)

Before:

````text
**Schema Design:** Authorized designer -> incomplete **typed** natural-language application description -> SRR and explicit/inferred/unknown requirements -> proposed tables/columns/PK/FK/relationships + ERD -> validators -> human Admin approve/revise/reject -> versioned design artifact/registry. Schema Design voice input is deferred beyond the MVP (D-42); Ask Data voice and text remain mandatory. **Approval is not SQL DDL execution.**
````

After:

````text
**Schema Design:** Authorized designer -> incomplete **typed or spoken** natural-language application description (D-49; spoken input via the Ask Data ASR with a confirmed, editable transcript) -> SRR and explicit/inferred/unknown requirements -> proposed tables/columns/PK/FK/relationships + ERD -> validators -> human Admin approve/revise/reject -> versioned design artifact/registry. D-49 supersedes the D-42 text-only Schema Design boundary; Ask Data voice and text remain mandatory. **Approval is not SQL DDL execution.**
````

### `docs/README.md`

**Change 1** (`@@ -37,0 +38,2 @@`)

Before:

````text
(none: inserted line)
````

After:

````text
| [CHANGE_RECORD_D-49.md](CHANGE_RECORD_D-49.md) | Voice input everywhere, including Schema Design; exact before/after text, authorization, hashes and review status | Record |
| [CHANGE_PATCH_D-49.diff](CHANGE_PATCH_D-49.diff) | Complete replayable D-49 patch from `9edd50f` | Exact amendment patch |
````

**Change 2** (`@@ -53 +55 @@`)

Before:

````text
- **`BEGIN AMENDED DERIVATIVE` … `END AMENDED DERIVATIVE`**: package text changed by repository amendments. `source_sha256` is the original package hash; `derivative_sha256` is the amended block hash. D-42–D-48 changes are recorded in their decision records and exact patches.
````

After:

````text
- **`BEGIN AMENDED DERIVATIVE` … `END AMENDED DERIVATIVE`**: package text changed by repository amendments. `source_sha256` is the original package hash; `derivative_sha256` is the amended block hash. D-42–D-49 changes are recorded in their decision records and exact patches.
````

**Change 3** (`@@ -57,2 +59,2 @@`)

Before:

````text
| `docs/SPECIFICATION.md` | `02_CURRENT_SPECIFICATION/VOICE_TO_SQL_V3_1_TEAM_APPROVED_SPEC.md` | `5116f13cfe3909dcb37cb95cef0301e203ab6fbe45541292c23e6030c1c82fc6` | Amended derivative through D-48: `b708fbc590eaf08670b6898cc97030cc8a16fbcff153f2b9b52772f8f3cba73c` (after D-47: `402d34544cb3042f3d842cd61ece0b5b7cb0d255417b91ccc8a4102eea29623a`; after D-46: `b960eed93e1bc85193c80f2cd72f5cab4dbf87e8d05f71af828aa1d7268d3530`; after D-45: `399850fa83286a3e92e467caf28cd9738f3780af0a1d35f5f496fe41cba4f497`) |
| `docs/ARCHITECTURE.md` Part A | `03_ARCHITECTURE_AND_FIGMA/ARCHITECTURE_V3_1.md` | `78b9b9d456ed6ec251c576e0afc5f8e884a82c2f0e72091a8caec2d1843d043a` | Amended derivative through D-48: `c5c39bb962a2defdaf98b27a7a15f537ec4cdc3e74ecb8315a381ef8f39997e4` (after D-47: `8ff1cecf1f5a0b63d1b700c4c330bff95c33ebd248220475f6aaefd7c1845d50`; after D-46: `a4900084ad71d5dafdae0257d6421b6a8408c9bfdfb38da4c41dab5ad909d0d5`; after D-45: `d6eb4b985768567bd4864c8226941812d86748797d084d103fea5d9cb0c6d9f0`) |
````

After:

````text
| `docs/SPECIFICATION.md` | `02_CURRENT_SPECIFICATION/VOICE_TO_SQL_V3_1_TEAM_APPROVED_SPEC.md` | `5116f13cfe3909dcb37cb95cef0301e203ab6fbe45541292c23e6030c1c82fc6` | Amended derivative through D-49: `e2e514b210c8cffc5cc2e65f51a11a7429a4b9fcc72f436c7ee064238a26f5bd` (after D-48: `b708fbc590eaf08670b6898cc97030cc8a16fbcff153f2b9b52772f8f3cba73c`; after D-47: `402d34544cb3042f3d842cd61ece0b5b7cb0d255417b91ccc8a4102eea29623a`; after D-46: `b960eed93e1bc85193c80f2cd72f5cab4dbf87e8d05f71af828aa1d7268d3530`; after D-45: `399850fa83286a3e92e467caf28cd9738f3780af0a1d35f5f496fe41cba4f497`) |
| `docs/ARCHITECTURE.md` Part A | `03_ARCHITECTURE_AND_FIGMA/ARCHITECTURE_V3_1.md` | `78b9b9d456ed6ec251c576e0afc5f8e884a82c2f0e72091a8caec2d1843d043a` | Amended derivative through D-49: `ef27dd40ff6f9304f8394395c216556cf64ef9576dbc11ab634701fec9666c00` (after D-48: `c5c39bb962a2defdaf98b27a7a15f537ec4cdc3e74ecb8315a381ef8f39997e4`; after D-47: `8ff1cecf1f5a0b63d1b700c4c330bff95c33ebd248220475f6aaefd7c1845d50`; after D-46: `a4900084ad71d5dafdae0257d6421b6a8408c9bfdfb38da4c41dab5ad909d0d5`; after D-45: `d6eb4b985768567bd4864c8226941812d86748797d084d103fea5d9cb0c6d9f0`) |
````

**Change 4** (`@@ -75 +77 @@`)

Before:

````text
- **Amended derivatives against the package:** apply the recorded amendments in decision order. D-42–D-48 exact patch artifacts reproduce their respective baselines and current hashes.
````

After:

````text
- **Amended derivatives against the package:** apply the recorded amendments in decision order. D-42–D-49 exact patch artifacts reproduce their respective baselines and current hashes.
````

### `docs/SPECIFICATION.md`

**Change 1** (`@@ -6 +6,2 @@`)

Before:

````text
> - **This is an amended derivative, not a byte-identical copy.** D-48 follows D-47 and records the Project Team Leader's sixteen approved architecture decisions AD-01–AD-16 and the Zero Mandatory Paid Dependencies constraint (§17.3, cross-referenced in §14.6, §17, §22 and §27). D-47 follows D-46 and records the Project Team Leader's nine approved policy resolutions and academic-scope approval determination (§13.3 and §15.7). D-46 records Q08.1–Q08.12; D-45 records Q11.1–Q11.12, Q20.1–Q20.10 and NFR.1–NFR.7; D-44 records Q10.1–Q10.18. Earlier amendments and their provenance remain in the decision index and change records. **Derivative SHA-256:** `b708fbc590eaf08670b6898cc97030cc8a16fbcff153f2b9b52772f8f3cba73c` (after D-47: `402d34544cb3042f3d842cd61ece0b5b7cb0d255417b91ccc8a4102eea29623a`; after D-46: `b960eed93e1bc85193c80f2cd72f5cab4dbf87e8d05f71af828aa1d7268d3530`; after D-45: `399850fa83286a3e92e467caf28cd9738f3780af0a1d35f5f496fe41cba4f497`).
````

After:

````text
> - **This is an amended derivative, not a byte-identical copy.** D-49 follows D-48 and records voice input everywhere: anything a user can type can also be spoken, at every level, including Schema Design and Live Database Management requests (§4, §5, §11.1, §11.6, FR-07, §18.1, Q06), superseding the D-42 text-only Schema Design boundary. D-48 follows D-47 and records the Project Team Leader's sixteen approved architecture decisions AD-01–AD-16 and the Zero Mandatory Paid Dependencies constraint (§17.3, cross-referenced in §14.6, §17, §22 and §27). D-47 follows D-46 and records the Project Team Leader's nine approved policy resolutions and academic-scope approval determination (§13.3 and §15.7). D-46 records Q08.1–Q08.12; D-45 records Q11.1–Q11.12, Q20.1–Q20.10 and NFR.1–NFR.7; D-44 records Q10.1–Q10.18. Earlier amendments and their provenance remain in the decision index and change records. **Derivative SHA-256:** `e2e514b210c8cffc5cc2e65f51a11a7429a4b9fcc72f436c7ee064238a26f5bd` (after D-48: `b708fbc590eaf08670b6898cc97030cc8a16fbcff153f2b9b52772f8f3cba73c`; after D-47: `402d34544cb3042f3d842cd61ece0b5b7cb0d255417b91ccc8a4102eea29623a`; after D-46: `b960eed93e1bc85193c80f2cd72f5cab4dbf87e8d05f71af828aa1d7268d3530`; after D-45: `399850fa83286a3e92e467caf28cd9738f3780af0a1d35f5f496fe41cba4f497`).
> - D-49 changes an input-modality boundary only. It does not change requirement IDs (FR-07 wording only), the Abstract, v6, the D-46 research protocol (its voice experiments stay Ask Data only), or any authorization check, validation, preview, approval or confirmation, and it is not evidence of implementation.
````

**Change 2** (`@@ -14 +15 @@`)

Before:

````text
<!-- BEGIN AMENDED DERIVATIVE source="02_CURRENT_SPECIFICATION/VOICE_TO_SQL_V3_1_TEAM_APPROVED_SPEC.md" source_sha256="5116f13cfe3909dcb37cb95cef0301e203ab6fbe45541292c23e6030c1c82fc6" derivative_sha256="b708fbc590eaf08670b6898cc97030cc8a16fbcff153f2b9b52772f8f3cba73c" amendment="D-31,D-33,D-40,D-41,D-42,D-43,D-44,D-45,D-46,D-47,D-48" -->
````

After:

````text
<!-- BEGIN AMENDED DERIVATIVE source="02_CURRENT_SPECIFICATION/VOICE_TO_SQL_V3_1_TEAM_APPROVED_SPEC.md" source_sha256="5116f13cfe3909dcb37cb95cef0301e203ab6fbe45541292c23e6030c1c82fc6" derivative_sha256="e2e514b210c8cffc5cc2e65f51a11a7429a4b9fcc72f436c7ee064238a26f5bd" amendment="D-31,D-33,D-40,D-41,D-42,D-43,D-44,D-45,D-46,D-47,D-48,D-49" -->
````

**Change 3** (`@@ -138 +139 @@`)

Before:

````text
**Three authorization levels (D-40).** The hub is a **chat-style interface** (similar to ChatGPT or Claude) for every level, and each level has everything the level below has. **User** (the business analyst/manager and the department lead): chats with the hub to ask, refine and get reports in assigned workspaces, saves the results he wants, and sees his own conversations and saved reports; no Schema Design. **Designer** (the developer / database designer): everything a User has in the assigned workspaces, plus Schema Design. Under the internal team decision confirmed by the Project Team Leader (D-42), the Designer helps with requirements from a Business Owner using the existing capabilities (queries, saved reports and schema design proposals): describes applications, receives proposed designs, and creates, revises and submits proposals, including proposed additions, changes and removals of tables, columns, keys, constraints and relationships, also for the existing database. These stay design artifacts: the Designer cannot approve or publish a proposal, run any structure (DDL) or record (DML) change against the live database, or open Live Database Management. This proposal-only boundary is an internal team decision; it does not claim confirmation of the company representative's intended permissions. **Admin**: everything: all workspaces and every user's saved items, review and approval, direct editing of any schema design through the AI (§11.1), publishing, and Live Database Management of both the structure and the business records of the demo-company database (§11.6, D-41). The **operator** stays a separate human duty, not a fourth authorization level, and the controlled data loader stays the path for dataset imports (§7.3, §10.1). A **Business Owner** is a business persona who supplies requirements, not a fourth authorization level (D-41). The roles in the table keep their original rights; D-40 adds the chat history, personal saving and the Admin rights named here.
````

After:

````text
**Three authorization levels (D-40).** The hub is a **chat-style interface** (similar to ChatGPT or Claude) for every level, and each level has everything the level below has. **User** (the business analyst/manager and the department lead): chats with the hub to ask, refine and get reports in assigned workspaces, saves the results he wants, and sees his own conversations and saved reports; no Schema Design. **Designer** (the developer / database designer): everything a User has in the assigned workspaces, plus Schema Design. Under the internal team decision confirmed by the Project Team Leader (D-42), the Designer helps with requirements from a Business Owner using the existing capabilities (queries, saved reports and schema design proposals): describes applications, receives proposed designs, and creates, revises and submits proposals, including proposed additions, changes and removals of tables, columns, keys, constraints and relationships, also for the existing database. These stay design artifacts: the Designer cannot approve or publish a proposal, run any structure (DDL) or record (DML) change against the live database, or open Live Database Management. This proposal-only boundary is an internal team decision; it does not claim confirmation of the company representative's intended permissions. **Admin**: everything: all workspaces and every user's saved items, review and approval, direct editing of any schema design through the AI (§11.1), publishing, and Live Database Management of both the structure and the business records of the demo-company database (§11.6, D-41). The **operator** stays a separate human duty, not a fourth authorization level, and the controlled data loader stays the path for dataset imports (§7.3, §10.1). A **Business Owner** is a business persona who supplies requirements, not a fourth authorization level (D-41). The roles in the table keep their original rights; D-40 adds the chat history, personal saving and the Admin rights named here. **Input modality (D-49):** at every level, anything a user can type to the hub can also be spoken in Egyptian Arabic: Ask Data questions, clarification answers and refinements; Schema Design briefs, answers to clarification questions and revisions; the Admin's direct design edits; and Live Database Management change requests. Spoken input uses the same pretrained ASR as Ask Data and produces a visible, editable transcript that the user confirms before it is processed (§8.1 step 2). Voice changes only how a request is entered; every authorization check, validation, preview, approval and confirmation stays as specified.
````

**Change 4** (`@@ -181 +182 @@`)

Before:

````text
| AI-assisted schema design | New | **Typed natural-language requirements brief in the MVP** → draft tables/relations → validated preview → Admin review. Voice input is deferred beyond the MVP; this does not weaken mandatory voice and text in Ask Data | Mandatory MVP mode; text input only under D-42 |
````

After:

````text
| AI-assisted schema design | New | **Typed or spoken (Egyptian-Arabic) natural-language requirements brief** (D-49; spoken input uses the Ask Data ASR and a confirmed, editable transcript) → draft tables/relations → validated preview → Admin review | Mandatory MVP mode; voice and text under D-49 (superseding the D-42 text-only boundary) |
````

**Change 5** (`@@ -423 +424 @@`)

Before:

````text
2. Accept a high-level description typed in natural language. The MVP supports **text input only** in Schema Design; its voice input is deferred beyond the MVP (D-42). Egyptian-Arabic voice and text remain mandatory in Ask Data.
````

After:

````text
2. Accept a high-level description in natural language, **typed or spoken** (D-49). A spoken description uses the same pretrained ASR as Ask Data and produces a visible, editable transcript that the designer confirms before the SRR is extracted (§8.1 step 2). D-49 supersedes the D-42 text-only MVP boundary for Schema Design; Egyptian-Arabic voice and text remain mandatory in Ask Data.
````

**Change 6** (`@@ -426 +427 @@`)

Before:

````text
5. Ask focused clarification on high-impact uncertainties (e.g., multiple doctors per appointment? stock transfers? shared ownership?) rather than requiring a full specification up front.
````

After:

````text
5. Ask focused clarification on high-impact uncertainties (e.g., multiple doctors per appointment? stock transfers? shared ownership?) rather than requiring a full specification up front. Answers may be typed or spoken (D-49).
````

**Change 7** (`@@ -432 +433 @@`)

Before:

````text
11. **Admin direct editing (D-40).** Besides reviewing, the Admin can edit any design directly by asking the AI in the same conversation (for example, *"شيل جدول المدفوعات"*), whatever its state. The edit goes through the same proposal and step-7 checks and creates a **new version** with a diff; an approved version is never mutated in place. When an approved design changes the existing live database, the Admin applies it through Live Database Management (§11.6).
````

After:

````text
11. **Admin direct editing (D-40).** Besides reviewing, the Admin can edit any design directly by asking the AI in the same conversation, typed or spoken (D-49; for example, *"شيل جدول المدفوعات"*), whatever its state. The edit goes through the same proposal and step-7 checks and creates a **new version** with a diff; an approved version is never mutated in place. When an approved design changes the existing live database, the Admin applies it through Live Database Management (§11.6).
````

**Change 8** (`@@ -491 +492 @@`)

Before:

````text
3. **Describe the change.** The Admin describes the wanted change in Egyptian Arabic or English (for example, add a column, add a table, change a relationship, remove a column; or add a product, correct a stock quantity, delete a cancelled leave request, D-41).
````

After:

````text
3. **Describe the change.** The Admin describes the wanted change in Egyptian Arabic or English, typed or spoken (D-49; a spoken request produces an editable transcript that the Admin confirms before the AI proposal) (for example, add a column, add a table, change a relationship, remove a column; or add a product, correct a stock quantity, delete a cancelled leave request, D-41).
````

**Change 9** (`@@ -562 +563 @@`)

Before:

````text
| FR-07 | Designer can submit an incomplete natural-language app brief as typed text in the MVP; Schema Design voice input is deferred beyond the MVP (D-42). | Text-input scenario tests incl. missing requirement cases; no MVP voice-input acceptance obligation for Schema Design. |
````

After:

````text
| FR-07 | Designer can submit an incomplete natural-language app brief as typed text or Egyptian-Arabic voice; a spoken brief shows an editable transcript that the designer confirms before processing (D-49; supersedes the D-42 text-only MVP boundary). | Text- and voice-input scenario tests incl. missing requirement cases; a spoken brief is processed only after its transcript is confirmed. |
````

**Change 10** (`@@ -969,2 +970,2 @@`)

Before:

````text
3. **Schema Design:** text requirements brief (text-only input in the MVP; voice deferred under D-42), suggested entities/tables/columns/FKs, assumptions, high-impact questions, ERD preview, submit-for-review and revision diff.
4. **Admin Review:** proposal version, diff, uncertainty and missing requirements, accept/request changes/reject with reason, approval audit. Also direct editing of any design through the AI (D-40).
````

After:

````text
3. **Schema Design:** text or voice requirements brief with transcript preview/edit (D-49), suggested entities/tables/columns/FKs, assumptions, high-impact questions, ERD preview, submit-for-review and revision diff.
4. **Admin Review:** proposal version, diff, uncertainty and missing requirements, accept/request changes/reject with reason, approval audit. Also direct editing of any design through the AI, typed or spoken (D-40, D-49).
````

**Change 11** (`@@ -973 +974 @@`)

Before:

````text
7. **Manage Live Database** (Admin only, D-40, D-41): live structure, ERD and records, change request, AI proposal with before/after diff or record-level preview and SQL, checks, confirmation.
````

After:

````text
7. **Manage Live Database** (Admin only, D-40, D-41): live structure, ERD and records, typed or spoken change request with transcript preview/edit (D-49), AI proposal with before/after diff or record-level preview and SQL, checks, confirmation.
````

**Change 12** (`@@ -1089 +1090 @@`)

Before:

````text
| Q06 | Does schema-design mode require voice? | **Resolved 2 Dec 2026 (D-42):** Schema Design is text-only in the MVP; its voice input is deferred. Egyptian-Arabic voice and text remain mandatory in Ask Data. |
````

After:

````text
| Q06 | Does schema-design mode require voice? | **Resolved 2 Dec 2026 (D-42), changed 8 Dec 2026 (D-49):** D-42 made Schema Design text-only in the MVP; D-49 makes typed and spoken input available wherever a user can type, including Schema Design and Live Database Management requests. Egyptian-Arabic voice and text remain mandatory in Ask Data. |
````

**Change 13** (`@@ -1198,0 +1200 @@`)

Before:

````text
(none: inserted line)
````

After:

````text
| 2026-12-08 | **Voice input everywhere (D-49)** | Authorized by Sayed Abdo, with the agreement of the Project Team Leader (Amr Heiba) as reported by Sayed Abdo: anything a user can type can also be spoken in Egyptian Arabic at every level (User, Designer, Admin), including Schema Design briefs, clarification answers and revisions, Admin direct design edits and Live Database Management change requests; same ASR and confirmed editable transcript; supersedes the D-42 Q06 text-only Schema Design boundary. Requirement IDs preserved; FR-07 wording updated; research protocol unchanged; not implemented. |
````

### `docs/TEAM_START_HERE.md`

**Change 1** (`@@ -19 +19 @@`)

Before:

````text
| V3.1 scope and specification | Team-approved planning baseline through D-48; technology, data/business-rule, security, non-functional, research-evaluation, detailed policy and architecture-design decisions are approved but not implemented, generated, collected, run or measured |
````

After:

````text
| V3.1 scope and specification | Team-approved planning baseline through D-49; technology, data/business-rule, security, non-functional, research-evaluation, detailed policy and architecture-design decisions are approved but not implemented, generated, collected, run or measured |
````

## 5. Files and hashes

| File | Baseline SHA-256 (`9edd50f`) | D-49 SHA-256 |
|---|---|---|
| `AGENTS.md` | `752febce5b472010d93ef5408475f2d6a7d80b90df41ed263bbbf085c440b76a` | `f6821dc892cd23b93141f65bfbb827dcea162dd0396c56eae75f83244c0636b6` |
| `PROJECT_EVOLUTION.md` | `b4a8443536c82d5f30a60b72fdccd02ae77d59d6236bc95f3ce7802f115c3158` | `87e42e11e7dc9542e91d0775a2efda69f7895410bc2465448040b7ae3b90ef4f` |
| `PROJECT_STATUS.md` | `03ba337aad440ed9231e96250b86fa7e2d65ee44f9c9f694df3a180a7a5231a1` | `1eba01dce212d9a8c1b3942061ccb563666a2a0f96642f1262969f9cfbc2b709` |
| `README.md` | `515a2dd7df858267dcdef983e1d5e3cd53c00e015a7c6140cfa022926904c528` | `e2bf06f2197f80281019ff728b7d3660ad35298738199faf7f199bb03c08e9c1` |
| `docs/ARCHITECTURE.md` | `cfdd7584b5cb1859975593af8b8610d11f038a4db283d23d909e0b6bcda889bf` | `64c44a226a4d0a2bf21c6d377c49bf4de41ed7522a9e351141ec86f578cb068d` |
| `docs/README.md` | `531dcc3c8799fcadd4a1ed617e457daa1c69ebd7a7fb3c485ff316da9a59913b` | `582e3b808a545918e534515c91007552eb8034c00daf7075f28ffd00d450e758` |
| `docs/SPECIFICATION.md` | `07783bf30f1c7a9b4083bdec9f9c498f295bbbbc4a456161d82d2d91429f1554` | `36c86d739a750b076d7100150568c1d78faaebc7591ce84a6da2db0ebcc853aa` |
| `docs/TEAM_START_HERE.md` | `c10bb97b7f1e30ac55581fa8edf001665eee4b1133586a36b03fe6cae55231e1` | `47300e8b8f435b2809fe56a2abbaa6e567986e1ff241fcf654b1cfd311817a2a` |

**Excluded from the file-hash table (self-reference):** this change record and `CHANGE_PATCH_D-49.diff`; their integrity is established by the replay check.

Marked-block hashes (content between the markers, markers excluded, as in [README.md](README.md#provenance)):

| Block | After D-48 (`9edd50f`) | After D-49 |
|---|---|---|
| SPECIFICATION | `b708fbc590eaf08670b6898cc97030cc8a16fbcff153f2b9b52772f8f3cba73c` | `e2e514b210c8cffc5cc2e65f51a11a7429a4b9fcc72f436c7ee064238a26f5bd` |
| ARCHITECTURE Part A | `c5c39bb962a2defdaf98b27a7a15f537ec4cdc3e74ecb8315a381ef8f39997e4` | `ef27dd40ff6f9304f8394395c216556cf64ef9576dbc11ab634701fec9666c00` |
| ARCHITECTURE Part B | `390658ff433a62595f03fcbfa637af9d3459eb99c5fd04ef47649a737fbc3dae` | unchanged |
| DATASET_STRATEGY, EVALUATION_PLAN Part B, REGISTRATION_FORM_FIELDS | as after D-48 | unchanged |

## 6. Reproducibility

`CHANGE_PATCH_D-49.diff` is the complete zero-context amendment from baseline `9edd50f`, including this record and excluding itself. Apply it to a clean baseline with `git apply --unidiff-zero docs/CHANGE_PATCH_D-49.diff`; the replay result is reported in the pull request.

## 7. Git, authorization and review status

| Step | Status as recorded in this file | Evidence |
|---|---|---|
| Decision content | Authorized by Sayed Abdo on 8 Dec 2026; Project Team Leader agreement as reported by Sayed Abdo | AI session |
| Feature branch, commit, push, pull request | Requested by Sayed Abdo in the same session. This file cannot record its own commit hash, the push or the pull-request URL | The pull request itself |
| Independent human review | **Not performed** | Required by [CONTRIBUTING.md](../CONTRIBUTING.md) |
| Merge | **Not merged.** An AI agent never approves or merges | — |

## 8. Follow-ups outside this repository change

- The shared technical document (Chapter 3, §3.2.3 FR-07) still says typed text only and must be updated to match.
- The Chapter 3 use case diagram is updated separately to show voice input for every typed entry point.
