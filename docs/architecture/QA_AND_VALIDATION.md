# D-50 — Static QA, mutation and native validation results

Project: *ClearQuery: Ambiguity-Aware Voice-to-SQL in Egyptian Arabic* · CQP-37 · 9 Dec 2026
Scope: Engineering v1.2.0, Academic v1.4.0 (D-52 relabelled v1.1.2 / v1.2.3, see §8; D-53 changed the technology labels and Figure 4.1, see §9), Master Pack v1.0.1 (OpenAPI `1.0.0-draft.5`). All results were produced locally with Node 24 and are real outputs. Raw results are kept as JSON under `evidence/`; a fresh run writes to a scratch folder set by `CQ_WORK`.
**This is design QA only.** Nothing has been implemented, deployed, penetration-tested, restore-tested, benchmarked, licence-verified or evaluated. CQP-37 is not Done.

## 1. Summary

| Check | Result | Evidence |
|---|---|---|
| `build.js` / `render.js` (engineering) | 10 pages, 141 drawn edges, 0 route errors; 0 text overflow, 0 label overlaps | scratch render result, not kept |
| `build.js` / `a4.js` (academic) | 1 figure, 22 connectors, 0 route errors, A4 PDF; min font ≈ 8.9 pt at 150 mm | `evidence/` (render QA is a scratch result, not kept) |
| `check.js` | **95 PASS** (84 inherited + 11 D-49), **1 MANUAL**, **0 FAIL**; coverage **67/67**; 309 vertices, 141 edges | `evidence/check_results.json` |
| `mutate.js` | **21/21 caught** (M01–M15 inherited, M16–M21 D-49) | `evidence/mutation_results.json` |
| `voice_contract_check.js` (Master Pack) | **46/46 PASS** (42 text/structure checks + 4 JSON Schema checks with Ajv 8.20: 75/75 schemas pass the Draft 2020-12 meta-schema; 27 valid fixtures accepted; 39 invalid rejected) | `evidence/voice_contract_results.json` |
| `voice_contract_mutate.js` | **29/29 caught** (V01–V18 plus V19–V29 for review findings F-01 and F-02) | `evidence/voice_contract_mutation_results.json` |
| `visual_audit.js` (engineering) | The same **8** pre-existing routing observations as the accepted v1.1.1 (same IDs); no new issue | `evidence/visual_audit_detailed.json` |
| `visual_audit.js` (academic) | **3** accepted observations (see §9); **0** in every other category | `evidence/visual_audit_academic.json` |
| `compare_edges.js` vs accepted v1.1.1 / v1.2.2 | Only the intended differences: +E66, +E67, +2 ASR vertices, relabels, version stamps | `CHANGE_RECORD_D-50.md` §4 |
| OpenAPI draft.5 | 62 operations, 58 paths, 75 schemas; all 751 local `$ref` resolve; no new endpoint | `voice_contract_results.json` (VC-01, VC-02) |
| Native draw.io 32.8.3 (single in-browser session) | 11 diagrams open with no repair or warning prompt; 0 in-editor issues; 0 dangling; 156/156 directions; 3 edit tests undone | §6 below |

**MANUAL item.** It lists scope-term occurrences ("fine-tun", "FR-21") for a human to judge whether each one is negated. It is not counted as a pass.

**The 8 engineering routing observations** are carried over unchanged from v1.1.1 and accepted:
- p01: A11×A14 crossing; A10 hugging the TB-03 border;
- p03: L5 hugging `s_ans`; the E26 label near the TB-04 title;
- p05: E44×E42 crossing; E42 hugging the TB-07 border; E42 with 6 bends;
- p08: E08 hugging `net_app`.

None was introduced by D-49. Removing them would mean a layout redesign, which is out of scope.

## 2. D-49 diagram checks and mutations (`voice.js`, `mutate.js`)

