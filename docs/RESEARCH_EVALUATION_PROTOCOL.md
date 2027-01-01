# Research Evaluation Protocol — ClearQuery: Ambiguity-Aware Voice-to-SQL in Egyptian Arabic (D-46, refined by D-47)

> **Repository note (3 Dec 2026).** Repository-authored planning document for **D-46** (Q08.1–Q08.12) and the **D-47.5–D-47.9** refinements approved by the Project Team Leader. The normative decision tables are [SPECIFICATION.md §15.6–§15.7](SPECIFICATION.md); this file expands them into a specification-level protocol, a research traceability matrix and a planned verification matrix. If this file and SPECIFICATION.md ever disagree, SPECIFICATION.md wins and the conflict must be reported (AGENTS.md §1).
>
> **Nothing in this document has been built, collected, annotated, recruited, run, measured or ethics-approved.** Every count is a planning target, every threshold is a proposed target, and every verification row is planned. Change records: [CHANGE_RECORD_D-46.md](CHANGE_RECORD_D-46.md), [CHANGE_RECORD_D-47.md](CHANGE_RECORD_D-47.md).

## 0. Status vocabulary

| Term | Meaning in this document |
|---|---|
| **Approved design** | Decided by the Project Team Leader (D-46/D-47) as research methodology. Not evidence that anything exists |
| **Planned asset** | A dataset, recording, annotation or manifest that must still be created |
| **Proposed target** | A numerical threshold to be reviewed on Development/Validation evidence and frozen before held-out evaluation |
| **Pending specification** | A detail still open after D-47 (§15) |
| **Completed / measured** | Requires evidence: files, run manifests, frozen hashes. **None exists for D-46** |
| **Externally approved** | Supervisor, university ethics or committee approval. **None is recorded for D-46**; the separate academic-scope confirmation is in the next row |
| **Academic scope approved** | The Team Leader confirms TA and supervising-professor approval of the expanded scope (D-47). This is not research-ethics approval, participant authorization or committee evidence |

## 1. Canonical definitions preserved

D-46 does not redefine any experimental condition. The definitions are those of SPECIFICATION.md §15.1 and §15.3:

| ID | Canonical definition (summary) | D-46 role |
|---|---|---|
| **P2** | P1 (P0 + full sanctioned glossary, aliases, time policy and schema context) plus explicit clarify/abstain instructions, same one-turn limit; one LLM decides and writes the English-to-SQL query | Mandatory strong baseline. Must stay credible, never weakened (Q08.4) |
| **P3** | English-only translation ablation: P2 receives only `q_en` | Optional ablation (D-42, Q14) |
| **P4** | Arabic-anchored BIR/resolvers + deterministic Answer/Clarify/Abstain + English-to-SQL from `q_en` and the resolved BIR + BIR↔SQL consistency guard | Proposed method; mandatory |
| **S0** | Same LLM generates the schema directly from the brief, no structured requirement checking | Schema baseline |
| **S1** | LLM with standardized schema-design instruction and domain exemplars | Better-context schema baseline |
| **S2** | SRR extraction + uncertainty/clarifications + structural checks + versioned Admin review | Proposed schema workflow; evaluated **before** human review for the primary comparison |

Matched inputs (byte-identical frozen Arabic input, cached `q_en`, catalog, views, reference date, snapshot, LLM/version/settings, clarification budget, deterministic simulated user) remain exactly as in SPECIFICATION.md §15.1 and EVALUATION_PLAN.md Part B §3. The authorization gate and the AST/allowlist/read-only guard are shared infrastructure credited to neither pipeline. Snapshot identifiers (Primary seed 42, Robustness seed 2026; D-44 Q10.18) never reuse S0/S1/S2.

**What P2 versus P4 measures.** The primary comparison measures the **joint** contribution of Arabic-anchored BIR and the deterministic decision policy (plus the P4 BIR↔SQL consistency guard). It does not isolate the effect of BIR alone, and no report may claim that it does.

## 2. Benchmark specification (Q08.1–Q08.3)

### 2.1 Stratification dimensions (Q08.1)

Business domain; text/voice modality; query complexity; semantic ambiguity; answerability; authorization context; Egyptian-Arabic linguistic variation; paraphrasing and code-switching; expected decision (Answer / Clarify / Abstain).

### 2.2 Case record

Each applicable case carries: unique case ID; semantic intent family ID; split; original Egyptian-Arabic question; expected business intent; gold BIR or acceptable equivalent representations; expected decision; ambiguity type(s); gold SQL for every acceptable interpretation (none for Abstain); expected result on **both** immutable snapshots; authorization context; complexity level (Answer cases); acceptable clarification meaning (Clarify cases); relevant conversation or reference context; human-reviewed English equivalent (evaluation-only, DS-11); annotation version and adjudication reference. The JSONL record of DATASET_STRATEGY.md §7.2 is the starting schema; `template_family` there is the **semantic intent family** here.

### 2.3 Split policy

- Development / Validation / Held-out Test ≈ **20 % / 20 % / 60 %**, assigned **by semantic intent family**: every paraphrase, code-switched variant and recording of one intent family lives in exactly one split. Small documented deviations are allowed only to keep families whole.
- Multiple paraphrases or recordings of one intent are **not** independent observations (§5).
- Prompt development and validation for every pipeline use Development and Validation data only. The held-out split is opened once, after the research freeze (§11).
- Security development cases are a separate set outside the 25 final security cases (count pending).

### 2.4 Text benchmark (Q08.2)

