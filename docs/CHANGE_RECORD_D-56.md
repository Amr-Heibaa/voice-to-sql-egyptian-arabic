# Change Record D-56: The minimum loader accepts the three sample branches

| Field | Value |
|---|---|
| Decision | D-56 (one exception to D-53, section 5, step 1) |
| Status | Approved |
| Date | 1 January 2027 |
| Authorized by | Project Team Leader (`Amr-Heibaa`), 1 January 2027 |
| Baseline | `1b62afa7fe988f52936025267a195a4d808bd214` (`main`, after pull request 22) |

The code skeleton already has three sample branches in `shared.stores`, as reported by Sayed Abdo in pull request 22. The D-53 loader refuses every table that has data, so it could never start. Two points of step 1 change.

**Before:**

> 4. loads everything in one transaction, so a failure leaves the tables empty;
>
> 6. refuses tables that already contain data, so a second run adds no rows;

**After:**

> 4. loads everything in one transaction, so a failure leaves the tables as they were before the load;
>
> 6. refuses tables that already contain data, except the three sample branches of the code skeleton in `shared.stores`, which the load updates; a second run stops and changes no rows;

The three rows are updated and not added again, so they do not increase the number of branches. Any other existing row, in any table, still stops the load.

This applies to the minimum loader only (CQP-60). FR-13, the full loader (CQP-63), the scope, the security boundaries, and the marked blocks do not change. Nothing here is implemented or tested.
