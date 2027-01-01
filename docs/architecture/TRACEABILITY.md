# Traceability, gates and handoff (D-50)

Status: design traceability. Each row maps an approved design direction or requirement to where it is specified and drawn. No row is evidence that a control is implemented or verified. Design directions were approved by the Project Team Leader on 8 Dec 2026 and recorded under D-50 on 9 Dec 2026.

## 1. Requirements → contracts → views

The third column says where each item is drawn.

| Requirements | Contracts | Drawn on |
|---|---|---|
| FR-01, FR-20 | I01/I02 identity, workspace, protected routes | 02 (E04), 07 (C01 gate, E05) |
| FR-02 | I04/I12 transcript and voice DTOs | 03 (input, draft, confirmation, E21/E22) |
| FR-03–06, FR-14–15, FR-23 | I04/I11/I13/I14, BIR and outcomes | 03 |
| FR-07–11, FR-24 | I06/I07/I11 schema lifecycle | 04 |
| FR-12 | I22/I23 | 09 |
| FR-13 | I19/I20 | 06 (E52–E55) |
| FR-16 | I04/I05 refinement | 03 (Refinement stage) |
| FR-17–19 | I05 saved reports | 03 (E31), 06 (E32) |
| FR-21 | Excluded (D-42) | 04 prohibited panel; no template node |
| FR-22 | I08/I15/I16/I17/I18 | 05, 10 |
| Q11.1–12 | Common rules, I01/I02/I03/I09/I10/I13/I14 | 02, 07, 08, 10 |
| Q20.1–10 | I08, I15–I23 | 05, 06, 09, 10 |
| NFR.1–7 | I10/I24, all routes, lifecycle | 02 (jobs), 08 (E65, pending hardware), 10 (RPO/RTO targets) |

## 2. The 39 approved directions → pages

"Shown" means the direction ID is printed in the trace-status panel of each mapped detail page (02–10), and the control appears in that page's nodes, edges or notes. `scripts/check.js` verifies this mechanically. Page 01 is the overview: it shows AD-02, AD-03, AD-15, AD-16, CI-01 and CI-07 through its drawing and invariant notes, but it does not print the IDs.

| Direction | Pages | Visible control on the drawings |
|---|---|---|
| AD-01 | 03, 08, 09 | Local Ollama and Speech-to-Text service; Gemini optional and off; matched research provider |
| AD-02 | 01, 02, 07 | REST /api/v1 + typed in-process ports I01–I24 (one Spring Boot application) |
| AD-03 | 01, 07, 08 | Nginx sole entry; local Compose; per-zone networks |
| AD-04 | 05, 07, 08 | Isolated Admin Worker, mTLS, exclusive db_manager, single outstanding mutation |
| AD-05 | 05, 10 | Mutation + receipt + outbox in one transaction; relay retries delivery only |
| AD-06 | 06, 10 | Version + hash + CAS cross-store references; reconciliation |
| AD-07 | 05, 10 | All-writer barrier, encrypted recovery, isolated restore |
| AD-08 | 05, 06 | One primary structural target; bounded operations; allowlists |
| AD-09 | 04, 06 | Review, publication and activation kept separate; candidate views denied by default |
| AD-10 | 08, 09, 10 | Telemetry ≠ audit ≠ research stores |
| AD-11 | 03, 06, 07 | R1-S, current disclosure, no automatic bypass |
| AD-12 | 07, 08 | Mailpit for dev/test (no longer drawn on the page-01 overview); Brevo conditional and off by default |
| AD-13 | 07, 08, 10 | Protected secrets, encryption, HMAC chain, independent checkpoints |
| AD-14 | 08, 09 | Hardware benchmark and pilot marked pending |
| AD-15 | 01–10 | Editable Draw.io source, exports, diagram QA |
| AD-16 | 01–10 | Design-status banner, trace panels, review note |
| CI-01 | 01, 02 | REST /api/v1, OpenAPI |
| CI-02 | 02, 03 | Bounded jobs, polling |
| CI-03 | 02 | Typed Java interfaces + validated DTOs (Jackson, Jakarta Bean Validation) |
| CI-04 | 02, 03 | Answer / Clarify / Abstain are business outcomes, not HTTP errors |
| CI-05 | 03, 08 | Local ASR adapter → Speech-to-Text service over internal HTTP; Ollama over same-host private HTTP |
| CI-06 | 06, 08, 09, 10 | Restricted operational/research entrypoints (C09, C11, CLIs) |
| CI-07 | 01–10 | API/DTO inventory; edge ledger |
| CI-08 | 02, 04, 05, 06 | Version, correlation, idempotency and conflict checks |
| IC-01 | 02, 06 | Durable PostgreSQL jobs; lease + fencing token |
| IC-02 | 02, 03 | INTERRUPTED → reauthorize; no blind replay |
| IC-03 | 02, 03 | Polling 1–2 s, backoff to 5 s, Retry-After |
| IC-04 | 02, 03, 06 | Strict DTOs, exact decimal strings, opaque references |
| IC-05 | 02, 05 | Ordinary idempotency receipts separate from mutation replay protection |
| IC-06 | 05, 07, 08 | mTLS, exact protected service identity |
| IC-07 | 05 | Five-minute confirmation window that starts at the first confirmation |
| IC-08 | 05, 10 | Single logical audit sequencer; independent durable ingress |
| IC-09 | 04, 06, 10 | Version/hash/CAS; no automatic deletion |
| SB-01 | 07, 08 | Default deny; verified TLS; restricted egress |
| SB-02 | 03, 07, 08 | Separate restricted, credential-free ASR/LLM processes |
| SB-03 | 05, 07, 08, 10 | Offline local CA; distinct certificates; protected versioned keys |
| SB-04 | 10 | Daily and event-triggered HMAC checkpoints |
| SB-05 | 05, 10 | All-writer maintenance barrier; encrypted manifest; isolated restore |
| SB-06 | 07, 08, 09, 10 | Separate operational/research identities, mounts and profiles |

