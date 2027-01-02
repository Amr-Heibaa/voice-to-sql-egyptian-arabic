# Documentation Index — ClearQuery: Ambiguity-Aware Voice-to-SQL in Egyptian Arabic (V3.1)

There is exactly **one canonical document per topic**. Each embeds approved text from the final registration package in a marked block, so its origin can be checked mechanically.

| Document | Topic | Block type |
|---|---|---|
| [SPECIFICATION.md](SPECIFICATION.md) | Full V3.1 specification: scope, modules M1–M12, processing order, SQL safety, Schema Design, hub, requirements, data, evaluation, technical baseline, security/Live Database Management/NFR baseline (§13.2), D-47 policy resolutions (§13.3), research evaluation protocol (§15.6), D-47 research policies (§15.7), D-48 architecture design baseline and Zero Mandatory Paid Dependencies (§17.3), risks, decisions. **Source of truth** | Amended derivative through D-48 |
| [ARCHITECTURE.md](ARCHITECTURE.md) | v6 overview; three-workspace architecture and demonstration contract; approved technical architecture; RBAC; security and operations architecture; research evaluation architecture; D-47 detailed policy architecture; D-48 architecture design baseline; read-only / Admin governance contract (R1–R8, tests 1–33) | Part A and Part B through D-53 |
| [Database design v0.8](database/README.md) | CQP-36 physical ERD, SQL model, roles, document store, dictionaries, class mapping and catalog changes | Proposed. [D-55](CHANGE_RECORD_D-55.md) |
| [DATASET_STRATEGY.md](DATASET_STRATEGY.md) | Synthetic company design, approved Q10 business rules, benchmark composition, D-47 Inventory/HR allocations and speaker separation, recordings, annotation, schema briefs, public references (DS-1–DS-8, DS-11–DS-14) | Amended derivative (D-31,D-44,D-46,D-47,D-53) |
| [EVALUATION_PLAN.md](EVALUATION_PLAN.md) | Part A: evaluation at a glance, approved tooling, D-45 research boundaries (A.6), D-46 protocol summary (A.7) and D-47 research privacy and held-out governance (A.8). Part B: translation pipeline, P2/P4 fairness, leakage, error separation with D-47 root-cause classification. Normative definitions stay in SPECIFICATION.md §15, DATASET_STRATEGY.md §6–§8 and RESEARCH_EVALUATION_PROTOCOL.md | Part B amended derivative (D-42,D-44,D-47) |
| [REGISTRATION_FORM_FIELDS.md](REGISTRATION_FORM_FIELDS.md) | Final text of the six MIU registration-form fields (form submitted on 25 Oct 2026, owner-confirmed; the block keeps its dated pre-submission wording) | Amended derivative (D-31 outside the boxes; D-33 header line and Field 1 title); Field 2–6 boxes byte-identical |
| [CHANGE_RECORD_D-31.md](CHANGE_RECORD_D-31.md) | Every D-31 correction with reason and exact before/after text | Record |
| [CHANGE_RECORD_D-32.md](CHANGE_RECORD_D-32.md) | Private GitHub repository creation (no content change) | Record |
| [CHANGE_RECORD_D-33.md](CHANGE_RECORD_D-33.md) | TA-approved official title update (D-33), exact before/after text | Record |
| [CHANGE_RECORD_D-34.md](CHANGE_RECORD_D-34.md) | GitHub collaborator status (D-34; no content change) | Record |
| [CHANGE_RECORD_D-35.md](CHANGE_RECORD_D-35.md) | Branch protection on `main` and team workflow (D-35; no content change) | Record |
| [CHANGE_RECORD_D-36.md](CHANGE_RECORD_D-36.md) | Repository visibility changed from private to public (D-36; no content change) | Record |
| [CHANGE_RECORD_D-37.md](CHANGE_RECORD_D-37.md) | Registration-form submission confirmed; proposal Sprint 0 planning (D-37; no scope or design change) | Record |
| [TEAM_START_HERE.md](TEAM_START_HERE.md) | Team onboarding: reading order, where each member starts, task loop, public vs private, rules for using AI tools | Onboarding (D-38, D-39) |
| [SPRINT_0.md](SPRINT_0.md) | Sprint 0 index (Proposal phase, completed; kept as history): three deliverables, milestones, Jira `CQP` task map, owners, dependencies, gates | Planning (D-38, D-39) |
| [CHANGE_RECORD_D-38.md](CHANGE_RECORD_D-38.md) | Repository aligned with Jira `CQP` Sprint 0 and the Proposal Discussion deliverables (D-38; supersedes the D-37 plan for current coordination; no scope or design change) | Record |
| [CHANGE_RECORD_D-39.md](CHANGE_RECORD_D-39.md) | Jira `CQP` tasks aligned with the university template; AI prompts removed from Jira; repository guides aligned (D-39; no scope or design change) | Record |
| [CHANGE_RECORD_D-41.md](CHANGE_RECORD_D-41.md) | Admin Live Database Management of structure and records, Designer role clarification and personal report saving; exact before/after text (D-41); Proposal-phase completion and SRS & SDD phase (status only) | Record |
| [CHANGE_RECORD_D-42.md](CHANGE_RECORD_D-42.md) | Scope freeze resolving Q06, Q07, Q14, Q18 and Q19; exact canonical changes | Record |
| [CHANGE_RECORD_D-43.md](CHANGE_RECORD_D-43.md) | Approved technology selections Q09.1–Q09.13 and Q17; exact canonical changes | Record |
| [CHANGE_PATCH_D-42.diff](CHANGE_PATCH_D-42.diff) | Complete replayable canonical patch from D-41/base to D-42 | Exact amendment patch |
| [CHANGE_PATCH_D-43.diff](CHANGE_PATCH_D-43.diff) | Complete replayable canonical patch from D-42 to D-43 | Exact amendment patch |
| [CHANGE_RECORD_D-44.md](CHANGE_RECORD_D-44.md) | Approved Q10.1–Q10.18 data and business rules; traceability and SRS/SDD impact | Record |
| [CHANGE_PATCH_D-44.diff](CHANGE_PATCH_D-44.diff) | Complete replayable D-44 patch from the D-42/D-43 baseline | Exact amendment patch |
| [CHANGE_RECORD_D-45.md](CHANGE_RECORD_D-45.md) | Approved Q11.1–Q11.12, Q20.1–Q20.10 and NFR.1–NFR.7; provenance, cross-decision review, pending specifications and SRS/SDD impact | Record |
| [CHANGE_PATCH_D-45.diff](CHANGE_PATCH_D-45.diff) | Complete replayable D-45 patch from the D-44 baseline | Exact amendment patch |
| [CHANGE_RECORD_D-46.md](CHANGE_RECORD_D-46.md) | Approved Q08.1–Q08.12 research evaluation protocol; provenance, Team Leader clarifications, cross-decision review, pending specifications and SRS/SDD impact | Record |
| [CHANGE_PATCH_D-46.diff](CHANGE_PATCH_D-46.diff) | Complete replayable D-46 patch from the D-45 merge baseline | Exact amendment patch |
| [CHANGE_RECORD_D-47.md](CHANGE_RECORD_D-47.md) | Nine detailed policy decisions, Q12 academic-scope provenance, traceability, limitations and review status | Record |
| [CHANGE_PATCH_D-47.diff](CHANGE_PATCH_D-47.diff) | Complete replayable D-47 patch from `df3c9ea` | Exact amendment patch |
| [CHANGE_RECORD_D-48.md](CHANGE_RECORD_D-48.md) | AD-01–AD-16 architecture design baseline and Zero Mandatory Paid Dependencies (CQP-37): traceability, conflicts and disposition, open contracts P-01–P-10, team handoff and review status | Record |
| [CHANGE_PATCH_D-48.diff](CHANGE_PATCH_D-48.diff) | Complete replayable D-48 patch from `69e1a79` | Exact amendment patch |
| [CHANGE_RECORD_D-49.md](CHANGE_RECORD_D-49.md) | Voice input everywhere, including Schema Design; exact before/after text, authorization, hashes and review status | Record |
| [CHANGE_PATCH_D-49.diff](CHANGE_PATCH_D-49.diff) | Complete replayable D-49 patch from `9edd50f` | Exact amendment patch |
| [architecture/README.md](architecture/README.md) | Detailed architecture design package (D-50): component catalogue, interface and API drafts, edge catalogue, lifecycles, security policy, traceability, QA evidence and editable diagrams | Design package (not implemented) |
| [CHANGE_RECORD_D-50.md](CHANGE_RECORD_D-50.md) | Detailed architecture, communication interfaces and security design (CI/IC/SB); exact text, authorization, hashes and review status | Record |
| [CHANGE_PATCH_D-50.diff](CHANGE_PATCH_D-50.diff) | Complete replayable D-50 patch from `90fa13a` (binary-safe) | Exact amendment patch |
| [CHANGE_RECORD_D-52.md](CHANGE_RECORD_D-52.md) | Architecture designation refinement (terminology only); exact text, authorization, hashes and review status | Record |
| [CHANGE_PATCH_D-52.diff](CHANGE_PATCH_D-52.diff) | Complete replayable D-52 patch from `b9957df` (binary-safe) | Exact amendment patch |
| [CHANGE_RECORD_D-53.md](CHANGE_RECORD_D-53.md) | Java backend and the 60% implementation decisions: technology status, layer rules, evaluation reuse, minimum data loader, Figure 4.1 v1.4.0, database effect and open points | Record |
| [CHANGE_RECORD_D-54.md](CHANGE_RECORD_D-54.md) | Correction of one sentence in SPECIFICATION.md section 17.3 to match D-49 | Record |
| [RESEARCH_EVALUATION_PROTOCOL.md](RESEARCH_EVALUATION_PROTOCOL.md) | Research evaluation protocol refined by D-47: benchmark, experiments, metrics and D-47 SSER root-cause classification, statistical analysis plan outline, proposed targets, annotation, ethics and participant-transcript privacy, reproducibility, held-out access separation, freeze governance, threats to validity, research traceability and planned verification RV-01–RV-19 (nothing collected or run) | Planning (D-46,D-47) |
| [SECURITY_AND_NFR_VERIFICATION.md](SECURITY_AND_NFR_VERIFICATION.md) | Initial threat register, security verification matrix, NFR verification plan, release gates, D-45 traceability, D-47 verification D47-V01–V18 and D-48 architecture verification D48-V01–V15 (all planned, not executed) | Planning (D-45,D-47,D-48) |
| [proposal/README.md](proposal/README.md) | Deliverable 1, Proposal Document: requirements, RQs, document workflow, SLR protocol draft, templates (the D-37 `SPRINT_0_PLAN.md` inside is superseded history) | Planning (D-37, D-38, D-39) |
| [presentation/README.md](presentation/README.md) | Deliverable 2, Presentation: 15 prescribed slides, owners, review checklist | Planning (D-38) |
| [poc/POC_KICKOFF.md](poc/POC_KICKOFF.md), [poc/INTERFACE_CONTRACT_DRAFT.md](poc/INTERFACE_CONTRACT_DRAFT.md) | Deliverable 3, Proof of Concept: proposed scope, scenarios, owners, draft interface contract. **The 10% PoC was submitted for the Proposal Discussion (Project Team Leader, 1 Dec 2026); its code is not in this repository. The full system is not implemented, and the draft interface contract was not formally approved** | Planning (D-38) |
| [diagrams/README.md](diagrams/README.md), [diagrams/SEQUENCE_DIAGRAM_GUIDE.md](diagrams/SEQUENCE_DIAGRAM_GUIDE.md) | SRS & SDD diagrams: the system use case diagram (draw.io source and PNG), the class diagram (CQP-35, [diagrams/class/](diagrams/class/README.md)) and starting notes for the sequence diagrams | Use case: working artifact (team review pending) · Class diagram: approved design baseline (Project Team Leader, 15 Dec 2026), not implemented |

