# Change Record D-50 — Detailed Architecture, Communication Interfaces and Security Design Baseline

## 1. Authorization and baseline

| Field | Value |
|---|---|
| Decision | D-50 (the next free ID: D-49 is voice input everywhere) |
| Design directions approved | 8 December 2026, by the Project Team Leader (CQP-37): CI-01–CI-08, IC-01–IC-09, SB-01–SB-06 |
| Repository integration authorized | 9 December 2026, by the Project Team Leader and repository owner, Amr Heiba, in the AI session (final approval of the Rev1b proposal, Option A) |
| Baseline | `90fa13acbe53ea0fe5091c50c2237d9fcd9867e3` (`main`, merge of PR #16; includes D-48 PR #14 and D-49 PR #15) |
| Branch | `docs/cqp-37-d-50-detailed-architecture` |
| Trigger | CQP-37: final architecture documentation for the SDD (Chapter 4) |

The two dates differ on purpose: the design decisions are dated by their approval, and this record is dated by the day they were integrated into the repository.

## 2. Decision

1. **23 directions recorded** as SPECIFICATION.md §17.4: CI-01–CI-08 (communication interfaces), IC-01–IC-09 (internal contracts) and SB-01–SB-06 (security boundaries). They refine D-48 AD-01–AD-16 and keep Zero Mandatory Paid Dependencies. Together with the 16 AD directions they make 39 approved directions.
2. **Design package** `docs/architecture/`: component catalogue (11 modules), 24 draft ports, public API draft (OpenAPI `1.0.0-draft.5`: 62 operations, 58 paths, 75 schemas), the edge catalogue (67 edges, 8 trust zones), lifecycles, security and access policy, worker/outbox and recovery contracts, D-49 conformance traceability and planned runtime tests, QA evidence, scripts, and the editable diagrams (academic Figure 4.1 v1.2.3; ten detailed views v1.1.2).
3. **D-49 voice input reflected.** The diagrams carry E66 and E67 (65 → 67 edges). The OpenAPI draft reuses `POST /analytics/transcribe` with no new endpoint: authorization before audio admission, purpose and context binding (workspace or sandbox, target and version, expected schema version), single-use confirmed transcripts whose three fields are an all-or-nothing group, and re-authorization at consumption.
4. **Planned verification only.** ST-01–ST-15 (SECURITY_AND_NFR_VERIFICATION.md §8) and RT-V01–RT-V18 are planned, not executed.

## 3. What D-50 does not change

- Scope, requirement IDs, the frozen Abstract, the title, the v6 diagram (SHA-256 `62d3743e…0653`), the D-42–D-49 decisions, P-01–P-10 (IDs and meaning, including R4 class-naming coordination and R5 independent database review under P-07).
- AGENTS.md and CLAUDE.md (see section 4).
- Nothing is implemented, deployed, granted, penetration-tested, restore-tested, benchmarked, licence-checked or evaluated. CQP-37 is not Done.

## 4. Stale references in protected files (reported, not modified)

| File | Location | Current text | Needs separate authorization |
|---|---|---|---|
| AGENTS.md | §5 step 2 | "The next decision after D-47 is **D-48**" | "…after D-50 is **D-51**" |
| AGENTS.md | §3 rule 4 | Lists D-42–D-47 (D-49 updated the D-42 clause only) | Add D-48 and D-50 boundary sentences |
| AGENTS.md | §2 | Stage bullets stop at D-47 | Mention the D-48–D-50 design baselines |
| CLAUDE.md | Claude Code notes | "D-42 through D-47 are the current … baseline" | "D-42 through D-50" |

PROJECT_EVOLUTION.md already says the next decision is D-51 after this change.

## 5. Exact before and after text

Generated from `git diff -U0 90fa13a` of the modified tracked files. Hunk headers give old/new line numbers. The new files under `docs/architecture/` are listed in section 6 with their hashes.

### `PROJECT_EVOLUTION.md`

**Change 1** (`@@ -144,0 +145 @@`)

Before:

````text
(none: inserted lines)
````

After:

````text
| D-50 | 9 Dec | **Detailed architecture, communication interfaces and security design baseline (directions approved by the Project Team Leader on 8 Dec 2026, CQP-37; integration into the repository authorized on 9 Dec 2026):** CI-01–CI-08, IC-01–IC-09 and SB-01–SB-06 recorded (spec §17.4), refining D-48 AD-01–AD-16; Zero Mandatory Paid Dependencies preserved; `docs/architecture/` package with editable academic Figure 4.1 v1.2.3 and detailed views v1.1.2; 39 directions, 11 modules, 67 edges, 8 trust zones; D-49 voice input reflected (E66/E67, OpenAPI `1.0.0-draft.5`). P-01–P-10 remain open. Design only: nothing implemented, deployed, granted, tested or measured. [docs/CHANGE_RECORD_D-50.md](docs/CHANGE_RECORD_D-50.md) |
````

**Change 2** (`@@ -146 +147 @@`)

Before:

````text
New decisions continue from **D-50** (change protocol: [AGENTS.md](AGENTS.md#5-change-protocol), whose "next decision" sentence still names D-48 and is updated only with separate authorization; see [docs/CHANGE_RECORD_D-48.md](docs/CHANGE_RECORD_D-48.md) §4).
````

After:

````text
New decisions continue from **D-51** (change protocol: [AGENTS.md](AGENTS.md#5-change-protocol), whose "next decision" sentence still names D-48 and is updated only with separate authorization; see [docs/CHANGE_RECORD_D-48.md](docs/CHANGE_RECORD_D-48.md) §4).
````

### `PROJECT_STATUS.md`

**Change 1** (`@@ -3 +3 @@`)

Before:

````text
**As of:** 8 December 2026 (SRS & SDD phase; D-42 through D-48 confirmed by the Project Team Leader; D-49 authorized by Sayed Abdo with the Team Leader's agreement as reported by Sayed Abdo) · **Baseline:** V3.1 team-approved planning baseline · **Source package:** `MIU_VoiceToSQL_V3_1_FINAL_REGISTRATION_READY_2026-10-23.zip` (manifest SHA-256 `a5976cd1e639a2cff3a1e1a45c3e9208b275a411485bf2c0da9cb65d9d858684`; 33/33 files verified)
````

After:

````text
**As of:** 9 December 2026 (SRS & SDD phase; D-42 through D-48 and D-50 confirmed by the Project Team Leader; D-49 authorized by Sayed Abdo with the Team Leader's agreement as reported by Sayed Abdo) · **Baseline:** V3.1 team-approved planning baseline · **Source package:** `MIU_VoiceToSQL_V3_1_FINAL_REGISTRATION_READY_2026-10-23.zip` (manifest SHA-256 `a5976cd1e639a2cff3a1e1a45c3e9208b275a411485bf2c0da9cb65d9d858684`; 33/33 files verified)
````

**Change 2** (`@@ -24,0 +25 @@`)

Before:

````text
(none: inserted lines)
````

After:

````text
| Detailed architecture & security design (D-50, CQP-37) | **APPROVED DESIGN DIRECTIONS (approved 8 Dec 2026, recorded 9 Dec 2026), NOT IMPLEMENTED, DEPLOYED OR VERIFIED; CQP-37 NOT DONE** | CI-01–CI-08, IC-01–IC-09, SB-01–SB-06; `docs/architecture/`; static QA only (95 diagram checks PASS, 1 MANUAL not counted as a pass, 21/21 mutations, 67/67 edges; 46/46 D-49 contract checks, 29/29 contract mutations; RT-V01–RT-V18 planned, not executed); independent human review pending |
````

**Change 3** (`@@ -108 +109 @@`)

Before:

````text
1. **SRS & SDD (current):** prepare, review and finalize the SRS & SDD from the canonical D-42–D-48 baseline. D-48 approves the architecture design baseline AD-01–AD-16 (SPECIFICATION.md §17.3); its open contracts P-01–P-10, starting with the P-02 interfaces and P-03 trust boundaries needed for Communication & Interfaces, remain SDD work. D-47 resolves the nine direct policy questions and confirms academic scope approval; remaining work is the Q12 formal-evidence residual, conditional Q15, the still-pending research specifications in [docs/RESEARCH_EVALUATION_PROTOCOL.md](docs/RESEARCH_EVALUATION_PROTOCOL.md) §15, D-44 physical-schema/metric edge cases, the D-45 pending detailed specifications (SPECIFICATION.md §13.2, last paragraph; [docs/CHANGE_RECORD_D-45.md](docs/CHANGE_RECORD_D-45.md) §6) and D-45/D-47 implementation mechanics. These are not automatically unresolved scope decisions. **Done:** registration form submitted and accepted; Proposal Document, Presentation and 10% PoC submitted; Proposal Discussion passed (Project Team Leader, 1 Dec 2026). *History, Sprint 0 internal checkpoints (27 Oct plan; [docs/SPRINT_0.md](docs/SPRINT_0.md)):*
````

After:

````text
1. **SRS & SDD (current):** prepare, review and finalize the SRS & SDD from the canonical D-42–D-50 baseline. D-48 approves the architecture design baseline AD-01–AD-16 (SPECIFICATION.md §17.3); its open contracts P-01–P-10, starting with the P-02 interfaces and P-03 trust boundaries needed for Communication & Interfaces, remain SDD work. D-47 resolves the nine direct policy questions and confirms academic scope approval; remaining work is the Q12 formal-evidence residual, conditional Q15, the still-pending research specifications in [docs/RESEARCH_EVALUATION_PROTOCOL.md](docs/RESEARCH_EVALUATION_PROTOCOL.md) §15, D-44 physical-schema/metric edge cases, the D-45 pending detailed specifications (SPECIFICATION.md §13.2, last paragraph; [docs/CHANGE_RECORD_D-45.md](docs/CHANGE_RECORD_D-45.md) §6) and D-45/D-47 implementation mechanics. These are not automatically unresolved scope decisions. **Done:** registration form submitted and accepted; Proposal Document, Presentation and 10% PoC submitted; Proposal Discussion passed (Project Team Leader, 1 Dec 2026). *History, Sprint 0 internal checkpoints (27 Oct plan; [docs/SPRINT_0.md](docs/SPRINT_0.md)):*
````

### `docs/ARCHITECTURE.md`

**Change 1** (`@@ -15,0 +16,2 @@`)

Before:

````text
(none: inserted lines)
````

After:

````text
> **D-50** (directions approved 8 Dec 2026, recorded 9 Dec 2026, CQP-37) adds the detailed architecture, communication-interface and security design directions CI-01–CI-08, IC-01–IC-09 and SB-01–SB-06 (SPECIFICATION.md §17.4) and the design package in [architecture/](architecture/README.md), including the editable academic Figure 4.1 and the ten detailed Draw.io views. v6 above is unchanged and is not replaced. Not implementation, deployment or verification evidence.
>
````

**Change 2** (`@@ -28 +30 @@`)

Before:

````text
<!-- BEGIN AMENDED DERIVATIVE source="03_ARCHITECTURE_AND_FIGMA/ARCHITECTURE_V3_1.md" source_sha256="78b9b9d456ed6ec251c576e0afc5f8e884a82c2f0e72091a8caec2d1843d043a" derivative_sha256="ef27dd40ff6f9304f8394395c216556cf64ef9576dbc11ab634701fec9666c00" amendment="D-31,D-40,D-41,D-42,D-43,D-44,D-45,D-46,D-47,D-48,D-49" -->
````

After:

````text
<!-- BEGIN AMENDED DERIVATIVE source="03_ARCHITECTURE_AND_FIGMA/ARCHITECTURE_V3_1.md" source_sha256="78b9b9d456ed6ec251c576e0afc5f8e884a82c2f0e72091a8caec2d1843d043a" derivative_sha256="11792e4d225d81ef7a22619e0c38e198ce21d17da2a4b1fb4be36155ca8a90b2" amendment="D-31,D-40,D-41,D-42,D-43,D-44,D-45,D-46,D-47,D-48,D-49,D-50" -->
````

**Change 3** (`@@ -58,0 +61,4 @@`)

Before:

````text
(none: inserted lines)
````

After:

````text
## Detailed architecture design package (D-50; not implemented)

The component catalogue, internal and public interface drafts, the communication edge catalogue (single source for edges), request lifecycles, trust zones TB-01–TB-08, access and data policy, worker/outbox and audit/recovery contracts, traceability and the editable diagrams live in [docs/architecture/](architecture/README.md). Academic Figure 4.1 (Composition Viewpoint) supports SDD Chapter 4.1.1; the ten detailed views do not replace other owners' use-case, class, sequence or database diagrams, nor a formal deployment diagram.

````

### `docs/README.md`

**Change 1** (`@@ -39,0 +40,3 @@`)

Before:

````text
(none: inserted lines)
````

After:

````text
| [architecture/README.md](architecture/README.md) | Detailed architecture design package (D-50): component catalogue, interface and API drafts, edge catalogue, lifecycles, security policy, traceability, QA evidence and editable diagrams | Design package (not implemented) |
| [CHANGE_RECORD_D-50.md](CHANGE_RECORD_D-50.md) | Detailed architecture, communication interfaces and security design (CI/IC/SB); exact text, authorization, hashes and review status | Record |
| [CHANGE_PATCH_D-50.diff](CHANGE_PATCH_D-50.diff) | Complete replayable D-50 patch from `90fa13a` (binary-safe) | Exact amendment patch |
````

**Change 2** (`@@ -56 +59 @@`)

Before:

````text
- **`BEGIN AMENDED DERIVATIVE` … `END AMENDED DERIVATIVE`**: package text changed by repository amendments. `source_sha256` is the original package hash; `derivative_sha256` is the amended block hash. D-42–D-49 changes are recorded in their decision records and exact patches.
````

After:

````text
- **`BEGIN AMENDED DERIVATIVE` … `END AMENDED DERIVATIVE`**: package text changed by repository amendments. `source_sha256` is the original package hash; `derivative_sha256` is the amended block hash. D-42–D-50 changes are recorded in their decision records and exact patches.
````

**Change 3** (`@@ -60,2 +63,2 @@`)

Before:

````text
| `docs/SPECIFICATION.md` | `02_CURRENT_SPECIFICATION/VOICE_TO_SQL_V3_1_TEAM_APPROVED_SPEC.md` | `5116f13cfe3909dcb37cb95cef0301e203ab6fbe45541292c23e6030c1c82fc6` | Amended derivative through D-49: `e2e514b210c8cffc5cc2e65f51a11a7429a4b9fcc72f436c7ee064238a26f5bd` (after D-48: `b708fbc590eaf08670b6898cc97030cc8a16fbcff153f2b9b52772f8f3cba73c`; after D-47: `402d34544cb3042f3d842cd61ece0b5b7cb0d255417b91ccc8a4102eea29623a`; after D-46: `b960eed93e1bc85193c80f2cd72f5cab4dbf87e8d05f71af828aa1d7268d3530`; after D-45: `399850fa83286a3e92e467caf28cd9738f3780af0a1d35f5f496fe41cba4f497`) |
| `docs/ARCHITECTURE.md` Part A | `03_ARCHITECTURE_AND_FIGMA/ARCHITECTURE_V3_1.md` | `78b9b9d456ed6ec251c576e0afc5f8e884a82c2f0e72091a8caec2d1843d043a` | Amended derivative through D-49: `ef27dd40ff6f9304f8394395c216556cf64ef9576dbc11ab634701fec9666c00` (after D-48: `c5c39bb962a2defdaf98b27a7a15f537ec4cdc3e74ecb8315a381ef8f39997e4`; after D-47: `8ff1cecf1f5a0b63d1b700c4c330bff95c33ebd248220475f6aaefd7c1845d50`; after D-46: `a4900084ad71d5dafdae0257d6421b6a8408c9bfdfb38da4c41dab5ad909d0d5`; after D-45: `d6eb4b985768567bd4864c8226941812d86748797d084d103fea5d9cb0c6d9f0`) |
````

After:

````text
| `docs/SPECIFICATION.md` | `02_CURRENT_SPECIFICATION/VOICE_TO_SQL_V3_1_TEAM_APPROVED_SPEC.md` | `5116f13cfe3909dcb37cb95cef0301e203ab6fbe45541292c23e6030c1c82fc6` | Amended derivative through D-50: `4300bc479e88a97e5cfc27c49ca69ed5f80c7765a6da0b277af69735d654b9b5` (after D-49: `e2e514b210c8cffc5cc2e65f51a11a7429a4b9fcc72f436c7ee064238a26f5bd`; after D-48: `b708fbc590eaf08670b6898cc97030cc8a16fbcff153f2b9b52772f8f3cba73c`; after D-47: `402d34544cb3042f3d842cd61ece0b5b7cb0d255417b91ccc8a4102eea29623a`; after D-46: `b960eed93e1bc85193c80f2cd72f5cab4dbf87e8d05f71af828aa1d7268d3530`; after D-45: `399850fa83286a3e92e467caf28cd9738f3780af0a1d35f5f496fe41cba4f497`) |
| `docs/ARCHITECTURE.md` Part A | `03_ARCHITECTURE_AND_FIGMA/ARCHITECTURE_V3_1.md` | `78b9b9d456ed6ec251c576e0afc5f8e884a82c2f0e72091a8caec2d1843d043a` | Amended derivative through D-50: `11792e4d225d81ef7a22619e0c38e198ce21d17da2a4b1fb4be36155ca8a90b2` (after D-49: `ef27dd40ff6f9304f8394395c216556cf64ef9576dbc11ab634701fec9666c00`; after D-48: `c5c39bb962a2defdaf98b27a7a15f537ec4cdc3e74ecb8315a381ef8f39997e4`; after D-47: `8ff1cecf1f5a0b63d1b700c4c330bff95c33ebd248220475f6aaefd7c1845d50`; after D-46: `a4900084ad71d5dafdae0257d6421b6a8408c9bfdfb38da4c41dab5ad909d0d5`; after D-45: `d6eb4b985768567bd4864c8226941812d86748797d084d103fea5d9cb0c6d9f0`) |
````

**Change 4** (`@@ -78 +81 @@`)

Before:

````text
- **Amended derivatives against the package:** apply the recorded amendments in decision order. D-42–D-49 exact patch artifacts reproduce their respective baselines and current hashes.
````

After:

````text
- **Amended derivatives against the package:** apply the recorded amendments in decision order. D-42–D-50 exact patch artifacts reproduce their respective baselines and current hashes.
````

### `docs/SECURITY_AND_NFR_VERIFICATION.md`

**Change 1** (`@@ -205,0 +206,27 @@`)

Before:

````text
(none: inserted lines)
````

After:

````text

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
````

### `docs/SPECIFICATION.md`

**Change 1** (`@@ -7,0 +8 @@`)

Before:

````text
(none: inserted lines)
````

After:

````text
> - D-50 follows D-49 and records 23 Project Team Leader-approved (8 Dec 2026; recorded 9 Dec 2026) detailed architecture directions (CI-01–CI-08, IC-01–IC-09, SB-01–SB-06; §17.4) and the `docs/architecture/` design package. They refine the D-48 directions; they do not change scope, requirement IDs, the Abstract, the title or v6, and they are not evidence of implementation, deployment, physical database approval, grants, certificates, testing or measured results.
````

**Change 2** (`@@ -15 +16 @@`)

Before:

````text
<!-- BEGIN AMENDED DERIVATIVE source="02_CURRENT_SPECIFICATION/VOICE_TO_SQL_V3_1_TEAM_APPROVED_SPEC.md" source_sha256="5116f13cfe3909dcb37cb95cef0301e203ab6fbe45541292c23e6030c1c82fc6" derivative_sha256="e2e514b210c8cffc5cc2e65f51a11a7429a4b9fcc72f436c7ee064238a26f5bd" amendment="D-31,D-33,D-40,D-41,D-42,D-43,D-44,D-45,D-46,D-47,D-48,D-49" -->
````

After:

````text
<!-- BEGIN AMENDED DERIVATIVE source="02_CURRENT_SPECIFICATION/VOICE_TO_SQL_V3_1_TEAM_APPROVED_SPEC.md" source_sha256="5116f13cfe3909dcb37cb95cef0301e203ab6fbe45541292c23e6030c1c82fc6" derivative_sha256="4300bc479e88a97e5cfc27c49ca69ed5f80c7765a6da0b277af69735d654b9b5" amendment="D-31,D-33,D-40,D-41,D-42,D-43,D-44,D-45,D-46,D-47,D-48,D-49,D-50" -->
````

**Change 3** (`@@ -963,0 +965,34 @@`)

Before:

````text
(none: inserted lines)
````

After:

````text
### 17.4 Detailed architecture, communication interfaces and security design (D-50; CI/IC/SB)

Approved by the Project Team Leader on 8 Dec 2026 (CQP-37) and recorded in the repository under D-50 on 9 Dec 2026. These 23 directions refine D-48 AD-01–AD-16 under the Zero Mandatory Paid Dependencies constraint. The design package is `docs/architecture/` (component catalogue, internal and public interface drafts, communication edge catalogue, lifecycles, security and access policy, worker/outbox and recovery contracts, traceability, editable Draw.io sources). Detailed wire, physical and operating values not stated below remain open under P-01–P-10.

| ID | Approved direction | Refines |
|---|---|---|
| CI-01 | Resource-oriented REST `/api/v1` with an OpenAPI contract | AD-02 |
| CI-02 | REST with bounded background execution and client polling | AD-02 |
| CI-03 | Typed Python Protocols and Pydantic DTOs between application modules | AD-02 |
| CI-04 | Business outcomes (Answer / Clarify / Abstain) separate from HTTP technical errors | AD-02 |
| CI-05 | Ollama over internal HTTP; local Faster-Whisper behind a typed adapter | AD-01, AD-02 |
| CI-06 | Separate CLI/jobs for the data loader, research runs and scheduled backup | AD-02, AD-07, AD-10 |
| CI-07 | OpenAPI plus a versioned DTO catalogue and a communication edge catalogue | AD-02, AD-15 |
| CI-08 | Explicit versioning, correlation IDs, idempotency where applicable and conflict checks | AD-02, AD-04 |
| IC-01 | PostgreSQL-backed durable job state with a bounded scheduler; no Redis or message broker | AD-02, AD-05 |
| IC-02 | Unfinished running jobs become Interrupted; no blind replay; reauthorize before resuming | AD-04 |
| IC-03 | Initial polling every 1–2 s, backoff to 5 s, honour `Retry-After` | AD-02 |
| IC-04 | Strict DTOs, opaque IDs, exact decimal strings, version/hash checks | AD-02, AD-06 |
| IC-05 | Idempotency scoped to user, action and content; initial ordinary receipt retention 24 h; administrative mutation protection independent | AD-04 |
| IC-06 | Worker channel: local CA, mutual TLS, private network and durable replay protection | AD-04, AD-13 |
| IC-07 | Five-minute confirmation window starts at the first confirmation; the second confirmation never extends it | AD-04, Q20.3 |
| IC-08 | Single logical sequencer, durable event order, idempotent delivery and an independent failed-event ingress | AD-05 |
| IC-09 | Version/hash checks, compare-and-set and reconciliation; no automatic artifact deletion | AD-06 |
| SB-01 | Default-deny networks; internal HTTPS between Nginx and FastAPI; TLS to databases; component-specific egress | AD-03 |
| SB-02 | Restricted local Faster-Whisper process separate from FastAPI; typed local ASR adapter retained | AD-01, AD-03 |
| SB-03 | Offline local CA, distinct service certificates, protected versioned keys and rotation | AD-13 |
| SB-04 | HMAC chain with independent offline checkpoints daily and at rotation, restore and governed purge | AD-05, AD-13 |
| SB-05 | Coordinated maintenance barrier across all writers, encrypted recovery manifest, isolated restore | AD-07 |
| SB-06 | Separate OS identities, mounts, credentials and profiles; restricted monitoring | AD-10, AD-13 |

**Design inventory (D-50):** 11 canonical modules (§17.1, catalogue IDs C01–C11), 67 logical communication edges, 8 trust zones (TB-01–TB-08), 24 draft internal ports, draft OpenAPI (62 operations, 75 schemas). Under D-49, the Schema Design and Live Database Management modules use the same local ASR adapter as Ask Data (edges E66, E67) through the existing transcription operation. Authorization happens before audio admission and ASR. A confirmed transcript is single use and bound to the actor, session, purpose, workspace or proposed sandbox, target and version, and expected schema version, with the transcript fields an all-or-nothing group; the actor is re-authorized at consumption. Transcript confirmation is not approval, publication or live-change confirmation.

**Boundary.** Approved design directions only. The OpenAPI document, DTOs, ports, worker/outbox wire contracts and physical grants are drafts; no physical database model, grant, certificate, key, network rule or view publication is approved or created. Static diagram checks (§ `docs/architecture/QA_AND_VALIDATION.md`) are not evidence of implementation, security, penetration, restore, performance, licence or research results.

````

### `docs/TEAM_START_HERE.md`

**Change 1** (`@@ -19 +19 @@`)

Before:

````text
| V3.1 scope and specification | Team-approved planning baseline through D-49; technology, data/business-rule, security, non-functional, research-evaluation, detailed policy and architecture-design decisions are approved but not implemented, generated, collected, run or measured |
````

After:

````text
| V3.1 scope and specification | Team-approved planning baseline through D-50 (D-49 voice input; D-50 detailed architecture design package, start at [architecture/README.md](architecture/README.md) for SDD Chapter 4); technology, data/business-rule, security, non-functional, research-evaluation, detailed policy and architecture-design decisions are approved but not implemented, generated, collected, run or measured |
````

### `docs/diagrams/README.md`

**Change 1** (`@@ -31,0 +32,2 @@`)

Before:

````text
(none: inserted lines)
````

After:

````text

Architecture diagrams (D-50: academic Figure 4.1 and the ten detailed views) are in [../architecture/diagrams/](../architecture/diagrams/); this folder keeps the use-case and sequence diagram work.
````

## 6. Files and hashes

| File | Change | SHA-256 |
|---|---|---|
| `PROJECT_EVOLUTION.md` | modified | `11f598672e546c6ba4ece39a7b82e177d9e465ef26fbd1dd60fc23bd206fc072` |
| `PROJECT_STATUS.md` | modified | `912d67d18272d0d103136da6c5de103ad63d4088ecf2dd53e8298ea2fbca3a8a` |
| `docs/ARCHITECTURE.md` | modified | `84e93144043661db3577021b77fbe3c0461614d4150eaa556c9025657b3c6f05` |
| `docs/README.md` | modified | `104a3242a869201ab83260efecd854e92ecd53c3191bbe66572097b1090db003` |
| `docs/SECURITY_AND_NFR_VERIFICATION.md` | modified | `a286b929c984eef74fa00418619599f7bb258dcf2ccaaab64f58a0c0ea8d3741` |
| `docs/SPECIFICATION.md` | modified | `03eb85277faa3765bd4ff4ab0f9373b01a7e550a970236cfb90fec1515c12f58` |
| `docs/TEAM_START_HERE.md` | modified | `475c5203065e3deb951627698e9c7fd00c21196271f59eb0b46bd28023dba5ac` |
| `docs/diagrams/README.md` | modified | `adf284f29f929a818010ffe80a8140b2eaa7e0114b8ab9afd970443fc8285f03` |
| `docs/architecture/ACCESS_AND_DATA_POLICY.md` | added | `8de4f00e4e3588d77f9d981459fe9efac271df1e11887e808989f6c13b3ac5fb` |
| `docs/architecture/API_CONTRACTS.md` | added | `7cf1fb4e24c90b3644ac90d7cbfbabeb53fa4c4b032a50de11c4ca8a2e1b713e` |
| `docs/architecture/COMMUNICATION_EDGE_CATALOG.csv` | added | `9539f3c6e4dd32dc0c312b493acca41599c8b832f0a3d616aafaf4ed7e8fea49` |
| `docs/architecture/COMPONENT_CATALOG.md` | added | `afd7766c0121ba0aae194428349895c5fbc2a97e25c62ef64337366f396cc9e7` |
| `docs/architecture/D49_CONFORMANCE_TRACEABILITY.md` | added | `ddf9e8036648bcf7225e0dea5ab91b66a51716bc9759fe7a9aa78e669537d07b` |
| `docs/architecture/D49_CONTRACT_FIXTURES.json` | added | `605d7072ca79394b02f23f7d4fa36f5b7142b6526955a037edb88c841ed55196` |
| `docs/architecture/D49_VOICE_RUNTIME_TEST_PLAN.md` | added | `bda9ec1d971004eb07ea6b5390821d966705e39a576d3749ef7b76e30a433f4e` |
| `docs/architecture/INTERFACE_CONTRACTS.md` | added | `329e92cc69110e82e18150ab830b291d5253acff145486659f9f2a25da56ca90` |
| `docs/architecture/QA_AND_VALIDATION.md` | added | `256e0ae240f3ae840aa85195588d7459cb1efe43a67a0865cbe7247c8d51f168` |
| `docs/architecture/README.md` | added | `5f6aaca75e0ae18f9f049665db9f90fd11bbd237b46aff44abe22f407a7fa1d8` |
| `docs/architecture/REQUEST_LIFECYCLES.md` | added | `1f3f0c964e861cce1c234d60160a929af3e69cca79cd050ada9bb1cf5dd68ab6` |
| `docs/architecture/SECURITY_ARCHITECTURE.md` | added | `90ecf0398a3c251a2378cc2081a67b320f2cd95c0774d8b918aa466126657c55` |
| `docs/architecture/SHA256SUMS.txt` | added | `77b4ee05830a2c24d0ba26fe04a4b1a510ca277027d2491033904ae8f6a12c31` |
| `docs/architecture/TRACEABILITY.md` | added | `a73305608dc1c983a74b3c42589ce4550154c40fc4eeecfb0cf24a372b1645d3` |
| `docs/architecture/WORKER_AUDIT_RECOVERY_SECURITY.md` | added | `43449a3e72afcfe7ad6275e22336bbb47e16a3eaff59067cbe6aab16ee6f217e` |
| `docs/architecture/WORKER_OUTBOX_CONTRACT.md` | added | `37439cfcefa6bbc0c4303374fe053d683c57d8a6c1b6d84269add4a8877da219` |
| `docs/architecture/diagrams/academic/CHAPTER_4_1_1_COMPOSITION_VIEWPOINT.md` | added | `e692e76479e3e50d38954b9f92493bc1f20a50f967a0ae2e087e851121d61ded` |
| `docs/architecture/diagrams/academic/ClearQuery_System_Architecture_Academic_v1.2.3.drawio` | added | `834f7ab5c2a40d2910db0c6802ff24f34d7b929bb8c96a0e2a8642ad11f02423` |
| `docs/architecture/diagrams/academic/ClearQuery_System_Architecture_Academic_v1.2.3.pdf` | added | `aae849541f63ed20f19c47b36b45870db333b8f14e7c36170785b70b3d970df1` |
| `docs/architecture/diagrams/academic/Figure_4.1_System_Architecture.png` | added | `4d201e8dd4926b7e8670e3f49753d19ae0b77fe341ca63bc884d11c025d1e87f` |
| `docs/architecture/diagrams/academic/Figure_4.1_System_Architecture.svg` | added | `d139b7c3ec766bf29cf9d2e1ed0cf8d842a030b7e5d06ca07ccab6d101e78850` |
| `docs/architecture/diagrams/detailed/Architecture_Edge_Coverage.csv` | added | `d5753f1e23d7c02462c908605abbd4bc60aa8ee4ea30c299b560e0c89fb8cd2a` |
| `docs/architecture/diagrams/detailed/ClearQuery_Architecture_v1.1.2.drawio` | added | `b0c57b407df819bc2dedbee958d397e03caca12a097cdbdd4e312a6e61983ada` |
| `docs/architecture/diagrams/detailed/ClearQuery_Architecture_v1.1.2.pdf` | added | `6329bdcad0167aafe08e8df09c45030dc3ee48bcb755685a53b87c889f6a2dc3` |
| `docs/architecture/diagrams/detailed/png/01_Full_System_Architecture.png` | added | `2627cd3cca02bbe6ba1b0970aded135caf564965fd1682234a757bfe53647362` |
| `docs/architecture/diagrams/detailed/png/07_Security_and_Trust_Boundaries.png` | added | `495989c2d5157c080de0499ce3e4b4c6c4256d7072973207d5b512a7d4b8251f` |
| `docs/architecture/diagrams/detailed/png/08_Deployment_and_Infrastructure.png` | added | `a1d9af98591759b9ceb300d940d4b2e0a1d0be697cc8f1b2dd1516886a469502` |
| `docs/architecture/evidence/check_results.json` | added | `f627b3bbd307db5a448b54887cc19859ea8a47efc312103c77346b8f47c33df9` |
| `docs/architecture/evidence/mutation_results.json` | added | `22770f37a9c98c06e62c1d20d4f680194cead1678271b6b204d04f717e3f7f90` |
| `docs/architecture/evidence/visual_audit_academic.json` | added | `2f1f1412de4ad910eb073b73419a3d2436ddbcfa563d3e31c6d066f3928cdc2e` |
| `docs/architecture/evidence/visual_audit_detailed.json` | added | `c76d37deb22a2995027636c88ff862516a0606c39505adaa4c95703b184ff53c` |
| `docs/architecture/evidence/voice_contract_mutation_results.json` | added | `8c08e4420aa5412b809cb1c6ed53219c919c9ba0b6c0b3249ab96de268e44219` |
| `docs/architecture/evidence/voice_contract_results.json` | added | `1b5ef7a3f11dd8b358d0a31b2c84915788cae84cb7f9438e7cea1288b61457ca` |
| `docs/architecture/openapi.public.json` | added | `82e05da7a60116279095fec61afbc1b241fbdca5731e8908434870eb7736a294` |
| `docs/architecture/scripts/academic/a4.js` | added | `bcd17671083a9329a5dc9584bdff5e5052750c2d5b287a886c55ff54cbacdbfa` |
| `docs/architecture/scripts/academic/academic_model.js` | added | `d46dc6240c4fecb044c02f89e8d41e9575a50539217c5bf264f3e8f7f54b883c` |
| `docs/architecture/scripts/academic/build.js` | added | `1d565dedc4ac6cdfb8bf5ee34f27a17bea3a711aae2be72fc592b3820ca15bbb` |
| `docs/architecture/scripts/academic/render.js` | added | `d8a241567346856d846fa13358152f6a6ab47e9a42e76323d1932a4ea9530dd0` |
| `docs/architecture/scripts/common/compare_edges.js` | added | `1083136db22a1b5f622ef6f8132d3a47d41bb32aef0d25a213f4fa6ca9cd3ce0` |
| `docs/architecture/scripts/common/visual_audit.js` | added | `7894cf0cc3d114b531c8e7670ba04c4887e915d595f388aa01c1ddd60916eb2a` |
| `docs/architecture/scripts/detailed/build.js` | added | `f2e621bddc152551e33892e4cfbd84b193a2bb394c0663cff69cc1d82ba1aa44` |
| `docs/architecture/scripts/detailed/check.js` | added | `2ecd7a34eddd5a07724c14a1c1c2635daf6992fe5fc7f1a0aa7cbb05f7b46c06` |
| `docs/architecture/scripts/detailed/model.js` | added | `40f1c9656417f7f7ea766660cb1c71e523a1927e15ff00ba55ff16ec667593f0` |
| `docs/architecture/scripts/detailed/mutate.js` | added | `2692baacde91f9bb3ca1253caeba980a8eef58410f5e3afba1493989cec04ffd` |
| `docs/architecture/scripts/detailed/render.js` | added | `cd3484d8de9a0c04d432a848b9aceae124e930f731ec276d3b465e61c110d31c` |
| `docs/architecture/scripts/detailed/semantic.js` | added | `8650cb00ee14ba6b497dab666a927a4b384369d95e332957d2c342d1aadefd71` |
| `docs/architecture/scripts/detailed/voice.js` | added | `800c4649f656c94b29b5d34a3b96de9b7ab9faa43921bc7d1e86baebf95e39f2` |
| `docs/architecture/scripts/detailed/voice_contract_check.js` | added | `008f48fbddce9e54ee34fed5663727c65b06953db7ad42244c8e1a112bccf1b1` |
| `docs/architecture/scripts/detailed/voice_contract_mutate.js` | added | `abeea81f108c40b44d808c9b236669eb83852177950f591be1674f765fe20a21` |
| `docs/architecture/scripts/detailed/voice_contract_schema.js` | added | `49263d979a02bdef9bba646abe5f575d9bb1eaeb12fab7c8214dccbad273cc90` |

Excluded from the table (self-reference): this record and `CHANGE_PATCH_D-50.diff`; their integrity is established by the replay check. `docs/architecture/SHA256SUMS.txt` lists every other file in the package.

Marked-block hashes (content between the markers, markers excluded, as in [README.md](README.md#provenance)):

| Block | After D-49 | After D-50 |
|---|---|---|
| SPECIFICATION | `e2e514b210c8cffc5cc2e65f51a11a7429a4b9fcc72f436c7ee064238a26f5bd` | `4300bc479e88a97e5cfc27c49ca69ed5f80c7765a6da0b277af69735d654b9b5` |
| ARCHITECTURE Part A | `ef27dd40ff6f9304f8394395c216556cf64ef9576dbc11ab634701fec9666c00` | `11792e4d225d81ef7a22619e0c38e198ce21d17da2a4b1fb4be36155ca8a90b2` |
| ARCHITECTURE Part B | `390658ff433a62595f03fcbfa637af9d3459eb99c5fd04ef47649a737fbc3dae` | unchanged |

Accepted diagram sources (byte-identical to the reviewed files): detailed v1.1.2 `b0c57b407df819bc2dedbee958d397e03caca12a097cdbdd4e312a6e61983ada`; academic v1.2.3 `834f7ab5c2a40d2910db0c6802ff24f34d7b929bb8c96a0e2a8642ad11f02423`.

## 7. Validation results (actual, run before commit)

See [architecture/QA_AND_VALIDATION.md](architecture/QA_AND_VALIDATION.md) for the check descriptions and limits. The results of the pre-commit run are in section 9 of the pull request description; they are not repeated here because this record is part of the tree being validated.

## 8. Reproducibility

`CHANGE_PATCH_D-50.diff` is the complete amendment from baseline `90fa13a`, including this record and excluding itself, generated with `git diff --cached --binary --full-index`. Replay on a clean baseline: `git worktree add --detach <tmp> 90fa13a`, then `git apply --binary --index docs/CHANGE_PATCH_D-50.diff`, copy the patch file in and `git add` it. `git write-tree` in the worktree must equal `git write-tree` of the committed branch.

## 9. Git, authorization and review status

| Step | Status as recorded in this file | Evidence |
|---|---|---|
| Design directions | Approved by the Project Team Leader on 8 Dec 2026 | Project Team Leader approval, as reported in the AI session |
| Integration | Authorized on 9 Dec 2026 by the Project Team Leader and repository owner | AI session |
| Feature branch, commit, push, draft pull request | Authorized with the integration. This file cannot record its own commit hash, the push or the pull-request URL | The pull request itself |
| Static checks | Run by an AI agent; see QA_AND_VALIDATION.md. AI-assisted checks, including the native draw.io session, are not independent human review | — |
| Independent human review | **Not performed** | Required by [CONTRIBUTING.md](../CONTRIBUTING.md) (P-10) |
| Merge | **Not merged.** An AI agent never approves or merges | — |
