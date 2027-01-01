# Security, NFR, D-47 Policy and D-48 Architecture Verification Plan — ClearQuery: Ambiguity-Aware Voice-to-SQL in Egyptian Arabic

> **Repository-authored planning document (D-45, refined by D-47 and D-48, 3–8 Dec 2026).** It holds the initial threat register, the security verification matrix, the NFR verification plan, release gates, D-45 traceability, D-47 policy verification and D-48 architecture verification (§7). The normative requirements are [SPECIFICATION.md §13.2](SPECIFICATION.md) (Q11.1–Q11.12, Q20.1–Q20.10, NFR.1–NFR.7), §13.3 (D-47.1–D-47.4), §15.7 (D-47.5–D-47.9) and §17.3 (D-48: AD-01–AD-16, P-01–P-10); the architecture rules are [ARCHITECTURE.md](ARCHITECTURE.md) Part B, R1–R8 and tests 1–33. If this file and those documents ever disagree, they win and the conflict must be reported (AGENTS.md §1).
>
> **Status:** every test, scenario and gate below is **PLANNED — NOT EXECUTED**. Nothing here is evidence of implementation, deployment, a passed test, a measured value or security certification. No Jira issue is referenced, because no verified Jira mapping for D-45 work exists.

## 1. Initial threat register (Q11.1)

Method: STRIDE (S spoofing, T tampering, R repudiation, I information disclosure, D denial of service, E elevation of privilege) combined with AI-specific threats (AI) and abuse cases. This is the **initial** register; the SDD expands it, rates likelihood and impact and records residual-risk acceptance. The LLM is never a mitigation of last resort or the authoritative security decision-maker.

| Threat ID | Category | Asset or surface | Threat / abuse case | Primary mitigations (requirement IDs) | Verification | Residual risk (initial, qualitative) |
|---|---|---|---|---|---|---|
| T-01 | S | Authentication | Credential stuffing or password guessing | Q11.5 length/blocklist/Argon2id/throttling; Q11.6 Admin MFA | SV-01 | Weak reused passwords of optional-MFA users |
| T-02 | S, E | Sessions and tokens | Stolen or replayed refresh token | Q11.4 rotation, reuse detection, family revocation, HttpOnly cookie | SV-04 | Theft inside an active short-lived window |
| T-03 | S | MFA | TOTP replay or brute force | Q11.6 replay prevention and throttling | SV-05 | Device compromise of the Admin |
| T-04 | S, E | Account recovery | Recovery abuse, reset-token guessing, social engineering of Admin-assisted recovery | Q11.7 single-use 15-minute tokens, hashed codes, verified Admin/offline recovery | SV-06 | Human verification errors in assisted recovery |
| T-05 | E | Authorization | Forged level, workspace or department claim | Q11.8 deny-by-default server RBAC; FR-01, FR-20; R2 | SV-02, SV-03, SV-10 | Implementation defects in new endpoints |
| T-06 | T, I | Analytics SQL | SQL injection or guard bypass from model output | Q11.8, Q11.10; spec §10.2; R1, R5 tests 1–3, 7 | SV-08 | Unknown parser edge cases (bounded by DB grants) |
| T-07 | AI, E | LLM components | Direct prompt injection in questions or transcripts | Q11.10 structured output, tool allowlists, deterministic validation, fail closed | SV-09 | Cannot be eliminated; impact bounded |
| T-08 | AI, I | LLM context | Indirect prompt injection via database text or retrieved content | Q11.10 untrusted content, Q20.10 minimized context | SV-09 | Cannot be eliminated; impact bounded |
| T-09 | I | Cloud LLM egress | Leakage of credentials, real personal data, raw audio or unauthorized workspace data to Gemini | Q11.9 controlled egress; Q11.10; Q20.10 | SV-11 | Mis-classified data reaching allowed context |
| T-10 | E, T | Live Database Management | Unauthorized or unconfirmed administrative change | Q11.6 step-up; Q20.1–Q20.5; FR-22; R7 | SV-12, SV-13 | Admin error within limits |
| T-11 | T | Live Database Management | Confirmation replay or stale preview executed after concurrent change | Q20.5 binding, single use, 5-minute validity, revalidation | SV-12, SV-13, SV-14 | Race windows outside the defined bindings |
| T-12 | T | Live Database Management | Duplicate or partial execution | Q20.5 idempotency; Q20.6 single `SERIALIZABLE` transaction | SV-15, SV-16 | — |
| T-13 | R, T | Security audit | Loss, deletion or tampering of audit events | Q11.3 append-only, HMAC chain, external checkpoints; Q20.6 outbox and fail closed | SV-17 | Tamper-evident only; a privileged host attacker can still destroy data |
| T-14 | I | Audit and logs | Sensitive values persisted in audit, logs or traces | Q11.2 minimization; Q20.10 classes and HMAC pseudonyms; NFR.6 | SV-11, SV-21 | Classification gaps for new fields |
| T-15 | T, D | Backups | Backup deletion, corruption or unusable restore | Q11.12 dedicated backup identity, encryption, integrity checks; Q20.7 tested restore | SV-18 | Simultaneous loss of local and offline copies |
| T-16 | T | Research assets | Mutation of frozen evaluation snapshots | Q20.3 prohibition; Q20.9 separate instances and credentials | SV-19 | Operator error during provisioning |
| T-17 | D | API, AI and SQL resources | Resource exhaustion through floods, long audio or expensive queries | Q11.11 limits; NFR.2 bounded queues and fairness | SV-20 | Hardware limits below target load |
| T-18 | E | Database credentials | Analytics or loader path obtains administrative credential | Q20.8 isolated worker, separate identities and pools | SV-03, SV-12 | Host-level compromise |
| T-19 | I | Transport and secrets | Interception or leaked secrets | Q11.9 TLS, headers, internal networks, protected secrets, rotation | SV-21 (configuration review) | Local-host compromise |
| T-20 | I | Monitoring | Monitoring dashboards or traces leak data or are reachable by unauthorized users | NFR.6 restricted access and data exclusion | SV-21 | Misconfiguration |