| ID | Check | Result |
|---|---|---|
| DV-01 | E66 drawn on p04: schema_design_orchestrator → Local ASR adapter, labelled I12 | PASS |
| DV-02 | E67 drawn on p05: live_db_admin → Local ASR adapter | PASS |
| DV-03 / DV-04 | Catalogue E66 / E67 = I12, TB-03→TB-03, authorize before ASR, local only, traced to D-49 | PASS |
| DV-05 | E66/E67 keep E21's guard and security policy | PASS |
| DV-06 | Page-01 ASR alias groups E21, E66, E67 | PASS |
| DV-07 | p04/p05 ASR nodes receive only E66 / E67 | PASS |
| DV-08 | No superseded text-only Schema Design wording on any page | PASS |
| DV-09 | p04 brief stage: typed or spoken, confirmed transcript | PASS |
| DV-10 | p05 change request: typed or spoken, authorized before any ASR or model call | PASS |
| DV-11 | ASR not connected to approval or publication on p04 | PASS |

| Mutation | Change | Caught by |
|---|---|---|
| M16 | E66 deleted | 3 checks, coverage 66/67 |
| M17 | E67 retargeted to the LLM provider | 3 checks, coverage 66/67 |
| M18 | "text-only design" restored on C04 | 1 check |
| M19 | E66 removed from the page-01 alias | 1 check |
| M20 | ASR output wired to Schema publication | 2 checks |
| M21 | Live change request no longer authorized before ASR | 1 check |

## 3. D-49 contract checks and mutations

The 37 checks (VC-01–VC-37) and their mapping to requirements are listed in `CQP37_Architecture_Master_v1.0.1/D49_CONFORMANCE_TRACEABILITY.md`. All 18 mutations were caught:

| ID | Mutation | Failing checks |
|---|---|---|
| V01 | `purpose` no longer required | 1 |
| V02 | `ask_data` audio without workspace binding | 1 |
| V03 | `target_id` accepted without its version | 1 |
| V04 | client-supplied `actor_level` on upload | 1 |
| V05 | ASR before authorization (description reordered) | 1 |
| V06 | transcript state loses CONSUMED | 1 |
| V07 | transcript not bound to a target | 1 |
| V08 | SchemaBrief transcript fields no longer a complete group | 1 |
| V09 | ChangeRequest loses `confirmed=true` | 1 |
| V10 | cross-context reuse no longer rejected on live clarify | 1 |
| V11 | transcript fields added to the live-change Confirm DTO | 1 |
| V12 | `step_up_id` added to ChangeRequest | 1 |
| V13 | new dedicated schema transcription endpoint | 2 |
| V14 | "Typed only" restored on `POST /schema-proposals` | 1 |
| V15 | I08 no longer references E67 | 1 |
| V16 | lifecycle loses authorization-before-admission order | 1 |
| V17 | E67 catalogue row deleted | 2 |
| V18 | E66 interface changed to I13 (LLM) | 1 |
| V19 | `AudioUpload` cannot carry `proposed_sandbox_domain` | 2 |
| V20 | live change no longer needs `expected_schema_version` | 2 |
| V21 | ask_data audio cannot bind an existing request | 3 |
| V22 | ChangeRequest: `transcript_version` without `transcript_id` allowed | 1 |
| V23 | Refine text mode may carry transcript fields | 2 |
| V24 | Refine loses single-use rule | 1 |
| V25 | live change loses re-authorization at consumption | 1 |
| V26 | Refine loses parent-request context binding | 1 |
| V27 | a component schema is no longer valid Draft 2020-12 | 4 |
| V28 | Refine negative fixtures removed | 2 |
| V29 | SchemaBrief accepts `confirmed=true` without transcript ids | 2 |

Each mutation runs on a scratch copy; the source files are never modified.

## 4. Planned, not executed

- RT-V01–RT-V18 D-49 runtime security tests (`D49_VOICE_RUNTIME_TEST_PLAN.md`).
- D-48 P-01–P-10 gates and D48-V01–V15; ST-01–ST-15 scenarios.
- Contract tests against a real implementation (the fixtures in `D49_CONTRACT_FIXTURES.json` are design examples checked with Ajv; format keywords were not validated).
- Physical print test of Figure 4.1; repeated or independent native draw.io review by a human.

## 5. Reproduce

