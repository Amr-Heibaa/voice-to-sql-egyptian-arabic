# ClearQuery Database Design v0.8

Proposed database design for CQP-36, based on Database Design v0.7. The Team Leader reviews the version before acceptance.

## Start here

Open the [database overview](physical/ClearQuery_v0.8_Overview.svg) for the main data groups and responsibilities. Use a focused diagram to read one area. Open the full physical ERD to look up individual columns and foreign keys.

| Artifact | Contents |
| --- | --- |
| [Final physical model](physical/ClearQuery_v0.8_Final_Design.dbm) | Editable pgModeler model, with 66 tables, 40 views and 101 foreign keys |
| [Physical ERD](physical/ClearQuery_v0.8_Full_Model.svg) | Schema-grouped vector diagram. [Searchable PDF](physical/ClearQuery_v0.8_Full_Model.pdf) and [PNG](physical/ClearQuery_v0.8_Full_Model.png) are also available. |
| Focused physical diagrams | [Identity and access](physical/Focused_v0.8/Identity_and_Access.svg), [Jobs, voice, artifacts and load batches](physical/Focused_v0.8/Jobs_Voice_and_Artifacts.svg), [Sales analytical views](physical/Focused_v0.8/Sales_Analytics_Views.svg) |
| [ERD changes](ERD_Changes.md) | Focused relationships and attributes added in v0.8 |
| [SQL export](physical/ClearQuery_v0.8_pgModeler_Export.sql) | Fresh PostgreSQL schema |
| [Additive SQL](physical/20_Additive_Schema.sql) | Schema changes for an existing v0.7 database |
| [Data dictionary](dictionaries/Data_Dictionary.csv) and [view dictionary](dictionaries/View_Dictionary.csv) | Physical columns and view output |
| [Roles and baseline grants](roles/01_Roles_and_Baseline_Grants.sql) | Provisioning for a fresh design environment |
| [Additive grants](roles/06_Additional_Grants.sql) | v0.8 grant delta for a pre-provisioned v0.7 environment |
| [MongoDB validators](mongo/01_Collections_Validators_Indexes.js) and [design](mongo/02_MongoDB_Design.md) | Document validation, indexing and cross-store references |
| [Draft catalog](catalog/Metric_Catalog.csv) | Metric metadata, including the candidate Units Sold metric |
| [Change log](CHANGELOG.md) | Approved additions and design choices |
| [Class-to-table mapping](class_mapping/Class_to_Table_Mapping.csv) | Class baseline mapping with the new database table pending class alignment |
| [Validation](VALIDATION.md) | Executed checks and limitations |