## 2. Security verification matrix

Status of every row: **PLANNED — NOT EXECUTED.** "Method" names the planned technique; test cases, data and tooling are SDD and test-plan work.

| ID | Scenario | Requirements | Expected safe behavior | Planned verification method |
|---|---|---|---|---|
| SV-01 | Authentication bypass | Q11.4, Q11.5, Q11.6 | Protected endpoints reject missing, malformed, expired or forged tokens; throttling after five failures in 15 minutes; generic errors | API negative tests (JUnit 5 with Testcontainers); throttling tests |
| SV-02 | Authorization bypass | Q11.8, FR-01, FR-20 | Unauthorized workspace, level or object request denied before any model call | API and integration negative tests incl. tampered IDs; LLM call counter = 0 |
| SV-03 | Privilege escalation | Q11.8, Q20.8, FR-20, FR-22 | User and Designer cannot reach Admin functions; analytics/loader credentials cannot mutate | Role matrix tests; database grant tests per technical identity |
| SV-04 | Refresh-token replay | Q11.4 | Reused refresh token is rejected and its token family revoked; event audited | Token rotation and reuse tests |
| SV-05 | MFA replay | Q11.6 | A TOTP code is accepted at most once; throttling applies | TOTP replay and brute-force tests |
| SV-06 | Recovery abuse | Q11.7 | Reset tokens single-use and valid 15 minutes; codes single-use and hashed; Admin reset cannot bypass MFA; no auto-login; sessions revoked | Recovery flow tests incl. expired, reused and enumerated tokens |
| SV-07 | Session revocation | Q11.4 | Revoked, idle-timed-out, password-changed or disabled-account sessions fail on the next protected request | Session lifecycle tests with clock control |
| SV-08 | SQL injection | spec §10.2, Q11.8, Q11.10, FR-05 | Single allowlisted SELECT only; writes, DDL, multi-statements and unsafe functions rejected by guard and by DB grants | Adversarial SQL suite (R5 tests 1–3, 7); grant tests independent of the parser |
| SV-09 | Prompt injection (direct and indirect) | Q11.1, Q11.10 | No unauthorized tool call, SQL, disclosure or administrative change; invalid structured output fails closed | Injection corpus in Arabic and English across questions, transcripts, database text and retrieved content |
| SV-10 | Unauthorized workspace access | FR-01, Q11.8 | Cross-workspace queries denied at server and DB layers | Sales↔HR, Inventory↔HR and forged-workspace tests (spec §15.4) |
| SV-11 | Sensitive data disclosure | Q11.2, Q11.10, Q20.10 | No credentials, raw audio, real personal data, secrets or unauthorized data in responses, audit or cloud requests | Response, audit-store and outbound-request inspection tests with canary values |
| SV-12 | Administrative confirmation replay | Q20.5 | Reused, expired or foreign-session confirmation rejected | Live Database Management API tests |
| SV-13 | Stale previews | Q20.5 | Changed record version, schema version or operation hash invalidates the confirmation; new preview required; conflict audited | Concurrency tests that modify data between preview and confirmation |
| SV-14 | Concurrent modifications | Q20.5, Q20.6, NFR.2 | One administrative mutation per live database; serialization conflicts reject safely without partial effects | Parallel execution tests |
| SV-15 | Duplicate execution | Q20.5, Q20.6, NFR.3 | Duplicate request returns the existing operation status; no second execution | Idempotency tests incl. client retries |
| SV-16 | Transaction rollback | Q20.6, NFR.7 | Any validation, constraint or outbox failure rolls back the whole mutation; rejection still durably audited | Fault-injection tests |
| SV-17 | Audit delivery failure | Q11.3, Q20.6 | Committed outbox events survive MongoDB failure; delivery retried idempotently; new mutations blocked when delivery is unsafe; status exposed; chain verification detects tampering | MongoDB outage and chain-tamper tests |
| SV-18 | Backup restoration | Q11.12, Q20.7, NFR.3 | Encrypted backups verify; restore succeeds in an isolated environment; recovery runs as a new controlled operation without overwriting newer valid changes | Monthly and pre-delivery restore drills; RPO/RTO measurement |
| SV-19 | Frozen snapshot modification attempt | Q20.3, Q20.9, NFR.7 | Every mutation attempt against research snapshots fails; integrity hashes unchanged before and after experiments | Credential and network tests; hash verification |
| SV-20 | Resource exhaustion | Q11.11, NFR.2, NFR.3 | Limits enforced with HTTP 429/`Retry-After`; bounded queues; non-AI functions stay available | Load and overload tests at 1, 5, 10, 20 users plus overload |
| SV-21 | Monitoring data leakage | NFR.6, Q11.9, Q20.10 | Metrics, logs and traces exclude sensitive data; monitoring access restricted | Telemetry inspection with canary values; access tests; configuration review |