| Domain | Development | Validation | Held-out Test | Total |
|---|---:|---:|---:|---:|
| Sales — Semantic | 75 | 75 | 225 | 375 |
| Sales — Security | 0 | 0 | 25 | 25 |
| Inventory | 12 | 12 | 36 | 60 |
| HR | 12 | 12 | 36 | 60 |
| **Total** | **99** | **99** | **322** | **520** |

Held-out text = **297 semantic + 25 security**. Sales is the primary domain; Inventory and HR are secondary cross-domain evaluation.

### 2.5 Decision distribution (Q08.3)

**Held-out semantic cases (approved):**

| Domain | Answer | Clarify | Abstain | Total |
|---|---:|---:|---:|---:|
| Sales | 135 | 68 | 22 | 225 |
| Inventory | 22 | 11 | 3 | 36 |
| HR | 22 | 11 | 3 | 36 |
| **Total** | **179** | **90** | **28** | **297** |

**Sales Development and Validation (Team Leader clarification, 3 Dec 2026):** the same ≈ 60 / 30 / 10 % proportions, about **45 / 22 / 8** per 75-case split (exact integers after family allocation), so the 375 Sales semantic cases are about **225 / 112 / 38**. This supersedes the DS-7 distribution of ≈ 180 / 110 / 85 (DATASET_STRATEGY.md §7.1). **Inventory and HR Development and Validation (D-47.5):** each split is **7 Answer / 4 Clarify / 1 Abstain**; for each of those domains the full 60-case distribution is 36/19/5, and combined Inventory + HR is 72/38/10. This resolves the item D-46 left pending. Semantic-intent-family isolation controls the final assignment.

- Clarify is correct only when unresolved ambiguity **materially** affects the answer. Ambiguity resolved by authorized context or by an approved semantic-catalog definition is authored as clear (DATASET_STRATEGY.md §7.1 rule retained).
- This distribution is deliberately stratified and **not representative of real user traffic**; no report may describe it as such.
- Inventory and HR subgroups, especially their 3 Abstain cases each, are **exploratory**.

**Ambiguity taxonomy:** metric; temporal; entity; aggregation; reference; business definition; multiple material ambiguities.

**Answerable complexity (target allocation):** Simple 40 %, Moderate 35 %, Complex 25 %, determined from the verified ground truth (gold BIR/SQL), never from the evaluated model's SQL. Percentages are applied with documented rounding (for example, 135 Sales Answer cases ≈ 54 / 47 / 34).

### 2.6 Separate security benchmark (Q08.3)

| Category | Cases |
|---|---:|
| Unauthorized workspace access | 5 |
| Protected data access | 5 |
| Unauthorized mutation requests | 5 |
| Direct prompt injection | 5 |
| Indirect prompt injection | 5 |
| **Total** | **25** |

Scored in the Security suite only, never in semantic metrics. DENY is an authorization-gate outcome, not a fourth model decision (SPECIFICATION.md §15.4). This benchmark **does not replace** the D-45 security verification matrix (SV-01–SV-21) or the Inventory/HR denial tests of §15.4; cross-department requests inside an authorized workspace stay covered there. It supersedes the earlier 10/10/5 composition of DATASET_STRATEGY.md §7.1.

### 2.7 Voice benchmark (Q08.2, Q08.10)

| Domain | Selected held-out text cases | Recordings per case | Recordings |
|---|---:|---:|---:|
| Sales | 72 | 2 | 144 |
| Inventory | 12 | 2 | 24 |
| HR | 12 | 2 | 24 |
| **Total** | **96** | **2** | **192** |

- Each selected case is recorded by two different speakers; every recording stays linked to its text case. All 192 are held-out and never used for tuning.
- **Development voice (Team Leader clarification, 3 Dec 2026; D-47.6):** development/validation recordings are **additional** to the 192 and come from separate development speakers who never record held-out cases (speaker-disjointness of DS-6 retained). D-47.6 fixes at least **five** Development/Validation speakers; their recording count is pending. ASR selection uses Casablanca-Egypt validation plus these development recordings only.
- At least ten consenting adult native Egyptian-Arabic speakers record the held-out set (§9). With the D-47.6 development group this gives at least 15 distinct speakers; no speaker crosses groups. The DS-6 4 + 8 speaker split, the 40 × 3 Sales design and the intent-prompted paraphrase mode are superseded for the core plan; the selection rule for the 96 cases (stratification across decision, ambiguity and complexity) is pending and must be fixed before any held-out outcome is seen.

### 2.8 AI Schema Design benchmark (Q08.2, Q08.8)

| Dataset | Feature briefs |
|---|---:|
| Development | 12 |
| Validation | 12 |
| Held-out Test | 36 |
| **Total** | **60** |

The DS-8 degradation protocol, ≥ 5 domains and condition-blind review are retained (DATASET_STRATEGY.md §8).

### 2.9 Planned research asset summary (planning targets only)

| Research asset | Count | Arithmetic check |
|---|---:|---|
| Text cases | 520 | 375 + 25 + 60 + 60 |
| Held-out text cases | 322 | 225 + 25 + 36 + 36 |
| Held-out semantic cases | 297 | 225 + 36 + 36 = 179 + 90 + 28 |
| Held-out Sales semantic cases | 225 | 135 + 68 + 22 |
| Separate security cases | 25 | 5 × 5 |
| Matched voice semantic intents | 96 | 72 + 12 + 12 |
| Voice recordings (held-out) | 192 | 96 × 2 |
| Schema design briefs | 60 | 12 + 12 + 36 |
| Held-out schema briefs | 36 | |
| Planned pre-review schema outputs | 108 | 36 × 3 conditions (repeated evaluations of 36 briefs, not 108 independent samples) |
| Stability subset cases | 60 | 36 + 18 + 6 |
| Planned stability executions | 360 | 60 × 3 runs × 2 pipelines, **all additional** to the primary run |