**If two documents ever disagree,** SPECIFICATION.md wins for scope and design, [PROJECT_STATUS.md](../PROJECT_STATUS.md) wins for current status, and the conflict must be reported (AGENTS.md §1).

## Provenance

Source package: `MIU_VoiceToSQL_V3_1_FINAL_REGISTRATION_READY_2026-10-23.zip` (ZIP SHA-256 `dafe169e233a582745023331264e92fe20010cff2a7ab3bcbfea2a0c3b4f027b`; internal manifest SHA-256 `a5976cd1e639a2cff3a1e1a45c3e9208b275a411485bf2c0da9cb65d9d858684`; 33/33 files verified on 23 Oct 2026). Package paths are relative to its root folder `MIU_VoiceToSQL_V3_1_Team_Scope_Freeze_2026-10-22/`. **The package was not modified.**

### Block types

- **`BEGIN VERBATIM` … `END VERBATIM`**: byte-identical to the package source; `sha256` is the source hash.
- **`BEGIN AMENDED DERIVATIVE` … `END AMENDED DERIVATIVE`**: package text changed by repository amendments. `source_sha256` is the original package hash; `derivative_sha256` is the amended block hash. D-42–D-52 changes are recorded in their decision records and exact patches; D-53 changes are in its decision record and in the diff of its pull request.

