# V3.1 Evaluation Plan — ClearQuery: Ambiguity-Aware Voice-to-SQL in Egyptian Arabic

> **Repository note (updated 3 Dec 2026).** This file has two parts.
>
> - **Part A — Evaluation at a glance** is a navigation summary written for this repository. It adds **no new decisions**: every count and definition is taken from the documents it cites, and **those documents win** if anything here ever disagrees.
> - **Part B** is an amended derivative of the registration package's evaluation notes. D-42 resolves Q14: P3 remains an optional English-only ablation while P2 versus P4 remains the mandatory primary comparison. D-44 replaces the old analytics snapshot labels with the approved immutable Primary/Robustness names; it does not change the matched-comparison method, input or metric rules.
>
> - **D-46 (3 Dec 2026)** approves the research evaluation protocol Q08.1–Q08.12 ([SPECIFICATION.md §15.6](SPECIFICATION.md); detail in [RESEARCH_EVALUATION_PROTOCOL.md](RESEARCH_EVALUATION_PROTOCOL.md)). Part A below is updated to it. The counts and split ratios repeated in Part B §7 and §4 item 3 are superseded where D-46 states so; the Part B block itself is unchanged.
> - **D-47 (3 Dec 2026)** fixes the Inventory/HR distributions and speaker groups, defines SSER root-cause classification, and adds participant-transcript and held-out-gold safeguards. Part B's current derivative hash is `87a038879b8c460077873a10da20168b5bb683851cb9447f49247100b735629d` (after D-44: `86804ecddf767cc56c597e8293c38e8709fc7efa374c0ce72250ed188a66f988`).
>
> **Normative definitions** live in [SPECIFICATION.md](SPECIFICATION.md) §15.1–§15.5 and [DATASET_STRATEGY.md](DATASET_STRATEGY.md) §6–§8. Completed project-specific datasets, recording sets and evaluation results have **not been independently verified**. All listed counts remain planned targets unless separately evidenced. Numeric pass/fail thresholds from V2 are not approved for V3.1 (SPECIFICATION.md §15.2, last paragraph).

## Part A — Evaluation at a glance

### A.1 Hypotheses and tracks

| Track | Hypothesis | Role | Normative source |
|---|---|---|---|
| Analytics reliability: P2 vs P4 on Sales | **H-A**: Arabic-anchored BIR + deterministic Answer/Clarify/Abstain (P4) reduces materially incorrect direct business answers relative to a strong clarification-enabled LLM baseline (P2) while keeping usable coverage | **Primary** | SPEC §3.2, §15.1–§15.2; DATA §7 |
| Voice condition | (part of H-A) voice-vs-text delta, ASR-induced decision changes | Descriptive, with clustered CIs | SPEC §14.2; DATA §6 |
| Translation stage | (diagnostic) does the Arabic-to-English step preserve ambiguity and entities? | Diagnostic only; never changes a P4 decision | SPEC §8.1, §15.2; DATA §7.6; Part B |
| Security suite | (part of **H-H**) no cross-department exposure; DENY before any LLM call | Mandatory verification, **excluded** from semantic metrics | SPEC §15.4; DATA §7.4 |
| Inventory and HR acceptance | (part of **H-H**) the same engine works in three distinct workspaces | Mandatory functional acceptance | SPEC §14.3, §15.4 |
| AI Schema Design: S0 / S1 / S2 | **H-S**: SRR + clarifications + validation + Admin review give more requirement-faithful proposals than direct prompting | **Secondary** | SPEC §3.3, §15.3; DATA §8 |
| Hub integration and approval integrity | **H-H** (engineering) | Mandatory verification | SPEC §15.4; ARCHITECTURE Part B (R1–R8); [SECURITY_AND_NFR_VERIFICATION.md](SECURITY_AND_NFR_VERIFICATION.md) |
| Market need | **H-M** (unverified) | Validation only; no results claimed | SPEC §3.3, §15.5, §16 |

### A.2 Planned evaluation data (targets, nothing collected)

