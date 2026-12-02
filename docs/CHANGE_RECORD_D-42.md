# Change Record D-42 — Scope Freeze

| Field | Value |
|---|---|
| Decision | **D-42** |
| Date | 2026-12-02 |
| Authorization source | **Project Team Leader**, relayed by the project owner in conversation on 2 Dec 2026 |
| Type | Requirements-baseline scope freeze; no implementation |
| Affected requirement IDs | FR-07, FR-20, FR-21 (wording/status only; IDs retained) |
| Resolved decisions | Q06, Q07, Q14, Q18, Q19 |

## Approved decisions

1. Schema Design accepts text input only in the MVP; its voice input is deferred. Egyptian-Arabic voice and text remain mandatory in Ask Data.
2. Existing D-41 SQL capabilities close Q07. No extra feature is added, and no independent confirmation of the TA's original intention is claimed.
3. P3 remains an optional English-only translation ablation. P2 versus P4 remains the mandatory primary comparison.
4. Reusable report templates are deferred beyond the MVP. Saved reports, versioning, retrieval, sidebar and answer refinement remain mandatory.
5. The Designer remains proposal-only by internal team decision: no approval, publishing, live DDL, live DML or Live Database Management. No company-representative confirmation is claimed.

## Exact canonical changes

The complete independently replayable canonical patch is [CHANGE_PATCH_D-42.diff](CHANGE_PATCH_D-42.diff). Apply it to base commit `f9c9e361b10244cf26244a24b6f2c8e386d4262a` before D-43. The summaries below are navigation only; the patch is the exact authoritative before/after record.

### `docs/SPECIFICATION.md`

| Location | Before | After |
|---|---|---|
| §11.1 step 2 | `Egyptian Arabic text support is desired, but whether voice also applies to schema design is PENDING. Voice is mandatory for analytics only until further approval.` | `The MVP supports text input only in Schema Design; its voice input is deferred beyond the MVP (D-42). Egyptian-Arabic voice and text remain mandatory in Ask Data.` |
| FR-07 | `Designer can submit an incomplete natural-language app brief.` | `Designer can submit an incomplete natural-language app brief as typed text in the MVP; Schema Design voice input is deferred beyond the MVP (D-42).` |
| FR-21 | `*(Optional)* User can create a report from a saved template (D-40, D-41).` | `Deferred beyond the MVP; ID retained. Reusable parameterized report templates are not an MVP requirement (D-42). Reactivation requires an approved change request.` |
| P3 role | `Optional ablation ... (team confirmation pending, Q14)` | `Optional ablation, approved under D-42 ... It does not replace the mandatory primary P2-versus-P4 comparison.` |
| Q06 | `Text mandatory; voice optional pending decision` | `Resolved 2 Dec 2026 (D-42): Schema Design text-only in MVP; voice deferred; Ask Data voice/text unchanged.` |
| Q07 | Pending interpretation of the TA's earlier SQL phrase | `Resolved 2 Dec 2026 (D-42): existing D-41 SQL capabilities are sufficient; no added feature and no claim of independently confirmed TA intent.` |
| Q14 | Team confirmation pending | `Resolved 2 Dec 2026 (D-42): P3 optional; P2/P4 mandatory primary comparison.` |
| Q18 | Templates optional | `Resolved 2 Dec 2026 (D-42): templates deferred beyond MVP.` |
| Q19 | Company-representative intent unconfirmed | `Resolved internally 2 Dec 2026 (D-42): Designer proposal-only; no representative-confirmation claim.` |

The same decisions are propagated to the scope matrix, M11, §12.4, FR-20, UI list and risk table. Requirement IDs are unchanged.

### `docs/ARCHITECTURE.md` Part A

- `Schema Design` changes from an unspecified natural-language input to an incomplete **typed** natural-language description; voice is deferred beyond MVP.
- The Designer paragraph changes from a pending company-representative-intent question to a closed internal proposal-only decision with an explicit non-claim.
- Templates change from optional MVP scope to deferred beyond MVP.

### `docs/EVALUATION_PLAN.md` Part B

**Before:** `P3 (redefined; team confirmation pending, spec Q14)` and `Q14: confirm the P3 redefinition (optional).`

**After:** `P3 (redefined; approved as optional under D-42, spec Q14)` and `Q14: resolved under D-42; P3 is an optional English-only translation ablation, and P2 versus P4 remains the mandatory primary comparison.`

Because Part B changed, its marker is converted from `VERBATIM` to `AMENDED DERIVATIVE`, retaining the original source hash.

## Preserved boundaries

Frozen Abstract; v6 diagram; requirement IDs; Ask Data voice/text; D-41 Admin safeguards; Sales/Inventory/HR; datasets; P2/P4 methodology; no implementation claim.

## Provenance and intermediate hashes

| Canonical block | After D-41 | After D-42 |
|---|---|---|
| Specification | `63410431633bb5db92814a6d86210d6be338cb2e24269d64c9914110c00d8e47` | `6eb71481dffabd13d272208a232c920c8fe3c3957a7c049f92ffbd4ce00764a4` |
| Architecture Part A | `335685caa699d4d31ca33e06a879582a43d1afbdbe4183c6a690995d625cf37e` | `25c0440098e192af4a5bcabcfebecc63f1e3e6fbefe871dcafc2d0d862260468` |
| Architecture Part B | `5f1d32b849289d10e4c19e8453b92d8b47b587f2d667ca343963d5ce30fe6df5` | unchanged: `5f1d32b849289d10e4c19e8453b92d8b47b587f2d667ca343963d5ce30fe6df5` |
| Evaluation Plan Part B | source `08cf6917d1331227b2c21cec34dffe90f436f05fd8297c18901c0520a4621b9c` | `eb672829799525fa42ddfd57c162e325030e02870c04b8420768660693884634` |

Replay verification: the D-42 patch applied cleanly to the base commit and produced the hashes above.