```bash
# from docs/architecture/scripts/detailed (repository layout); CQ_WORK is an empty scratch folder outside the repository
export CQ_WORK=$SCRATCH/w
node check.js ../../diagrams/detailed ../../COMMUNICATION_EDGE_CATALOG.csv ../../../SPECIFICATION.md
node mutate.js ../../diagrams/detailed ../../COMMUNICATION_EDGE_CATALOG.csv ../../../SPECIFICATION.md $SCRATCH/m
# the voice contract scripts need Ajv 8 (npm i --no-save ajv@8 in a scratch folder, or set AJV_DIR to an existing install)
node voice_contract_check.js ../.. $SCRATCH/voice_contract_results.json
node voice_contract_mutate.js ../.. $SCRATCH/vm $SCRATCH/voice_contract_mutation_results.json
```

Reproducibility was checked in a simulated `docs/architecture/` layout with no `_work` scratch files: `check.js` 95 PASS / 1 MANUAL / 0 FAIL (decision set read from SPECIFICATION.md §17.3/§17.4: 39 IDs), `mutate.js` 21/21, voice scripts 46/46 and 29/29. `build.js`, `render.js` and `a4.js` were not re-run for Rev1 (the diagrams are unchanged; both `.drawio` SHA-256 values match the accepted artifacts).

`render.js` / `a4.js` need a local Chrome or Chromium; the exports are headless-Chrome renders, not draw.io exports.

## 6. Native draw.io validation (9 Dec 2026, AI-assisted session, on v1.1.2 / v1.2.3)

This session was run on the versions before D-52. The check of v1.1.3 / v1.2.4 is in §8.

Editor: the official free draw.io web editor 32.8.3 in device mode, in the built-in browser pane of the Claude desktop app. No cloud storage and no export service were used, nothing was installed, and nothing was saved from the editor. Each file's SHA-256 was computed in the page and matched the file on disk before opening.

| File | Opens without repair or warning prompt | Pages | Vertices | Edges | Dangling edges | In-editor audit issues | Connector directions match |
|---|---|---|---|---|---|---|---|
| Academic v1.2.3 | Yes | 1 | 29 | 15 | 0 | 0 | 15 / 15 |
| Engineering v1.1.2 | Yes | 10 | 309 | 141 | 0 | 0 | 141 / 141 |

- The in-editor audit measures text overflow, label overlaps, edge-label × node overlaps and edges without a source or target. It does not assess crossings, routes through unrelated containers or bend counts (the 8 engineering routing observations in section 1).
- Native screenshots were viewed for Figure 4.1, p04 and p05 only. The other eight pages were checked by the audit and the direction check. The screenshots are not kept in the repository.
- Edit tests (move 10 px, relabel, undo) on `a01_design`, `p04_asr` and `p05_asr` were undone and never saved.
- The PDF and PNG exports are headless-Chrome renders, not draw.io exports.
- This was done by an AI agent in a browser session. It is **not** an independent human review. Independent human review is still required, and CQP-37 is not Done.

## 7. Accepted artifact hashes

| File | SHA-256 |
|---|---|
| `diagrams/detailed/ClearQuery_Architecture_v1.2.0.drawio` | `ff110a1b771d39ec99483b7d3eb9d2f697125aad73539c90101341fbe88b124d` |
| `diagrams/academic/ClearQuery_System_Architecture_Academic_v1.4.0.drawio` | `b10fc265abe922902e1c1cbcc6e984687a7a7a74523120b5032977176dd7744e` |

## 8. D-52 designation refinement (30 Dec 2026)

v1.1.3 and v1.2.4 are generated from the same models with label changes only: in the detailed views the p01 application group title, the p02 TB-03 title and the version in the ten page subtitles; in Figure 4.1 the layer 3 title and the subtitle. Cell ids, geometry, styles and connector endpoints are identical to the previous versions. Before the change, the v1.1.2 and v1.2.3 models were rebuilt and reproduced the committed `.drawio` files byte for byte; the new files differ from them in those labels only.

Re-run on the new versions: `check.js` 95 PASS / 1 MANUAL / 0 FAIL, 67/67 edges; `mutate.js` 21/21; `voice_contract_check.js` 46/46; `voice_contract_mutate.js` 29/29; render QA 0 route errors, overflows or label overlaps; visual audit totals unchanged (the same 8 detailed observations, 0 academic).

**Native draw.io check (30 Dec 2026, AI-assisted, free web editor 33.0.9 in device mode, files read from the pushed branch):**