## 3. The 23 D-50 directions (CI/IC/SB) → home, artifact, view, open gate

| ID | Canonical home | Package artifact | Primary diagram view | Open gate |
|---|---|---|---|---|
| CI-01 | SPEC §17.4 | API_CONTRACTS, openapi.public.json | p02 | P-02 |
| CI-02 | §17.4 | REQUEST_LIFECYCLES | p02, p03 | P-02 |
| CI-03 | §17.4 | INTERFACE_CONTRACTS | p02 | P-02 |
| CI-04 | §17.4 | API_CONTRACTS, REQUEST_LIFECYCLES | p03 | P-02 |
| CI-05 | §17.4 | INTERFACE_CONTRACTS (I12, I13), edges E21/E22/E26 | p03, p08 | P-01, P-08 |
| CI-06 | §17.4 | COMPONENT_CATALOG (C09, C11), WORKER_AUDIT_RECOVERY_SECURITY | p08, p09, p10 | P-05, P-09 |
| CI-07 | §17.4 | openapi, edge CSV, TRACEABILITY | all | P-02, P-10 |
| CI-08 | §17.4 | API_CONTRACTS, WORKER_OUTBOX_CONTRACT | p02, p05 | P-02, P-03 |
| IC-01 | §17.4 | REQUEST_LIFECYCLES | p02, p06 | P-02 |
| IC-02 | §17.4 | REQUEST_LIFECYCLES | p03, p05 | P-02, P-03 |
| IC-03 | §17.4 | API_CONTRACTS | p02 | P-02 |
| IC-04 | §17.4 | openapi schemas, INTERFACE_CONTRACTS | p02, p06 | P-02 |
| IC-05 | §17.4 | API_CONTRACTS, WORKER_OUTBOX_CONTRACT | p05 | P-02, P-03 |
| IC-06 | §17.4 | WORKER_AUDIT_RECOVERY_SECURITY, edge E43 | p05, p07 | P-03 |
| IC-07 | §17.4 | REQUEST_LIFECYCLES, ACCESS_AND_DATA_POLICY | p05 | P-03 |
| IC-08 | §17.4 | WORKER_OUTBOX_CONTRACT | p10 | P-04 |
| IC-09 | §17.4 | REQUEST_LIFECYCLES (reconciliation) | p06 | P-04 |
| SB-01 | §17.4 | SECURITY_ARCHITECTURE | p07, p08 | P-03, P-08 |
| SB-02 | §17.4 | SECURITY_ARCHITECTURE (TB-04), edge E22 | p03, p07 | P-03 |
| SB-03 | §17.4 | WORKER_AUDIT_RECOVERY_SECURITY | p07 | P-03, P-08 |
| SB-04 | §17.4 | WORKER_AUDIT_RECOVERY_SECURITY | p10 | P-04 |
| SB-05 | §17.4 | WORKER_AUDIT_RECOVERY_SECURITY | p10 | P-05 |
| SB-06 | §17.4 | SECURITY_ARCHITECTURE, ACCESS_AND_DATA_POLICY | p07, p09 | P-08, P-09 |

