# Detailed architecture design package (D-50)

Status: design documents for review. Nothing here is implemented, deployed, penetration-tested, restore-tested, benchmarked or evaluated. The package records the 16 D-48 architectural directions (AD-01–16, SPECIFICATION.md §17.3) and the 23 D-50 directions (CI-01–08, IC-01–09, SB-01–06, SPECIFICATION.md §17.4). The approved scope, the frozen Abstract and the frozen v6 diagram are unchanged. Zero mandatory paid dependencies remains a design constraint, not measured proof.

Precedence: AGENTS.md section 1. If a file here disagrees with `docs/SPECIFICATION.md`, the specification wins and the conflict is reported.

## Contents

| File | Role |
|---|---|
| COMPONENT_CATALOG.md | Modules C01–C11 and supporting nodes |
| INTERFACE_CONTRACTS.md | 24 draft typed and operational ports (I01–I24), including D-49 `VoiceBinding` |
| API_CONTRACTS.md, openapi.public.json | Public `/api/v1` draft: 62 operations, 58 paths, 75 schemas (`1.0.0-draft.5`) |
| D49_CONTRACT_FIXTURES.json | 66 positive and negative DTO fixtures for the D-49 voice contract |
| COMMUNICATION_EDGE_CATALOG.csv | The single edge source of truth: 67 edges |
| REQUEST_LIFECYCLES.md | Job, outcome, mutation, reconciliation and voice-transcript states |
| SECURITY_ARCHITECTURE.md, ACCESS_AND_DATA_POLICY.md | Eight trust zones, prohibited paths, roles and data rules |
| WORKER_OUTBOX_CONTRACT.md, WORKER_AUDIT_RECOVERY_SECURITY.md | Private worker wire, durable delivery, audit, recovery |
| D49_CONFORMANCE_TRACEABILITY.md, D49_VOICE_RUNTIME_TEST_PLAN.md | D-49 requirement → contract → static check → planned runtime test (RT-V01–RT-V18, none executed) |
| TRACEABILITY.md, QA_AND_VALIDATION.md | Requirement and decision traceability; actual checks run and their limits |
| diagrams/ | Editable draw.io sources (detailed, academic), PDFs and selected PNGs |
| evidence/ | Raw JSON results of the checks |
| scripts/ | Generators and checkers (Node.js) |

## Reproduce the checks

See QA_AND_VALIDATION.md section 5. The scripts read only files in this folder, write results to a scratch folder set by `CQ_WORK`, and need no network. The voice contract scripts need Ajv 8 (install it outside the repository, or point `AJV_DIR` at an existing install).
