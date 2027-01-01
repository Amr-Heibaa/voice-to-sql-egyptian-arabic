# Access control, data handling and secrets
Status: Approved design directions AD-01–16 (D-48) and CI-01–08, IC-01–09, SB-01–06 (Project Team Leader, 8 Dec 2026; recorded under D-50 on 9 Dec 2026). Detailed wire/physical contracts are design drafts, not implementation. D-48 (PR #14) and D-49 voice input are merged; this package is recorded under D-50, and precedence follows AGENTS.md section 1.

## Application role policy (existing §4, §7, FR-20, Q11.4–12, Q20)
| Capability | User | Designer | Admin | Operator / research duties |
|---|---|---|---|---|
| Ask Data voice/text, refine | Assigned workspace | Inherited assigned workspace | Authorized workspaces; still RO and same disclosure policy | No app role implied |
| Personal reports/history | Own + current workspace policy | Own + current workspace policy | Authorized read of others; no implicit edit/save as others | None |
| Schema Design | Deny | Typed or spoken (D-49) authorized drafts and versions; submit | Review, direct AI edit creates new version, explicit publication | Physical provisioning separately controlled |
| Live DB Management | Deny | Deny | Admin MFA; typed or spoken (D-49) change requests; inspection fixed code; step-up/confirmation/backup for mutations | Not application UI; loader/provisioning distinct |
| Account/permission administration | Deny | Deny | Deterministic approved action + step-up, audit | Offline recovery of lost Admin factors; separate duty |
| Security audit | Deny | Deny | Read-only minimized, access itself audited | Narrow technical writer/read duty, not app authority |
| Research gold | Deny | Deny | No role-based entitlement | Assigned custodians and Evaluation Runner only |
| Protected backup deletion | Deny | Deny | Deny | Governed retention job with independent identity; no arbitrary deletion |

Spoken input (D-49) gets exactly the authorization of the typed action it feeds, checked before audio admission and ASR; a transcript is bound to actor, session, purpose, workspace and target/version, single use, and grants no authority (§ API_CONTRACTS voice rules). Deny by default and check server-derived principal, current account/session, permission, workspace membership, action, exact object/version, owner and applicable disclosure policy. Never accept client or LLM role/workspace as authority. Avoid cross-object enumeration with consistent not-found/denial policy; opaque IDs are not permissions. Recheck job/result visibility, historical reports, cross-view and cross-version release. Admin inspection authority is distinct from analytical privilege. Do not convert Admin read of another user's saved result into ownership or permission to overwrite it.

## Technical identity boundaries (logical labels; exact grants pending P-06/CQP-36)
| Identity | Access intent | Denied |
|---|---|---|
| sales_ro | Sales approved views/columns only | Base tables, other domains, any write, protected unit costs |
| inventory_ro | Inventory approved views/columns only | Other domains, protected fields, writes |
| hr_ro | HR approved views/columns only | Other domains, protected fields, writes |
| auth_service | Account/session/permission control operations through fixed code | Business mutations, worker credential |
| loader_rw | Validated synthetic imports in allowed target schemas | Admin operations, uncontrolled research writes, auth/audit modification |
| db_manager | Worker-only constrained approved transactional business DDL/DML and protected operation/receipt/outbox interface | Superuser, arbitrary role/grant, auth tables, research, audit-history changes |
| inspection/status roles (proposed) | Fixed bounded inspection and durable status queries | Mutations, arbitrary projections |
| artifact/governance/job roles (proposed) | Own scoped control and document repositories | Arbitrary shared DB access, business DDL/DML |
| audit ingress / relay / reader (separate proposed identities) | Append/stage, delivery metadata/append, minimized read respectively | Modify past events; business writes; relay cannot execute mutation |
| reconciliation role (proposed) | Compare version/hash/status, quarantine visibility with approved control action | Automatic destructive cleanup; rewrite approved content |
| backup/restore/retention identities (separate proposed) | Approved capture, isolated restore, governed deletion respectively | Application Admin deletion, live overwrite by restore tool |
| operator provisioning identity (proposed) | Reviewed explicit grants/provisioning, separate host credential | Runtime application or model use |
| research experiment/read identities; scoring identity | Frozen snapshot read, predictions; scoring authorized gold | Live DB, mutation, gold in generation |

No PostgreSQL application superuser. Separate pools and credentials, verify actual database permissions independently of SQL parser. Worker DDL ownership needs a constrained allowlist/ownership design; merely naming a role does not restrict owner powers. No grants approved here. Keep DB ownership and control-plane objects protected. Cross-domain queries only via explicitly approved authorized mappings. RLS is not mandatory under approved scope; do not claim implementation of RLS.

## Sessions and recovery (approved constants)
- Argon2id, unique salts, 15–128 character passwords; local blocklist; no routine expiry or security questions. Five failures / 15 min starts progressive account/IP throttling, max 15 min cooldown per interval, generic errors. Tune Argon2id on hardware.
- User/Designer 15-minute access token, <=24h session, 30-minute idle; Admin 5-minute access token, <=8h session, 15-minute idle. Refresh rotate/hash/reuse detection revokes family; immediate server revocation. Proposed JWT asymmetric signing with local key and key ID, fixed issuer/audience/algorithm, verify claims and current session; no token-only authorization. HttpOnly Secure SameSite refresh cookie, CSRF for cookie flows, no token in URL/log/localStorage.
- TOTP 30s step, encrypted secrets, replay prevention; mandatory Admin, optional others. Step-up for DDL/DML, permissions, restores and MFA/auth changes. Never substitute step-up for operation confirmation. Purpose-bound challenges cannot access protected endpoints. Reset 15 min single-use, 10 hashed one-use recovery codes. Admin password reset never bypasses MFA; lost Admin MFA needs password + recovery code; lost all factors requires controlled offline operator identity verification. Revoke sessions, no automatic login, re-enroll when required; notifications and audit. Mailpit only dev/test; Brevo disabled until approved D-47.4 gate. No paid SMS.

## Data classification and release
| Class | Examples (proposed mapping) | Handling |
|---|---|---|
| Public | Approved public project docs, generic synthetic schema example | Approved release only; no hidden research assets |
| Internal | Non-sensitive operational metrics, approved metadata, synthetic documentation | Authorized team/app context; no unnecessary exposure |
| Confidential | User questions, reports, synthetic business rows and previews, account identifiers | Scoped access, protected storage, minimize before inference; current disclosure for old reports |
| Restricted | Password/token/key material, MFA, raw voice, participant identity/consent, held-out gold/inputs, sensitive original recovery values, protected cost | Separate encryption/access; no unrestricted audit/telemetry; only explicitly authorized necessary local processing; raw audio and credentials never cloud |

Class labels are proposed examples, not an exhaustive field-by-field classification. Cloud LLM receives only necessary allowlisted authorized synthetic context, never credentials, raw audio, real PII or unauthorized context. D-47.8 de-identified participant transcript exception requires all six conditions, local default. No provider receives gold. Model outputs untrusted; strict DTO validation (Jackson, Jakarta Bean Validation, unknown fields rejected), safe rendering (escape HTML, no automatic links/actions), catalog allowlist; no arbitrary tools. SQL AST + BIR semantic match + DB grants, restricted search_path, read-only transaction, timeout 10s, detail cap 1000 and known functions; no writes, multi-statement, dynamic SQL or protected base tables. R1-S: suppress/deny unsafe outputs, never fake zero; test direct/derived, margin, quantity, small groups, differencing, repeated requests, cross-view/version and historical releases. No untested numeric aggregation threshold is asserted. Preserve approved metrics and safe aggregates; CQP-36 owns exact views and disclosure tests.

## Resource, persistence and credential controls
Enforce Q11.11 and NFR.2 quotas server-side across workers: 120 general/min/user, 10 analytics, 5 voice, 5 schema, 2 active AI requests/user, 2 local executions, <=10 queued, <=30s wait; 20 MB/120s audio; 2 bounded transient LLM retries, never mutation retries. Queue admission durable/atomic; current permissions rechecked; fencing prevents late result publication. Poll 1–2s, backoff to 5s, obey Retry-After. Idempotency ordinary 24h initial under IC-05; mutation durable independent. Audio temporary restricted staging; delete at processing/confirmation/session expiry per policy, no raw audio in job metadata; research retention separate. Cross-store CAS + hash; quarantine inconsistent refs, no auto orphan deletion (governed retention is separate).

SB-03 approved direction: local CA, versioned independent signing/encryption/HMAC keys; private key files mounted only into the relevant service using protected host files/Compose secrets, not environment dumps, build layers, Git or frontend. Compose secret mount is not encryption at rest by itself. Encrypted volumes/backup media, authenticated encryption AES-256-GCM or approved equivalent; separate keys, restricted OS permissions, tested rotation/recovery. No exact production key lifetimes or cipher implementation asserted. Never log secrets or tokens; protected audit fingerprint uses HMAC, not unkeyed hashes of low-entropy values.
