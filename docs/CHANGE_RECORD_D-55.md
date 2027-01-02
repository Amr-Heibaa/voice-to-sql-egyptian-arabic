# Proposed Change Record D-55: Database design v0.8

| Field | Value |
| --- | --- |
| Status | Proposed, pending review and acceptance by the Project Team Leader |
| Date | 1 January 2027 |
| Submitted for review by | Abdallah, CQP-36 |
| Baseline | Database design v0.7 and the documents repository at fd38cd1 |

The CQP-36 proposal adds password-change and version fields to accounts, session-bound step-up grants, conversation correlation identifiers, per-batch load counters, the Units Sold candidate metric and view, and two service grants. See the [v0.8 change log](database/CHANGELOG.md) for the exact additions and the [design index](database/README.md) for the ERD and SQL.

Existing tables, columns, views and functions keep their names. Canonical requirements and marked blocks remain as published. The view remains a publication candidate. This record does not establish production deployment or Team Leader acceptance.