| File | Opens without repair | Pages | Vertices | Edges | Endpoints match the file | Dangling | In-editor audit issues |
|---|---|---|---|---|---|---|---|
| Academic v1.2.4 | Yes | 1 | 29 | 15 | 15 / 15 | 0 | 0 |
| Detailed v1.1.3 | Yes | 10 | 309 | 141 | 141 / 141 | 0 | 0 |

All ten detailed pages lie inside their 2400 × 1350 page. Figure 4.1, p01 and p02 were viewed; the other pages were audited, not viewed. The first run found the page subtitles still reading v1.1.2 and two p01 groups both named "Application modules"; both were fixed and the detailed file was checked again. Every text label of both `.drawio` files is present in the matching PDF and SVG renders. This is not an independent human review.

**Visual and print-size inspection (30 Dec 2026, AI-assisted):** all ten detailed v1.1.3 pages were viewed as PDF renders at 1800 px width. No text is hidden or unreadable and nothing leaves a page. Cosmetic only, unchanged from v1.1.2 because the geometry is identical: a few edge labels touch a box or zone border (for example p01 E44, p02 E19, p08 E22) and some p01 module boxes are adjacent with no gap. This supersedes "the other pages were audited, not viewed" above.

Print size was calculated from the smallest font, not test-printed:

| Figure | Paper and width | Smallest text | Reading |
|---|---|---|---|
| Detailed views (19 px of 2400) | A4 landscape, 277 mm | about 6.2 pt | Too small for comfortable reading |
| Detailed views | A3 landscape, 400 mm | about 9.0 pt | Recommended |
| Figure 4.1 (21 px of 1600) | A4, 160 mm wide | about 6.0 pt (most labels 6.8 pt) | Small; confirm with a physical print |

No physical print test was made.

## 9. D-53 Java backend labels and Figure 4.1 (v1.2.0 / v1.4.0)

**Detailed views v1.2.0.** Labels only: 23 of the file's lines differ from v1.1.3 (the version in ten page subtitles and thirteen labels). Cell ids, box geometry, styles, routes and connector endpoints are identical; one label (E22 on page 03) sits a few units away because its text is longer. E22 is now labelled HTTP instead of IPC, and only "E22" on page 08.

**Figure 4.1 v1.4.0.** Compared with v1.2.4 it changes the technology labels to Spring Boot and a Python Speech-to-Text service, regroups the layer 3 boxes, and adds two nodes (Transactional Outbox, Outbox Relay) and seven connectors: three for the audit-event path (E44, E48, E49) and four service links (E20, E29, E24/E66, E25/E67). All of them were already in the edge catalogue. It has 31 vertices and 22 edges. v1.3.0 was a draft and was never added to this repository.

- Regression: the v1.1.3 and v1.2.4 generators reproduced the committed `.drawio` files byte for byte, and the new academic `build.js` with the v1.2.4 model also reproduced v1.2.4.
- Checks on the new versions: `check.js` 95 PASS / 1 MANUAL / 0 FAIL, 67/67 edges; `mutate.js` 21/21; `voice_contract_check.js` 46/46; `voice_contract_mutate.js` 29/29.
- Render check: 0 route errors and 0 text overflows in both files; 0 label overlaps in the detailed views. In Figure 4.1 one label ("one transaction") lies inside the PostgreSQL box on purpose.
- Visual audit: the detailed views keep the same 8 observations. Figure 4.1 has 3 accepted ones: r5 crosses r9, r22 runs close to the layer 4 border, and r17 leaves the outbox through the PostgreSQL box around it.
- Native draw.io check (31 Dec 2026, AI-assisted, free web editor in embedded mode): both files opened without a repair or warning prompt. Page, vertex and edge counts, ids, labels, geometry and endpoints matched the files, with 0 dangling edges. In Figure 4.1 one box was moved, its connectors followed, and the move was undone. The PostgreSQL text was partly hidden in the editor; a text offset in the `.drawio` file fixed it, and the PNG and SVG did not change.
- Viewed as images: Figure 4.1 and detailed pages 01, 02, 03, 07 and 08. The other detailed pages were checked by the scripts only.
- Not done: a print on paper and an independent human review.