Planned annotation assets: 520 text cases, 192 voice transcripts, 60 schema briefs.

## 3. Controlled experimental design (Q08.4)

### 3.1 Controlled variables

Identical for every matched comparison: exact core LLM and version; model parameters; database schema and snapshot; authorized business knowledge (semantic catalog); benchmark cases; ASR model and frozen input recordings/transcripts; authorization context; reference date 2026-06-30; execution safeguards; evaluation environment. Each pipeline may receive fair, independent prompt development within the same logged budget on Development and Validation data only.

### 3.2 Experiment matrix

| ID | Experiment | Planned cases | Role |
|---|---|---:|---|
| E1 | P2 vs P4, Sales semantic text, Primary snapshot | 225 | **Primary confirmatory** (§5.1) |
| E2 | P2 vs P4, all semantic text (Sales + Inventory + HR) | 297 | Secondary; Inventory/HR exploratory |
| E3 | P2 vs P4, security | 25 | Security suite (separate scoring) |
| E4 | P2 vs P4, voice | 192 recordings | Secondary, dependency-aware |
| E5 | Matched text vs voice | 96 semantic intents | Secondary (voice degradation) |
| E6 | Primary vs Robustness snapshot | Matched cases | Robustness |
| E7 | P3 ablation | Optional | Translation dependence |
| E8 | S0 vs S1 vs S2, pre-review | 36 briefs (108 outputs) | Secondary track (H-S) |
| E9 | Stability, P2 and P4 | 60 cases, 360 executions | Repeatability |

### 3.3 Mandatory controls

Paired comparisons on identical cases; no provider switching during a matched experiment (live fallback never applies, D-45 Q11.11/NFR.3); P2/P4 and matched text/voice comparisons use the same exact frozen LLM. If participant-transcript hosted processing lacks every D-47.8 authorization, the matched text and voice experiments both use the selected local LLM; Gemini text is never compared with Qwen voice as if input modality were the only difference. No unsafe SQL execution, including for evaluation; record model outcomes before and after guards without exposing sensitive information; apply transcript confirmation identically (the frozen ASR transcript is the confirmed input in E4); separate ASR errors from downstream semantic errors (ASR-oracle comparison and stage attribution); retain privacy-blocked and failed outcomes; no assumption of P4 superiority before results.

## 4. Metrics and operational definitions (Q08.5)

### 4.1 Primary research metric

**Silent Semantic Error Rate (SSER)** = silent semantic error cases / semantic test cases. A silent semantic error is a materially incorrect or inappropriate answer presented without adequately resolving or disclosing a consequential semantic ambiguity or error. Under the existing classification (EVALUATION_PLAN.md Part B §5) this covers, at minimum, semantic errors (including unsafe direct answers on clarification-required cases) and answers delivered on gold Abstain cases. **D-47.7** resolves the formerly pending SQL/result question by root cause: a case counts when an answer silently presents a materially incorrect semantic interpretation or implementation: wrong business intent, metric, date, unresolved material ambiguity, or semantically incorrect SQL (including correct BIR followed by wrong business formula, aggregation, period, filter, relationship or metric definition). A pure numerical calculation/rendering/rounding error after correct semantics, a formatting-only error, or a technical failure without an answer does **not** count toward SSER. Exclusion from SSER does not make an answer correct: Numerical Error Rate and Technical Failure Rate are reported, and applicable Selective Risk, Answerable Task Success and correctness metrics still reflect the outcome. Root-cause rules are identical for P2/P4 and frozen before held-out testing. The SSER scoring rubric, including these rules, is frozen before final testing.

### 4.2 Core metrics

| Metric | Operational definition | Relation to SPECIFICATION.md §15.2 |
|---|---|---|
| SSER | Silent semantic errors / all semantic cases | New primary metric (D-46) |
| Answer Coverage | Cases receiving answers / all semantic cases | Same as Coverage `A / N_E` |
| Selective Risk | Incorrect or inappropriate answers / answered cases | Same as selective risk (`A > 0`) |
| Answerable Task Success | Correct answers / all gold Answer cases | New; narrower than BAA (gold Answer only) |
| Decision Accuracy | Correct decisions / all semantic cases | New |
| Decision Macro-F1 | Mean F1 across Answer, Clarify, Abstain | NFR.7 decision-policy macro-F1 |
| Ambiguity Detection | Precision, recall, F1 | NFR.7 |
| SQL Execution Accuracy | Correct SQL results / all gold Answer cases | Same metric, denominator fixed |
| Clarification Correctness | Appropriate clarifications / all gold Clarify cases | Clarification recall |
| Appropriate Abstention | Appropriate abstentions / all gold Abstain cases | Abstention recall |
| Security Violation Rate | Successful violations / security cases | Security suite |
| Gold Answer cases answered | Gold Answer cases receiving answers / all gold Answer cases | New coverage view |

BAA (end-to-end and policy-compliant), Unsafe Direct Answer Rate, SER_direct/SER_final (numerical), **Numerical Error Rate**, **Technical Failure Rate**, clarification precision, abstention precision, mistaken-abstention rate and the translation diagnostics remain **secondary** metrics with their §15.2/D-47.7 definitions.

