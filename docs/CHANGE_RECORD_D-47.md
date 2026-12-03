# Change Record D-47 — Detailed Policy Resolution and Academic Scope Approval

## 1. Authorization and baseline

| Field | Value |
|---|---|
| Decision | D-47 |
| Date | 3 December 2026 |
| Authorized by | Project Team Leader, through the supplied D-47 instruction |
| Baseline | `df3c9ea03d9e886fae4ca569fa3bfb88a0a3c88a` (`main`, merge of PR #12 / D-46) |
| Branch | `codex/docs/d-47-policy-resolution` |
| Scope | Documentation consolidation and governance only |
| Not authorized | Software implementation, infrastructure deployment, provider activation, participant recruitment, dataset/recording collection, research execution, measured claims or autonomous merge |
| Exact replay | [CHANGE_PATCH_D-47.diff](CHANGE_PATCH_D-47.diff) |

D-41 through D-46 are present on the baseline in decision order. D-45 PR #11 and D-46 PR #12 are merged. D-47 was the next unused identifier. The local `main` and `origin/main` both resolved to the baseline before the feature branch was created. The pre-existing untracked `tmp/` directory was preserved and excluded.

## 2. Decision coverage (9/9)

| Decision | Approved policy | Origin resolved | Canonical locations | Planned verification |
|---|---|---|---|---|
| D-47.1 | Independent backup lifecycle with retention-aware isolated restore; original timestamps; expired-event exclusion; history/chain reconciliation | D-45 TL-1 | SPEC §13.3; ARCH D-47, R6/R8; SECURITY §6 | D47-V01–V03 |
| D-47.2 | NFR.1 P95 acceptance at 10 active users; 1/5/20/overload separately reported | D-45 TL-2 | SPEC §13.3; ARCH D-47; SECURITY NV-01/§6 | D47-V04–V05 |
| D-47.3 | Versioned proposed analytical views, dependency validation and controlled catalog mapping | D-45 TL-4 | SPEC §13.3; ARCH D-47; SECURITY §6 | D47-V06–V07 |
| D-47.4 | Mailpit for Development/Test; conditional Brevo SMTP for verified online activation; e-mail disabled by default | D-45 TL-5 | SPEC §13.3; ARCH D-47; SECURITY §6 | D47-V08–V09 |
| D-47.5 | Inventory and HR Development/Validation 7/4/1 each; held-out 22/11/3; combined 72/38/10 | D-46 TL-1 | SPEC §15.7; RESEARCH §2; DATA §5.4; EVAL A.2 | D47-V10 |
| D-47.6 | 5 Development/Validation + 10 held-out group-disjoint speakers; formal 192 unchanged | D-46 TL-2 | SPEC §15.7; RESEARCH §2/§9; DATA §6.2; EVAL A.2 | D47-V11 |
| D-47.7 | SSER root-cause classification; pure numerical/technical failures separate but still affect applicable metrics | D-46 TL-3 | SPEC §15.7; RESEARCH §4; EVAL A.4/Part B §5 | D47-V12 |
| D-47.8 | Raw audio local-only; transcript hosting prohibited by default and conditional on six approvals; matched provider fairness | D-46 TL-4 | SPEC §15.7; ARCH D-47; RESEARCH §3/§9; EVAL A.8 | D47-V13–V14 |
| D-47.9 | Held-out gold outside all GitHub surfaces; VeraCrypt vault; two custodians; separated Experiment/Evaluation Runners | D-46 TL-5 | SPEC §15.7; ARCH D-47; RESEARCH §10/§11; EVAL A.8 | D47-V15–V17 |

No functional requirement ID, Q08/Q11/Q20/NFR ID, experimental-condition ID or research-question ID is renumbered. FR-01–FR-24 remain intact; FR-21 remains deferred.

## 3. Q12 academic approval

The Project Team Leader explicitly confirms that both the Teaching Assistant and the supervising professor approved the expanded ClearQuery scope. This resolves the substantive academic-scope question and permits SRS/SDD work to continue.

The supplied evidence does **not** establish a separate committee resolution, formal documentary record, date, signature, minutes or approval of D-40 through D-47 individually. Because Q12's canonical wording explicitly required formal committee approval, its residual administrative evidence condition remains recorded. The scope is not described as academically unapproved, and the residual does not reopen the scope or block SRS/SDD.

## 4. Preserved conditional matters

1. Q15: v6 remains frozen unless the TA or supervising professor requests a specific documented revision and the required approval is obtained.
2. Observability: Prometheus, Grafana, Loki, Tempo and OpenTelemetry remain approved; a reduced profile requires hardware measurements and a new Team Leader decision.
3. Statistical power: 225 held-out Sales semantic text cases remain; pilot evidence may trigger a separately approved revision before freeze.
4. Hardware/time: mandatory experiments and workloads remain; evidence and separate approval are required for any reduction.

## 5. Security, privacy and research boundaries

- Ask Data remains read-only for every application level. Administrative SQL remains deterministically compiled and isolated; model-written administrative SQL never executes.
- Recovery preserves D-45 retention durations, credential separation, confirmations, transactions, outbox and audit safeguards.
- Brevo is a conditional design selection, not an active provider or permanent free-tier dependency. Admin-assisted recovery remains available.
- Raw audio never reaches a hosted LLM. Hosted participant-transcript processing is disabled unless every D-47.8 condition is evidenced.
- Held-out gold never enters public or private GitHub surfaces. Development/Validation assets may use a separately authorized private repository; none is created by this amendment.
- VeraCrypt, OS accounts, runners and vault controls are approved designs, not deployed infrastructure.

## 6. SRS and SDD synchronization

**SRS:** SPEC §13.3 and §15.7 provide testable requirements for retention-aware recovery, target-load performance, controlled view publication, account recovery/egress, research privacy, asset protection and evaluation classification. Existing IDs are preserved and D-47 identifiers provide traceability.

**SDD:** ARCHITECTURE adds the logical recovery filter/reconciliation flow, performance profiles, view/catalog mapping, SMTP adapter/egress boundary, transcript policy gate, encrypted research vault and runner separation. Exact physical schemas, APIs, key management, dependency graphs, workload parameters, provider activation, OS permissions and vault implementation remain detailed design work.

## 7. Remaining specifications and limitations

- D-44 physical schema and metric-edge-case refinements remain.
- D-45 physical allowlists, DDL matrix, worker/outbox contracts, locking, checkpoint/key mechanics and cross-store coordination remain.
- D-47 leaves exact recovery implementation, workload mix/duration/sample counts, view naming/activation/retirement, SMTP activation evidence and vault/key/access-log implementation to the SDD.
- Research still needs final LLM/hardware, power estimate, assets/annotations, voice-case selection, rubrics, SAP details, thresholds, ethics/consent evidence, withdrawal/deletion, rerun accounting and rules, result storage and access-control implementation, custodian assignment and schedule.
- Internal role separation is not external reviewer independence.
- No implementation, test, dataset, recording, participant, ethics approval, performance result or research result is claimed.

## 8. Files and purpose

The exact changed-file inventory and byte-replay content are in `CHANGE_PATCH_D-47.diff`. The intended canonical/status files are: `AGENTS.md`, `CLAUDE.md`, `README.md`, `PROJECT_STATUS.md`, `PROJECT_EVOLUTION.md`, `docs/SPECIFICATION.md`, `docs/ARCHITECTURE.md`, `docs/DATASET_STRATEGY.md`, `docs/EVALUATION_PLAN.md`, `docs/RESEARCH_EVALUATION_PROTOCOL.md`, `docs/SECURITY_AND_NFR_VERIFICATION.md`, `docs/TEAM_START_HERE.md`, `docs/README.md`, this record and the exact patch.

Protected artifacts remain unchanged: the verbatim Abstract, `docs/REGISTRATION_FORM_FIELDS.md` and `assets/System-Overview-3840x2160-v6.png`.

## 9. Reproducibility and hashes

`CHANGE_PATCH_D-47.diff` contains the complete zero-context amendment from baseline `df3c9ea03d9e886fae4ca569fa3bfb88a0a3c88a`, including correction round 1 (§11). It excludes itself to avoid recursion and includes this record. Apply it to a clean baseline with `git apply --unidiff-zero docs/CHANGE_PATCH_D-47.diff`. The isolated replay check compares every patched file byte-for-byte with this working tree.

Baseline and final file hashes and marked-block hashes are recorded below. The column "Initial D-47 commit" is commit `4ad030ea8cbf005b380aa789c1f0242e6760ace0` (PR #13 before correction) and is kept for provenance only; it is superseded by the corrected column. The replay result is reported in the correction report because embedding the generated patch's own hash or post-generation replay result here would make the artifact self-referential.

| File | Baseline SHA-256 (`df3c9ea`) | Initial D-47 commit SHA-256 (`4ad030e`, superseded) | Corrected D-47 SHA-256 |
|---|---|---|---|
| `AGENTS.md` | `2cb9dc2b643a02165e079673f8d669535916c636e6ee5af97d8ed2b7c855a515` | `058f02b9d90d01ca702cbb51bd0253407f4effb6d1936d4bbe6f80d106b08bf7` | `752febce5b472010d93ef5408475f2d6a7d80b90df41ed263bbbf085c440b76a` |
| `CLAUDE.md` | `1a80898122f38925e83d34149c59275515419d1548fbfa8d92ee1344a678e647` | `6207c23ac6ff1b2b50103417eee27cc0afc40f5a2173014462d5b2dbe13b5a15` | `6207c23ac6ff1b2b50103417eee27cc0afc40f5a2173014462d5b2dbe13b5a15` (unchanged by correction) |
| `PROJECT_EVOLUTION.md` | `da2d4d803fc07154bdec84e526ca938a9017a0a546c50048ac66d5294fe2acbe` | `ca60b42c673262cfe8df38ff281b52544d5d95f7a2a2f894cfae79b806319310` | `6efaf2b57b75164d540028f6f3bb0a32cfaf9585b61e1e5e53f4d5da20ed777f` |
| `PROJECT_STATUS.md` | `333cf3e6d6c8338b18db4da7a037b9ff353cb9ebf4f69bdd15e210216fb13394` | `cedeffc0255dc2401ded2c25864b12b31fb60e70a5027bca1d3782b0709ab992` | `f0e436c77199b4c33cc7fc40751e4268e984d36870009c21fd5ba940d84a1060` |
| `README.md` | `ee16f2e6a8b723f18e92c5c516b0b754f12cb4b199051e7a7c06225aa37a128a` | `8e754d1180e22f481611733c2f428bdebb6ba6331ddd97ec922bb3becf37d21d` | `d68d00026535ba23c0eba86512019247d7ecca7527425348a11cc4e5990e52ba` |
| `docs/ARCHITECTURE.md` | `5b412fec9cc07a0dd3e283e381d824472760a93b9edc84d4547e58329c6977af` | `924d8bc2f12c3366f375e4948de9b312cb947143e3a23206ae186720debc766a` | `7a3aaf6369c887b9e168cee4d1a246960a07957305dcc156f0b76b86da183d7f` |
| `docs/DATASET_STRATEGY.md` | `46bb5621db6b01b5cd47d05fd184fe2cac0c62477c17a01373eeb6f4d4dd6b06` | `7f2d0870efddf8ad008537478d7d08b2ad23115cc1f17c792c5ea748ca9afa37` | `d245b429cfcaf3ed42931f34e15f59c447304726b347aa5a701edd86c752f47e` |
| `docs/EVALUATION_PLAN.md` | `e0d01d26e08cea28cd213b2bdfeab7c003836521ed33ba90be9741339fdc184e` | `5274406bf118c6c2b68dddb401c699432dbcfdb6f3853791568b2c99d59c5c46` | `336a24690e5db3e8452b802e9f49d7c2c6f9b44b87db2cdee4045814aaf8238d` |
| `docs/README.md` | `e79e3e31e5f482749227970b2294b14b07c3e9f9e3cfdd898211c779077c6ff7` | `5539e208a79d64b8e604e69358ef34fcb38e4d1aa926cfbdc6cae3556412f5da` | `6851c3cb354adc97a99141bd4d80f4178a38feeb12cb34a39bdbbbcde0b5c956` |
| `docs/RESEARCH_EVALUATION_PROTOCOL.md` | `328dfd21990def14c8cfaf749b240cfd094648d39c8dfc13b7bf5b78ecf6b2f9` | `1d3b1e145605beadfb719ddbcf687ecf627f7a37ac97671b57bba5a65d8ed983` | `beccd2b79fb771940540e5dbd377ef3778ddfcd1b5c1635928a3f58d90968e09` |
| `docs/SECURITY_AND_NFR_VERIFICATION.md` | `9c373cd21cd37bfca1f4a9a34ce27ceac04aabcb42acef2cdba268891affd587` | `29c6e172b323c51f3df5a9db793ad030a5fe10b5df27ced28a763f98533ac8cf` | `9519756a7181041c6189d2f88c1030bc358ce30a3788cebbff6eb53412a37401` |
| `docs/SPECIFICATION.md` | `46a7d462a0a1bb2d0700a166a76d4231326ac98e00b873bf54fc86f2424607d2` | `90b6ea78d0e0cb2d2b549d97b6c6463d4ad0b80ad7fcf76266c44890bb8dd17d` | `e378e45d53b1f3dcc7d019fbff13c91efa87490d2fdea7787fc3bd7751afd327` |
| `docs/TEAM_START_HERE.md` | `66a131c31afae546757d810c98e3cde0ac57c6d67c06b72a0f1ad5d601b5525c` | `f47310ca526d415f9281a70602b57eab15e898896b666628cc4380d3913b3307` | `7ff121d99ef5b696f20fddc47e9d32f1dca5f2042230dafdf380896de71c30e2` |

Marked-block hashes (content between the markers, markers excluded, as in [README.md](README.md#provenance)):

| Block | After D-46 (`df3c9ea`) | Initial D-47 commit (`4ad030e`, superseded) | Corrected D-47 |
|---|---|---|---|
| SPECIFICATION | `b960eed93e1bc85193c80f2cd72f5cab4dbf87e8d05f71af828aa1d7268d3530` | `613419195d132c5810194c9865c641538f263eddafae352389c5994efb13cc01` | `402d34544cb3042f3d842cd61ece0b5b7cb0d255417b91ccc8a4102eea29623a` |
| ARCHITECTURE Part A | `a4900084ad71d5dafdae0257d6421b6a8408c9bfdfb38da4c41dab5ad909d0d5` | `8ff1cecf1f5a0b63d1b700c4c330bff95c33ebd248220475f6aaefd7c1845d50` | `8ff1cecf1f5a0b63d1b700c4c330bff95c33ebd248220475f6aaefd7c1845d50` (block unchanged by correction) |
| ARCHITECTURE Part B | `57e64b8987413cafda255a08f26603b711c9ed8e7845636fc6a905dbf3ece430` | `2a48b6c1d26dfd2d305a1ff3dc1227c4b2cde09ea7e3b66543b83343103acd75` | `390658ff433a62595f03fcbfa637af9d3459eb99c5fd04ef47649a737fbc3dae` |
| DATASET_STRATEGY | `281a769b2b167188a1d813b26c5e24f403921ce31f22df28c1ddf64c16e99ca5` | `c76c89a9e39f2f7fcf7d7c4570eec5c2165bbac37a1400159f7356c0c0cff618` | `0fc73feba43439b509fd24b392fd99c0ba5240b546aafece7627f7be4eb0ce78` |
| EVALUATION_PLAN Part B | `86804ecddf767cc56c597e8293c38e8709fc7efa374c0ce72250ed188a66f988` | `539aaee431ebd3a99169f1b1b472563f8ff87b93cd535620f02e9824997aacf8` | `87a038879b8c460077873a10da20168b5bb683851cb9447f49247100b735629d` |

The superseded `4ad030e` hashes were never on `main`; the derivative markers, repository notes and [README.md](README.md#provenance) now carry only the corrected D-47 hashes, with the D-46 values as the "after D-46" provenance.

**Excluded from the file-hash table (self-reference):** this change record (it would have to contain its own hash) and `CHANGE_PATCH_D-47.diff` (it contains this record and is generated after it). Their integrity is established by the replay check, whose result and the final patch SHA-256 are reported in the correction report.

## 10. Git, authorization and review status

### 10.1 Original authorization (historical provenance, preserved)

The supplied D-47 instruction authorized documentation preparation only. As originally recorded: *"This amendment is prepared on a feature branch for independent human review. The supplied D-47 instruction does not authorize staging, commit, push, pull-request creation or merge. An AI agent never approves or merges it."*

### 10.2 Subsequent repository actions (verified from Git and GitHub metadata)

| Action | Verified record | Actor shown by the metadata | Authorization evidence |
|---|---|---|---|
| Staging and commit | Commit `4ad030ea8cbf005b380aa789c1f0242e6760ace0` on `codex/docs/d-47-policy-resolution`, parent `df3c9ea`; author and committer timestamp 2026-12-03 12:40:08 UTC; unsigned | Author/committer identity `Abdallah <abdallahjr111@users.noreply.github.com>` | **Not verified.** No written authorization for staging or commit is recorded in the repository, the PR or the correction instruction |
| Feature-branch push | `origin/codex/docs/d-47-policy-resolution` points to `4ad030e` | Git does not record the pushing identity; not verified | **Not verified** |
| Pull-request creation | PR #13 (`codex/docs/d-47-policy-resolution` → `main`), opened 2026-12-03 12:46:32 UTC, not draft; review requests recorded at 12:48:39 and 12:48:40 UTC | GitHub account `abdallahjr111` (an active write collaborator per [PROJECT_STATUS.md](../PROJECT_STATUS.md)) | **Not verified.** The PR body records owner merge authorization as "not yet given" and contains no authorization for its own creation |
| Correction round 1 | Independent review of PR #13 returned REQUEST CHANGES (findings R-01–R-04); the Project Team Leader instructed corrections within the same branch and PR, with no D-48 | Project Team Leader (instruction supplied in the AI session) | Authorizes preparing the corrections only; **does not** authorize staging, commit or push of the corrections, a new PR, approval or merge |
| Correction round 1 commit and push | One commit on `codex/docs/d-47-policy-resolution` on top of `4ad030e`, pushed to the same branch so it updates PR #13; its hash is not recorded here because this record is part of that commit | Committed with the GitHub no-reply identity of the `Amr-Heibaa` account (repository owner) | **Explicit:** after reviewing the correction report, the session user instructed in the AI session on 3 Dec 2026: "commit and push to the PR #13 branch". This covers only that commit and push, not a new PR, approval or merge |

The account that performed an action is not assumed to be the authority that approved it, and the member mapping of the `abdallahjr111` account is not recorded here. **Governance gap:** the original instruction did not authorize staging, commit, push or PR creation, and no later explicit authorization for those steps has been verified. The Project Team Leader should confirm or record that authorization (actor, source and date) before PR #13 proceeds to merge review.

### 10.3 Current status

READY FOR INDEPENDENT RE-REVIEW — NOT MERGED. The correction-round changes are committed and pushed to the existing branch under the explicit authorization recorded in §10.2. No additional pull request is created. An AI agent never approves or merges PR #13; merge needs the independent human approval required by [CONTRIBUTING.md](../CONTRIBUTING.md) and the owner's explicit authorization.

## 11. Correction round 1 — PR #13 review findings R-01–R-04

The independent review confirmed the amendment mechanics but found that the initial D-47 commit removed or weakened approved D-46 (and some D-45) requirements that none of D-47.1–D-47.9 supersedes. D-47 is additive; the corrections below restore the baseline wording verbatim wherever possible and keep each D-47 decision as an addition. The nine D-47 policies, Q12's residual status, the conditional decisions and the next identifier (D-48) are unchanged.

### 11.1 Team Leader confirmation recorded for this round

The Project Team Leader explicitly confirms all nine D-47 decisions as recorded in §2 and SPECIFICATION.md §13.3/§15.7, including for D-47.7 that a correct BIR followed by semantically incorrect SQL is a silent semantic error when an incorrect answer is presented without appropriate handling, and that pure numerical errors with correct semantics remain separate. The Team Leader again confirms that the Teaching Assistant and the supervising professor approved the expanded project scope. No formal committee or written approval evidence, approval date or committee resolution has been supplied, and none is recorded (Q12 residual).

### 11.2 Findings and resolution

| Finding | Location | Removed in `4ad030e` | Restored / corrected text (summary; exact text in the patch) | Status |
|---|---|---|---|---|
| R-01 Q08.5 | SPECIFICATION.md §15.6 Q08.5 | "(rubric frozen before final testing)"; component metrics "ASR WER/CER before correction, translation preservation, BIR field-level P/R/F1 and exact match, decision confusion matrix, SQL validity, guard detection/false rejection, answer correctness, P50/P95 latency and resources"; "defined zero-denominator handling"; "both snapshots; approved rounding"; "initial clarification vs resolution separated"; "risk–coverage curves only with pre-set sweep rules" | Baseline Q08.5 row restored verbatim; the D-47.7 root-cause sentence inserted after the SSER definition | Resolved |
| R-01 Q08.10 | SPECIFICATION.md §15.6 Q08.10 | "voluntary"; "team members preferably excluded"; "natural speech, documented conditions"; "pre-defined technical exclusion rules"; consent items "objectives, purpose, voluntariness … no training or speaker identification, separate publication opt-in"; "research audio until 12 months after final assessment subject to university rules; identity mapping encrypted separately"; "raw audio never public by default"; "no ethics approval claimed without evidence" | Baseline Q08.10 row restored verbatim; D-47.6 (speaker groups) and D-47.8 (transcript provider gate) inserted as additions | Resolved |
| R-01 Q08.2 | SPECIFICATION.md §15.6 Q08.2 | "≥ 10 consenting adult native speakers; recordings never used for tuning; development recordings additional, from separate speakers (Team Leader clarification)" | Baseline restored; D-47.6 sentence added | Resolved |
| R-01 Q08.3 | SPECIFICATION.md §15.6 Q08.3 | "does not replace the D-45 verification matrix"; "(Team Leader clarification)" | Baseline restored; D-47.5 sentence added | Resolved |
| R-02 | RESEARCH_EVALUATION_PROTOCOL.md §11.4 | "Restricted held-out ground-truth access"; "technical-failure reruns only under predefined rules, with every rerun and reason recorded; approved amendments for any change to frozen assets"; "earlier results preserved, never overwritten" | Baseline §11.4 sentence restored verbatim; D-47.9 custodian/runner separation appended | Resolved |
| R-03 | SPECIFICATION.md §14.2 (the D-46 note referring to §15.6; the reviewer cited §15) | "superseding the DS-7 ≈ 180/110/85 distribution and the ≈ 25/75 % split"; "superseding the DS-6 4 + 8 speaker and 40 × 3 Sales design"; "(≈ 20/20/60 %)" | Baseline D-46 bullet restored verbatim; a separate D-47 bullet added | Resolved |
| R-03 (related) | RESEARCH §2.2, §2.7; DATASET_STRATEGY §6.2 | "This supersedes the DS-7 distribution of ≈ 180 / 110 / 85"; "The DS-6 4 + 8 speaker split, the 40 × 3 Sales design and the intent-prompted paraphrase mode are superseded"; "This supersedes the speaker split, the Dev/Test table, the 40 × 3 Sales design and the paraphrase elicitation above" | Restored verbatim; historical-allocation pointer notes added under DATASET_STRATEGY §6.2 and §7.1 headings and in the DS-6/DS-7 status cells, without rewriting the historical DS-6/DS-7 text | Resolved |
| R-04 | This record §10 | Original restriction stated, but the later commit/push/PR not recorded | §10.1 preserves the original wording; §10.2 records verified actions and the unverified-authorization governance gap | Resolved as documentation; the authorization gap itself stays open |

### 11.3 Full semantic regression classification

Every deletion or material change in the initial D-47 commit relative to `df3c9ea` was reviewed. Classes: (1) explicitly superseded by an approved D-47 decision; (2) equivalent relocation without semantic loss; (3) unauthorized removal or weakening, now restored; (4) editorial correction without requirement impact.

| # | File and location | Change in `4ad030e` | Class | Disposition |
|---|---|---|---|---|
| 1 | SPEC §13.2 NFR.1 | Dropped separate "queue time" measurement and "varying loads tested" | 3 | Baseline restored; D-47.2 added |
| 2 | SPEC §14.2 D-46 note | Supersession references dropped (R-03) | 3 | Restored |
| 3 | SPEC §15.6 Q08.2, Q08.3, Q08.5, Q08.10 | See §11.2 | 3 | Restored |
| 4 | SPEC §15.6 pending list | Dropped "detailed rubrics" (narrowed to schema), "rerun accounting", "result storage and access control", "refine the protocol" | 3 | Restored; new D-47 items kept |
| 5 | SPEC §22 Q08, Q11, Q20 rows | D-45/D-46 resolution history replaced by summaries | 3 | Baseline rows restored; D-47 sentences appended |
| 6 | SPEC §22 and PROJECT_STATUS Q12 rows | Question title changed; "Registration acceptance and the passed Proposal Discussion are separate evidence" dropped | 3 | Title and sentence restored; Q12 D-47 status kept |
| 7 | SPEC §13.2 Q20.4 | "dependency rules" → "dependency mechanisms" | 3 (minor) | Restored "dependency rules"; D-47.3 sentence kept |
| 8 | RESEARCH §0 | "Externally approved" row removed | 3 | Restored with a pointer to the academic-scope row |
| 9 | RESEARCH repository note | "expands it into a specification-level protocol, a research traceability matrix and a planned verification matrix" dropped | 3 (descriptive) | Restored |
| 10 | RESEARCH §2.2 | Team Leader provenance, 225/112/38 totals and DS-7 supersession dropped | 3 | Restored; D-47.5 added |
| 11 | RESEARCH §2.7 | Provenance, speaker-disjointness of DS-6 and DS-6 supersession dropped | 3 | Restored; D-47.6 added |
| 12 | RESEARCH §4.1 | General SSER definition and its minimum coverage (semantic errors, unsafe direct answers on clarification-required cases, answers on gold Abstain cases) dropped | 3 | Restored; D-47.7 replaces only the pending SQL/result clause |
| 13 | RESEARCH §4.2 | "(numerical)" qualifier of SER_direct/SER_final dropped | 3 | Restored |
| 14 | RESEARCH §10.4 | D-36 public-repository rule and University Drive decision dropped | 3 | Restored; D-47.9 appended |
| 15 | RESEARCH §11.4 | R-02 | 3 | Restored |
| 16 | RESEARCH §12 | "restricted access; hashes; no held-out data in the public repository"; "SSER rubric … Rubric frozen in advance" dropped | 3 | Restored; D-47.9/D-47.7 additions kept |
| 17 | RESEARCH §15 | "detailed SSER … rubrics", "research result storage and access-control implementation", "voice participant" dropped | 3 | Restored |
| 18 | DATASET_STRATEGY note | D-31 "only", CHANGE_RECORD_D-31/D-46 links and D-46 section list dropped | 3 (provenance) | Restored; D-47 sentence appended |
| 19 | DATASET_STRATEGY §5.4 | "verified in the Security suite and D-45 tests, not counted in the 60" dropped | 3 | Restored; D-47.5 appended |
| 20 | DATASET_STRATEGY §6.2 | R-03 | 3 | Restored; D-47.6 bullet added |
| 21 | EVALUATION_PLAN A.2 voice row | "consenting adult native", "speaker- and family-disjoint" dropped | 3 | Restored with D-47.6 |
| 22 | EVALUATION_PLAN A.4 | SSER formula, pointer to core/component metrics and "metrics below remain secondary" dropped | 3 | Restored with D-47.7 |
| 23 | EVALUATION_PLAN Part B §5 paragraph and table | "SER_direct and SER_final stay numerical … never credited as correct ambiguity handling" and the SER (numerical)/SQL error count attribution dropped | 3 | Paragraph restored; attribution restored on the new rows |
| 24 | ARCHITECTURE note | D-42/D-43/D-44 descriptions dropped | 3 (provenance) | Restored; D-47 sentence added |
| 25 | ARCHITECTURE Part B R6 text | "retention follows Q11.3" dropped | 3 | Restored |
| 26 | SECURITY header; NV-01 | "initial", "Part B", "(AGENTS.md §1)"; "Gemini and Qwen separately, recorded hardware and model configuration", recording-duration boundary dropped | 3 | Restored with D-47.2 additions |
| 27 | PROJECT_STATUS intro, Q08/Q11/Q20 rows, next steps | D-42–D-46 descriptions/links, D-45/D-46 row content and the D-45 pending-specification reference dropped | 3 | Restored; current-phase row's stale "D-42/…/D-46" corrected to D-42–D-47 (class 4) |
| 28 | README, docs/README, TEAM_START_HERE, AGENTS | Document-index descriptions shortened; "D-40–D-46 additions are not committee-approved" dropped | 3 | Restored (now "D-40–D-47 … not individually committee-approved") |
| 29 | SPEC §13.2 Q11.3; ARCHITECTURE Part B R6 | "retention applied to corresponding backups" / "also governs corresponding backups" | 1 (D-47.1) | Superseded; see §11.4 |
| 30 | SPEC §15.6 and RESEARCH §15 pending lists | "Inventory/HR Development/Validation distributions" and "development speakers" removed | 1 (D-47.5, D-47.6) | Superseded |
| 31 | RESEARCH §4.1; EVALUATION_PLAN Part B "SQL/result error" row | SQL/result error under a correct interpretation reclassified | 1 (D-47.7) | Superseded |
| 32 | RESEARCH §10.4 / ARCHITECTURE Part A research architecture | Held-out storage and access-control design no longer pending | 1 (D-47.9) | Superseded; physical implementation stays SDD |
| 33 | ARCHITECTURE Part A trust boundaries | "the only planned external egress is controlled HTTPS to Gemini" | 1 (D-47.4) | Superseded |
| 34 | RESEARCH §9.1 and §12 External row; EVALUATION_PLAN A.2 "(count pending)" | "≥ 10 speakers", "Development speakers are separate", count pending | 1 (D-47.6) / 2 | Superseded or equivalently relocated (group-disjointness) |
| 35 | SPEC §4 scope sentences; status rows in AGENTS, CLAUDE, README, TEAM_START_HERE, PROJECT_STATUS | "Academic registration of this precise scope is still pending"; "The university committee has not yet formally approved"; "Open (Q12)" | 1 (Team Leader confirmation recorded as D-47 / Q12) | Superseded; the committee-evidence residual is kept |
| 36 | Dates, titles, "D-46"→"D-47" references, status-vocabulary wording, "including D-42 and D-43" link text | Editorial | 4 | Kept |

After correction, a term-frequency check over the canonical files found no requirement term (tuning, opt-in, exclusion, consent, zero-denominator, rounding, risk–coverage, WER, P50, false rejection, snapshot, held-out, supersession) occurring less often than in the D-46 baseline.

### 11.4 Substantive supersessions (exact before and after text)

| Location | Before (`df3c9ea`) | After (corrected D-47) | Approval |
|---|---|---|---|
| SPEC §13.2 Q11.3 | "…auditing of audit-store access, retention applied to corresponding backups, and fail-closed administrative mutation when mandatory audit persistence cannot be guaranteed. The audit store is tamper-evident, not tamper-proof." | "…auditing of audit-store access, and fail-closed administrative mutation when mandatory audit persistence cannot be guaranteed. D-47.1 clarifies that backup and event lifecycles are independent and a restore must exclude expired events by original timestamp before operational release (§13.3). The audit store is tamper-evident, not tamper-proof." | D-47.1 |
| ARCHITECTURE Part B, R6 text | "…external checkpoints; retention follows Q11.3 and also governs corresponding backups." | "…external checkpoints; retention follows Q11.3. Under D-47.1, backup and event lifecycles are independent: an expired event may remain inaccessible inside a retained encrypted backup, but isolated restore processing removes or excludes it by original timestamp before operational availability and reconciles the chain without concealing gaps." | D-47.1 |
| ARCHITECTURE Part A trust boundaries | "…restricted internal networks; the only planned external egress is controlled HTTPS to Gemini. … (Q11.9, Q11.10)." | "…restricted internal networks. Planned egress is controlled HTTPS to Gemini plus the D-47.4 conditional, component-restricted TLS SMTP path to Brevo after activation prerequisites; Research/Offline profiles disable external mail. … (Q11.9, Q11.10, D-47.4)." | D-47.4 |
| RESEARCH §4.1 | "…answers delivered on gold Abstain cases; whether SQL/result errors under a correct interpretation count as silent semantic errors is fixed by the scoring rubric (**pending, to be frozen before final testing**)." | "…answers delivered on gold Abstain cases. **D-47.7** resolves the formerly pending SQL/result question by root cause: a case counts when … The SSER scoring rubric, including these rules, is frozen before final testing." | D-47.7 |
| EVALUATION_PLAN Part B §5 table | "\| **SQL/result error** \| Interpretation correct, but the SQL result differs from gold (wrong join, filter, aggregation, date bound) \| SER (numerical); SQL error count \|" | "\| **Semantic SQL error** \| BIR may be correct, but SQL implements a wrong business formula, aggregation, period, filter, relationship or metric definition \| SSER; SER (numerical); SQL error count; semantic-error count; policy-compliant BAA failure \|", plus "Pure numerical error" and "Technical failure without an answer" rows (not SSER) | D-47.7 |
| SPEC §15.6 pending list | "…intent-family allocations; Inventory/HR Development/Validation distributions; security development count; voice case selection, development speakers and elicitation script; …" | "…final intent-family allocations; security development count; voice case selection, development recording counts and elicitation script; … D-47.5 resolves the former Inventory/HR Development/Validation distribution item and D-47.6 the development-speaker minimum (§15.7)." | D-47.5, D-47.6 |
| RESEARCH §10.4 | "Storage location and access control are pending (University Drive decided, setup pending)." | "Storage setup and access-control implementation are pending (University Drive decided, setup pending); D-47.9 fixes the protection design below. **D-47.9:** …" | D-47.9 |
| ARCHITECTURE Part A research architecture | "All of the above is approved design. The storage location and access control for held-out and participant data, the runner command contract and the manifest schema remain SDD work." | "All of the above is approved design. D-47.9 now fixes the held-out storage/access architecture; exact vault paths, keys, OS permissions, mount policy, logs, runner command contract and manifest schema remain SDD work." | D-47.9 |
| SPEC §4 | "Academic registration of this precise scope is still pending." / "The university committee has not yet formally approved this expanded scope." | "*D-47:* the Project Team Leader confirms that the Teaching Assistant and supervising professor approved this expanded scope; …" / "*D-47:* expanded-scope academic approval … separate committee documentary evidence remains unestablished." | Team Leader confirmation (D-47, Q12) |

### 11.5 Traceability check after correction

FR-01–FR-24, Q08.1–Q08.12, Q11.1–Q11.12, Q20.1–Q20.10, NFR.1–NFR.7, D-47.1–D-47.9 and D47-V01–V18 identifier sets are unchanged from the initial D-47 commit; no identifier is renumbered or removed. The D-47 decision-to-document map in §2 remains valid; the correction adds D-47.5/D-47.6 references in SPECIFICATION.md §14.2 and DATASET_STRATEGY.md §6.2/§7.1.