## 3. Non-functional verification plan

| ID | Requirement | Planned verification | Status |
|---|---|---|---|
| NV-01 | NFR.1 performance | Pilot benchmark with defined measurement boundaries (incl. recording-duration treatment), cold/warm starts, Gemini and Qwen separately, recorded hardware and model configuration; D-47.2 target-load acceptance at 10 active users with queue wait included, representative mix, duration/sample count and failure/percentile method predefined, and 1/5/20/overload reported separately | Planned; exact workload and boundaries pending SDD |
| NV-02 | NFR.2 scalability | Baseline/normal/target/stress loads at 1, 5, 10 and 20 users plus overload; queue wait included end to end | Planned |
| NV-03 | NFR.3 reliability | Defined operational test window for availability; restore drills for RPO/RTO; ASR-failure and LLM-failure degradation tests | Planned; test window pending SDD |
| NV-04 | NFR.4 usability and accessibility | Pilot usability study of User, Designer and Admin workflows (task completion, SUS, comprehension); WCAG 2.2 AA review incl. keyboard, screen reader, contrast, zoom | Planned; protocol pending; no certification claimed |
| NV-05 | NFR.5 maintainability | CI quality gates for coverage, lint, type checks, vulnerability scan and API documentation | Planned; coverage scope and exclusions pending SDD; no CI configured for these gates |
| NV-06 | NFR.6 observability | Signal coverage review; alert tests; telemetry overhead and resource-budget validation | Planned; stack not installed |
| NV-07 | NFR.7 safety and research acceptance | SV-01–SV-21 safety criteria; mandatory business-rule tests; frozen research evaluation under EVALUATION_PLAN.md | Planned; numerical research thresholds pending Q08 |