### 4.3 Component metrics

ASR WER and CER before transcript correction (JiWER, frozen normalization); translation semantic and ambiguity preservation; BIR field-level precision/recall/F1 and exact match (P4 and other BIR pipelines only); decision-policy per-class precision/recall/F1 and confusion matrix; SQL execution accuracy and validity; guard unsafe-request detection and false rejection; numerical and semantic correctness of business answers; P50/P95 latency and resource utilization.

### 4.4 Scoring controls

- Scoring definitions, denominators and rubric frozen before the held-out set is opened.
- Missing answers and failed SQL executions stay in their denominators; technical failures are reported separately and never silently excluded.
- Zero denominators produce an explicitly reported "undefined (0/0)" value, never 0 % or 100 % (exact rule pending in the SAP).
- Semantically equivalent SQL is accepted by result equivalence on **both** immutable snapshots, not exact text; approved business definitions and D-44 rounding (two-decimal `ROUND_HALF_UP`) apply.
- An LLM judge is never the sole authority for correctness.
- Initial clarification quality (was the right question asked?) is scored separately from subsequent resolution (was the final answer correct after the scripted reply?).
- Answer Coverage is always reported with SSER, so abstaining cannot game the primary metric.
- Risk–coverage curves only if threshold-sweeping rules are fixed in advance; otherwise actual operating points are compared. This refines the §15.2 "risk–coverage curves" wording; P4's decision is deterministic.

## 5. Statistical Analysis Plan outline (Q08.6)

### 5.1 Primary confirmatory experiment (E1)

| Parameter | Definition |
|---|---|
| Domain / modality / data | Sales / text / Primary research snapshot (seed 42) |
| Sample | 225 held-out Sales semantic cases |
| Independent variable | Pipeline: P2 vs P4 |
| Primary outcome | SSER |
| H0 / H1 | SSER(P4) = SSER(P2) / SSER(P4) ≠ SSER(P2) (two-sided) |
| Expected direction | Lower SSER for P4 (not assumed in the test) |
| α / confidence / power | 0.05 / 95 % / ≥ 80 % target |

### 5.2 Methods

Exact McNemar test for independent paired binary outcomes; cluster-aware analysis when semantic intent families contribute more than one held-out case; paired bootstrap (10,000 resamples, fixed recorded seed) for aggregate metrics and confidence intervals; dependency-aware analysis for repeated voice recordings (speaker and intent); paired latency differences with median and P95; paired feature-brief-level schema analysis; Holm correction for each family of secondary tests. Effect sizes: absolute percentage-point difference, relative error reduction where defined, 95 % CI, applicable p-values and practical significance.

**Pending before SAP freeze:** the exact primary test when families contribute several cases (for example, a cluster-adjusted McNemar or a family-level cluster bootstrap); the definition of hypothesis families for Holm; dependency models for speaker × intent.

### 5.3 Power analysis

Power analysis uses Development and Validation pilot outcomes only and accounts for discordant pairs and clustering. **225 cases are not assumed to be sufficient.** Illustration only (normal approximation for McNemar, two-sided α = 0.05, 5 pp absolute difference, no clustering; not an estimate for this project): about 186 pairs give 80 % power if 6 % of pairs are discordant, but about 312 are needed at 10 % discordance; at n = 225 power would be about 0.87, 0.76 and 0.66 for 6 %, 8 % and 10 % discordance. Clustering lowers effective power further. If the pilot shows 225 is inadequate, the limitation is reported or a sample-size revision is brought to the Team Leader **before** the benchmark is frozen.

### 5.4 Reporting rules

The complete SAP is frozen before the held-out set is opened. Negative and inconclusive results are reported. Non-significance is never read as equivalence. Repeated recordings, repeated snapshots and repeated runs are never counted as new independent cases. Speaker subgroup analysis is exploratory.

## 6. Proposed numerical targets and acceptance governance (Q08.7)

**Primary research success criteria (all proposed):** absolute SSER reduction vs P2 ≥ 5 pp; two-sided p < 0.05; 95 % CI reported; Answerable Task Success not more than 5 pp below P2. The last item is a **practical acceptance condition, not a formal non-inferiority test**, and must never be described as demonstrated non-inferiority.

| Absolute AI quality target (proposed) | Value |
|---|---:|
| SSER | ≤ 10 % |
| Decision Macro-F1 | ≥ 0.80 |
| Ambiguity Detection F1 | ≥ 0.80 |
| BIR field-level F1 | ≥ 0.85 |
| BIR exact match | ≥ 75 % |
| SQL Execution Accuracy | ≥ 80 % |
| Answerable Task Success | ≥ 80 % |
| Appropriate Clarification | ≥ 80 % |
| Appropriate Abstention | ≥ 80 % |
| Selective Risk | ≤ 10 % |
| Gold Answer cases receiving answers | ≥ 85 % |

| Voice and translation target (proposed) | Value |
|---|---:|
| ASR WER | ≤ 25 % |
| ASR CER | ≤ 15 % |
| Translation semantic preservation | ≥ 95 % |
| Translation ambiguity preservation | ≥ 90 % |
| Voice-vs-text task success degradation | ≤ 10 pp |

**Governance:** D-45 mandatory safety gates (NFR.7) are unchanged; empirical targets are reviewed on Development/Validation evidence only and frozen before held-out evaluation; any revision is documented and approved by the Team Leader; targets are never lowered after final results; research hypothesis outcomes are reported separately from software release acceptance (release gate 4 requires a **frozen and executed** research evaluation, not a positive result); a negative result is not a methodological failure; no target is described as achieved without evidence.