| Repository location | Package source | Original source SHA-256 | Block type and SHA-256 in this repository |
|---|---|---|---|
| `docs/SPECIFICATION.md` | `02_CURRENT_SPECIFICATION/VOICE_TO_SQL_V3_1_TEAM_APPROVED_SPEC.md` | `5116f13cfe3909dcb37cb95cef0301e203ab6fbe45541292c23e6030c1c82fc6` | Amended derivative through D-54: `4ca717d06fd69773f9a534287b9300993ae163f6b6f329bbdb5798ec34c35fe7` (after D-53: `0056c7dc760cc72712d547344113eff2dd5487a6145b0ca45b71a32d46945f32`; after D-52: `685422ea03f81b9f9c0b84014d2fbfabe6f6b7ce1b97e81234e9df6e79aafc43`; after D-50: `4300bc479e88a97e5cfc27c49ca69ed5f80c7765a6da0b277af69735d654b9b5`; after D-49: `e2e514b210c8cffc5cc2e65f51a11a7429a4b9fcc72f436c7ee064238a26f5bd`; after D-48: `b708fbc590eaf08670b6898cc97030cc8a16fbcff153f2b9b52772f8f3cba73c`; after D-47: `402d34544cb3042f3d842cd61ece0b5b7cb0d255417b91ccc8a4102eea29623a`; after D-46: `b960eed93e1bc85193c80f2cd72f5cab4dbf87e8d05f71af828aa1d7268d3530`; after D-45: `399850fa83286a3e92e467caf28cd9738f3780af0a1d35f5f496fe41cba4f497`) |
| `docs/ARCHITECTURE.md` Part A | `03_ARCHITECTURE_AND_FIGMA/ARCHITECTURE_V3_1.md` | `78b9b9d456ed6ec251c576e0afc5f8e884a82c2f0e72091a8caec2d1843d043a` | Amended derivative through D-53: `4624699d530ca7d763f014ecfad6a244cf732545adb14fbc40beaed4557d216d` (after D-52: `11202a6a66067c17558d9d90b6ee1b8fb661db0664a62b9d944296ced10dc3bd`; after D-50: `11792e4d225d81ef7a22619e0c38e198ce21d17da2a4b1fb4be36155ca8a90b2`; after D-49: `ef27dd40ff6f9304f8394395c216556cf64ef9576dbc11ab634701fec9666c00`; after D-48: `c5c39bb962a2defdaf98b27a7a15f537ec4cdc3e74ecb8315a381ef8f39997e4`; after D-47: `8ff1cecf1f5a0b63d1b700c4c330bff95c33ebd248220475f6aaefd7c1845d50`; after D-46: `a4900084ad71d5dafdae0257d6421b6a8408c9bfdfb38da4c41dab5ad909d0d5`; after D-45: `d6eb4b985768567bd4864c8226941812d86748797d084d103fea5d9cb0c6d9f0`) |
| `docs/ARCHITECTURE.md` Part B | `03_ARCHITECTURE_AND_FIGMA/READ_ONLY_AND_ADMIN_GOVERNANCE_CONTRACT.md` | `ce1384180d0a180ed15a03266356ad7c1bb80774ef5cf385ac2841ff7d15a0ba` | Amended derivative through D-53: `dca49c63ddd3400a5b25dfb40d592f0a6fa4a545b32836703fc930546cbcf5a0` (after D-47: `390658ff433a62595f03fcbfa637af9d3459eb99c5fd04ef47649a737fbc3dae`; after D-45: `57e64b8987413cafda255a08f26603b711c9ed8e7845636fc6a905dbf3ece430`; after D-43: `c1e6b4515e8e62b27c95b07aa75e93711d6e7b96582f3a8611b1463a15347722`) |
| `docs/DATASET_STRATEGY.md` | `06_RESEARCH_AND_DATA/V3_1_PROPOSED_DATASET_STRATEGY.md` (+ invariants 1–7 quoted unchanged from `06_RESEARCH_AND_DATA/V3_1_DATASET_DEEP_RESEARCH.md` §3.2, original SHA-256 `2a4d675acd55a8a5189279152f7f5e47bf7bdac1851c3ca7438d755b7001abec`) | `724ac0b92b82ec1ddcfbe93bf596683e6c1481e7104e151112ac3150a62adf05` | Amended derivative through D-53: `dccdb7baf3d2e1ada75bc9a0384f4013cc13f4daaf4e5129258ed774ce1b42ec` (after D-47: `0fc73feba43439b509fd24b392fd99c0ba5240b546aafece7627f7be4eb0ce78`; after D-46: `281a769b2b167188a1d813b26c5e24f403921ce31f22df28c1ddf64c16e99ca5`; after D-44: `29c0fb80c1db0014a1a7f12d48775f75d500a688e2cc2d481e69441c5b521d5a`; after D-31: `a29aa0926496f2823682cf4b2498c70a3505fae270f51dbfc6b3b229af9d8038`) |
| `docs/EVALUATION_PLAN.md` Part B | `06_RESEARCH_AND_DATA/V3_1_EVALUATION_NOTES_TRANSLATION_PIPELINE.md` | `08cf6917d1331227b2c21cec34dffe90f436f05fd8297c18901c0520a4621b9c` | Amended derivative through D-47: `87a038879b8c460077873a10da20168b5bb683851cb9447f49247100b735629d` (after D-44: `86804ecddf767cc56c597e8293c38e8709fc7efa374c0ce72250ed188a66f988`; after D-42: `eb672829799525fa42ddfd57c162e325030e02870c04b8420768660693884634`) |
| `docs/EVALUATION_PLAN.md` Part A | — | — | Written for this repository; summary only, no new decisions |
| `docs/REGISTRATION_FORM_FIELDS.md` | `FINAL_FORM_COPY_PASTE.md` (final export folder; generated unchanged from the package form draft) | `157d641e856a4602f2f717f306865c1eb8fef2fb773f6a7fe9a362c20a36f804` | Amended derivative (D-31: two lines outside the field boxes; D-33: header line and Field 1 title): `9a5eb9b44459c1330baff9b3a3eb698f263f7d2e03a9a56148f06f9edb28233f` (after D-31 only: `ec89264912b95773804fb366c83ef207db33b50fb5e59826f3fc8aa91e379a61`). **Field boxes 2–6 byte-identical**; Field 1 = TA-approved title (D-33) |
| `README.md` Abstract | Form Field 2 | `00a3a29930ee0382c511fd59cb7df89b76ecb5e13dabe75386546ed9ab80bba0` (text without its final newline; same value as changelog D-26) | **Verbatim** |
| `assets/System-Overview-3840x2160-v6.png` | `03_ARCHITECTURE_AND_FIGMA/System-Overview-3840x2160-v6.png` | `62d3743e297e5eba7c0ea0e062643c7f756291777911942b73e1e2bddd280653` | **Byte-identical** copy (3840 × 2160 PNG, 688,043 bytes) |