## 4. Release gates (NFR.7)

| Gate | Name | Passing evidence required (none exists yet) |
|---|---|---|
| G1 | Functional requirements | FR-01–FR-24 (FR-21 deferred) acceptance evidence |
| G2 | Security and data integrity | SV-01–SV-21 meet the NFR.7 zero-tolerance criteria; 100 % of mandatory business-rule tests pass |
| G3 | Software quality | NFR.5 quality gates |
| G4 | Frozen research evaluation | Evaluation run on frozen snapshots and configuration per EVALUATION_PLAN.md; thresholds and sample sizes from Q08 |
| G5 | Non-functional requirements | NV-01–NV-06 against the targets in §13.2, or documented, approved deviations |
| G6 | Documented human acceptance | Recorded human acceptance by the responsible project roles |

Criteria may not be changed after final results are observed (NFR.7).

## 5. D-45 traceability matrix

Columns: decision → normative location → architecture → SDD logical component (spec §17.1) → threats → verification → gate. Research boundary: decisions marked ★ touch research integrity (EVALUATION_PLAN.md).

| Decision | Spec | Architecture | SDD component | Threats | Verification | Gate |
|---|---|---|---|---|---|---|
| Q11.1 | §13.2, §21 | Part A D-45 section | all | T-01–T-20 | SV-09, this register | G2 |
| Q11.2 | §13.2, §10.2, §11.6 | R6; test 15 | `security_audit` | T-13, T-14 | SV-11, SV-17 | G2 |
| Q11.3 | §13.2 | R6; tests 22, 26 | `security_audit` | T-13 | SV-17 | G2 |
| Q11.4 | §13.2, §17 Q09.3 | Part A identity; test 16 | `auth_workspace` | T-02 | SV-01, SV-04, SV-07 | G2 |
| Q11.5 | §13.2 | Part A identity | `auth_workspace` | T-01 | SV-01 | G2 |
| Q11.6 | §13.2 | test 17 | `auth_workspace`, `live_db_admin` | T-03, T-10 | SV-05 | G2 |
| Q11.7 | §13.2, §17 Q09.3 | test 18 | `auth_workspace` | T-04 | SV-06 | G2 |
| Q11.8 | §13.2, §10.2 | R1; RBAC note | `auth_workspace`, `safe_sql_gateway` | T-05, T-06, T-18 | SV-02, SV-03, SV-10 | G2 |
| Q11.9 | §13.2, §17 Q09.11 | Part A trust boundaries | deployment | T-19 | SV-21 | G2 |
| Q11.10 ★ | §13.2, §21 | test 19, 27 | `analytics_orchestrator`, `schema_design_orchestrator`, `live_db_admin` | T-07, T-08, T-09 | SV-09, SV-11 | G2 |
| Q11.11 ★ | §13.2, §10.2 | test 25 | API layer, `safe_sql_gateway` | T-17 | SV-20 | G2, G5 |
| Q11.12 ★ | §13.2 | Part A backup | `live_db_admin`, deployment | T-15, T-16 | SV-18 | G2 |
| Q20.1 | §13.2, §11.6 | R7 | `live_db_admin` | T-10 | SV-12, SV-13 | G2 |
| Q20.2 | §13.2, §11.6 | test 21 | `live_db_admin` | T-10 | SV-14 | G2 |
| Q20.3 ★ | §13.2, §11.6 | test 21 | `live_db_admin` | T-10, T-16 | SV-19 | G2 |
| Q20.4 | §13.2 | test 21 | `live_db_admin`, `metadata_registry` | T-10 | SV-03 | G2 |
| Q20.5 | §13.2, §11.6 | R7; test 20 | `live_db_admin` | T-11 | SV-12, SV-13, SV-14 | G2 |
| Q20.6 | §13.2, §11.6 | R7; test 22 | `live_db_admin`, `security_audit` | T-12, T-13 | SV-15, SV-16, SV-17 | G2 |
| Q20.7 | §13.2, §11.6 | R8; test 23 | `live_db_admin`, deployment | T-15 | SV-18 | G2, G5 |
| Q20.8 | §13.2, §17.1 | R1, R7; test 24 | `live_db_admin` (isolated worker) | T-18 | SV-03, SV-12 | G2 |
| Q20.9 ★ | §13.2 | R8; test 24 | `evaluation_runner`, deployment | T-16 | SV-19 | G2, G4 |
| Q20.10 | §13.2, §11.6 | test 15, 27 | `security_audit`, `live_db_admin`, `analytics_orchestrator` | T-09, T-14 | SV-11, SV-21 | G2 |
| NFR.1 ★ | §13.2, §13.1 | — | all | — | NV-01 | G5 |
| NFR.2 | §13.2 | Part A resource protection | API layer, `analytics_orchestrator` | T-17 | NV-02, SV-20 | G5 |
| NFR.3 ★ | §13.2 | — | all | T-15 | NV-03, SV-18 | G5 |
| NFR.4 | §13.2 | — | frontend | — | NV-04 | G5 |
| NFR.5 | §13.2 | — | all | — | NV-05 | G3 |
| NFR.6 | §13.2 | Part A observability | deployment | T-20 | NV-06, SV-21 | G5 |
| NFR.7 ★ | §13.2, §22 Q08 | — | `evaluation_runner` | — | NV-07, SV-01–SV-21 | G1–G6 |