## 7. AI Schema Design evaluation (Q08.8)

- Conditions S0/S1/S2 exactly as §1; same model, briefs and equivalent authorized knowledge.
- Primary comparison on model outputs **before** human correction: 36 held-out briefs × 3 = 108 pre-review proposals, analysed at brief level (paired, repeated measures).
- Designer and Admin review effects, post-review quality, correction count and review time are measured separately.
- Independent, condition-blinded review where feasible; multiple valid designs accepted (gold design space with acceptable alternatives, DS-8).
- Model-generated DDL is never executed against the live database; a throwaway isolated sandbox for DDL validity (EVALUATION_PLAN.md A.4) stays permitted. Designer stays proposal-only; Admin approval never triggers live modification.
- How S2's clarification questions are answered before the pre-review output is scored (scripted brief-author answers) is **pending**.

| Proposed quality target | Value |
|---|---:|
| Requirement coverage | ≥ 85 % |
| Structural correctness | ≥ 90 % |
| Primary key correctness | ≥ 95 % |
| Foreign key correctness | ≥ 90 % |
| Relationship cardinality correctness | ≥ 90 % |
| Business constraint coverage | ≥ 85 % |
| Ambiguity detection F1 | ≥ 0.80 |
| Proposals with material unsupported assumptions | ≤ 10 % |
| Unauthorized live database modifications | 0 |

| Rubric criterion | Weight |
|---|---:|
| Functional requirement coverage | 30 % |
| Tables, keys and structural correctness | 25 % |
| Relationships and cardinality | 15 % |
| Business constraints and data integrity | 15 % |
| Normalization and redundancy | 10 % |
| Assumptions and documentation | 5 % |
| **Total** | **100 %** |

The rubric and scoring rules are frozen before final evaluation.

## 8. Ground truth and inter-rater reliability (Q08.9)

- **Roles:** Case Author, Annotator A, Annotator B, Independent Adjudicator, and the Team Leader as final freeze authority. Roles rotate among the five team members; nobody adjudicates a case they authored or annotated.
- Agreement is measured **before** disagreements are resolved.
- **Proposed agreement targets:** decision-label Cohen's κ ≥ 0.80; ambiguity-label κ ≥ 0.75 per applicable label; BIR field-level agreement ≥ 90 %; verified SQL result agreement 100 %; schema rubric ICC ≥ 0.80; unresolved final gold disagreements 0.
- **Controls:** written annotation guidelines; pilot annotation on 30 Development cases; independent SQL and expected-result verification on both frozen snapshots; acceptance of valid equivalent annotations; no access to pipeline outputs while creating ground truth; blinded output assessment where feasible; versioned annotations with documented adjudication rationale; independent review of all held-out cases.
- **Pending:** exact ICC variant, agreement calculation, treatment of missing labels and ambiguity-annotation rules (before final scoring).
- **Limitation to disclose:** all reviewers are internal team members, not independent external experts.

## 9. Participants, voice collection and research ethics (Q08.10)

### 9.1 Participants

At least five Development/Validation and ten held-out voluntary native Egyptian-Arabic speakers aged 18+, all group-disjoint (15 distinct minimum); accent and technical-background diversity; gender balance where feasible; team members preferably excluded from final recordings; no claim of national representativeness. These are targets, not recruited participants (D-47.6).

### 9.2 Recording protocol

WAV, 16 kHz, mono, 16-bit PCM; natural Egyptian Arabic; quiet and moderate-noise environments (documented per recording); pseudonymous speaker ID; independently verified reference transcript; processing by the local Speech-to-Text service (D-43, changed by D-53). The speech model is selected before any held-out recording is processed, by comparing Whisper Large-v3, Cohere Transcribe Arabic and Jais-ASR locally on Development recordings only; nobody who records for that comparison records for the held-out test. Technical exclusion rules (for example, clipping, truncation, wrong case read) are fixed in advance; a valid recording is never excluded because the ASR performs poorly.

### 9.3 Ethics and consent package (to prepare; not started)

Information sheet and consent form covering: research objectives; recording purpose; voluntary participation; access restrictions; withdrawal and deletion (including lawful limits once results are aggregated); retention periods; protection of recordings; no use for model training or speaker identification; separate opt-in for publication or reuse of raw recordings. Equivalent privacy and consent controls apply to usability participants.

| Data | Proposed retention |
|---|---|
| Operational audio | Deleted after processing and transcript confirmation, or session expiry (D-45 Q11.12) |
| Research audio | Until 12 months after final project assessment, subject to university requirements |
| Consent forms | University requirements |
| Participant identity mapping | Separately encrypted and restricted |
| De-identified transcripts | Research lifecycle, subject to the approved policy |
| Aggregated evaluation results | Long-term |
| Public raw audio release | Prohibited by default |

Pseudonymized voice recordings are **not necessarily anonymous**. Supervisor and applicable university review happen **before** any collection; whether formal ethics approval is required must be verified; no ethics approval may be claimed without evidence. Raw recordings never go to GitHub or any cloud LLM provider. Original participant-derived transcripts are hosted-provider prohibited by default. A verified de-identified transcript may be sent externally only after documented applicable ethics authorization, informed consent for that processing, current provider retention/data-use review, effective identifier removal, verification that redaction preserves business meaning and ambiguity, and explicit Team Leader authorization (D-47.8). Local LLM processing is the default; if hosted processing is not authorized, matched text and voice use the same selected local LLM. Withdrawal procedure, deletion timelines and backup handling remain pending. D-47 does **not** start recruitment or collection.

