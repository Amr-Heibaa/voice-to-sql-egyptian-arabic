# Change log from v0.7 to v0.8

Proposed design for CQP-36. The release incorporates the eight database changes supplied by Abdallah. The application rollout and Team Leader acceptance are separate.

| Change | Design |
| --- | --- |
| 1 | `iam.accounts.must_change_password` is boolean, required, and defaults to false. |
| 2 | `iam.accounts.row_version` is integer, required, and defaults to 1. The application manages optimistic-lock version changes. |
| 3 | `iam.step_up_grants` has a UUID primary key and a required indexed session reference. Purpose and expiry are required. Consumption time is nullable. The application enforces purpose and expiry when consuming a grant. |
| 4 | MongoDB conversation messages accept optional BSON UUIDs `request_id` and `job_id`. Existing messages remain valid. |
| 5 | `governance.load_batches` records two nonnegative bigint counters. Null represents an unknown count on existing batches or a count that has yet to be recorded. |
| 6 | `units_sold` sums completed Sales line quantities before returns. Its candidate view returns Cairo sale date, store, product and quantity. Access follows the normal view publication process. |
| 7 | `auth_service` can delete rows from `iam.workspace_assignments`. |
| 8 | `loader_rw` can call the existing `governance.record_independent_event` signature through its explicit execute grant. |

The physical model grows from 65 to 66 tables, 504 to 513 table columns, 39 to 40 views, and 100 to 101 foreign keys. The disclosure gate and its policy retain the v0.7 definitions.