### How to verify

- **Any block:** extract the lines strictly between its `BEGIN` and `END` markers and hash them. A `VERBATIM` block must equal its `sha256`; an `AMENDED DERIVATIVE` block must equal its `derivative_sha256`. Example (Git Bash):

  ```bash
  sed -n '/^<!-- BEGIN AMENDED DERIVATIVE source="02_CURRENT/,/^<!-- END AMENDED DERIVATIVE/p' docs/SPECIFICATION.md | sed '1d;$d' | sha256sum
  ```

- **Amended derivatives against the package:** apply the recorded amendments in decision order. D-42–D-52 exact patch artifacts reproduce their respective baselines and hashes; D-53 is reproduced by the diff of its pull request.
- `.gitattributes` forces LF line endings so these hashes survive checkout on Windows.

## Package path map

After D-31, every package path inside the canonical documents is either re-pointed to a repository file or explicitly labelled as part of the registration package and not included in this repository. Summary:

| Package path | In this repository |
|---|---|
| `02_CURRENT_SPECIFICATION/VOICE_TO_SQL_V3_1_TEAM_APPROVED_SPEC.md` | [docs/SPECIFICATION.md](SPECIFICATION.md) |
| `03_ARCHITECTURE_AND_FIGMA/ARCHITECTURE_V3_1.md` | [docs/ARCHITECTURE.md](ARCHITECTURE.md), Part A |
| `03_ARCHITECTURE_AND_FIGMA/READ_ONLY_AND_ADMIN_GOVERNANCE_CONTRACT.md` | [docs/ARCHITECTURE.md](ARCHITECTURE.md), Part B |
| `03_ARCHITECTURE_AND_FIGMA/System-Overview-3840x2160-v6.png` | [assets/System-Overview-3840x2160-v6.png](../assets/System-Overview-3840x2160-v6.png) |
| `06_RESEARCH_AND_DATA/V3_1_PROPOSED_DATASET_STRATEGY.md` | [docs/DATASET_STRATEGY.md](DATASET_STRATEGY.md) |
| `06_RESEARCH_AND_DATA/V3_1_EVALUATION_NOTES_TRANSLATION_PIPELINE.md` | [docs/EVALUATION_PLAN.md](EVALUATION_PLAN.md), Part B |
| `04_FORM_PREPARATION_NOT_SUBMITTED/` (form draft, checklist, readiness report) | Final field text in [docs/REGISTRATION_FORM_FIELDS.md](REGISTRATION_FORM_FIELDS.md); live status in [PROJECT_STATUS.md](../PROJECT_STATUS.md) |
| `02_CURRENT_SPECIFICATION/V3_TO_V3_1_DECISION_CHANGELOG.md` | Condensed in [PROJECT_EVOLUTION.md](../PROJECT_EVOLUTION.md#5-decision-index) |
| `00_START_HERE/` (README_FIRST, manifest, verification report) | Replaced by the root [README.md](../README.md), this provenance section and [PROJECT_STATUS.md](../PROJECT_STATUS.md) |
| `05_TEAM_AI_ONBOARDING/` | Replaced by [AGENTS.md](../AGENTS.md) and [CLAUDE.md](../CLAUDE.md) |
| `07_DELIVERY_PLAN/IMPLEMENTATION_ROADMAP.md` | Covered by SPECIFICATION.md §20; next steps in PROJECT_STATUS.md |
| `06_RESEARCH_AND_DATA/` research records (verification log, deep research, shortlist, provenance plan, novelty guardrails) | **Not included** (registration package only). The conclusions the project relies on are in SPECIFICATION.md §14.5, §16 and §24 and DATASET_STRATEGY.md §11; the ledger invariants are inlined in DATASET_STRATEGY.md §4.3 |
| `03_ARCHITECTURE_AND_FIGMA/` Figma Make prompt, adaptation notes, style-reference image | **Not included** (historical inputs to v6; the reference image depicts a different project) |
| `01_READ_ONLY_V2_BASELINE/`, `01B_READ_ONLY_V3_DRAFT_BASELINE/` | **Not included** (historical archives; summarized in [PROJECT_EVOLUTION.md](../PROJECT_EVOLUTION.md)) |
| Independent Text-to-SQL research folder and team dataset review (local research records) | **Not included**; outside both the package and this repository |