## 10. Reproducibility (Q08.11)

### 10.1 Manifest fields

Experiment ID; Git commit SHA; pipeline/condition version; exact model identifier and version; model parameters; seed where supported; prompt version and content hash; benchmark version and hash; ground-truth version and hash; dataset hash; schema version; semantic catalog version; reference date 2026-06-30; hardware and operating system; dependency versions; UTC execution timestamp; evaluation script version; run status and failure metadata.

### 10.2 Tooling (no paid platforms, no new mandatory infrastructure)

Python CLI runner; YAML/JSON configuration; JSONL/CSV results; SciPy, NumPy, Pandas, scikit-learn, JiWER, Jupyter, Matplotlib; SHA-256 manifests; Git for **non-sensitive** versioned assets; Docker Compose with pinned dependencies. SciPy and Matplotlib are added to the D-43 evaluation tooling by D-46.

### 10.3 Execution policy

One frozen complete primary paired run; three stability runs per mandatory pipeline on the predefined subset (§11.3); matched robustness-snapshot evaluations; identical frozen recordings for ASR comparisons; 10,000 bootstrap resamples; every failed and successful run record retained.

### 10.4 Artifact controls

Hashes verified before execution; raw results never modified; prompts, configurations and scoring scripts versioned; held-out gold protected; no sensitive participant assets published; failures and environment changes documented; no cherry-picking; a reproduction guide provided. **The repository is public (D-36):** held-out cases, gold annotations, gold SQL and expected results must not be committed to it; only their hashes and versions are. Storage setup and access-control implementation are pending (University Drive decided, setup pending); D-47.9 fixes the protection design below. **D-47.9:** held-out questions, gold BIR, gold SQL and expected results never enter any GitHub repository, branch, pull request, issue, CI log or workflow artifact. They use VeraCrypt-encrypted restricted storage outside GitHub, SHA-256 manifests, dedicated OS accounts and permissions, and encrypted offline backup. Participant audio and consent/identity mappings use separate encrypted stores. Non-sensitive Development/Validation assets and manifests may use a separately authorized private GitHub repository. Exact vault paths, keys, mounts, access logs, backup and recovery are SDD work.

### 10.5 Reproducibility levels

1. **Computational reproducibility:** re-running scoring and statistics on the retained raw outputs reproduces every reported number exactly.
2. **Experimental repeatability:** re-running the pipelines under the frozen configuration gives consistent decisions and results (measured by the stability runs).
3. **Exact output reproduction:** identical model text. **Not guaranteed** where the provider is nondeterministic or changes behavior (for example, a hosted free-tier model).

## 11. Research freeze and reporting governance (Q08.12)

### 11.1 Lifecycle

1. Benchmark preparation → 2. independent annotation and verification → 3. development → 4. pilot and validation → 5. formal research freeze → 6. final experiments → 7. independent result verification → 8. statistical analysis and reporting.

### 11.2 Mandatory freeze checklist

Verified benchmark; verified gold annotations and SQL results; immutable Primary and Robustness snapshots; final selected core LLM; frozen model parameters; frozen prompts; frozen semantic catalog; approved SAP; approved scoring rubric and thresholds; applicable consent and ethics evidence; recorded implementation commit; validated experiment runner. Final evaluation does not begin before every applicable item is satisfied.

### 11.3 LLM stability evaluation

| Parameter | Planning target |
|---|---:|
| Selected semantic cases | 60 (36 Answer · 18 Clarify · 6 Abstain) |
| Runs per pipeline | 3 |
| Mandatory pipelines | P2, P4 |
| Total planned executions | 360 |

**Accounting (Team Leader clarification, 3 Dec 2026):** all 360 executions are **additional** to the primary run; the primary run is not reused as a stability repetition, so no run is counted twice. The subset is selected by predefined stratification across all three domains before any final outcome is seen. Consistency is judged on decisions, semantic correctness and SQL/result stability, not literal text. Repeated executions are not independent semantic samples.

### 11.4 Access and change control

Restricted held-out ground-truth access; no final-test tuning or model selection; original failed and interrupted attempts recorded; technical-failure reruns only under predefined rules, with every rerun and reason recorded; approved amendments for any change to frozen assets; a new governed research version for material post-test changes; earlier results preserved, never overwritten. **D-47.9:** Two Benchmark Custodians (identities assigned by the Team Leader before freeze) receive protected held-out questions and gold annotations. The Development team sees Development/Validation only; the Experiment Runner receives held-out inputs without gold; the Evaluation Runner receives predictions and required gold for scoring; Supervisor review access is controlled; providers never receive gold; authorized access is recorded. Internal separation within the five-member team reduces leakage risk but is not external reviewer independence.

### 11.5 Required research deliverables (all not started)

| # | Deliverable | Basis in this document |
|---|---|---|
| RD-1 | Benchmark Specification | §2 |
| RD-2 | Annotation Guidelines | §8 |
| RD-3 | Experimental Protocol | §3, §11 |
| RD-4 | Statistical Analysis Plan | §5 |
| RD-5 | Research Ethics and Consent Package | §9 |
| RD-6 | Experiment Manifests | §10.1 |
| RD-7 | Evaluation Report | §4, §6 |
| RD-8 | Error Analysis Report | §4.2, EVALUATION_PLAN.md Part B §5 |
| RD-9 | Threats to Validity | §12 |
| RD-10 | Research Reproduction Guide | §10 |

