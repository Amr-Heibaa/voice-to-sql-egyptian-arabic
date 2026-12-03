# Change Record D-45 — Security, Live Database Management and Non-functional Requirements

| Item | Value |
|---|---|
| Decision ID | D-45 (next free ID after D-44, confirmed in `AGENTS.md` §5 and `PROJECT_EVOLUTION.md` of the baseline) |
| Date | 3 December 2026 |
| Authorized by | Project Team Leader (29 decisions, options as listed in §1) |
| Parent decisions | Q11 (security and audit governance), Q20 (Live Database Management details), non-functional requirements |
| Approval status | Team Leader-approved requirements, architectural decisions and initial targets. **Not** implemented, deployed, tested, measured, security-certified, research-validated, supervisor-approved or committee-approved (Q12 stays open) |
| Baseline | D-44 merge commit `8c39ce5c2a330313db9b542f97a7453c5e01e507` (`origin/codex/docs/d-42-d-43-baseline-sync`) |
| Dependency | D-44 (PR #9) was merged into `codex/docs/d-42-d-43-baseline-sync`, **not** into `main`. At drafting time `origin/main` was `8495124151b878909c37d56f14b74d53b71a143f` (D-42/D-43 only). D-45 must not reach `main` before D-44 does (§8) |
| Exact replay | [CHANGE_PATCH_D-45.diff](CHANGE_PATCH_D-45.diff) |

## 1. Decision mapping and coverage

Normative text: [SPECIFICATION.md §13.2](SPECIFICATION.md). Verification references: [SECURITY_AND_NFR_VERIFICATION.md](SECURITY_AND_NFR_VERIFICATION.md) (SV = security scenario, NV = NFR verification, T = threat) and ARCHITECTURE.md Part B tests. All verification is **planned, not executed**.

| ID | Option | Approved decision (summary) | Document locations | Verification |
|---|---|---|---|---|
| Q11.1 | C | STRIDE + AI-specific threats + abuse cases; IDs, mitigations, tests, residual risk; LLM never authoritative | SPEC §13.2, §21; VERIFICATION §1, §5 | T-01–T-20; SV-09 |
| Q11.2 | C | Risk-based structured, minimized audit; separated record types | SPEC §13.2, §10.2, §11.6 step 8; ARCH R6, test 15 | SV-11, SV-17 |
| Q11.3 | C | Retention 30/90/365 days; read-only Admin access; append-only HMAC chain, checkpoints; fail closed | SPEC §13.2; ARCH R6, tests 22, 26 | SV-17 |
| Q11.4 | C | Access 15/5 min; session 24/8 h; idle 30/15 min; rotation, reuse detection, revocation | SPEC §13.2, §17 Q09.3; ARCH Part A, test 16 | SV-01, SV-04, SV-07 |
| Q11.5 | C | 15–128 chars; Argon2id; blocklist; progressive throttling; no lockout | SPEC §13.2; ARCH Part A | SV-01 |
| Q11.6 | B | Mandatory Admin TOTP MFA; step-up for listed actions | SPEC §13.2; ARCH Part A, test 17 | SV-05 |
| Q11.7 | C | Controlled hybrid recovery; 15-minute single-use tokens; ten hashed codes | SPEC §13.2, §17 Q09.3; ARCH test 18 | SV-06 |
| Q11.8 | B | Deny-by-default RBAC; technical DB identities; approved views only | SPEC §13.2, §10.2; ARCH Part A, RBAC note, R1 | SV-02, SV-03, SV-10 |
| Q11.9 | B | TLS, headers, reverse proxy, internal networks, protected secrets | SPEC §13.2, §17 Q09.11; ARCH Part A | SV-21 |
| Q11.10 | C | Untrusted inputs/outputs; Pydantic validation; allowlists; cloud data limits | SPEC §13.2, §21; ARCH tests 19, 27 | SV-09, SV-11 |
| Q11.11 | C | Initial rate, size, concurrency, timeout, row and retry limits | SPEC §13.2, §10.2; ARCH test 25 | SV-20 |
| Q11.12 | C | Encryption at rest, key separation, backup protection, voice deletion | SPEC §13.2; ARCH Part A | SV-18 |
| Q20.1 | C | Deterministic record resolution; enumerated preview; parameterized compiled SQL | SPEC §13.2, §11.6; ARCH R7 | SV-12, SV-13 |
| Q20.2 | C | Limits INSERT/UPDATE 100, DELETE 25, single 1; no auto-split | SPEC §13.2; ARCH test 21 | SV-14 |
| Q20.3 | C | Deterministic risk classes; double-confirmation cases; prohibited operations | SPEC §13.2; ARCH test 21 | SV-19 |
| Q20.4 | C | Table/column/operation allowlists; protected objects; new objects denied by default | SPEC §13.2; ARCH test 21 | SV-03 |
| Q20.5 | C | Confirmation binding; 5-minute single use; idempotency; transactional revalidation | SPEC §13.2, §11.6 step 6; ARCH R7, test 20 | SV-12, SV-13, SV-14 |
| Q20.6 | C | One `SERIALIZABLE` transaction + Transactional Outbox; delivery retries only | SPEC §13.2, §11.6 step 7; ARCH R7, test 22 | SV-15, SV-16, SV-17 |
| Q20.7 | C | Backup schedule/retention; verified recovery artifacts; isolated restore | SPEC §13.2, §11.6 step 7; ARCH R8, test 23 | SV-18 |
| Q20.8 | C | Separate credentials and pools; isolated administrative worker | SPEC §13.2, §17.1; ARCH Part A, R1, R7, test 24 | SV-03, SV-12 |
| Q20.9 | C | Separate Live/research instances, networks, credentials, profiles; frozen 2026-06-30 | SPEC §13.2; ARCH R8, test 24; EVAL A.6 | SV-19 |
| Q20.10 | C | Public/Internal/Confidential/Restricted; context visibility; HMAC pseudonyms | SPEC §13.2, §11.6 step 8; ARCH tests 15, 27 | SV-11, SV-21 |
| NFR.1 | C | Workload-specific initial P95 targets | SPEC §13.2, §13.1 | NV-01 |
| NFR.2 | C | Concurrency/queue targets; load levels 1/5/10/20 | SPEC §13.2; ARCH Part A | NV-02, SV-20 |
| NFR.3 | C | ≥ 99 % availability in a test window; RPO 24 h; RTO 4 h; zero partial/duplicate | SPEC §13.2 | NV-03, SV-18 |
| NFR.4 | C | Arabic-first, RTL/LTR, WCAG 2.2 AA target, usability targets | SPEC §13.2 | NV-04 |
| NFR.5 | C | Engineering standards, tools and quality gates | SPEC §13.2 | NV-05 |
| NFR.6 | C | Observability stack and monitored signals | SPEC §13.2; ARCH Part A | NV-06, SV-21 |
| NFR.7 | C | Zero-tolerance safety criteria, research metrics, six release gates; Q08 thresholds open | SPEC §13.2, §22 Q08; EVAL A.6; VERIFICATION §4 | NV-07, G1–G6 |

**Coverage:** Q11 12/12; Q20 10/10; NFR 7/7; total 29/29.

## 2. Previous decisions affected

| Decision | Effect |
|---|---|
| D-41 | §11.6 steps 6–8 and FR-22 detail now resolved by Q20.1–Q20.10; D-41 safeguards unchanged. The D-41 audit list (§11.6 step 8, R5 test 15) is clarified: Confidential/Restricted values are fingerprinted in audit and kept only in encrypted recovery artifacts, as D-41 itself deferred to "masking, minimization and retention: Q20" |
| D-42 | Unchanged. Designer stays proposal-only; Schema Design text-only; templates deferred |
| D-43 | Q09.3 and Q09.11 boundaries refined by Q11.4–Q11.9, Q20.8 and Q20.9; §17 note that security policies and thresholds were SDD decisions is updated. Technology selections unchanged; NFR.5/NFR.6 add approved quality and observability tooling |
| D-44 | Unchanged. Q20.9 restates the Q10.18 Live/Primary/Robustness seeds and adds separate instances, networks, credentials and profiles |
| Q08 | Stays open; also holds numerical research thresholds and sample sizes (NFR.7) |
| Q11, Q20 | Resolved (SPEC §22; PROJECT_STATUS.md §4) |

## 3. Canonical synchronization (files and purpose)

- `docs/SPECIFICATION.md` (amended block): new §13.2 normative table; D-45 cross-references in §10.2, §11.6, §13.1, §17, §17.1 (`live_db_admin` worker note, new `security_audit` logical component), §21 (three risks), §22 (Q08, Q11, Q20) and §27; header note and block marker.
- `docs/ARCHITECTURE.md`: Part A new "Security, Live Database Management and operations architecture" section and RBAC note on technical identities; Part B new `audit.read` and operator grant rows, R1 note, tests 16–27, rules R6–R8; repository note (also corrects the Part A hash it displayed, which still showed the after-D-43 value although the block was already through D-44).
- `docs/SECURITY_AND_NFR_VERIFICATION.md` (new, repository-authored planning document): threat register, security verification matrix SV-01–SV-21, NFR verification NV-01–NV-07, release gates G1–G6, traceability.
- `docs/EVALUATION_PLAN.md` Part A: A.6 research boundaries and the R1–R8 reference. Part B block unchanged.
- `PROJECT_STATUS.md`, `PROJECT_EVOLUTION.md`, `AGENTS.md`, `CLAUDE.md`, `README.md`, `docs/TEAM_START_HERE.md`, `docs/README.md`: status, D-46 as next ID, baseline wording, indexes and provenance. The Abstract, the v6 diagram, `DATASET_STRATEGY.md` and `REGISTRATION_FORM_FIELDS.md` are unchanged.

## 4. Preserved boundaries and explicit exclusions

- FR-01–FR-24 keep their IDs and text; no requirement was renumbered. The 29 decision IDs are the new requirement IDs.
- No new business feature, research objective, application role or deployment commitment. `sales_ro`, `inventory_ro`, `hr_ro`, `loader_rw`, `db_manager` and `auth_service` are technical database identities only; `audit.read` is a permission of the existing Admin level.
- WebAuthn, SMS, paid authentication, commercial secrets managers, row-level security and dedicated physical servers are not required.
- No physical schema, grant script, API contract, infrastructure measurement, dataset or test result is introduced.
- Every D-41–D-44 boundary in the request is preserved (Nile Mart only; Sales/Inventory/HR mandatory; User/Designer/Admin; Designer proposal-only; Admin-only live changes; Ask Data voice and text; text-only Schema Design; authoritative BIR; deterministic Answer/Clarify/Abstain; no SQL for Clarify/Abstain; guarded read-only analytics; no direct execution of LLM-written administrative SQL; PostgreSQL and MongoDB; FastAPI and React/TypeScript/Vite; Modular Monolith; local Docker Compose; local Whisper Large-v3 via Faster-Whisper; Gemini free tier and Qwen3-8B via Ollama as candidates; immutable research snapshots separate from the Live DB; no provider switching in matched experiments; frozen benchmark unchanged).

## 5. Cross-decision consistency review

Type **C** = documented clarification that does not change an approved decision. Type **TL** = needs a Team Leader decision; non-blocking for review unless stated.

| # | Topic | Finding | Type and resolution |
|---|---|---|---|
| 1 | Designer proposal-only vs Admin live authority | Consistent: D-45 adds MFA step-up and confirmation binding only for the Admin; Designer still has no `db.manage`, `schema.publish` or `audit.read` | C |
| 2 | Read-only analytics vs administrative credentials | Consistent: `sales_ro`/`inventory_ro`/`hr_ro` replace the generic `analyst_ro` option that R1 already allowed; `db_manager` lives only in the isolated worker | C (SPEC §10.2 note, R1 note) |
| 3 | Audit retention vs backup retention | Audit records are also inside MongoDB backups (14 days) and offline copies (8 weeks). Backups are encrypted and not edited record by record, so a record can outlive its category retention inside a backup until that backup expires; conversely 365-day records survive in backups only up to 8 weeks | **TL-1:** confirm that "retention applies to corresponding backups" means backups expire on their own schedule and expired records are never restored into active stores beyond their retention |
| 4 | Rollback vs durable audit of rejected operations | The outbox row rolls back with the mutation, so rejections need a separate path | C: rejections and failures are written by a separate committed transaction or direct audit write; if neither succeeds, new mutations fail closed (Q20.6) |
| 5 | PostgreSQL/MongoDB recovery coordination | No common recovery point | C: stated explicitly (SPEC Q20.7, R8); coordination procedure is pending SDD work (§6) |
| 6 | Backup preparation vs 5-minute confirmation and concurrency | A slow pre-operation backup could outlast the validity window or race with other changes | C: the recovery artifact is bound to the operation ID and versions; execution revalidates versions inside the transaction; an expired confirmation or version change rejects and requires a new preview. Actual backup duration needs hardware validation |
| 7 | Isolated worker vs Modular Monolith | Consistent: same codebase and module contracts, separate process/container identity, credential, pool and network policy; NFR.2 already allows additional workers | C |
| 8 | Deny-by-default new objects | Admin-created tables or views are not queryable in Ask Data until reviewed, catalogued, allowlisted and granted; grants are operator-only (Q20.3) | C: operator grant step is part of the existing D-41 republish flow |
| 9 | SQL timeout vs P95 | 10 s is a hard cap; 2 s is the P95 target; consistent | C |
| 10 | Queue limits vs latency targets | A 30 s queue wait exceeds the 15 s Ask Data text P95; targets can hold only when queueing is rare | **TL-2:** confirm that NFR.1 P95 targets are evaluated at the NFR.2 target load (10 active users) and reported separately for stress/overload |
| 11 | Provider fallback vs frozen research | Consistent: live-only fallback; never inside a matched comparison (NFR.3, Q11.11, EVAL A.6) | C |
| 12 | Research audio retention vs operational deletion | Consistent: operational temporary audio auto-deleted; research recordings follow a separate consent/retention policy still to be defined with Q08 ethics | C (policy pending) |
| 13 | Minimization vs informed confirmation | Consistent: Admin previews show what the decision needs; audit and AI context are minimized; unexplained operations are not executed (Q20.10) | C |
| 14 | Observability overhead vs local deployment | Prometheus, Grafana, Loki and Tempo compete with Whisper and Qwen3-8B for local resources | **TL-3 (conditional):** if hardware validation shows the full stack is not feasible, any reduced profile needs Team Leader approval; until then the approved stack stands |
| 15 | Audit integrity vs expiry and key rotation | Deleting expired records breaks a single HMAC chain; rotated keys are needed to verify older records | C: SDD uses one chain per retention class with checkpointed segments deleted whole, and keeps versioned keys protected until the last record under them expires |
| 16 | View changes vs catalog versioning | An Admin change to an approved view definition (Q20.4) can change the meaning of a published metric before republishing | **TL-4:** choose in the SDD between versioned (new-name) views and blocking dependent metrics until republish; either way no silent change to published metric semantics and D-44 formulas stay validated |
| 17 | E-mail recovery vs egress policy | Q11.9 names only Gemini as external egress; e-mail recovery (Q11.7) needs a trusted e-mail service | **TL-5:** e-mail recovery stays disabled until a specific e-mail service and its egress rule are approved; Admin-assisted and recovery-code paths remain |
| 18 | `SERIALIZABLE` failures vs no automatic retry | A serialization failure cannot be retried automatically | C: reject safely, audit, require a new preview and confirmation |
| 19 | Baseline dependency | D-44 is not on `main` | **TL-6 (merge-blocking, not review-blocking):** D-44 must reach `main` (for example, a pull request from `codex/docs/d-42-d-43-baseline-sync` to `main`) before D-45 is merged |

## 6. Pending detailed design specifications (not decided by D-45)

Exact physical database schema; table, column and operation allowlists; permitted DDL matrix and structural limits; administrative worker command contract, service identity and network policy; locking, phantom-record, dependent-change and schema-change handling; outbox schema and delivery protocol; audit-chain checkpointing, key rotation, expiry, deletion and verification; backup consistency and cross-store restore coordination; authentication and encryption parameters requiring hardware validation (Argon2id, throttling thresholds); exact hardware; observability retention and resource budgets; performance measurement boundaries (including recording duration) and usability methodology; coverage scope and exclusions; the availability test window; final pilot-validated thresholds; final core LLM selection; residual-risk ratings; research voice retention; and Q08 sample sizes, ethics, protocols, statistics and numerical research targets.

## 7. SRS and SDD synchronization

No SRS or SDD deliverable is stored in this repository (PROJECT_STATUS.md); the untracked local technical-document drafts were not modified. When the team updates them:

- **SRS:** add security, authentication/authorization, privacy, audit, administrative-operation, backup/recovery, performance, scalability, reliability, usability/accessibility, software-quality and acceptance requirements from SPEC §13.2, keyed by the decision IDs, plus constraints (local deployment, no paid services, synthetic data only) and assumptions (targets need pilot validation). Keep FR-01–FR-24 unchanged and trace them to D-45 where relevant.
- **SDD:** document the authentication and session lifecycle, authorization layers, database technical identities, isolated administrative worker, proposal lifecycle, confirmation and concurrency handling, Transactional Outbox, audit delivery and recovery, backup and restoration, evaluation isolation, data classification and masking, resource scheduling, observability, and deployment/security boundaries (ARCHITECTURE.md Part A D-45 section, R6–R8), and fill the §6 items without changing approved rules.

## 8. Implementation implications, verification, research and limitations

- **Implementation:** none authorized. When implementation is separately authorized, spec §20 Phase 1 privilege tests come before any LLM linkage; the verification plan is SECURITY_AND_NFR_VERIFICATION.md.
- **Verification strategy:** threat-driven security tests (SV-01–SV-21), NFR verification (NV-01–NV-07), release gates G1–G6. All planned; none executed.
- **Research implications:** Q20.9 strengthens D-44 isolation; NFR.7 adds research metrics and integrity rules without changing H-A, P2/P4 or frozen inputs; numerical thresholds stay with Q08.
- **Known limitations:** targets are initial and unvalidated; tamper-evidence is not tamper-proofing; prompt injection is mitigated, not eliminated; zero-defect acceptance applies to defined scenarios only; the TL items in §5 are open.

## 9. Exact amendment reproducibility

`CHANGE_PATCH_D-45.diff` contains the complete zero-context amendment from commit `8c39ce5c2a330313db9b542f97a7453c5e01e507`. It excludes itself to avoid recursion and includes this record and the new verification document. Apply it with `git apply --unidiff-zero docs/CHANGE_PATCH_D-45.diff` on a clean checkout of the baseline; this must reproduce every D-45 file exactly (hashes in the table below; this record and the patch are left out of the table to avoid recursion).

| File | Baseline SHA-256 (`8c39ce5`) | After D-45 SHA-256 |
|---|---|---|
| `AGENTS.md` | `3d0da97dc12ee50d4fa2be130d1323afcc648a2b3b671ed4a585d245e3563210` | `855d2ca8e56dc1a5dec6e2e67f2df87b1473a6965dc700a25589236885b70944` |
| `CLAUDE.md` | `cfc9c368cd85470fb9ac94c7b9899369147421af6c38da8a8174ab97f770ec82` | `5feaeda4406435e9ab7cb6d7d3fc8558a26ebc9b156f7e262d64464d836cfa76` |
| `PROJECT_EVOLUTION.md` | `5e8b4eebbf95980794f5db2e5f3baa6ca48f829dbb320922d16e86936e5142b7` | `6d5fc5fdf9a64677188e61ccee71026cbb3a6ce3da73b3aa7f757cb3f9696c87` |
| `PROJECT_STATUS.md` | `44408dbace3d73eff8dbab6936837760066ccc2df7c0d8c335127d96cf17ac11` | `e7ed55c915bdaf90a2eac3f6b13cb1fbd88d3d265f73e5e87332164a960733ab` |
| `README.md` | `701f677251bddd8c180c544fa5c17e0214b43a730e18f1d88c746948398e3024` | `4b1c59f5fdddfa255f5411d5542ddac6beccc3ea55529311530b7cc4e56ad2f3` |
| `docs/ARCHITECTURE.md` | `98ebf9611f67bd4420c8614cc244bb061153658b43ce9355e78e3ee489c48721` | `b311e6bb4ded56ae446e498644ec4aaeedb92954edfbc8a78c970faee8bf9415` |
| `docs/EVALUATION_PLAN.md` | `90fb3546f368c35a422cdf191e8ddae6170cf1056c6a7b0df942220d71229986` | `7af335cd6c9c98039b15fd64760808ebb7234d1c771907c2c90c0f0f626896c3` |
| `docs/README.md` | `e04eb7e15dd9c5bd23ab52fdb1219ba89e15206c1208bdbc5b68e13cab76dbec` | `de5b6a49fbb400772aa13283004a53d4aec3859d163dc976b1a2f6ebdfdbc278` |
| `docs/SPECIFICATION.md` | `8e26abcd3762e5bdaa9ce9f19ca575c144b80b197afe4c7307742633c190dfc0` | `b183320167cc8f8b8a19ab2b89ebeb80f52e5c762f342c7a808b31d284ad9468` |
| `docs/TEAM_START_HERE.md` | `e9997f1d6d122c061517755c47d13020db6936b719fa8339b0d5db04748722c1` | `a5537e1b4d06d81c79f194c320d6e28ba76b4602ed2e18d19a3d13d48c7626be` |
| `docs/SECURITY_AND_NFR_VERIFICATION.md` | (new file) | `9c373cd21cd37bfca1f4a9a34ce27ceac04aabcb42acef2cdba268891affd587` |

| Marked block | Before D-45 | After D-45 |
|---|---|---|
| `docs/SPECIFICATION.md` block | `318466df618a5dadf5068d6d994c9fc53ce7917f2b54bdd4d400b8ad09b6099a` | `399850fa83286a3e92e467caf28cd9738f3780af0a1d35f5f496fe41cba4f497` |
| `docs/ARCHITECTURE.md` Part A block | `63056d794e61c86f368bcb4f3096d017b1bea3b9fb8677c1f521bb61446f0bff` | `d6eb4b985768567bd4864c8226941812d86748797d084d103fea5d9cb0c6d9f0` |
| `docs/ARCHITECTURE.md` Part B block | `c1e6b4515e8e62b27c95b07aa75e93711d6e7b96582f3a8611b1463a15347722` | `57e64b8987413cafda255a08f26603b711c9ed8e7845636fc6a905dbf3ece430` |
| `docs/EVALUATION_PLAN.md` Part B block | `86804ecddf767cc56c597e8293c38e8709fc7efa374c0ce72250ed188a66f988` | unchanged |
