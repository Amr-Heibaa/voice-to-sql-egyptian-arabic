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
- Research still needs final LLM/hardware, power estimate, assets/annotations, voice-case selection, rubrics, SAP details, thresholds, ethics/consent evidence, withdrawal/deletion, rerun rules, custodian assignment and schedule.
- Internal role separation is not external reviewer independence.
- No implementation, test, dataset, recording, participant, ethics approval, performance result or research result is claimed.

## 8. Files and purpose

The exact changed-file inventory and byte-replay content are in `CHANGE_PATCH_D-47.diff`. The intended canonical/status files are: `AGENTS.md`, `CLAUDE.md`, `README.md`, `PROJECT_STATUS.md`, `PROJECT_EVOLUTION.md`, `docs/SPECIFICATION.md`, `docs/ARCHITECTURE.md`, `docs/DATASET_STRATEGY.md`, `docs/EVALUATION_PLAN.md`, `docs/RESEARCH_EVALUATION_PROTOCOL.md`, `docs/SECURITY_AND_NFR_VERIFICATION.md`, `docs/TEAM_START_HERE.md`, `docs/README.md`, this record and the exact patch.

Protected artifacts remain unchanged: the verbatim Abstract, `docs/REGISTRATION_FORM_FIELDS.md` and `assets/System-Overview-3840x2160-v6.png`.

## 9. Reproducibility and hashes

`CHANGE_PATCH_D-47.diff` contains the complete zero-context amendment from baseline `df3c9ea03d9e886fae4ca569fa3bfb88a0a3c88a`. It excludes itself to avoid recursion and includes this record. Apply it to a clean baseline with `git apply --unidiff-zero docs/CHANGE_PATCH_D-47.diff`. The isolated replay check compares every patched file byte-for-byte with this working tree.

Baseline and final file hashes and marked-block hashes are recorded below. The replay result is reported in the final consolidation report because embedding the generated patch's own hash or post-generation replay result here would make the artifact self-referential.

| File | Baseline SHA-256 | D-47 working-tree SHA-256 |
|---|---|---|
| `AGENTS.md` | `2cb9dc2b643a02165e079673f8d669535916c636e6ee5af97d8ed2b7c855a515` | `058f02b9d90d01ca702cbb51bd0253407f4effb6d1936d4bbe6f80d106b08bf7` |
| `CLAUDE.md` | `1a80898122f38925e83d34149c59275515419d1548fbfa8d92ee1344a678e647` | `6207c23ac6ff1b2b50103417eee27cc0afc40f5a2173014462d5b2dbe13b5a15` |
| `PROJECT_EVOLUTION.md` | `da2d4d803fc07154bdec84e526ca938a9017a0a546c50048ac66d5294fe2acbe` | `ca60b42c673262cfe8df38ff281b52544d5d95f7a2a2f894cfae79b806319310` |
| `PROJECT_STATUS.md` | `333cf3e6d6c8338b18db4da7a037b9ff353cb9ebf4f69bdd15e210216fb13394` | `cedeffc0255dc2401ded2c25864b12b31fb60e70a5027bca1d3782b0709ab992` |
| `README.md` | `ee16f2e6a8b723f18e92c5c516b0b754f12cb4b199051e7a7c06225aa37a128a` | `8e754d1180e22f481611733c2f428bdebb6ba6331ddd97ec922bb3becf37d21d` |
| `docs/ARCHITECTURE.md` | `5b412fec9cc07a0dd3e283e381d824472760a93b9edc84d4547e58329c6977af` | `924d8bc2f12c3366f375e4948de9b312cb947143e3a23206ae186720debc766a` |
| `docs/DATASET_STRATEGY.md` | `46bb5621db6b01b5cd47d05fd184fe2cac0c62477c17a01373eeb6f4d4dd6b06` | `7f2d0870efddf8ad008537478d7d08b2ad23115cc1f17c792c5ea748ca9afa37` |
| `docs/EVALUATION_PLAN.md` | `e0d01d26e08cea28cd213b2bdfeab7c003836521ed33ba90be9741339fdc184e` | `5274406bf118c6c2b68dddb401c699432dbcfdb6f3853791568b2c99d59c5c46` |
| `docs/README.md` | `e79e3e31e5f482749227970b2294b14b07c3e9f9e3cfdd898211c779077c6ff7` | `5539e208a79d64b8e604e69358ef34fcb38e4d1aa926cfbdc6cae3556412f5da` |
| `docs/RESEARCH_EVALUATION_PROTOCOL.md` | `328dfd21990def14c8cfaf749b240cfd094648d39c8dfc13b7bf5b78ecf6b2f9` | `1d3b1e145605beadfb719ddbcf687ecf627f7a37ac97671b57bba5a65d8ed983` |
| `docs/SECURITY_AND_NFR_VERIFICATION.md` | `9c373cd21cd37bfca1f4a9a34ce27ceac04aabcb42acef2cdba268891affd587` | `29c6e172b323c51f3df5a9db793ad030a5fe10b5df27ced28a763f98533ac8cf` |
| `docs/SPECIFICATION.md` | `46a7d462a0a1bb2d0700a166a76d4231326ac98e00b873bf54fc86f2424607d2` | `90b6ea78d0e0cb2d2b549d97b6c6463d4ad0b80ad7fcf76266c44890bb8dd17d` |
| `docs/TEAM_START_HERE.md` | `66a131c31afae546757d810c98e3cde0ac57c6d67c06b72a0f1ad5d601b5525c` | `f47310ca526d415f9281a70602b57eab15e898896b666628cc4380d3913b3307` |

Marked-block hashes after D-47:

- SPECIFICATION: `613419195d132c5810194c9865c641538f263eddafae352389c5994efb13cc01`
- ARCHITECTURE Part A: `8ff1cecf1f5a0b63d1b700c4c330bff95c33ebd248220475f6aaefd7c1845d50`
- ARCHITECTURE Part B: `2a48b6c1d26dfd2d305a1ff3dc1227c4b2cde09ea7e3b66543b83343103acd75`
- DATASET_STRATEGY: `c76c89a9e39f2f7fcf7d7c4570eec5c2165bbac37a1400159f7356c0c0cff618`
- EVALUATION_PLAN Part B: `539aaee431ebd3a99169f1b1b472563f8ff87b93cd535620f02e9824997aacf8`

The change record and generated replay patch are excluded from the self-referential file-hash table. Replay validation and the final patch SHA-256 are reported in the final consolidation report.

## 10. Git and review status

This amendment is prepared on a feature branch for independent human review. The supplied D-47 instruction does not authorize staging, commit, push, pull-request creation or merge. An AI agent never approves or merges it.