Page mappings are those printed on the drawings and checked by `scripts/detailed/check.js` ("decision IDs present on each mapped detail page"). That check proves presence of the ID, not the control.

## 4. Edge coverage

There are 67 of 67 catalogue edges (65 from v1.0 plus E66 and E67 for D-49 voice input), and each is drawn on its CSV `primary_page` with the catalogue direction and zones. `scripts/detailed/check.js` verifies each edge against `COMMUNICATION_EDGE_CATALOG.csv` (source, target, direction and zones); `evidence/check_results.json` records coverage 67/67.

- E58 is a branch split into E58a and E58b (pg_dump / mongodump). Both carry `cq_edge="E58"` and `cq_split="branch"`.
- E61 is a branch split into E61a and E61b (isolated inference / PG TLS read-only snapshots). Both carry `cq_edge="E61"` and `cq_split="branch"`.
- E51 (v1.1, AR-05) is a chain split: E51a relay → protected checkpoint staging, E51b staging → offline checkpoint storage. Both carry `cq_edge="E51"` and `cq_split="chain"`; the checker verifies the first source and last target against the catalogue.
- E46 has an aggregate source ("Application modules"), drawn as an aggregate node.
- E65 has source zone "Multiple". It is drawn from the API-process container, and the label names worker, relay and jobs.
- Page-01 aliases (v1.1, AR-03): A14 application → PostgreSQL `E05, E16, E30, E36, E38, E47`; A15 operations → PostgreSQL `E48, E53, E55, E56, E58` (pg_dump); A19 operations → MongoDB `E57, E58` (mongodump); A20 Outbox Relay → MongoDB `E49`. The v1.0 A15, which grouped MongoDB edges E49 and E57 under a PostgreSQL arrow, no longer exists. The page-01 note lists every edge it does not alias, with the page that draws it. The checker verifies that every aliased edge truly connects the alias ends.

## 5. Planned verification versus checks actually run

| Planned (D48-V01–V15) | Status |
|---|---|
| V01–V14: runtime, network, worker, outbox, restore, disclosure, telemetry, mail, secrets, hardware | **Not run.** No system exists to test. The drawings mark them "planned; verification pending". |
| V15: no mandatory paid dependency; v6 hash unchanged; editable Draw.io source and exports; independent human approval | **Partly run.** The v6 hash is unchanged. The editable sources and exports exist. Only free local tools were used. A native draw.io 32.8.3 check was done in an AI-assisted browser session (QA_AND_VALIDATION.md section 6). Independent human review is **still required**. |
| P-10: edge catalogue, trust boundaries, source QA | **Run as structural and semantic diagram QA:** 95 PASS, 1 MANUAL (not counted as a pass), 0 FAIL; 21/21 mutations detected; 67/67 edges. D-49 contract QA: 46/46 checks, 29/29 mutations. See QA_AND_VALIDATION.md. Independent review is still open. |
| D-49 runtime tests RT-V01–RT-V18 | **Planned, not executed** (D49_VOICE_RUNTIME_TEST_PLAN.md). |

## 6. Pending gates P-01–P-10 (unchanged IDs)

| Gate | Approved direction | Drafted contract | Needs physical DB integration (CQP-36) | Needs human review | Unexecuted runtime verification |
|---|---|---|---|---|---|
| P-01 | Local-first product model | — | — | Research pilot sign-off | Pilot, matched-run freeze |
| P-02 | CI/IC | OpenAPI, DTOs, 24 ports | Jobs/receipt schema | Owner DTO review | Contract tests |
| P-03 | IC-06/07, SB-01–03 | Worker wire draft | Grants | — | Isolation, replay, fault tests |
| P-04 | IC-08/09, SB-04 | Outbox draft | Ordering/ack schema | — | Chain/checkpoint/recovery tests |
| P-05 | SB-05 | — | — | Runbook review | Restore drill, RPO/RTO |
| P-06 | AD-08 | — | Allowlists, grants | CQP-36 independent review | — |
| P-07 | AD-11 R1-S | — | DB-owner views | R5 peer review, publication decision | Inference tests |
| P-08 | Zero paid deps | — | — | — | Licence/free-tier check, benchmark, NFRs |
| P-09 | Research separation | — | — | Custodians, ethics | Final settings |
| P-10 | Diagrams + catalogue assembled | Edge CSV, diagrams | — | **Independent human PR review** | — |