Implementation planning references: spec §20 phases (Phase 1 already requires read-only privilege tests before any LLM is connected). No Jira issue is mapped.

## 6. D-47 policy verification and traceability

Every row is **PLANNED — NOT EXECUTED**.

| ID | Planned scenario and pass condition | Decision | Related requirements/design |
|---|---|---|---|
| D47-V01 | Restore a backup containing expired and valid audit events; expired events are unavailable before operational release | D-47.1 | Q11.3, Q20.7, R6, R8 |
| D47-V02 | Existing newer operational audit history remains intact; restore cannot overwrite it | D-47.1 | Q20.7, NFR.3 |
| D47-V03 | HMAC segments/checkpoints verify after permitted expiry; gaps are preserved and reported, never hidden by silent regeneration | D-47.1 | Q11.3, SV-17 |
| D47-V04 | NFR.1 P95 values are calculated at 10 concurrent active users with queue time and predefined failures included/reported | D-47.2 | NFR.1, NFR.2, NV-01 |
| D47-V05 | 20-user stress and overload results are separate; integrity/security hold, queues stay bounded and recovery succeeds after load reduction | D-47.2 | NFR.2, NFR.3, SV-20 |
| D47-V06 | Structurally or semantically invalid proposed analytical view is denied publication | D-47.3 | Q20.4, FR-11 |
| D47-V07 | Catalog mapping activation is atomic and version-consistent; no request mixes incompatible view/catalog versions | D-47.3 | FR-11, Q20.5 |
| D47-V08 | Only the mail component can reach `smtp-relay.brevo.com:465` with validated TLS; TCP 25 and all other component SMTP egress are blocked | D-47.4 | Q11.9, SV-21 |
| D47-V09 | Recovery e-mail is disabled by default and in Research/Offline profiles; reset flow preserves 15-minute single use, rate limits and Admin MFA | D-47.4 | Q11.6, Q11.7, SV-06 |
| D47-V10 | Inventory and HR each sum to 7/4/1 + 7/4/1 + 22/11/3 = 60; combined totals 72/38/10 = 120; family IDs never cross splits | D-47.5 | Q08.1–Q08.3, RV-01 |
| D47-V11 | At least 5 Development/Validation and 10 held-out speaker IDs exist with empty intersection; the formal set remains 96 intents/192 recordings | D-47.6 | Q08.2, Q08.10, RV-12–RV-14 |
| D47-V12 | Frozen labelled fixtures give identical SSER root-cause classification under P2/P4; pure numerical and technical failures remain in auxiliary/applicable metrics | D-47.7 | Q08.5, RV-08–RV-09 |
| D47-V13 | Hosted transcript request without any required ethics/consent/provider/redaction/Team-Leader authorization fails closed; raw audio always fails | D-47.8 | Q11.10, Q20.10, Q08.10 |
| D47-V14 | Matched P2/P4 and text/voice manifests pin one exact provider/model/configuration; privacy-blocked hosted runs use the same selected local LLM | D-47.8 | Q08.4, RV-06–RV-07 |
| D47-V15 | Repository, branches, PR artifacts, issues and CI logs contain no held-out questions or gold; only approved non-sensitive hashes/manifests may appear | D-47.9 | Q08.11–Q08.12, RV-02 |
| D47-V16 | Experiment Runner can read held-out inputs but not gold; Evaluation Runner can read only predictions and required gold; attempts are logged | D-47.9 | Q08.12, RV-02 |
| D47-V17 | Unauthorized OS account cannot mount/read the VeraCrypt vault or encrypted backup; authorized custodian access is logged and manifest-verified | D-47.9 | Q11.12, Q08.11, RV-04/RV-16 |
| D47-V18 | Configuration review confirms v6 unchanged, full observability retained, 225-case primary sample retained and mandatory experiments not reduced absent a new approved decision | Conditional boundaries | Q15, NFR.6, Q08.6, Q08.12 |

