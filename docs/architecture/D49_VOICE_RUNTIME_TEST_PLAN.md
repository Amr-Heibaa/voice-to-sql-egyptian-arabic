# D-49 voice input: planned runtime security tests (not executed)

Status: **planned only.** No ClearQuery system is implemented. None of these tests has been run. The static checks in `QA_AND_VALIDATION.md` check design documents and diagrams only. They do **not** show that runtime authorization, transcript replay protection or mutation security works.

Scope: `POST /analytics/transcribe`, `GET /analytics/transcripts/{id}` and the eight consuming operations (`/analytics/ask`, `/analytics/requests/{id}/clarify`, `/analytics/requests/{id}/refine`, `/schema-proposals`, `/schema-proposals/{id}/clarify`, `/schema-proposals/{id}/versions`, `/admin/live-db/operations`, `/admin/live-db/operations/{id}/clarify`). Edges E21, E66, E67, E22. Gate: P-02 / P-03, together with the D-45 security suite.

| ID | Scenario | Expected result | Evidence to record |
|---|---|---|---|
| RT-V01 | User (no Designer role) uploads audio with `purpose=schema_design` | 403 before any byte reaches staging or ASR; ASR call count 0 | API log, ASR adapter call counter, staging directory empty |
| RT-V02 | Designer or non-MFA session uploads `purpose=live_change` | 403 before admission/ASR | Same |
| RT-V03 | `ask_data` audio for an unassigned workspace | 403 before admission/ASR | Same |
| RT-V04 | `target_id` for a proposal/operation the actor cannot access | 404 (concealed) before ASR | Same |
| RT-V05 | Transcript created for proposal P v3, submitted to proposal Q or to P after v4 exists | 404 for Q; 409 for stale P | Response codes; transcript stays DRAFT |
| RT-V06 | Same transcript submitted twice (same and different Idempotency-Key) | Same key: original receipt; new key: 409 (CONSUMED) | Receipt IDs; transcript state |
| RT-V07 | Transcript of actor A read or consumed by actor B, or by A in another session | 404 | Response codes; access audit event |
| RT-V08 | `ask_data` transcript submitted to `/admin/live-db/operations` (purpose swap) | 404; no proposal job created | Job table unchanged |
| RT-V09 | Transcript left unconsumed past `expires_at` or session end | EXPIRED; consume → 409; temporary audio already deleted | Staging directory, state |
| RT-V10 | Confirmed live-change transcript followed directly by `/execute` without `confirm` (and without `confirm-destructive` for Q20.3 cases) | Rejected; no worker command; no mutation | Worker mTLS log, operation status, DB unchanged |
| RT-V11 | Confirmed `schema_design` transcript followed by `/publish` without Admin review | Rejected; no publication | Governance state unchanged |
| RT-V12 | Network egress capture during all voice purposes with Gemini/Brevo disabled | No raw audio or transcript leaves the host; the Speech-to-Text service accepts calls from the application only and has no outbound or DB route | Packet capture / egress logs (D48-V01) |
| RT-V13 | Oversized (>20 MB) or long (>120 s) or wrong-type audio for each purpose | 413 / 422 after authorization, before ASR | Response codes; ASR call count |
| RT-V14 | Voice quota: 6th voice upload in one minute across mixed purposes | 429 with Retry-After | Response headers |
| RT-V15 | Voice refinement: transcript for parent request R v2 submitted to `/refine` of request S, or of R after v3 exists; same transcript twice; `input_mode=text` with transcript fields | 404 for S; 409 stale and consumed; 422 for mixed mode; no linked request created | Response codes; job table unchanged |
| RT-V16 | New Schema Design brief with a transcript recorded for sandbox domain A, submitted for domain B or for a workspace; new live change with a transcript recorded for schema version V1, submitted with V2 | 404; no proposal or operation job; transcript stays DRAFT | Response codes; job table unchanged |
| RT-V17 | Actor loses the Designer role, the Admin MFA freshness or workspace assignment between transcription and consumption | 403 at consumption; transcript not consumed; no job | Response codes; transcript state; access audit event |
| RT-V18 | Incomplete transcript group (`confirmed=true` only, `transcript_version` without `transcript_id`) on every consuming operation | 422 before any model call or job | Response codes; contract tests mirror `D49_CONTRACT_FIXTURES.json` |