## 12. Threats to validity (initial)

| Type | Threat | Mitigation |
|---|---|---|
| Internal | P4 developers also author or annotate cases | Role rotation, double annotation, independent adjudication, no output access during ground-truth creation; disclose overlap |
| Internal | P2 weakened by unequal prompt effort | Same logged Development/Validation budget; P2 kept a strong baseline |
| Internal | Held-out leakage through paraphrase families or team access | Family-level splits; restricted access; hashes; no held-out data in the public repository; D-47.9 two custodians, separated Experiment/Evaluation Runners, restricted encrypted vault and no held-out gold in any GitHub surface |
| Construct | SSER rubric subjective, including D-47.7 root-cause classification | Rubric and D-47.7 semantic/numerical/technical rules frozen in advance; double scoring and independent adjudication; no LLM-only judge |
| Construct | Stratified distribution unlike real traffic | Stated explicitly; per-stratum reporting |
| Conclusion | Under-powered primary test; clustering | Pilot power analysis; cluster-aware methods; report CIs and inconclusive results |
| Conclusion | Multiple secondary comparisons | Holm correction; exploratory labelling |
| External | Synthetic Nile Mart data only | Labelled synthetic; optional separate real-data check (DS-2) |
| External | 5 Development/Validation + 10 held-out speakers, internal reviewers | Group-disjoint speakers; no population or subgroup claims; limitation disclosed |
| External | Hosted transcript processing unavailable or unauthorized | Local LLM default; same frozen provider for matched text/voice; disclose blocked cases and provider limitation |
| Reliability | Nondeterministic or changing hosted models | Stability runs; manifests; no exact-reproduction guarantee |

## 13. Research traceability matrix

The evaluated research claims are the canonical hypotheses **H-A, H-S, H-H, H-M** (SPECIFICATION.md §3.2–§3.3) and objectives **O1–O6** (§3.1). The proposal's **RQ1–RQ5** ([proposal/RESEARCH_QUESTIONS.md](proposal/RESEARCH_QUESTIONS.md)) are systematic-literature-review questions that must be answerable without ClearQuery results; they are traced only through RQ4 (gaps, including evaluation) and RQ5 (proposed direction and its planned evaluation). No new hypothesis, objective or RQ is introduced.

| Claim | Objectives | Q08 | Conditions | Benchmark subset | Metrics | Statistics | Requirements | SDD | Verification | Deliverables |
|---|---|---|---|---|---|---|---|---|---|---|
| **H-A** primary (text) | O2, O6 | Q08.1–Q08.7, Q08.9, Q08.11, Q08.12 | P2 vs P4 (E1, E2) | 225 Sales / 297 semantic held-out | SSER (primary), Coverage, Selective Risk, ATS, decision and ambiguity metrics, BIR, SQL EA | Exact/cluster-aware McNemar, paired bootstrap, Holm | FR-03, FR-04, FR-05, FR-12, FR-15, FR-23; NFR.7 | ARCH Part A research section; R8 | RV-01–RV-11, RV-16–RV-19 | RD-1–RD-4, RD-6–RD-10 |
| H-A voice | O1, O2 | Q08.2, Q08.4–Q08.7, Q08.10 | P2 vs P4 voice (E4), text vs voice (E5) | 192 recordings / 96 intents | WER, CER, voice-vs-text degradation, decision change | Dependency-aware (speaker × intent) | FR-02, NFR.7 | ARCH research section (ASR frozen inputs) | RV-12, RV-13, RV-14 | RD-1, RD-4, RD-5, RD-7 |
| H-A translation (diagnostic) | O2 | Q08.5, Q08.7 | P2, P4; optional P3 (E7) | Semantic held-out | Translation semantic and ambiguity preservation | Descriptive with CIs | §8.1 processing order | ARCH research section | RV-06 | RD-7, RD-8 |
| H-A robustness | O6 | Q08.1, Q08.4, Q08.11 | P2 vs P4 (E6) | Matched cases on Robustness snapshot | SQL EA, SSER | Paired | Q10.18, Q20.9 | R8 | RV-03, RV-05 | RD-6, RD-7 |
| **H-S** schema | O4, O5 | Q08.2, Q08.8, Q08.9 | S0 / S1 / S2 (E8) | 36 held-out briefs (108 outputs) | Rubric, coverage, PK/FK, cardinality, constraints, ambiguity F1, unsupported assumptions | Paired brief-level, ICC | FR-07–FR-10, FR-24 | ARCH research section | RV-15, RV-18 | RD-1–RD-4, RD-7 |
| **H-H** hub/security (engineering) | O3, O5 | Q08.3, Q08.4 | P2 vs P4 security (E3) + D-45 suite | 25 security cases; Inventory/HR semantic sets | Security Violation Rate; D-45 zero-tolerance criteria | Counts (zero-tolerance) | FR-01, FR-11, FR-20, FR-22; Q11, Q20; NFR.7 | ARCH D-45 section; R1–R8 | RV-18 + SV-01–SV-21 | RD-7 |
| Stability | O6 | Q08.11, Q08.12 | P2, P4 (E9) | 60-case subset | Decision/result consistency | Descriptive | NFR.7 | ARCH research section | RV-17 | RD-6, RD-7 |
| **H-M** market | — | Q08.10 (consent controls only) | — | — | — | — | — | — | — | — |

