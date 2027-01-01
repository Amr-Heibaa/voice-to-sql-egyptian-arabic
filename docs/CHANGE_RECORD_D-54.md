# Change Record D-54: Section 17.3 matches D-49

| Field | Value |
|---|---|
| Decision | D-54 (correction only) |
| Date | 1 January 2027 |
| Authorized by | Project Team Leader (`Amr-Heibaa`), on 1 January 2027 |
| Baseline | `1fc8c67a31df0c4617b977ac8101ba6c8ba82765` (`main`, after D-53) |

D-49 allows voice wherever a user can type, including Schema Design. SPECIFICATION.md sections 4, 5, and 11.1, FR-07, and Q06 already say so. One sentence in section 17.3, written for D-48, still said the opposite.

**Before:** Schema Design stays typed-only, the Designer proposal-only, Admin approval and publication distinct, with no DDL/DML on that path.

**After:** Schema Design accepts typed and spoken input (D-49), the Designer stays proposal-only, Admin approval and publication distinct, with no DDL/DML on that path.

SPECIFICATION block hash: `0056c7dc760cc72712d547344113eff2dd5487a6145b0ca45b71a32d46945f32` before, `4ca717d06fd69773f9a534287b9300993ae163f6b6f329bbdb5798ec34c35fe7` after. The source hash does not change.

No requirement, scope, security boundary, or diagram changes.
