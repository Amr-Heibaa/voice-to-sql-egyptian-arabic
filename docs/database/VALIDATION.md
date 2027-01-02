# Database design v0.8 validation

The database design is proposed for Team Leader review. The tests used disposable databases and synthetic fixtures.

| Check | Result |
| --- | --- |
| PostgreSQL 18.7 temporary Docker container | The complete v0.8 export regression suite and the v0.8 amendment assertions passed. The temporary container was removed. |
| PostgreSQL 18.4 native test clusters | The script-built and export-loaded regression suites passed. The expected v0.5 negative control reproduced 21 historical failures. |
| MongoDB design static tests | 73 checks passed, including both optional correlation IDs and rejection of nonbinary values. |
| pgModeler SQL and ERD | Both rendered images and the SQL export were generated. The SQL contains all 350 named baseline objects and the four baseline exclusion constraints. The physical design contains 66 tables, 513 columns, 40 views and 101 foreign keys. |
| Compatibility with the code repository baseline | All 65 tables, their existing columns, and all 166 table, view and function objects from the original Flyway schema remain present. |
| Data and view dictionaries | 513 table columns and 245 view output columns. |

## PostgreSQL Docker results

| Suite | Passed | Failed |
| --- | ---: | ---: |
| Business rules | 48 | 0 |
| Referenced-side rules | 34 | 0 |
| Permission probes | 152 | 0 |
| Compatibility A, B and C | 19 | 0 |
| Semantic metric SQL | 29 | 0 |
| Metric fixtures | 131 | 0 |
| Control plane | 130 | 0 |
| Disclosure gate | 92 | 0 |
| Sales grain | 16 | 0 |
| Disclosure oracle | 9 | 0 |
| Coverage | 113 | 0 |
| View state | 5 | 0 |
| Concurrency | 20 | 0 |
| Login sessions | 31 | 0 |

The v0.8 assertions also verified account defaults, the session foreign key, nonnegative load counters, effective privileges, proposed catalog entries, and completed-sale quantity with cancelled and returned lines in the fixture. The v0.5 negative control is separate from these pass counts.

pgModeler exited with a Windows access violation during final cleanup after reporting successful exports. The emitted SQL was loaded into the temporary Docker database and tested there. The SVG is parseable and the PNG has valid dimensions. No performance benchmark or disclosure policy change was included in this work.

## ERD layout verification

The full vector diagram contains all 66 tables, 40 views and 101 foreign-key relationships. The layout checker routed every relationship selected for the full diagram and each of the three focused diagrams. It found no route through a table box. Some lines cross each other in the full diagram.

The pgModeler file differs from the prior v0.8 model only in the positions of the step-up grant table and the Units Sold view and the routing of the session foreign-key line. The pgModeler SQL export before and after the layout change is byte-identical. SHA-256 is eea7133ddb19f5df7d2d4eb0733ff362490fc2168a812f7e01b9bbbbd3a5348c. The PostgreSQL regression results above are from the earlier v0.8 validation.