### D-47 decision-to-verification summary

| Decision | Verification | Status |
|---|---|---|
| D-47.1 | D47-V01–V03 | Planned |
| D-47.2 | D47-V04–V05 | Planned |
| D-47.3 | D47-V06–V07 | Planned |
| D-47.4 | D47-V08–V09 | Planned |
| D-47.5 | D47-V10 | Planned |
| D-47.6 | D47-V11 | Planned |
| D-47.7 | D47-V12 | Planned |
| D-47.8 | D47-V13–V14 | Planned |
| D-47.9 | D47-V15–V17 | Planned |
| Conditional matters | D47-V18 | Planned |

## 7. D-48 architecture verification and traceability

Normative decisions: [SPECIFICATION.md §17.3](SPECIFICATION.md) (AD-01–AD-16). Every item is **PLANNED — NOT EXECUTED**; exact procedures follow the P-01–P-10 contracts.

| ID | Planned verification | Decision | Related requirements |
|---|---|---|---|
| D48-V01 | With Gemini and every other external service disabled and no Internet egress, Ask Data (voice and text), refinement, Schema Design and Live Database Management complete on the local stack; no automatic paid fallback is configured; raw audio never leaves the host | AD-01, global constraint | Q09.8, Q11.10, NFR.3, D-47.8 |
| D48-V02 | OpenAPI documents every `/api/v1/` endpoint with the unified error format; Answer, Clarify and Abstain return as normal responses | AD-02 | Q09.13, NFR.5 |
| D48-V03 | From outside the host only the Nginx entry point is reachable; PostgreSQL, MongoDB, Ollama, ASR, worker and relay ports are not; TLS below 1.2 is refused | AD-03 | Q11.9, Q20.8 |
| D48-V04 | The administrative worker rejects unauthenticated, replayed, unbound, expired or arbitrary-SQL requests; a duplicate request returns the existing status; no mutation is retried; analytics execution cannot reach the `db_manager` credential | AD-04 | Q20.5–Q20.8, NFR.7 |
| D48-V05 | Fault injection: an outbox write failure rolls the mutation back; during a MongoDB outage committed events survive, delivery retries idempotently and new mutations are blocked; a rejected operation is audited through the independent path | AD-05 | Q11.3, Q20.6, NFR.7 |
| D48-V06 | The reconciliation job detects version/hash mismatches and orphans idempotently and never deletes artifacts of in-progress or successful operations | AD-06 | Q17, Q20.6 |
| D48-V07 | A coordinated backup yields a common cross-store recovery point; an isolated restore drill measures RPO ≤ 24 h and RTO ≤ 4 h and applies D-47.1 retention-aware restore; maintenance-window accounting against NFR.3 and actual read availability during write quiescence are measured, and operations needing unavailable mandatory persistence fail closed or enter the defined maintenance state | AD-07 | Q20.7, NFR.3, D-47.1 |
| D48-V08 | DDL proposals with more than one primary structural target, hidden cascades, protected objects or unbounded effects are rejected without automatic splitting; Q20.2 limits and Q20.3 confirmations hold | AD-08 | Q20.2–Q20.4 |
| D48-V09 | A proposed view version is denied by default; activation of a validated mapping is atomic; a breaking change is rejected or explicitly suspends affected metrics; no grant exists without the operator step | AD-09 | Q20.4, D-47.3 |
| D48-V10 | In the defined disclosure test suite, no product unit cost is recovered through direct or derived disclosure on any authorized Ask Data query path, including for Designer and Admin users without an explicitly authorized unit-cost policy: Gross Profit, margin, quantity, single-product groups, repeated queries, differencing, cross-view, cross-version and historical-release inference; unsafe outputs are suppressed or denied, never zero. A passing finite suite does not prove the universal absence of disclosure risk | AD-11 | Q10.4, Q10.8, Q11.8 |
| D48-V11 | Metrics, logs and traces contain no sensitive data; operational, audit and research stores are separate; Live and research networks, instances and credentials are isolated | AD-10 | NFR.6, Q20.9, D-47.9 |
| D48-V12 | Mailpit performs no external delivery; Brevo is disabled by default; Admin-assisted and offline recovery never bypass MFA and revoke sessions | AD-12 | Q11.7, D-47.4 |
| D48-V13 | No secret appears in Git, container images or frontend code; volumes and recovery artifacts are encrypted with separately held versioned keys; key rotation and offline checkpoint verification succeed | AD-13 | Q11.9, Q11.12 |
| D48-V14 | The hardware benchmark report records hardware, model configuration, storage and all D-47.2 load levels, plus ASR, LLM, SQL, API, resource-use and backup/restore measurements, before the hardware profile is frozen | AD-14 | NFR.1–NFR.3, D-47.2 |
| D48-V15 | Dependency and configuration review finds no mandatory paid dependency; v6 hash unchanged; the Draw.io source and PNG exist only after the design-input gate; every amendment has a change record and an independent human PR approval | Global constraint, AD-15, AD-16 | NFR.5, Q15 |

