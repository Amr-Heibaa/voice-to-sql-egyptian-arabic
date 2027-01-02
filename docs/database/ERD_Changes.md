# v0.8 ERD changes

The [full physical ERD](physical/ClearQuery_v0.8_Full_Model.svg) shows the complete schema. This figure focuses on the new session relationship and the added attributes. Existing relationships are in the full model.

```mermaid
erDiagram
    ACCOUNT ||--o{ SESSION : opens
    SESSION ||--o{ STEP_UP_GRANT : owns
    ACCOUNT {
        uuid account_id PK
        boolean must_change_password
        integer row_version
    }
    SESSION {
        uuid session_id PK
        uuid account_id FK
    }
    STEP_UP_GRANT {
        uuid step_up_id PK
        uuid session_id FK
        text purpose
        timestamptz expires_at
        timestamptz consumed_at
    }
    LOAD_BATCH {
        uuid load_id PK
        bigint rows_loaded
        bigint rows_rejected
    }
```

The candidate Units Sold view reads completed Sales headers and their lines. It returns total line quantity at the grain of Cairo sale date, store and product. Sales coverage is a separate semantic catalog dependency.