P-06 and P-07 keep their conditions: the database owner's implementation of R1-S with cross-release inference tests, **class-naming coordination (R4)** between the class-diagram and database owners, **independent peer review of the database design (R5)** and a separate explicit publication decision. P-02 to P-05 remain owner work: DTO review and contract tests, worker wire and isolation tests, outbox schema and recovery tests, and the restore drill. P-01, P-08 and P-09 remain open: no pilot, restore, physical allowlist, disclosure verification, free-tier, licence, hardware or ethics evidence is claimed.

## 7. Team handoff (prepared, not sent)

| Member / track | Use | Action |
|---|---|---|
| SRS & SDD editors | Figure 4.1 and the Chapter 4.1.1 draft | Insert Figure 4.1 (160 mm, A4); cite SPECIFICATION.md §17.3–§17.4 |
| Sayed: CQP-33 Use Case and CQP-34 Sequence diagrams | Names C01–C11, I01–I24, edge IDs, lifecycles, job polling, Clarify/Abstain, worker/outbox sequence | Use these names; no extra actors or microservices |
| Abdelrahman: CQP-35 Class diagram | DTO and domain names, states, VersionRef, Job, Operation and Audit objects | Coordinate class naming (R4) with Abdallah; do not map classes directly to tables |
| Abdallah: CQP-36 Database design | Job metadata, versioned references and receipts, outbox and reconciliation, backup, grants, R1-S, dynamic DTO vocabulary (P-04, P-06, P-07) | Physical schemas, grants and R1-S views are not approved here; no model approval or view publication; independent database review (R5) is needed |
| George: frontend coordination, as applicable | API catalogue, error semantics, polling, voice transcript confirmation flow | Use the draft contract; it is not final |
| Amr: CQP-37 Architecture | This package, diagrams, QA and the pending-gate list | Keep the package consistent with the specification; arrange independent human review (P-10) |
| Security/NFR owner | SECURITY_AND_NFR_VERIFICATION.md §7–§8 | Plan tests; nothing is executed |
| Research owner | P-01, P-09 | Pilot and custody; no held-out data in Git |

## 8. Figure captions (for the SDD figure list)

**Figure 4.1 System Architecture (Composition Viewpoint)** (`diagrams/academic/`). Simplified portrait figure for the chapter body: the Layered Architecture with Modular Design, with C01–C11, the eight trust zones and the essential permitted relationships. No edge IDs, endpoints, DTOs or procedures. Pages 01–10 below are the engineering reference (landscape, full page or appendix).


1. **Full System Architecture.** Overview of the eight trust zones, the Spring Boot application with C01–C08 and C10, the operations and research entrypoints C09 and C11, and grouped catalogue aliases.
2. **Backend Component Architecture.** API routing to the modules through typed ports I01–I24, the shared job coordinator, and separate entrypoints.
3. **AI & Analytics Pipeline.** The Ask Data path is anchored on the confirmed Arabic q_ar. Typed input skips ASR and the editable draft. Clarify loops once and otherwise ends in Abstain. Only an Answer decision opens the SQL gate, and rows come back only through C10 on approved read-only views.
4. **Schema Design & Approval Architecture.** Typed or spoken (D-49, E66), proposal-only design versions; every new version, including a direct Admin edit, is revalidated; exact-version review with separate approve, request-changes and reject branches; publication is a separate explicit metadata-only action after approval. No DDL.
5. **Live Database Management Architecture.** Admin-only compiled operations with preview, step-up, a first confirmation, a second confirmation where Q20.3 requires it, and a verified backup; executed only by the isolated worker after its mTLS and replay entry check, with distinct rollback and reconciliation and no automatic retry.
6. **Hybrid Storage & Governance Architecture.** Logical PostgreSQL and MongoDB stores, cross-store versioned references, and operator duties.
7. **Security & Trust Boundaries.** Zone membership, the four boundary-crossing entry edges, prohibited paths and planned controls.
8. **Deployment & Infrastructure.** Logical local Docker Compose topology by network zone. No machines, ports or sizes are asserted.
9. **Research Evaluation Architecture.** Input-only experiments, gold-authorized scoring and isolation from the Live profile.
10. **Audit, Backup & Recovery Architecture.** Independent audit ingress, the outbox relay, HMAC checkpoints exported through protected staging into independent offline custody, coordinated backup and isolated restore.