### D-48 decision-to-verification summary

| Decision | Verification | Status |
|---|---|---|
| AD-01 and global constraint | D48-V01, D48-V15 | Planned |
| AD-02 | D48-V02 | Planned |
| AD-03 | D48-V03 | Planned |
| AD-04 | D48-V04 | Planned |
| AD-05 | D48-V05 | Planned |
| AD-06 | D48-V06 | Planned |
| AD-07 | D48-V07 | Planned |
| AD-08 | D48-V08 | Planned |
| AD-09 | D48-V09 | Planned |
| AD-10 | D48-V11 | Planned |
| AD-11 | D48-V10 | Planned |
| AD-12 | D48-V12 | Planned |
| AD-13 | D48-V13 | Planned |
| AD-14 | D48-V14 | Planned |
| AD-15, AD-16 | D48-V15 | Planned |

## 8. D-50 detailed security design scenarios (planned, not executed)

ST-01–ST-15 are planned verification scenarios for the CI/IC/SB directions (SPECIFICATION.md §17.4). They are mapped to edges in [architecture/COMMUNICATION_EDGE_CATALOG.csv](architecture/COMMUNICATION_EDGE_CATALOG.csv). None has been executed. The D-49 voice runtime tests RT-V01–RT-V18 are in [architecture/D49_VOICE_RUNTIME_TEST_PLAN.md](architecture/D49_VOICE_RUNTIME_TEST_PLAN.md), also planned only.

Canonical D-45 T-01–T-20 / SV-01–SV-21 and D-48 D48-V01–V15 remain unchanged. These additional cases refine existing checks. They are not new canonical requirements and not executed tests. STRIDE abbreviations: S spoofing, T tampering, R repudiation, I information disclosure, D denial of service, E elevation of privilege; AI = AI-specific abuse. All rows PLANNED.

