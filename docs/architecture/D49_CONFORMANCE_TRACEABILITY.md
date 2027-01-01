# D-49 voice conformance traceability (Master Pack v1.0.1)

Status: design traceability for review. **Static checks only.** No implementation exists, and no runtime, security or penetration test was run. The RT-V tests are planned (`D49_VOICE_RUNTIME_TEST_PLAN.md`).

D-49 (PR #15) makes voice input available wherever the MVP accepts a typed request: Ask Data, AI Schema Design and Live Database Management. This revision reuses the existing `POST /analytics/transcribe` and `GET /analytics/transcripts/{id}` routes and the existing Local ASR adapter (I12, same path as E21/E22). It adds no endpoint, no new ASR service and no new scope.

## Check identifiers

- **VC-nn**: `voice_contract_check.js`, the 46 static contract checks in output order (42 text and structure checks, 4 JSON Schema checks run with Ajv; `evidence/voice_contract_results.json`).
- **V-nn**: `voice_contract_mutate.js` contract mutations (29/29 caught).
- **DV-nn**: the 11 `check.js` "D-49 voice input" diagram checks ("D-49 voice input" group in `evidence/check_results.json`).
- **M-nn**: `mutate.js` diagram mutations M16–M21 (21/21 caught overall).
- **RT-V-nn**: planned runtime tests, not executed.

| VC | Check |
|---|---|
| 01 | OpenAPI references resolve |
| 02 | no new endpoint: 62 operations, 58 paths |
| 03 | voice routes are only the existing transcribe + transcript read |
| 04 | AudioUpload.purpose required, enum ask_data|schema_design|live_change |
| 05 | AudioUpload ask_data requires workspace_id and may bind an existing request (target_id + target_version) |
| 06 | AudioUpload carries proposed_sandbox_domain (schema_design new brief) and expected_schema_version (live_change new request); Transcript records both |
| 07 | AudioUpload schema_design: new brief needs exactly one of workspace_id / proposed_sandbox_domain; a target forbids both |
| 08 | AudioUpload live_change: new request requires expected_schema_version; a target forbids it; no workspace |
| 09 | AudioUpload target_id and target_version required together |
| 10 | AudioUpload has no client-supplied actor, role, session or authorization field |
| 11 | AudioUpload rejects unknown fields |
| 12 | transcribe: multipart only, Idempotency-Key required |
| 13 | transcribe: authorization of purpose/workspace/target BEFORE audio admission and ASR |
| 14 | transcribe: local ASR only, temporary audio deleted |
| 15 | transcribe: declares 401/403/404/409/413/429 |
| 16 | Transcript bound to purpose, target, version, expiry and state |
| 17 | Transcript.state is DRAFT|CONSUMED|EXPIRED |
| 18 | transcript read: owner + same session + bound purpose, else concealed 404 |
| 19 | AskVoice accepts a confirmed transcript (id + version + confirmed=true, a complete group) |
| 20 | Refine accepts a confirmed transcript (id + version + confirmed=true, a complete group) |
| 21 | Clarify accepts a confirmed transcript (id + version + confirmed=true, a complete group) |
| 22 | SchemaBrief accepts a confirmed transcript (id + version + confirmed=true, a complete group) |
| 23 | SchemaRevision accepts a confirmed transcript (id + version + confirmed=true, a complete group) |
| 24 | ChangeRequest accepts a confirmed transcript (id + version + confirmed=true, a complete group) |
| 25 | ChangeClarify accepts a confirmed transcript (id + version + confirmed=true, a complete group) |
| 26 | consuming operations state their context binding (workspace, sandbox, parent request, expected schema version) |
| 27 | every consuming operation: single use, stale/consumed 409, cross-context 404, same actor and session |
| 28 | Schema/Live clarifications and revisions bind the transcript to this object and version |
| 29 | approval / publication / mutation-confirmation DTOs carry no transcript fields |
| 30 | transcript-consuming DTOs carry no approval / step-up / operation-hash fields |
| 31 | Confirm still requires operation_hash + step_up_id + confirmed |
| 32 | live change: transcript confirmation explicitly not operation confirmation |
| 33 | API_CONTRACTS voice rule covers authorization, binding, confirmation, reuse, retention and separation |
| 34 | API_CONTRACTS audio limits unchanged (120 s, 20 MB, local only) |
| 35 | INTERFACE_CONTRACTS defines VoiceBinding and single-use consume_confirmed |
| 36 | INTERFACE_CONTRACTS I06 / I08 / I12 reference the D-49 ASR edges |
| 37 | REQUEST_LIFECYCLES defines the transcript state machine and order |
| 38 | ACCESS_AND_DATA_POLICY: Schema Design and Live DB rows allow spoken input (D-49) |
| 39 | no superseded text-only / typed-only wording in the included contract documents |
| 40 | edge catalogue has 67 rows |
| 41 | E66 schema_design_orchestrator → Local ASR adapter, I12 |
| 42 | E67 live_db_admin → Local ASR adapter, I12 |
| 43 | schema validation: all 75 component schemas pass the Draft 2020-12 meta-schema |
| 44 | schema validation: 27 valid D-49 fixtures are accepted |
| 45 | schema validation: 39 invalid D-49 fixtures are rejected |
| 46 | schema validation: every voice-consuming and admission schema has both a valid and an invalid fixture |

## Requirement matrix

| # | D-49 requirement | Where it is specified | Static checks | Mutations caught | Planned runtime tests |
|---|---|---|---|---|---|
| R1 | **Actor binding.** The server derives the actor and session. A transcript is usable only by the same actor in the same session. | OpenAPI `AudioUpload` (no actor fields), `Transcript`, transcript read and consuming-operation descriptions; INTERFACE_CONTRACTS `VoiceBinding`; ACCESS_AND_DATA_POLICY | VC-10, VC-18, VC-27, VC-35 | V04, V10 | RT-V07 |
| R2 | **Workspace / action binding.** `purpose` is required. `ask_data` is bound to an assigned workspace. A transcript cannot be swapped to another purpose. | `AudioUpload.purpose` + `allOf` conditionals; API_CONTRACTS voice rule; REQUEST_LIFECYCLES | VC-04, VC-05, VC-06–VC-08, VC-33 | V01, V02, V19–V21 | RT-V03, RT-V08 |
| R3 | **Proposal / operation ID and version.** Revisions and clarifications are bound to `target_id` + `target_version`. | `AudioUpload` `dependentRequired`; `Transcript.target_*`; clarify and revision descriptions | VC-09, VC-16, VC-28 | V03, V07, V08 | RT-V04, RT-V05 |
| R4 | **Editable transcript, explicit confirmation state.** The user edits a DRAFT transcript. Consumers require `transcript_id` + `transcript_version` + `confirmed=true`. State is DRAFT → CONSUMED or EXPIRED. | `Transcript.state`; six consumer DTOs; REQUEST_LIFECYCLES voice section | VC-17, VC-19–VC-25, VC-37, VC-43–VC-46 | V06, V08, V09, V22, V23, V27–V29 | RT-V06, RT-V09 |
| R5 | **Rejection of unauthorized, stale or cross-context reuse.** Unauthorized → 403 before admission. Stale, consumed or expired → 409. Other actor, session, purpose or target → concealed 404. Single use. | Transcribe and consuming-operation responses and descriptions; `consume_confirmed` | VC-15, VC-18, VC-26, VC-27, VC-35 | V10, V24–V26 | RT-V01–RT-V08, RT-V15–RT-V17 |
| R6 | **Authorization before audio admission and ASR.** No audio byte reaches staging or ASR before authorization (Admin + MFA for `live_change`). | Transcribe description; REQUEST_LIFECYCLES order; diagram p05 request node; catalogue E66/E67 guard "Authorize before ASR" | VC-13, VC-37; DV-03, DV-04, DV-10 | V05, V16; M21 | RT-V01–RT-V04 |
| R7 | **Local-only processing and retention.** Local Speech-to-Text service only. Temporary audio is deleted after transcription. Limits are unchanged (120 s, 20 MB). No raw audio or transcript leaves the host. | Transcribe description; API_CONTRACTS audio limits; catalogue policy "Local only, no cloud raw audio" | VC-14, VC-34; DV-03, DV-04, DV-05 | none specific (covered by VC-14 / VC-34 reading the approved text) | RT-V09, RT-V12, RT-V13 |
| R8 | **Separation of transcript confirmation from approval, publication and mutation confirmation.** Gate DTOs carry no transcript fields. Consumer DTOs carry no hash, step-up or decision fields. Confirm keeps `operation_hash` + `step_up_id`. ASR does not connect to approval or publication. | OpenAPI gate and consumer DTOs; `ChangeRequest` description; diagram p04 | VC-29–VC-32; DV-11 | V11, V12; M20 | RT-V10, RT-V11 |
| R9 | **No scope expansion.** No new endpoint, ASR service or provider. The existing transcribe route and I12 adapter are reused. | OpenAPI paths; INTERFACE_CONTRACTS I12; catalogue | VC-02, VC-03, VC-36; DV-05, DV-07 | V13, V18 | RT-V14 (shared quota) |
| R10 | **Diagram and catalogue conformance.** E66 on p04 and E67 on p05; the page-01 alias groups E21/E66/E67; 67/67 edge coverage. | Engineering v1.2.0 p01/p04/p05; COMMUNICATION_EDGE_CATALOG.csv / .md | VC-40–VC-42; DV-01–DV-07 | V15, V17; M16, M17, M19 | n/a (documentation) |
| R11 | **No superseded text-only wording.** Covers diagrams, the Academic figure ("voice and text") and the contract documents. | API_CONTRACTS `POST /schema-proposals`; ACCESS_AND_DATA_POLICY; diagrams | VC-38, VC-39; DV-08, DV-09 | V14; M18 | n/a |

| R12 | **Context parity with typed input (review finding F-01).** A spoken request can carry the same context as typed input: workspace, proposed sandbox domain, existing request, proposal or operation plus version, and `expected_schema_version` for a new live change. | `AudioUpload` properties and `allOf` conditionals; `Transcript`; consuming-operation context sentences | VC-05–VC-08, VC-26, VC-43–VC-46 | V19–V21, V26 | RT-V16 |
| R13 | **One consumption rule for every voice-consuming DTO (review finding F-02).** The three transcript fields are a complete group (all or none). Text mode rejects them, including on `Refine`. Every consumer is single use and re-authorizes at consumption. | `dependentRequired` group on eight DTOs; `Refine.allOf`; `D49_CONTRACT_FIXTURES.json` (66 fixtures); `consume_confirmed` | VC-19–VC-25, VC-27, VC-43–VC-46 | V08, V22, V23, V24, V25, V28, V29 | RT-V15, RT-V17, RT-V18 |

DV numbering (`check.js` order): DV-01 E66 drawn on p04; DV-02 E67 drawn on p05; DV-03 catalogue E66; DV-04 catalogue E67; DV-05 E66/E67 keep the E21 guard and policy; DV-06 page-01 alias; DV-07 p04/p05 ASR nodes receive only E66/E67; DV-08 no text-only wording; DV-09 p04 brief stage; DV-10 p05 change request before any ASR; DV-11 ASR not connected to approval / publication on p04.

## Limits

- The checks read the draft contract text and structure. They prove that the documents say this, not that any system does it.
- The OpenAPI draft.5 component schemas were validated against the Draft 2020-12 meta-schema and against 66 positive and negative fixtures with Ajv 8 (run read-only from an existing local install). The format keywords were not checked, and the fixtures are design examples, not runtime tests.
- R7 retention and egress are testable only at runtime (RT-V09, RT-V12).
