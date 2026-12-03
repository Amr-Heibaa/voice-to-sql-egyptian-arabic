# Change Record D-46 — Research Evaluation Protocol

| Item | Value |
|---|---|
| Decision ID | D-46 (next free ID after D-45, confirmed in `AGENTS.md` §5 and `PROJECT_EVOLUTION.md` of the baseline) |
| Date | 3 December 2026 |
| Authorized by | Project Team Leader: Q08.1–Q08.12, option C each, as stated in the D-46 request. Four clarifications (§2) were answered in the drafting session by the user who submitted the request; the reviewer should confirm they are recorded as the Team Leader intended |
| Parent decision | Q08 (evaluation counts; research thresholds, sample sizes, ethics, protocols and statistics left open by D-45 NFR.7) |
| Approval status | Team Leader-approved **research design, planning counts and proposed targets**. **Not** collected, generated, annotated, recruited, ethics-reviewed or ethics-approved, implemented, executed, measured, statistically analysed, supervisor-approved or committee-approved (Q12 stays open) |
| Baseline | `main` at `bcfce26c77272fa74066443b0892a0a6151cc298` (merge of PR #11, D-45, 3 Dec 2026 01:04 UTC) |
| Dependencies | D-41–D-45 are all on `main` at the baseline (PR #7, #8, #10, #11 merged). No dependency on an unmerged amendment. No other open pull request at drafting time |
| Exact replay | [CHANGE_PATCH_D-46.diff](CHANGE_PATCH_D-46.diff) |

## 1. Decision mapping and coverage

Normative text: [SPECIFICATION.md §15.6](SPECIFICATION.md). Detail, traceability and planned verification (RV = research verification): [RESEARCH_EVALUATION_PROTOCOL.md](RESEARCH_EVALUATION_PROTOCOL.md) (RP). All verification is **planned, not executed**.

| ID | Option | Approved decision (summary) | Document locations | Verification | Remaining specification |
|---|---|---|---|---|---|
| Q08.1 | C | Stratified benchmark, independently verified ground truth, Dev/Val/Held-out split by semantic intent family, case record fields, both-snapshot gold verification | SPEC §15.6, §14.2; RP §2.1–§2.3; DATA §7.1, §7.5; ARCH Part A research section | RV-01, RV-03, RV-04 | Intent-family allocation; actual assets |
| Q08.2 | C | 520 text cases (99/99/322), 192 held-out recordings of 96 cases, 60 schema briefs | SPEC §15.6, §14.2–§14.4, §15.4; RP §2.4, §2.7–§2.9; DATA §5.4, §6.2, §7.5, §8.1, DS-13; EVAL A.2 | RV-01, RV-12 | Security development count; development voice counts; voice case selection rule |
| Q08.3 | C | Held-out 179/90/28; taxonomy; complexity 40/35/25 %; five-category security set; non-representative, exploratory subgroups | SPEC §15.6; RP §2.5–§2.6; DATA §7.1 | RV-01, RV-18 | Inventory/HR Dev/Val distributions; rounding |
| Q08.4 | C | Mandatory paired P2 vs P4, optional P3, controlled variables, experiment matrix, joint-contribution claim, mandatory controls | SPEC §15.6; RP §1, §3; ARCH Part A research section; EVAL A.7 | RV-06, RV-07, RV-10, RV-18 | Final LLM and version; schedule |
| Q08.5 | C | SSER primary; core and component metrics; scoring controls | SPEC §15.6, §15.2 note; RP §4; EVAL A.4 | RV-08, RV-09, RV-11 | SSER rubric; zero-denominator rule; alternative-output handling |
| Q08.6 | C | Confirmatory two-sided test on 225 Sales text cases; McNemar, cluster-aware, bootstrap, Holm; pilot power analysis; SAP frozen first | SPEC §15.6; RP §5; EVAL A.4 | RV-10, RV-12 | Exact dependency-aware methods; Holm families; power estimate |
| Q08.7 | C | Proposed success criteria and absolute, voice, translation targets; acceptance governance | SPEC §15.6, §13.2 note, §15.2 note; RP §6 | RV-19 | Pilot-validated final thresholds |
| Q08.8 | C | S0/S1/S2 on 36 briefs (108 pre-review outputs); proposed targets; weighted rubric | SPEC §15.6, §14.4, §15.3 note; RP §7; DATA §8.1 | RV-15, RV-18 | S2 clarification-answer protocol; detailed rubric |
| Q08.9 | C | Double annotation, independent adjudication, rotated roles, agreement targets and controls | SPEC §15.6; RP §8 | RV-03, RV-15 | ICC variant; agreement calculation; missing labels |
| Q08.10 | C | ≥ 10 speakers, recording format, consent content, proposed retention, ethics controls | SPEC §15.6; RP §9; DATA §6.2; ARCH Part A research section | RV-13, RV-14 | Ethics determination; recruitment and consent evidence; withdrawal and deletion procedures |
| Q08.11 | C | Versioned assets, CLI runner, manifest fields, tooling, execution policy, artifact controls, reproducibility levels | SPEC §15.6; RP §10; ARCH Part A research section; EVAL A.3 | RV-04, RV-11, RV-16, RV-17 | Manifest schema; storage and access control; hardware |
| Q08.12 | C | Lifecycle, freeze checklist, 360 additional stability executions, access and change control, ten deliverables | SPEC §15.6; RP §11; ARCH Part A research section | RV-02, RV-17, RV-19 | Rerun rules; stability subset rule; schedule |

**Coverage:** 12/12.

## 2. Team Leader clarifications recorded with D-46

The request asked for substantive gaps to be resolved by the Team Leader rather than silently. Four were asked in the drafting session on 3 Dec 2026:

| # | Question | Answer recorded |
|---|---|---|
| A | D-46 depends on D-45; which baseline? | D-45 had been merged (PR #11); verified on `origin/main` (`bcfce26`). D-46 is based on `main` |
| B | Q08.3 fixes the held-out Sales mix (135/68/22); DS-7 fixed 180/110/85 for all 375; keeping DS-7 would force Dev+Val to 45/42/63 | Use the same ≈ 60/30/10 % in Development and Validation (≈ 45/22/8 each; 375 ≈ 225/112/38); DS-7 distribution superseded |
| C | Q08.2 makes all 192 recordings held-out; DS-6 had 4 development + 8 test speakers inside the 192 | Development/validation recordings are additional, from separate development speakers (counts pending); speaker-disjointness kept; DS-6 4 + 8, 40 × 3 and paraphrase design superseded for the core plan |
| D | Is the primary run one of the three stability repetitions? | No: all 360 stability executions are additional; no double counting |

## 3. Previous decisions affected

| Decision | Effect |
|---|---|
| DS-6 | Count (192) kept; allocation superseded (all held-out; 96 cases × 2 speakers; development recordings additional); speaker-disjointness, consent-first and ASR-on-development-only kept |
| DS-7 | 400 = 375 semantic + 25 security kept; ≈ 25/75 % split, 180/110/85 distribution and 10/10/5 security composition superseded; metric definitions kept as secondary |
| DS-8 | 30–60 briefs fixed at 60 (12/12/36); degradation protocol and blind review kept |
| DS-11 | Unchanged (English references evaluation-only; matched cached translation) |
| D-42 | Unchanged: P3 optional, P2 vs P4 mandatory |
| D-43 | Unchanged selections; evaluation tooling extended by SciPy and Matplotlib (Q08.11); final evaluation LLM still open |
| D-44 | Unchanged: Nile Mart, reference date 2026-06-30, Primary seed 42 and Robustness seed 2026 snapshots, rounding |
| D-45 | Unchanged: NFR.7 safety criteria and release gates; Q11.11/NFR.3 no provider switching; Q11.12 voice deletion; Q20.9 isolation. Release gate 4 is read as "frozen research evaluation executed and reported", consistent with NFR.7's separation of research hypotheses from software acceptance |
| Q08 | Resolved at research-design level; assets, evidence and pending specifications open |

## 4. Canonical synchronization (files and purpose)

- `docs/SPECIFICATION.md` (amended block): new §15.6 normative Q08.1–Q08.12 table and pending list; D-46 notes in §13.2, §14.2, §14.3, §14.4, §15.2, §15.3, §15.4; §22 Q08; §27; header note and marker.
- `docs/DATASET_STRATEGY.md` (amended block): supersession notes in §5.4, §6.2, §7.1, §7.5, §8.1; new DS-13 row; header note (also corrects its stale derivative hash, which still showed the after-D-31 value) and marker.
- `docs/ARCHITECTURE.md` Part A (amended block): new "Research evaluation architecture (D-46; not implemented)" section; repository note and marker. Part B unchanged.
- `docs/EVALUATION_PLAN.md` Part A: D-46 note, A.2 counts, A.3 tooling, A.4 primary metric and statistics, A.6 Q08 bullet, new A.7 summary. Part B block unchanged; the note states which Part B counts D-46 supersedes.
- `docs/RESEARCH_EVALUATION_PROTOCOL.md` (new, repository-authored planning document): protocol, SAP outline, targets, ethics package requirements, reproducibility, freeze governance, threats to validity, traceability matrix, RV-01–RV-19, pending list.
- `PROJECT_STATUS.md`, `PROJECT_EVOLUTION.md`, `AGENTS.md`, `CLAUDE.md`, `README.md`, `docs/TEAM_START_HERE.md`, `docs/README.md`: status, D-47 as next ID, baseline wording, indexes and provenance. The Abstract, the v6 diagram and `REGISTRATION_FORM_FIELDS.md` are unchanged.

## 5. Preserved boundaries and explicit exclusions

- P2, P3, P4, S0, S1, S2 keep their canonical definitions; H-A, H-S, H-H, H-M and O1–O6 are unchanged; no research question, objective, hypothesis, role, product feature or service is added.
- FR-01–FR-24, Q10, Q11, Q20 and NFR IDs and text are unchanged; the Q08.x IDs are the new requirement IDs.
- One synthetic company (Nile Mart); Sales, Inventory, HR; Sales primary; Ask Data voice and text; text-only Schema Design; Arabic-anchored BIR; deterministic Answer/Clarify/Abstain; guarded read-only SQL; Designer proposal-only; Admin-only Live Database Management; separate mutable Live and immutable research environments; D-45 gates.
- No dataset, recording, annotation, consent form, manifest, evaluation report, metric value or statistical result is created or claimed. No recruitment, collection, implementation or experiment is started.

## 6. Cross-decision consistency review

Type **C** = documented clarification that does not change an approved decision. Type **TL** = needs a Team Leader decision; none blocks review of this documentation.

| # | Topic | Finding | Type and resolution |
|---|---|---|---|
| 1 | P2/P3/P4 definitions | Q08.4 uses the canonical definitions; P2 already includes glossary, clarify/abstain instructions and the one-turn limit | C |
| 2 | S0/S1/S2 definitions | S2's canonical definition includes versioned Admin review; Q08.8 scores S2 before review, which §15.3 already requires | C; how S2's clarification questions are answered before scoring is pending |
| 3 | Research questions and objectives | RQ1–RQ5 are literature-review questions answerable without ClearQuery results; empirical claims are H-A, H-S, H-H, H-M | C; traced via RQ4/RQ5 only (RP §13). **Gap:** H-M is not evaluable under Q08 |
| 4 | Primary vs secondary hypotheses | Only E1 (Sales text, 225) is confirmatory; voice, Inventory/HR, robustness, P3, schema and stability are secondary or exploratory, although H-A mentions voice/text | C |
| 5 | Counts and allocation | All totals verified (RP §2.9); Sales Dev/Val fixed by clarification B | C. **TL-1:** Inventory/HR Development/Validation distributions (recommendation: same 60/30/10 rule) |
| 6 | Intent-family separation | DATASET_STRATEGY `template_family` = semantic intent family | C |
| 7 | Voice/text pairing, transcript confirmation | Frozen ASR transcript is the confirmed matched input; ASR-oracle separates ASR errors | C. **TL-2:** confirm the adopted reading that "≥ 10 speakers" applies to the held-out speakers (development speakers additional) rather than to all speakers |
| 8 | Speaker and snapshot dependencies | Recordings, snapshots and stability runs never counted as new cases | C; exact models pending |
| 9 | SSER vs SER, selective risk, coverage | SSER is semantic; SER stays numerical and secondary; coverage always reported | **TL-3 (before SAP freeze):** whether a numerically wrong answer under a correct interpretation counts as a silent semantic error |
| 10 | Technical failures and denominators | Kept in denominators and reported separately; 0/0 reported as undefined | C; exact rule in SAP |
| 11 | Initial clarification vs resolution | Canonical deterministic simulated user (`scripted_user_reply`) supports both scores | C |
| 12 | Gold SQL on both snapshots | Matches D-44 Q10.18 and DS-7 | C |
| 13 | Provider fallback vs frozen configuration | Consistent with Q11.11/NFR.3. If the pinned provider becomes unavailable mid-experiment, the experiment is invalidated and rerun under one provider, never mixed | C |
| 14 | Research audio retention vs operational deletion | Separate policies, as Q11.12 foresaw | C |
| 15 | Cloud providers and participant privacy | Raw audio never leaves local processing, but if the final LLM is a hosted free-tier model, participant-derived transcripts would be sent to it | **TL-4:** decide whether held-out voice transcripts may be sent to a hosted model (and disclose it in consent) or voice runs must use a local model |
| 16 | Schema approval vs live mutation | No model DDL on live databases; sandbox validity checks only | C |
| 17 | Statistical vs practical significance | Success needs both p < 0.05 and ≥ 5 pp | C |
| 18 | Research success vs release acceptance | Gate 4 needs an executed frozen evaluation, not a positive result | C |
| 19 | Reviewer independence (five members) | Four distinct people per case are possible; P4 developers will also annotate | C; limitation disclosed |
| 20 | Held-out access vs collaboration and public repository | The repository is public; held-out data cannot be stored in it; the University Drive is decided but not set up (S0-D6) | C (held-out kept out of Git). **TL-5:** who may access held-out gold (at least not the person iterating the prompts) and where it is stored |
| 21 | Pilot and power | Illustrative calculation: 225 pairs give ≈ 80 % power for 5 pp only if ≲ 7 % of pairs are discordant | **TL-6 (conditional):** if the pilot shows 225 is inadequate, approve a revision or accept the documented limitation before the freeze |
| 22 | Workload vs local resources | Roughly 2,000 pipeline executions (text, voice, robustness, stability, schema) plus clarification turns, on unconfirmed hardware and free-tier quotas | **TL-7 (conditional):** hardware and schedule pending; any scope reduction needs Team Leader approval |
| 23 | Abstain share | Held-out Abstain falls from ≈ 23 % (DS-7) to ≈ 10 %; Appropriate Abstention rests on 22 Sales / 28 total cases | C; wide intervals reported, Inventory/HR exploratory |

## 7. Pending specifications (not decided by D-46)

As RESEARCH_EVALUATION_PROTOCOL.md §15 and SPECIFICATION.md §15.6, plus TL-1–TL-7 above.

## 8. SRS and SDD synchronization

No SRS or SDD deliverable is stored in this repository (PROJECT_STATUS.md); untracked local technical-document drafts were not read for content or modified. When the team updates them:

- **SRS:** add the Q08.x research-evaluation constraints that bind the system: reproducible benchmark runner (FR-12, Q08.11), pipeline trace recording (Q08.4–Q08.5), held-out isolation and freeze enforcement (Q08.12), research-data privacy and retention (Q08.10), release gate 4 meaning (NFR.7); reference §15.6 instead of copying the protocol.
- **SDD:** document the research evaluation architecture (ARCHITECTURE.md Part A D-46 section): runner and configuration, instrumentation points, storage and access control for held-out and participant data, manifest schema, research identities and snapshot isolation.

## 9. Implementation implications, research and limitations

- **Implementation:** none authorized. No data generation, recruitment or experiment is authorized by D-46.
- **Verification strategy:** RV-01–RV-19 (RP §14), all planned.
- **Known limitations:** targets are proposed and unvalidated; the confirmatory test may be under-powered; internal reviewers; ≥ 10 speakers; synthetic data; stratified, non-representative distribution; hosted-model nondeterminism; TL-1–TL-7 open.

## 10. Exact amendment reproducibility

`CHANGE_PATCH_D-46.diff` contains the complete zero-context amendment from commit `bcfce26c77272fa74066443b0892a0a6151cc298`. It excludes itself to avoid recursion and includes this record and the new protocol document. Apply it with `git apply --unidiff-zero docs/CHANGE_PATCH_D-46.diff` on a clean checkout of the baseline; this must reproduce every D-46 file exactly (hashes below; this record and the patch are left out of the table to avoid recursion).

| File | Baseline SHA-256 (`bcfce26`) | After D-46 SHA-256 |
|---|---|---|
| `AGENTS.md` | `855d2ca8e56dc1a5dec6e2e67f2df87b1473a6965dc700a25589236885b70944` | `2cb9dc2b643a02165e079673f8d669535916c636e6ee5af97d8ed2b7c855a515` |
| `CLAUDE.md` | `5feaeda4406435e9ab7cb6d7d3fc8558a26ebc9b156f7e262d64464d836cfa76` | `1a80898122f38925e83d34149c59275515419d1548fbfa8d92ee1344a678e647` |
| `PROJECT_EVOLUTION.md` | `6d5fc5fdf9a64677188e61ccee71026cbb3a6ce3da73b3aa7f757cb3f9696c87` | `da2d4d803fc07154bdec84e526ca938a9017a0a546c50048ac66d5294fe2acbe` |
| `PROJECT_STATUS.md` | `e7ed55c915bdaf90a2eac3f6b13cb1fbd88d3d265f73e5e87332164a960733ab` | `333cf3e6d6c8338b18db4da7a037b9ff353cb9ebf4f69bdd15e210216fb13394` |
| `README.md` | `4b1c59f5fdddfa255f5411d5542ddac6beccc3ea55529311530b7cc4e56ad2f3` | `ee16f2e6a8b723f18e92c5c516b0b754f12cb4b199051e7a7c06225aa37a128a` |
| `docs/ARCHITECTURE.md` | `b311e6bb4ded56ae446e498644ec4aaeedb92954edfbc8a78c970faee8bf9415` | `5b412fec9cc07a0dd3e283e381d824472760a93b9edc84d4547e58329c6977af` |
| `docs/DATASET_STRATEGY.md` | `2235c6a54a386fa13512cf80b4e2d0c4a064a9b1ebacbc1397d7912709901076` | `46bb5621db6b01b5cd47d05fd184fe2cac0c62477c17a01373eeb6f4d4dd6b06` |
| `docs/EVALUATION_PLAN.md` | `7af335cd6c9c98039b15fd64760808ebb7234d1c771907c2c90c0f0f626896c3` | `e0d01d26e08cea28cd213b2bdfeab7c003836521ed33ba90be9741339fdc184e` |
| `docs/README.md` | `de5b6a49fbb400772aa13283004a53d4aec3859d163dc976b1a2f6ebdfdbc278` | `e79e3e31e5f482749227970b2294b14b07c3e9f9e3cfdd898211c779077c6ff7` |
| `docs/SPECIFICATION.md` | `b183320167cc8f8b8a19ab2b89ebeb80f52e5c762f342c7a808b31d284ad9468` | `46a7d462a0a1bb2d0700a166a76d4231326ac98e00b873bf54fc86f2424607d2` |
| `docs/TEAM_START_HERE.md` | `a5537e1b4d06d81c79f194c320d6e28ba76b4602ed2e18d19a3d13d48c7626be` | `66a131c31afae546757d810c98e3cde0ac57c6d67c06b72a0f1ad5d601b5525c` |
| `docs/RESEARCH_EVALUATION_PROTOCOL.md` | (new file) | `328dfd21990def14c8cfaf749b240cfd094648d39c8dfc13b7bf5b78ecf6b2f9` |

| Marked block | Before D-46 | After D-46 |
|---|---|---|
| `docs/SPECIFICATION.md` block | `399850fa83286a3e92e467caf28cd9738f3780af0a1d35f5f496fe41cba4f497` | `b960eed93e1bc85193c80f2cd72f5cab4dbf87e8d05f71af828aa1d7268d3530` |
| `docs/ARCHITECTURE.md` Part A block | `d6eb4b985768567bd4864c8226941812d86748797d084d103fea5d9cb0c6d9f0` | `a4900084ad71d5dafdae0257d6421b6a8408c9bfdfb38da4c41dab5ad909d0d5` |
| `docs/ARCHITECTURE.md` Part B block | `57e64b8987413cafda255a08f26603b711c9ed8e7845636fc6a905dbf3ece430` | unchanged |
| `docs/DATASET_STRATEGY.md` block | `29c0fb80c1db0014a1a7f12d48775f75d500a688e2cc2d481e69441c5b521d5a` | `281a769b2b167188a1d813b26c5e24f403921ce31f22df28c1ddf64c16e99ca5` |
| `docs/EVALUATION_PLAN.md` Part B block | `86804ecddf767cc56c597e8293c38e8709fc7efa374c0ce72250ed188a66f988` | unchanged |
| `docs/REGISTRATION_FORM_FIELDS.md` block | `9a5eb9b44459c1330baff9b3a3eb698f263f7d2e03a9a56148f06f9edb28233f` | unchanged |