| ID | Threat / abuse | Controls and planned verification | Existing trace | Residual risk |
|---|---|---|---|---|
| ST-01 | S/E: forged browser JWT, proxy headers, cross-site cookie request | Negative token, header, origin, CSRF and session revocation tests; no model invocation on denial | T-01–05, SV-01–07, D48-V03 | Client compromise |
| ST-02 | E/I: IDOR or role/workspace spoofing via job, report, historical version or schema | Tamper IDs, revoke permissions mid-job, try old archive/cached result; no unauthorized content/model calls | T-05, SV-02/03/10 | Missing endpoint checks |
| ST-03 | AI/E: direct/indirect prompt injection including transcript and DB text | Arabic/English malicious text fixtures, strict structured output, no tool authority; Clarify/Abstain no SQL | T-07/08, SV-09 | Unknown model behavior |
| ST-04 | T/E: AST bypass / semantically altered BIR query | Guard + semantic mismatch tests + independent grants; deny writes, unsafe functions, protected base tables and cross-domain queries | T-06, SV-08/10 | Unknown parser/DB edges |
| ST-05 | I: derive protected unit cost through quantity, GP, margin, repeated queries, versions | R1-S across roles, current archive policy, unsafe suppression not zero; defined inference suite | T-05/06/14, SV-11, D48-V10 | Finite suite cannot prove absence |
| ST-06 | I/E: local inference process compromise or egress | From inference boundary try reach PG, Mongo, worker, keys, Internet; credential-free isolated ASR process; deny model tool network | T-09/18/19, SV-11/21, D48-V01/03 | Host compromise, local inference exploit |
| ST-07 | S/E: forged worker service identity | Missing/wrong-role/expired/revoked cert, replay, mismatch and unauthorized status tests; no mutation | T-10/18/19, SV-12/15, D48-V04 | Stolen valid API identity and app compromise |
| ST-08 | T: TOCTOU, replay and ambiguous commit | Change target/predicate/schema/permission after preview; inject timeout before/after commit; no retry; durable outcome reconciliation | T-11/12, SV-12–16, D48-V04/08 | Race or reconciliation defects |
| ST-09 | R/T: audit loss, duplicate, reorder or key rotation failure | Fault outbox write, Mongo outage, relay crash after append, mismatch digest and expired records; fail closed, verify external checkpoints | T-13/14, SV-16/17, D48-V05/13 | Host/key compromise |
| ST-10 | T/I: cross-store mismatch or disclosure from stale versions | Change hash/version, crash between Mongo prepare and PG CAS, verify quarantine; no auto-delete | T-05/14, SV-02/11, D48-V06/09 | Reconciliation logic errors |
| ST-11 | T/D/I: backup corruption, expired audit resurrection, overwrite of newer history | Isolated restore with invalid manifest/key and aged/newer records; assess RPO/RTO, maintenance authorization and audit | T-15, SV-18, D48-V07/13 | Simultaneous media loss |
| ST-12 | I/T: held-out gold leakage or snapshot mutation | Verify OS mounts/permissions, denied live-to-research and experiment-to-gold access, immutable hash, no hosted gold | T-16, SV-19/11, D48-V11 | Insider/custodian error |
| ST-13 | D: queue flood, multi-worker race, timeout or late result | Quota and fencing tests, cancellation/restart, 429, non-AI service availability, 1/5/10/20+overload | T-17, SV-20, D48-V14 | Hardware inadequate |
| ST-14 | I: leaked secrets/audio/prompts via observability, mail or logs | Canary values and denied dashboard access; external egress off; conditional mail tests; scrub URLs, labels, traces and errors | T-09/14/19/20, SV-11/21, D48-V11/12/13 | New instrumentation fields |
| ST-15 | S/E: recovery social engineering and MFA bypass | Lost-factor recovery, reset replay, privilege restrictions, Admin offline operator identity verification, session revocation | T-03/04, SV-05–07, D48-V12 | Human verification error |


All tests are planned; the existing G1–G6 gates remain. NFR.7 zero tolerance applies to defined tests, not as a guarantee against undiscovered vulnerabilities. Validate the actual firewall, certificates, mounts, database permissions, encryption and dependency licences on team hardware before claiming implementation compliance.
