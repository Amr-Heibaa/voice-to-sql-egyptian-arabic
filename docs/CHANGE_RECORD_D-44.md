# Change Record D-44 — Data and Business Rules

| Item | Value |
|---|---|
| Decision ID | D-44 |
| Date | 2 December 2026 |
| Authorized by | Project Team Leader |
| Parent decision | Q10 |
| Approved mapping | Q10.1–Q10.18 exactly as recorded below |
| Baseline | D-42/D-43 commit `9a9524e385a7622ac53b697324f7e2848f808138` |
| Status | Approved documentation amendment; no dataset, implementation, test or result is claimed |
| Exact replay | [CHANGE_PATCH_D-44.diff](CHANGE_PATCH_D-44.diff) |

## 1. Decision mapping

| ID | Approved decision |
|---|---|
| Q10.1 | Synthetic Nile Mart: Egyptian electronics/home-appliances retail; nine specified branches, one warehouse, 400 products/10 categories, in-store/online, 2024-07-01–2026-06-30, 2026-06-30 reference date, 200,000-line target, EGP, Africa/Cairo. |
| Q10.2 | Line discounts only; retained header discount is zero in MVP. |
| Q10.3 | Refund by actual return date, original-sale reference, returned quantity cap and eligible-return restocking. |
| Q10.4 | Approved Sales formulas, Revenue alias, sale-date COGS, restockable return-period cost reversal, unsupported Net Profit and excluded cancelled/tax amounts. |
| Q10.5 | Stock ledger authoritative; reconciled daily snapshots; approved movement types. |
| Q10.6 | No negative inventory or backorders. |
| Q10.7 | Fixed product/location reorder point and three stock states; no automatic POs or forecasting. |
| Q10.8 | Approved inventory metrics, date-valid costs, daily-average-value turnover and no transfer/ratio errors. |
| Q10.9 | Approved synthetic HR entities/history; prohibited real personal/payroll/salary/health/performance data. |
| Q10.10 | Approved HR metrics using historical assignments, daily headcounts and no double counting. |
| Q10.11 | Approved leave types/statuses, calendar policy, no carryover/negative balance and no Egyptian-law-compliance claim. |
| Q10.12 | Server-controlled Live and Demo/Evaluation date modes, Cairo/Gregorian/Jan–Dec context, displayed coverage and no fabrication outside coverage. |
| Q10.13 | PostgreSQL NUMERIC/Python Decimal, preserved precision, two-decimal ROUND_HALF_UP, EGP only. |
| Q10.14 | Distinct zero/no rows/incomplete/unavailable/undefined outcomes; no imputation; existing authorization and decision policy preserved. |
| Q10.15 | Versioned bilingual hybrid semantic catalog plus deterministic BIR validation; no model-invented definitions or silent ambiguity resolution. |
| Q10.16 | Original and normalized Arabic, dialect/code-switch/digit support, MSA support, best-effort Franco-Arabic, meaning-preserving frozen normalization/scoring. |
| Q10.17 | Deterministic Python/NumPy/Faker/Pandas/YAML generator, pinned dependencies/seeds, CSV/controlled loader, invariants, hashes/manifests and realistic linked variation. |
| Q10.18 | Isolated seed-100 mutable Live, seed-42 immutable Primary and seed-2026 immutable Robustness contexts; distinct from S0/S1/S2; complete research freeze, dual-snapshot gold verification, dev/test and P2/P4 controls, no Admin mutation of snapshots. |

## 2. Canonical synchronization

- `docs/SPECIFICATION.md`: normative Q10.1–Q10.18 table, Q10 resolution, SDD remainder and D-44 change-log entry.
- `docs/DATASET_STRATEGY.md`: fixed company parameters, Sales/Inventory/HR rules, normalization, generation, freeze contexts and DS-12.
- `docs/ARCHITECTURE.md`: runtime date/catalog/context boundaries and immutable-snapshot isolation.
- `docs/EVALUATION_PLAN.md`: Primary/Robustness names, seeds, freeze and gold verification; no change to Q08 counts.
- `PROJECT_STATUS.md`, `PROJECT_EVOLUTION.md`, `AGENTS.md`, `CLAUDE.md`, `README.md`, `docs/TEAM_START_HERE.md` and `docs/README.md`: status, baseline, provenance and indexes.

## 3. Preserved boundaries

- FR-01 through FR-24 are unchanged.
- The frozen Abstract and approved v6 diagram are unchanged.
- D-41 read-only Ask Data, credential isolation, deterministic Admin SQL compilation, parameterized values, preview/confirmation binding, backup, rollback and audit remain.
- D-42 MVP/deferred boundaries and D-43 technology selections remain.
- Q08 counts remain targets and are not changed by D-44.
- No data-generation, implementation, testing or measured performance is claimed.

## 4. SRS synchronization

Synchronize Chapter 3 data definitions and external-interface constraints; Sales, Inventory and HR functional requirements; date and precision rules; missing-data outcomes; normalization; semantic-catalog requirements; Live/Evaluation isolation; and acceptance criteria for invariants and immutable snapshots. Preserve existing requirement IDs; add traceability to D-44 rather than renumbering.

## 5. SDD synchronization and remaining refinements

The SDD must define physical tables/keys/constraints and indexes; cost history and daily-average storage; completed-order identity; return/restock eligibility; transfer and in-transit valuation; HR metric edge cases; leave entitlement amounts and holiday contents; centralized date-context interfaces; database/snapshot identifiers; YAML and manifest schemas; loader transaction boundaries; normalization/ASR scoring algorithms; and invariant-test implementation. These refinements cannot silently alter the approved formulas or boundaries.

## 6. Exact amendment reproducibility

`CHANGE_PATCH_D-44.diff` contains the complete replayable zero-context amendment from commit `9a9524e385a7622ac53b697324f7e2848f808138`. The patch excludes itself and the review-only package to avoid recursion. Apply it with `git apply --unidiff-zero docs/CHANGE_PATCH_D-44.diff`; this must reproduce every planned D-44 commit file exactly.