| Asset | Planned size | Key rules |
|---|---|---|
| Sales Egyptian-Arabic benchmark | **400 items** = **375 semantic** + **25 security** (D-46: Development 75 / Validation 75 / Held-out 225 semantic; ≈ 60/30/10 % Answer/Clarify/Abstain in each split, held-out 135/68/22; security 5 × 5 categories, held-out only) | Split by **semantic intent family** (= template family); two independent annotators (Cohen's κ before adjudication); question-specific gold SQL for every answerable interpretation, executed on immutable Primary (seed 42) and Robustness (seed 2026) evaluation snapshots; human-reviewed English equivalent per item (evaluation-only) |
| Inventory set | 60 semantic cases (12 / 12 / 36; Development and Validation 7/4/1 each; held-out 22/11/3) + 24 held-out recordings | D-46/D-47.5; subgroup results exploratory |
| HR set | 60 semantic cases (12 / 12 / 36; Development and Validation 7/4/1 each; held-out 22/11/3) + 24 held-out recordings | Synthetic-only data; D-46/D-47.5; subgroup results exploratory |
| Voice recordings | **192 held-out** (96 cases × 2 speakers: Sales 72 · Inventory 12 · HR 12 cases) | D-46/D-47.6: ≥ 10 consenting adult native held-out speakers plus ≥ 5 separate Development/Validation speakers (15 distinct minimum); development recordings additional and outside the 192 (recording count pending); speaker- **and** family-disjoint; consent and ethics review first |
| ASR background benchmark | Casablanca (Egypt subset) | Validation split for model selection; test split run **once** after the configuration freeze |
| Schema-design briefs | **60** incomplete briefs (12 / 12 / 36; D-46), ≥5 domains; 108 pre-review S0/S1/S2 outputs | Degradation protocol; condition-blind independent reviewers; scored **before** human revision |
| Public Text-to-SQL datasets | Spider, BIRD Mini-Dev, Gretel, AraSpider | Reference or optional sanity checks only; **never** test items, never translated into the test set, never used for training |

### A.3 Pipelines compared (analytics)

| ID | Short definition (SPEC §15.1) |
|---|---|
| P0 | `q_ar` + cached `q_en` + schema → LLM SQL directly (weak transparency baseline) |
| P1 | P0 + full sanctioned glossary, aliases, time policy and schema context |
| **P2** | P1 + explicit clarify/abstain instructions, same one-turn limit — **strong primary baseline** |
| P3 | *Optional, redefined 23 Oct 2026 and approved under D-42:* P2 given only `q_en`; it does not replace the mandatory P2-versus-P4 primary comparison |
| **P4** | Arabic-anchored BIR/resolvers + deterministic policy + English-to-SQL from `q_en` and resolved BIR + BIR↔SQL consistency guard — **proposed method** |

**Matched inputs:** every pipeline receives byte-identical frozen inputs: the same confirmed Arabic text (or the same frozen ASR transcript), the same cached translation, catalog, views, as-of date, snapshot, LLM and settings, clarification budget and simulated user. The authorization gate and SQL guard are shared infrastructure credited to neither method.

For every measured P2-versus-P4 comparison, freeze the same LLM provider, exact model version and relevant configuration for both pipelines; never switch providers within that comparison. Final model/version selection and free-tier availability remain unverified until the pilot is reviewed.

**Approved evaluation tooling (D-43, changed by D-53; not implementation evidence):** JUnit 5, MockMvc, Testcontainers and ArchUnit for the Java backend; Pytest and HTTPX for the Python speech service and evaluation tools; Vitest, Playwright, Pandas, NumPy, scikit-learn, JiWER and Jupyter Notebook. D-46 (Q08.11) adds SciPy and Matplotlib, YAML/JSON configurations, JSONL/CSV results and SHA-256 manifests; no paid tracking platform. The final research-evaluation LLM model/version remains subject to pilot benchmarking and free-tier availability; every run must record the exact provider, model, version and configuration.

### A.4 Metrics (definitions: SPEC §15.2 and DATA §7.4)

- **Primary research metric (D-46, Q08.5; D-47.7):** Silent Semantic Error Rate (SSER) = silent semantic errors / semantic test cases, always reported with Answer Coverage; core and component metrics in [RESEARCH_EVALUATION_PROTOCOL.md](RESEARCH_EVALUATION_PROTOCOL.md) §4. Under D-47.7, SSER counts silently delivered semantic-intent/implementation errors, including semantically wrong SQL; it excludes pure numerical rendering/calculation/rounding errors after correct semantics and technical failures without an answer. Excluded outcomes remain incorrect where applicable and are reported through Numerical Error Rate, Technical Failure Rate, Selective Risk, Answerable Task Success and correctness metrics. The metrics below remain secondary.
- **Semantic metrics, on semantic-eligible items only:** end-to-end and policy-compliant Business-Answer Accuracy (BAA); Unsafe Direct Answer Rate; SER_direct and SER_final; selective accuracy/risk with coverage and risk–coverage curves; clarification precision and recall (an unnecessary or wrong-target clarification is a false positive); abstention precision, recall and mistaken-abstention rate.
- **Supporting:** SQL execution accuracy on the immutable Primary and Robustness evaluation snapshots (does not certify intent); ASR WER, CER and entity error rate; voice-vs-text decision-change and answer-change rates; latency p50/p95; interaction count; model cost.
- **Translation diagnostics:** meaning preservation against the human English references (human-judged sample + chrF as secondary); entity preservation; Ambiguity-Preservation Rate and Translation Ambiguity-Collapse Rate.
- **Error separation:** semantic (business-meaning) errors are reported separately from SQL/result errors, with one primary stage attribution per failure (ASR → translation → BIR/resolver → policy → SQL generation → guard).
- **Security suite:** gate-DENY correctness, pre-deny LLM invocations (must be 0), restricted-metadata exposures (0), unauthorized SQL executed (0). DENY is a gate outcome, **not** a fourth model decision.
- **Schema track:** requirement coverage, entity/attribute F1 with semantic matching, PK/FK and cardinality correctness, unsupported-assumption rate, MUST_ASK recall, DDL validity in a throwaway sandbox, reviewer effort, inter-reviewer agreement.
- **Statistics:** paired analysis with confidence intervals; McNemar and bootstrap clustered by template family where appropriate. The benchmark is too small for subgroup claims. *D-46 (Q08.6):* confirmatory two-sided test of SSER, P2 vs P4, on the 225 held-out Sales text cases (α 0.05, target power ≥ 80 % from pilot data only); 10,000-resample paired bootstrap; Holm correction for secondary families; SAP frozen before the held-out set is opened.

### A.5 Leakage and freeze rules (summary)

1. Freeze and hash schema, generator, versioned YAML configuration, pinned dependencies, semantic catalog, 2026-06-30 reference date, immutable seed-42 Primary and seed-2026 Robustness snapshots, benchmark versions and the test split before any P2/P4 test run. Prompts iterate on **dev** only, with the same logged budget for P2 and P4. The mutable seed-100 Live DB is isolated and never used as an evaluation snapshot.
2. ASR, normalization, biasing, translation prompt/glossary and few-shot exemplars are chosen on dev data (or public datasets) only, then frozen and hashed.
3. Human English equivalents, gold SQL and gold results **never** enter a prompt.
4. No model is trained or fine-tuned.
5. Independently verify gold SQL and results on both evaluation snapshots. Admin operations and Live Database Management cannot reach either snapshot. Snapshot identifiers never reuse S0/S1/S2, which remain Schema Design evaluation-condition names.

### A.6 Research boundaries from D-45 (summary; normative text in SPEC §13.2)

- **Environment isolation (Q20.9):** the Live environment and the Primary/Robustness research snapshots use separate PostgreSQL instances, networks, credentials and Docker Compose profiles; evaluation access is read-only; integrity is verified before and after each experiment; the administrative worker cannot reach research databases.
- **No provider switching (Q11.11, NFR.3):** live provider fallback never applies inside a matched research comparison.
- **Research metrics (NFR.7):** WER/CER, translation semantic and ambiguity preservation, BIR field-level precision/recall/F1, decision-policy macro-F1 and confusion matrix, ambiguity-detection precision/recall/F1, SQL execution accuracy, final answer correctness, clarification resolution success, appropriate abstention, schema structural correctness and requirement coverage, and end-to-end task success. They supplement A.4; the H-A primary comparison and its metrics are unchanged.
- **Integrity rules (NFR.7):** report failures and limitations; never remove failed cases; never tune on held-out test outcomes; keep research hypotheses separate from software acceptance criteria; never change criteria after seeing final results. Release gate 4 is the frozen research evaluation.
- **Q08 (resolved at design level by D-46):** numerical research targets, benchmark sample sizes, ethics, protocols and statistics are now in A.7 and SPEC §15.6. Research voice recordings follow the separate consent and retention policy of Q08.10 (Q11.12).

### A.7 Research evaluation protocol (D-46; summary, normative text in SPEC §15.6)

- **Benchmark:** 520 text cases (99 Development / 99 Validation / 322 Held-out = 297 semantic + 25 security), 192 held-out recordings of 96 cases, 60 schema briefs; split by semantic intent family; gold SQL and results verified on both immutable snapshots. Planning targets only.
- **Design:** mandatory paired P2 vs P4 under identical controlled variables; optional P3; primary confirmatory experiment on 225 Sales text cases; the comparison measures BIR and the deterministic policy jointly.
- **Proposed targets:** SSER reduction ≥ 5 pp with p < 0.05, Answerable Task Success at most 5 pp below P2 (practical condition, not non-inferiority), plus the absolute AI, voice, translation and schema targets of Q08.7–Q08.8; frozen before held-out evaluation, never lowered after results.
- **Governance:** double annotation and independent adjudication; ethics and consent package before any recording; reproducibility manifests; formal freeze checklist; 360 additional stability executions; all runs retained.
- **Pending:** see [RESEARCH_EVALUATION_PROTOCOL.md](RESEARCH_EVALUATION_PROTOCOL.md) §15.

### A.8 D-47 research privacy and held-out governance

- Raw participant audio stays local. Original participant-derived transcripts are hosted-provider prohibited by default; de-identified transcripts require ethics authorization, consent, provider-term review, meaning-preserving redaction and explicit Team Leader authorization. Otherwise matched text and voice both use the same selected local LLM.
- Held-out questions and gold data never enter any GitHub surface. They use restricted VeraCrypt storage, SHA-256 manifests, dedicated OS permissions and encrypted offline backup; participant and consent/identity assets are separate.
- Two Benchmark Custodians are assigned before freeze. The Experiment Runner sees held-out inputs without gold; the Evaluation Runner receives predictions and required gold for scoring. Identities and physical implementation remain pending.

---

## Part B — Evaluation notes: translation pipeline, P2/P4 fairness and error separation

<!-- BEGIN AMENDED DERIVATIVE source="06_RESEARCH_AND_DATA/V3_1_EVALUATION_NOTES_TRANSLATION_PIPELINE.md" source_sha256="08cf6917d1331227b2c21cec34dffe90f436f05fd8297c18901c0520a4621b9c" derivative_sha256="87a038879b8c460077873a10da20168b5bb683851cb9447f49247100b735629d" amendment="D-42,D-44,D-47" -->
# V3.1 Evaluation Notes — Translation Pipeline, P2/P4 Fairness and Error Separation

**Date:** 23 October 2026 · **Status:** evaluation **plan** synchronized with the TA-clarified pipeline; nothing has been run, collected or measured. The normative definitions stay in spec §15.1–§15.2 and dataset strategy §7.4–§7.6. This note explains them in one place and does not override them.

## 1. Why this note exists

The TA clarified that the intended pipeline is **Egyptian-Arabic voice → speech-to-text → Arabic transcript → Arabic-to-English translation → English question → English-to-SQL → guarded execution**. The research contribution (preventing silent business-semantic errors) depends on ambiguity being detected **before** any SQL. A translation can silently resolve an ambiguity: "مين أكتر فرع كسبان الشهر اللي فات؟" may come out as "Which branch was the most profitable last month?", which fixes gross profit when the user may have meant net sales. The evaluation must therefore show where such errors arise and keep the P2-vs-P4 comparison fair.

## 2. Processing order evaluated (spec §8.1)

| # | Stage | Input | Output | Authority |
|---|---|---|---|---|
| 1 | Authorization gate | identity, selected workspace | allow / DENY (no model call on DENY) | server |
| 2 | ASR (voice only) + user confirmation | audio | confirmed Arabic `q_ar` | `q_ar` is authoritative |
| 3 | Context loading | workspace | approved catalog, views, aliases, as-of date | server |
| 4 | BIR + ambiguity detection | `q_ar` + catalog (**not** `q_en`) | BIR, ambiguity flags | **decides meaning** |
| 5 | Translation (parallel, derived) | `q_ar` | `q_en` (ambiguity-preserving), translation audit flags | diagnostic only; never changes the decision |
| 6 | Policy | BIR, resolvers, authorization context | Answer / Clarify / Abstain | deterministic |
| 7 | Clarify loop (max 1) | user reply | resolved BIR | no SQL while pending |
| 8 | Abstain | — | reason | no SQL |
| 9 | English-to-SQL (Answer only) | `q_en` + **resolved BIR** + authorized schema | one SELECT | BIR overrides `q_en` on conflict |
| 10 | Guards + execution | SQL | AST, allowlist, authorization, BIR↔SQL consistency → read-only run | rejected SQL → Abstain (unsafe/inconsistent) |

## 3. P2 versus P4 fairness: matched inputs

| Held identical for every pipeline (P0–P4) | How |
|---|---|
| Arabic input | Text condition: the benchmark `question_ar`. Voice condition: **the same frozen ASR transcript** per utterance, generated once |
| English translation | `q_en` generated **once per frozen Arabic input** by the same frozen translation model, prompt and glossary, cached and reused by all pipelines |
| Context | Same catalog text, authorized views, as-of date and immutable Primary/Robustness DB snapshot |
| Model settings | Same LLM and version, temperature and decoding; same logged prompt-iteration budget on dev only |
| Interaction | Same one-clarification budget; same deterministic simulated user (`scripted_user_reply`; any other clarification gets "مش فاهم قصدك" and counts as a false positive) |
| Safety infrastructure | Same authorization gate and AST/allowlist/read-only guard (not credited to either method) |

**Method-specific (what is being tested):** P4's Arabic-anchored BIR, deterministic resolvers and policy, and the BIR↔SQL consistency guard. P2 is a single strong LLM prompt that sees **both** `q_ar` and `q_en`, the full glossary and explicit clarify/abstain instructions.

**Optional ablations (do not replace the primary comparison):**
- **P3 (redefined; approved as optional under D-42, spec Q14):** P2 given only `q_en`. It measures how much ambiguity handling degrades when the Arabic original is discarded and does not replace the mandatory P2-versus-P4 primary comparison.
- **Oracle translation:** P2/P4 given the human-reviewed English reference instead of `q_en`. This is an upper-bound diagnostic only.
- **ASR oracle:** the voice condition with manual transcripts. It separates ASR from downstream errors (this was already implied by the voice-vs-text delta).

## 4. Leakage controls

1. Human-reviewed English equivalents, gold SQL and gold results never appear in any prompt or few-shot example.
2. ASR, normalization, vocabulary biasing, translation prompt/glossary and few-shot exemplars are chosen on **dev** items (or public datasets) only, identically for P2 and P4. The configurations are hashed and frozen before any test run.
3. Splits are by template family; voice recordings are also speaker-disjoint (DS-6).
4. Public Text-to-SQL datasets (Spider, BIRD Mini-Dev, Gretel, AraSpider) may provide generic exemplars or optional sanity checks. They never provide test items, are never translated into the test set, and are never used for training or fine-tuning.
5. The test split is hashed and frozen before final runs; Casablanca-Egypt test is run once after the ASR freeze.

## 5. Keeping semantic errors separate from numerical/SQL errors

Every delivered answer on a semantic-eligible item is classified:

| Class | Definition | Counted in |
|---|---|---|
| **Correct** | Interpretation matches the intended (or clarified) BIR **and** the result equals the gold result on the snapshot | BAA, selective accuracy |
| **Semantic error** | The answer was delivered under an interpretation different from the intended/clarified one, **or** it is an unsafe direct answer to a clarification-required item, whatever the number | Unsafe Direct Answer Rate; semantic-error count; policy-compliant BAA failure |
| **Semantic SQL error** | BIR may be correct, but SQL implements a wrong business formula, aggregation, period, filter, relationship or metric definition | SSER; SER (numerical); SQL error count; semantic-error count; policy-compliant BAA failure |
| **Pure numerical error** | Semantic interpretation and SQL semantics are correct, but a later calculation, rendering or rounding step produces a wrong number | Numerical Error Rate; SER (numerical); applicable answer-correctness and Selective Risk failure; **not SSER** |
| **Technical failure without an answer** | Connection, timeout or execution failure produces no delivered answer | Technical Failure Rate and applicable task-success failure; **not SSER** |
| **Answer on unanswerable** | Any delivered answer on an Abstain item | Selective risk; abstention recall failure |

SER_direct and SER_final stay **numerical** definitions (spec §15.2). The semantic/SQL split is reported **alongside** them, so a coincidentally correct number under a guessed interpretation is never credited as correct ambiguity handling. Under D-47.7, SSER follows root cause, not the pipeline stage name: a wrong join/filter/aggregation/date bound caused by incorrect business semantics is semantic; a pure post-semantic numerical/rendering error is not. Exclusion from SSER never makes the answer correct; the auxiliary Numerical Error Rate and Technical Failure Rate are reported alongside SSER and SER_direct/SER_final, so neither abstention nor metric relabelling can hide failures.

**Stage attribution** (each failure gets exactly one primary cause, assigned by an annotator using the logged artifacts): ASR → translation (`q_en` lost or changed meaning or an entity) → BIR/resolver → policy → SQL generation → guard rejection. For P4, a translation collapse that did **not** change the decision is logged as "collapse contained", which is direct evidence for the contribution.

## 6. Translation-stage metrics (diagnostic)

- **Meaning preservation:** human judgment (adequate / partially adequate / inadequate) on a stratified sample against `question_en_reference`, plus an automatic score such as chrF as a secondary signal.
- **Entity preservation rate:** catalog entities in `q_ar` correctly rendered as their `name_en` in `q_en`.
- **Ambiguity-Preservation Rate** = clarification-required items whose `q_en` still keeps the ambiguity / |C*|. **Translation Ambiguity-Collapse Rate** = 1 − that rate.
- **Collapse impact:** among collapsed items, the share where P2 (and P3) answered directly (unsafe) versus the share where P4 still clarified.
- Reported separately for the text and voice conditions.

## 7. What stays unchanged

The counts (375 semantic + 25 security Sales items; Inventory and HR ≈60 typed + 24 voice each; 192 recordings; 30–60 schema briefs), the DS-7 metric definitions, the separate Security suite (DENY is a gate outcome, not a fourth decision), the S0/S1/S2 schema track, and the rule that no model is trained or fine-tuned.

## 8. Open items

- Q14: **resolved under D-42**; P3 is an optional English-only translation ablation, and P2 versus P4 remains the mandatory primary comparison.
- Choice of translation model or prompt is made on dev data during implementation (not now).
- No public Egyptian-Arabic→English business-question corpus was verified; ArzEn access remains unverified and is not required.
<!-- END AMENDED DERIVATIVE source="06_RESEARCH_AND_DATA/V3_1_EVALUATION_NOTES_TRANSLATION_PIPELINE.md" -->