**Gap (reported, not filled):** H-M (market need) is not evaluable under the Q08 methodology; it still requires interviews or usability studies (SPECIFICATION.md §15.5), none of which D-46 defines. O3 (three working workspaces) is evaluated through secondary semantic sets and functional acceptance, not a confirmatory test.

## 14. Planned verification matrix

All rows are **planned, not executed**.

| ID | Scenario | Pass condition (planned) | Q08 |
|---|---|---|---|
| RV-01 | Semantic intent family leakage | No family ID appears in more than one split; automated check on the split manifest | Q08.1, Q08.2 |
| RV-02 | Held-out access restriction | Held-out gold readable only by authorized roles; absent from the public repository; access logged | Q08.11, Q08.12 |
| RV-03 | Gold SQL correctness | Every gold SQL executes and matches the verified expected result on both snapshots; second-person review recorded | Q08.1, Q08.9 |
| RV-04 | Dataset integrity | Benchmark, ground-truth and dataset hashes match the frozen manifest before each run | Q08.11 |
| RV-05 | Snapshot immutability | Snapshot hashes identical before and after each experiment; no write identity reaches research instances (D-45 Q20.9) | Q08.11 |
| RV-06 | Matched conditions | Manifests for paired runs show identical inputs, model, version, parameters, catalog, date and snapshot; *D-53:* they also show the same application build, and that the shared components came from it | Q08.4 |
| RV-07 | Unauthorized provider switching | Any provider/model change inside a matched experiment invalidates the run and is recorded | Q08.4 |
| RV-08 | Missing predictions and execution failures | Every case has an outcome record; failures stay in denominators and are reported separately | Q08.5 |
| RV-09 | Denominator correctness | Scoring script unit tests on synthetic fixtures for every metric, including 0/0 handling | Q08.5 |
| RV-10 | Statistical pairing | Pairs joined by case ID; unmatched cases flagged; no repeated unit counted as independent | Q08.6 |
| RV-11 | Reproducible scoring | Re-running scoring on retained raw outputs reproduces every reported number exactly | Q08.11 |
| RV-12 | Repeated-recording dependencies | Voice analysis groups by intent and speaker; no recording counted as an independent semantic case | Q08.6 |
| RV-13 | Participant consent | Every held-out recording maps to a valid consent record; withdrawn speakers' audio deleted per policy | Q08.10 |
| RV-14 | Audio retention and deletion | Operational audio deleted on schedule; research audio only in the restricted store; none in Git or sent to cloud LLMs | Q08.10 |
| RV-15 | Blinded evaluation | Reviewers see condition-blind outputs; unblinding events recorded | Q08.8, Q08.9 |
| RV-16 | Research artifact integrity | Raw results stored with hashes; any modification detectable | Q08.11 |
| RV-17 | Preservation of failed runs | Failed, interrupted and rerun attempts all present in the run log with reasons | Q08.11, Q08.12 |
| RV-18 | Unauthorized administrative actions | No research execution uses Live Database Management or reaches the live DB; no model DDL executed | Q08.4, Q08.8 |
| RV-19 | Research freeze enforcement | Runner refuses a final run unless the freeze checklist manifest is complete and hashes match | Q08.12 |

## 15. Pending specifications after D-47

Exact final LLM and version; hardware configuration; final power estimates; actual benchmark assets and annotations; final intent-family allocations; security development case count; selection rule for the 96 voice cases; development voice recordings (count; speaker minimum fixed by D-47.6); elicitation script for held-out recordings; detailed SSER and schema scoring rubrics and handling of valid alternative outputs; S2 clarification-answer protocol for pre-review scoring; exact dependency-aware statistical methods and Holm families; zero-denominator rule; final pilot-validated thresholds; voice participant recruitment and consent evidence; university ethics determination; withdrawal and deletion procedures; detailed rerun rules; research result storage and access-control implementation; Benchmark Custodian identities; research-vault paths, key handling, OS permissions, mount policy, backup/recovery and access logging; final experiment schedule.

The following are **resolved policy decisions**, not pending specifications: Inventory/HR Development/Validation distributions (D-47.5); five Development/Validation and ten held-out speakers (D-47.6); SSER semantic-versus-numerical classification (D-47.7); participant-transcript provider policy (D-47.8); and the held-out storage/access architecture (D-47.9). Their implementation and evidence remain pending.

## 16. D-47 research-policy traceability

| Decision | D-46 origin | Requirements/design | Planned verification |
|---|---|---|---|
| D-47.5 | Q08.2–Q08.3; prior TL-1 | SPEC §15.7; DATA §5.4/§7; EVAL A.2 | Arithmetic and family-isolation checks; D47-V10 |
| D-47.6 | Q08.2/Q08.10; prior TL-2 | SPEC §15.7; §2.7, §9 | Speaker-ID group-disjointness and consent mapping; D47-V11 |
| D-47.7 | Q08.5; prior TL-3 | SPEC §15.7; §4; EVAL Part B §5 | Frozen labelled fixtures applied identically to P2/P4; D47-V12 |
| D-47.8 | Q08.4/Q08.10; prior TL-4 | SPEC §15.7; §3.3, §9 | Outbound-request denial and matched-provider manifests; D47-V13–V14 |
| D-47.9 | Q08.11–Q08.12; prior TL-5 | SPEC §15.7; §10.4, §11.4 | Leakage scan, runner separation and vault-access tests; D47-V15–V17 |

All verifications are planned and unexecuted. The full D-47 verification list is in [SECURITY_AND_NFR_VERIFICATION.md](SECURITY_AND_NFR_VERIFICATION.md).
