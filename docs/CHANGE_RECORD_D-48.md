# Change Record D-48 — Architecture Design Baseline and Zero Mandatory Paid Dependencies

## 1. Authorization and baseline

| Field | Value |
|---|---|
| Decision | D-48 |
| Date | 8 December 2026 |
| Authorized by | Project Team Leader (Amr Heiba): explicit approval of the architecture directions AD-01–AD-16 in the 8 Dec 2026 architecture decision survey, supplied in the AI session. Approval of the exact canonical amendment is a separate prerequisite (AGENTS.md §5); see §10 for the status of each step |
| Jira task | CQP-37 (S1-DIA-05: Architecture Diagram), referenced by key only; Jira was not read or modified by this change |
| Baseline | `69e1a7943f29b42f50b392340435c1a080a9845b` (`main`, merge of PR #13 / D-47) |
| Branch | `docs/cqp-37-d-48-architecture-baseline` |
| Scope | Documentation and architecture governance only; full approved V3.1 system, not an implementation subset |
| Not authorized | Software implementation, infrastructure, datasets, Draw.io diagrams, view publication or grants, provider or billing activation, purchases, Jira changes, team messages, approval or merge |
| Exact replay | [CHANGE_PATCH_D-48.diff](CHANGE_PATCH_D-48.diff) |

D-48 was verified unused on `origin/main` before work began (the only occurrences named it as the next identifier). D-41 through D-47 are present on the baseline in decision order; PR #13 (D-47) is merged. The feature branch was created from `origin/main`. Pre-existing untracked files in the local working tree (documents and PDFs at the repository root) were preserved and excluded.

Inputs: the Team Leader's Architecture Decision Record (AD-01–AD-16 with boundaries, P-01–P-10 and invariants; a private local staging file, not committed) and, as supporting evidence for database coordination and R1-S only, the database design v0.5 `Open_Decisions.md` (a proposed design, **not** adopted as an approved database baseline; not committed).

## 2. Global constraint — Zero Mandatory Paid Dependencies

Recorded normatively in SPECIFICATION.md §17.3. The full system must operate without mandatory paid APIs, licences, hosting, subscriptions, cloud GPU, paid plugins or automatic upgrades to billed services; local operation remains possible on existing team hardware with locally installed models; optional Gemini Free and conditional Brevo Free are never availability dependencies; free quota, licence eligibility and hardware adequacy are verified before use; missed targets are evidenced and escalated, never met by silently downgrading approved models or NFRs; no purchase or billing activation is authorized.

Compliance review of this amendment: every technology named in D-48 is open-source or already approved (Ollama/Qwen3 8B, Faster-Whisper, FastAPI, Docker Compose, Nginx OSS, PostgreSQL, MongoDB Community Edition, OpenTelemetry, structlog, Prometheus, Grafana OSS, Loki, Tempo, Mailpit, VeraCrypt). Gemini Free and Brevo remain optional/conditional and disabled by default where D-47.4 says so. Licence and free-tier terms have **not** been re-verified by this documentation change; that check is contract P-08.

## 3. Decision coverage and traceability (16/16)

| AD | Approved direction (summary) | Canonical locations | Planned verification |
|---|---|---|---|
| AD-01 | Local-first Qwen3 8B/Ollama; Gemini Free optional; no paid fallback | SPEC §17 Q09.8, §17.3, §22 Q09; ARCH D-48 "AI provider layer" | D48-V01 |
| AD-02 | REST `/api/v1/` plus typed internal Python interfaces | SPEC §17 Q09.12–Q09.13, §17.3; ARCH D-48 "Interfaces" | D48-V02 |
| AD-03 | Self-hosted Docker Compose; Nginx OSS as the only entry | SPEC §17 Q09.11, §17.3; ARCH D-48 "Deployment topology" | D48-V03 |
| AD-04 | Authenticated internal HTTP on a private network for the isolated administrative worker | SPEC §17 Q09.12, §17.3; ARCH D-48 "Administrative worker" | D48-V04 |
| AD-05 | PostgreSQL transactional outbox with Python polling relay | SPEC §17.3; ARCH D-48 "Audit outbox and cross-store consistency" | D48-V05 |
| AD-06 | Versioned cross-store references, content hashes, reconciliation job | SPEC §17.3; ARCH D-48 "Audit outbox and cross-store consistency" | D48-V06 |
| AD-07 | Coordinated maintenance window, native dumps, encrypted recovery manifest | SPEC §17.3; ARCH D-48 "Backup and recovery" | D48-V07 |
| AD-08 | One primary structural target per DDL proposal, dependencies enumerated | SPEC §17.3; ARCH D-48 "Administrative worker" | D48-V08 |
| AD-09 | Versioned views, validation gates, explicit approval, controlled activation | SPEC §17.3; ARCH D-48 "Analytical view governance" | D48-V09 |
| AD-10 | Full OSS observability; isolated research profiles | SPEC §17 Q09.11, §17.3; ARCH D-48 "Deployment topology", "Observability and research isolation" | D48-V11 |
| AD-11 | R1-S: restrict unit-cost disclosure to ordinary Sales users | SPEC §14.6 (D-48 note), §17.3; ARCH D-48 "Analytical view governance" | D48-V10 |
| AD-12 | Mailpit locally; Admin-assisted recovery; Brevo disabled by default | SPEC §17.3; ARCH D-48 "Mail and account recovery" | D48-V12 |
| AD-13 | Protected Compose secrets, encrypted volumes, versioned keys, offline audit checkpoints | SPEC §17.3; ARCH D-48 "Deployment topology", "Backup and recovery" | D48-V13 |
| AD-14 | Benchmark on the strongest available team device before the hardware freeze | SPEC §17 Q09.11, §17.3; ARCH D-48 "Hardware" | D48-V14 |
| AD-15 | Multi-page Draw.io deliverable; v6 preserved separately | SPEC §17.3; ARCH "Diagram requirements" | D48-V15 |
| AD-16 | Versioned decisions, PR governance, targeted handoff, independent review | SPEC §17.3; this record; PROJECT_EVOLUTION.md; PROJECT_STATUS.md | D48-V15 |

No requirement ID (FR-01–FR-24, Q08/Q09/Q10/Q11/Q20, NFR.1–NFR.7, D-47.x) is renumbered or removed. Existing requirements remain in force; D-48 entries are additive refinements marked *D-48* at each touched location.

## 4. Conflicts identified and disposition

| # | Finding | Disposition |
|---|---|---|
| C-1 | `AGENTS.md` §5 states "The next decision after D-47 is **D-48**", and `CLAUDE.md` describes the baseline as "D-42 through D-47". Both become stale after D-48, but this assignment forbids editing them | **Not changed.** PROJECT_EVOLUTION.md states that new decisions continue from D-49 and points here. Updating `AGENTS.md`/`CLAUDE.md` needs a separate explicit authorization |
| C-2 | Q09.8 lists "Gemini Free API and local Qwen3 8B" as peers; AD-01 makes the local model the default and Gemini optional | Intentional refinement by the Team Leader. Q09.8 keeps its text; a *D-48* note adds the local-first rule. Q11.9 Gemini egress and NFR.1 separate provider measurement remain valid when Gemini is optionally enabled |
| C-3 | Q09.12 says modules use internal Python function calls; AD-04 uses authenticated internal HTTP for the worker | Intentional refinement consistent with Q20.8 (isolated worker/process). Recorded as the single exception |
| C-4 | AD-11 restricts product-level dimensions for Sales metrics that Q10.4 defines | No formula changes. AD-11 is an access/disclosure policy (Q11.8, Q20.4, D-47.3); Q10.4/Q10.8 definitions and safe aggregates are preserved; the dimension restriction is recorded explicitly in §14.6 rather than silently |
| C-5 | AD-07 write quiescence during a maintenance window versus the NFR.3 ≥ 99 % availability target | AD-07 is unchanged and no read-availability guarantee is made. Reads during write quiescence are available only if the eventual backup contract (P-05) preserves the mandatory authorization, audit, session and consistency requirements; any operation that needs unavailable mandatory persistence fails closed or enters an explicitly defined maintenance state. NFR.3 availability, RPO ≤ 24 h and RTO ≤ 4 h are neither waived nor reduced. Maintenance-window accounting and actual read availability are defined and verified under P-05/P-08 and D48-V07 |
| C-6 | Database design v0.5 proposes concrete views and names (for example `vw_sales_events_v3`) | Not adopted. SPEC §17.3 names no physical view; R1-S implementation, R4 class naming and R5 peer review stay with the database owner (P-07); publication stays a separate decision |
| C-7 | ARCHITECTURE "Diagram requirements" describes the high-level Figma-based overview | No conflict: AD-15 adds separate detailed Draw.io views; v6 stays frozen and byte-identical |

No material contradiction, security issue or scope conflict requiring the Team Leader to reopen any AD was found.

## 5. Database coordination (supporting evidence only)

- R1-S (Open_Decisions.md §B) is resolved at the decision level by AD-11: restrict, not accept. The database owner (CQP-36) evaluates the design response and disclosure tests; nothing is built, published or granted by D-48.
- R4 (class names, CQP-35) and R5 (independent peer review of the database design) remain pending; publication of any candidate view remains a separate explicit decision (D-47.3, AD-09).
- The v0.5 package and its private files are not committed and are not a canonical baseline.

## 6. Remaining contracts and verification

P-01–P-10 are recorded in SPECIFICATION.md §17.3 ("Still SDD work and gates (D-48)"); the planned verification D48-V01–V15 is in [SECURITY_AND_NFR_VERIFICATION.md](SECURITY_AND_NFR_VERIFICATION.md) §7. All are open. In particular, the final research LLM/version, exact API and DTO contracts, the worker authentication contract, physical permissions and grants, hardware adequacy and every verification result remain **pending**.

## 7. Team handoff (prepared, not sent)

No message was sent and no Jira issue was changed. The Team Leader decides when and how to hand off:

| Recipient (by task) | Needs from D-48 |
|---|---|
| CQP-36 database schema owner | AD-06, AD-08, AD-09, AD-11 (R1-S response and disclosure tests), P-04, P-06, P-07 |
| CQP-35 class-diagram owner | Component naming from §17.1 and ARCHITECTURE Part A D-48; R4 coordination |
| Owners of sequence, interface and Communication & Interfaces work | AD-02, AD-04, P-02, P-03 |
| Security/NFR and research-evaluation owners | AD-05, AD-07, AD-10, AD-13, AD-14; D48-V01–V15; P-05, P-08, P-09 |
| CQP-37 owner | AD-15, P-10: the Draw.io source and PNG after the design-input gate, then independent review |

## 8. Files and purpose

`docs/SPECIFICATION.md` (§17.3 new; D-48 notes in §14.6, §17 Q09.8/Q09.11/Q09.12/Q09.13, §22 Q09, §27; repository note and marker), `docs/ARCHITECTURE.md` (Part A D-48 section and diagram note; repository note and marker; Part B unchanged), `docs/SECURITY_AND_NFR_VERIFICATION.md` (§7), `docs/README.md` (index and provenance), `PROJECT_EVOLUTION.md`, `PROJECT_STATUS.md`, `README.md` (status and index rows only), `docs/TEAM_START_HERE.md` (baseline row), this record and `docs/CHANGE_PATCH_D-48.diff`.

Protected artifacts unchanged: `AGENTS.md`, `CLAUDE.md`, `CONTRIBUTING.md`, the official title, the verbatim Abstract, `docs/REGISTRATION_FORM_FIELDS.md`, `assets/System-Overview-3840x2160-v6.png`, `docs/DATASET_STRATEGY.md`, `docs/EVALUATION_PLAN.md` and `docs/RESEARCH_EVALUATION_PROTOCOL.md`.

## 9. Reproducibility and hashes

`CHANGE_PATCH_D-48.diff` is the complete zero-context amendment from baseline `69e1a79`, including this record and excluding itself. Apply it to a clean baseline with `git apply --unidiff-zero docs/CHANGE_PATCH_D-48.diff`; the replay result and the patch SHA-256 are reported in the pull request, because embedding them here would be self-referential.

| File | Baseline SHA-256 (`69e1a79`) | D-48 SHA-256 |
|---|---|---|
| `PROJECT_EVOLUTION.md` | `6efaf2b57b75164d540028f6f3bb0a32cfaf9585b61e1e5e53f4d5da20ed777f` | `b4a8443536c82d5f30a60b72fdccd02ae77d59d6236bc95f3ce7802f115c3158` |
| `PROJECT_STATUS.md` | `f0e436c77199b4c33cc7fc40751e4268e984d36870009c21fd5ba940d84a1060` | `03ba337aad440ed9231e96250b86fa7e2d65ee44f9c9f694df3a180a7a5231a1` |
| `README.md` | `d68d00026535ba23c0eba86512019247d7ecca7527425348a11cc4e5990e52ba` | `515a2dd7df858267dcdef983e1d5e3cd53c00e015a7c6140cfa022926904c528` |
| `docs/ARCHITECTURE.md` | `7a3aaf6369c887b9e168cee4d1a246960a07957305dcc156f0b76b86da183d7f` | `cfdd7584b5cb1859975593af8b8610d11f038a4db283d23d909e0b6bcda889bf` |
| `docs/README.md` | `6851c3cb354adc97a99141bd4d80f4178a38feeb12cb34a39bdbbbcde0b5c956` | `531dcc3c8799fcadd4a1ed617e457daa1c69ebd7a7fb3c485ff316da9a59913b` |
| `docs/SECURITY_AND_NFR_VERIFICATION.md` | `9519756a7181041c6189d2f88c1030bc358ce30a3788cebbff6eb53412a37401` | `2621e15cba783b0a38ee705ea0ad3e3f8ec83ea952f7fc9054fe507caf79b478` |
| `docs/SPECIFICATION.md` | `e378e45d53b1f3dcc7d019fbff13c91efa87490d2fdea7787fc3bd7751afd327` | `07783bf30f1c7a9b4083bdec9f9c498f295bbbbc4a456161d82d2d91429f1554` |
| `docs/TEAM_START_HERE.md` | `7ff121d99ef5b696f20fddc47e9d32f1dca5f2042230dafdf380896de71c30e2` | `c10bb97b7f1e30ac55581fa8edf001665eee4b1133586a36b03fe6cae55231e1` |

**Excluded from the file-hash table (self-reference):** this change record and `CHANGE_PATCH_D-48.diff`; their integrity is established by the replay check.

Marked-block hashes (content between the markers, markers excluded, as in [README.md](README.md#provenance)):

| Block | After D-47 (`69e1a79`) | After D-48 |
|---|---|---|
| SPECIFICATION | `402d34544cb3042f3d842cd61ece0b5b7cb0d255417b91ccc8a4102eea29623a` | `b708fbc590eaf08670b6898cc97030cc8a16fbcff153f2b9b52772f8f3cba73c` |
| ARCHITECTURE Part A | `8ff1cecf1f5a0b63d1b700c4c330bff95c33ebd248220475f6aaefd7c1845d50` | `c5c39bb962a2defdaf98b27a7a15f537ec4cdc3e74ecb8315a381ef8f39997e4` |
| ARCHITECTURE Part B | `390658ff433a62595f03fcbfa637af9d3459eb99c5fd04ef47649a737fbc3dae` | unchanged |
| DATASET_STRATEGY | `0fc73feba43439b509fd24b392fd99c0ba5240b546aafece7627f7be4eb0ce78` | unchanged |
| EVALUATION_PLAN Part B | `87a038879b8c460077873a10da20168b5bb683851cb9447f49247100b735629d` | unchanged |
| REGISTRATION_FORM_FIELDS | `9a5eb9b44459c1330baff9b3a3eb698f263f7d2e03a9a56148f06f9edb28233f` | unchanged |

## 10. Git, authorization and review status

The Team Leader's instruction authorized, conditional on approval of the exact consolidated amendment: creating this feature branch, applying the amendment, local validation, staging and committing, pushing the feature branch and opening a **draft** pull request against `main`. It does not authorize approval, merge, direct pushes to `main`, history rewriting, repository-setting changes, Jira changes or team messages.

| Step | Status as recorded in this file | Evidence |
|---|---|---|
| Architecture directions AD-01–AD-16 | Approved by the Project Team Leader, 8 Dec 2026 | Decision survey supplied in the AI session |
| Independent architecture review of the proposed amendment | APPROVED WITH MINOR REVISIONS; findings F-01–F-05 resolved in revision 1 (§11) | Review summary supplied by the Project Team Leader; an AI review, **not** the independent human PR review |
| Exact canonical amendment (revision 1) | Requires the Project Team Leader's explicit approval before any canonical file is edited; this file is committed only after that approval | Approval date and wording are reported in the final execution report |
| Local feature branch and amendment application | Performed only after that approval, on `docs/cqp-37-d-48-architecture-baseline` from `69e1a79` | The commit that contains this file |
| Commit, feature-branch push, draft pull request | Authorized, conditional on the steps above. **Prepared for draft PR — not merged.** This file cannot record its own commit hash, the push or the pull-request URL | Final execution report and the pull request itself |
| Independent human review | **Not performed** | Required by [CONTRIBUTING.md](../CONTRIBUTING.md) |
| Merge | **Not merged.** An AI agent never approves or merges; merge needs the independent human approval and the owner's explicit authorization | — |

CQP-37 is not Done: the Draw.io artifacts (AD-15) and their independent review are outstanding.

## 11. Independent architecture review — revision 1

The proposed review pack was reviewed independently (ChatGPT architecture review, result supplied by the Project Team Leader on 8 Dec 2026): **APPROVED WITH MINOR REVISIONS**. The reviewer reproduced the amendment from `69e1a79` and confirmed the 42 replacements, file and block hashes, v6 preservation, protected documents, AD-01–AD-16, P-01–P-10 and D48-V01–V15. No architecture decision was reopened or changed.

| Finding | Resolution |
|---|---|
| F-01 Backup maintenance and availability | C-5 no longer claims read availability; conditional on P-05; fail closed or defined maintenance state; NFR.3/RPO/RTO not waived; D48-V07 extended to window accounting and read availability. AD-07 unchanged |
| F-02 Scope of internal module communication | SPEC §17 Q09.12 note, §17.3 AD-02 and ARCHITECTURE "Interfaces": in-process typed interfaces are the default between application modules; the administrative worker is the only module-communication exception; database protocols, AI provider adapters, operational workers, research processes and observability connections are outside the rule and not microservices; their protocols stay pending |
| F-03 R1-S disclosure and authorization boundary | SPEC §14.6 note, §17.3 AD-11 and ARCHITECTURE "Analytical view governance": higher levels do not bypass the Sales restriction in Ask Data; extra unit-cost access needs an explicitly authorized policy and path; no permission granted; no physical view, grant, schema or model approved or modified. D48-V10 covers direct/derived disclosure, authorized paths, repeated, differencing, cross-view/version and historical inference, and states that a finite suite proves no universal absence |
| F-04 Accurate change-record status | §1 and §10 separate each step and claim nothing before it occurs |
| F-05 Minor documentation corrections | SECURITY_AND_NFR_VERIFICATION introduction cites SPEC §17.3; `docs/README.md` punctuation corrected ("D-45 traceability, D-47 verification …"). `AGENTS.md` and `CLAUDE.md` unchanged |
