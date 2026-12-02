# Change Record D-43 — Technical Design Decisions

| Field | Value |
|---|---|
| Decision | **D-43** |
| Date | 2026-12-02 |
| Authorization source | **Project Team Leader**, relayed by the project owner in conversation on 2 Dec 2026 |
| Type | Approved technical-design selections; no implementation or test claim |
| Resolved decisions | Q09.1–Q09.13 and Q17 |
| Requirement IDs | Unchanged |

## Approved baseline and exact sub-decision mapping

| ID | Approved selection |
|---|---|
| Q09.1 | Backend: Python + FastAPI |
| Q09.2 | Frontend: React + TypeScript + Vite |
| Q09.3 | Authentication and authorization: email/password, Argon2id, JWT access tokens, refresh-token rotation, server-enforced RBAC and workspace permissions; accounts, authorization levels and workspace permissions are relational and stored in PostgreSQL |
| Q09.4 | ORM, database drivers, migrations and validation: SQLAlchemy 2.x, Psycopg 3, Alembic, PyMongo Async and Pydantic v2 |
| Q09.5 | SQLGlot and custom security guards |
| Q09.6 | Local pretrained Whisper Large-v3 through Faster-Whisper, without fine-tuning; editable user-confirmed original Arabic transcript remains authoritative |
| Q09.7 | Dedicated translation workflow using the selected core LLM, independent of authoritative Arabic BIR extraction and the deterministic decision policy |
| Q09.8 | Gemini Free API and Qwen3 8B through Ollama, behind a unified provider interface; no dependency on paid APIs; only approved synthetic data may reach the cloud provider; matched P2/P4 freezes provider/model/version/configuration and never switches providers within a measured comparison |
| Q09.9 | Apache ECharts and React Flow |
| Q09.10 | Testing and research evaluation: Pytest, HTTPX, Vitest, Playwright, Pandas, NumPy, scikit-learn, JiWER and Jupyter Notebook |
| Q09.11 | Docker Compose and local/self-hosted deployment |
| Q09.12 | Modular Monolith and internal Python function calls |
| Q09.13 | REST API and interface standards: REST, JSON, UTF-8, multipart audio, ISO 8601, JWT Bearer, unified errors, OpenAPI/Swagger and `/api/v1/`; Answer, Clarify and Abstain are normal outcomes, not API errors |
| Q17 | MongoDB Community Edition |

PostgreSQL remains a previously approved technology and is not assigned a new Q09 sub-ID.

## Exact canonical changes

The complete independently replayable canonical patch is [CHANGE_PATCH_D-43.diff](CHANGE_PATCH_D-43.diff). Apply it only after [CHANGE_PATCH_D-42.diff](CHANGE_PATCH_D-42.diff). The summaries below are navigation only; the patch is the exact authoritative D-42 → D-43 record.

### `docs/SPECIFICATION.md` §7.1

**Before:** `non-relational document store (product unselected, Q17)`

**After:** `MongoDB Community Edition (Q17)`

### `docs/SPECIFICATION.md` §17

**Before heading:** `Candidate technical implementation stack — not selected`

**After heading:** `Approved technical implementation baseline — selected, not implemented (D-43)`

The candidate rows are replaced by the Q09.1–Q09.13 and Q17 approved-selection table. The closing statement changes from “no framework/model/provider selected” to an explicit distinction: selections are approved, but no installation, code, migration, endpoint, benchmark, deployment, hardware profile or credential is implied.

### `docs/SPECIFICATION.md` §22

**Q09 before:** `Choose after small spike and security design.`

**Q09 after:** `Technology selections resolved 2 Dec 2026 (D-43): Q09.1–Q09.13 are recorded in §17. The final research-evaluation LLM version remains subject to pilot benchmarking and free-tier availability. Detailed API contracts, hardware, security policies and performance thresholds remain SDD decisions.`

**Q17 before:** `Unselected (e.g., MongoDB); choose with Q09.`

**Q17 after:** `Resolved 2 Dec 2026 (D-43): MongoDB Community Edition. Selection only; no installation or tested integration is claimed.`

### `docs/ARCHITECTURE.md`

Part A gains the approved Modular Monolith, frontend/backend, data, AI, visualization, identity, API, Docker Compose and verification-tooling baseline. Part B adds the exact safeguard that selected libraries do not replace PostgreSQL grants, credential separation, server authorization, allowlists, BIR↔SQL checks, parameterized record values or deterministic administrative SQL compilation.

### `docs/EVALUATION_PLAN.md` Part A

Adds the approved evaluation tools and the rule that the exact provider/model/version/configuration is recorded for every run. Part B methodology is unchanged by D-43.

## Still open by decision

- Final LLM model/version for research evaluation, after pilot benchmarking and subject to free-tier availability.
- Detailed API schemas/contracts, hardware configuration, security policies and performance thresholds.
- Q08, Q10, Q11, Q12, Q15 and Q20.

## Preserved D-41 safeguards

Separate `analyst_ro`, `loader_rw` and admin credentials; read-only Ask Data; server authorization; SQLGlot plus—not instead of—custom guards and DB permissions; deterministic administrative SQL compilation; parameterized record values; exact-operation preview/confirmation; backup, transaction, rollback and audit.

## Provenance and final hashes

| Canonical block | After D-42 | After D-43 |
|---|---|---|
| Specification | `6eb71481dffabd13d272208a232c920c8fe3c3957a7c049f92ffbd4ce00764a4` | `85429267634d4c992841fb1742b772243a33338c5522cf626fc94fa6fce8b1b3` |
| Architecture Part A | `25c0440098e192af4a5bcabcfebecc63f1e3e6fbefe871dcafc2d0d862260468` | `5e271890ea84e102423f03c5daa159d3343d21796a2c246b18e4960e633557d7` |
| Architecture Part B | `5f1d32b849289d10e4c19e8453b92d8b47b587f2d667ca343963d5ce30fe6df5` | `c1e6b4515e8e62b27c95b07aa75e93711d6e7b96582f3a8611b1463a15347722` |
| Evaluation Plan Part B | `eb672829799525fa42ddfd57c162e325030e02870c04b8420768660693884634` | unchanged: `eb672829799525fa42ddfd57c162e325030e02870c04b8420768660693884634` |

Replay verification: D-42 then D-43 applied cleanly to a fresh base checkout. The resulting canonical files matched the corrected working tree byte-for-byte.
