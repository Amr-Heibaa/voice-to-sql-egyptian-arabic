-- ClearQuery — database identities, ownership and baseline privileges (v0.7, WS-08)
-- Proposed Design — Not Implemented. DESIGN ARTIFACT / ISOLATED TEST USE ONLY. These are PROPOSED VALIDATION GRANTS,
-- not approved production grants (ACCESS_AND_DATA_POLICY: "No grants approved here").
-- Never run on a shared cluster (roles are cluster-wide). Role and grant management is an operator duty (Q20.8).
-- No passwords here. Login identities and their session settings: 04_Login_Identities_TestOnly.sql.
-- Candidate analytical views receive NO grants here; see 02_Publication_Grant_Template.sql (D-47.3, AD-09).
--
-- v0.6 changes (11_Validation/Change_Log_v0.5_to_v0.6.md, WS-08):
--   * four NOLOGIN owners instead of one: control plane (cq_owner), business data (cq_business_owner), disclosure
--     evidence (cq_disclosure_owner) and audit history (cq_audit_owner). The worker's DDL routine runs as the business
--     owner, so it cannot alter control-plane, identity, audit or analytical objects; the control-plane owner cannot
--     rewrite audit history or record a disclosure PASS.
--     v0.7 correction: in v0.6 cq_owner also owned the governance and catalog SCHEMAS, and a schema owner can drop any
--     object in it. Schemas now stay with the operator that installs the model, and only the business owner gets CREATE
--     (needed for CREATE INDEX). The statement above holds only because of this.
--   * app_core: catalog INSERT plus status-only UPDATE (was UPDATE on every catalog table); published rows immutable.
--   * backup_svc: explicit SELECT on the listed schemas (was pg_read_all_data, which also covers any future schema).
--   * loader_rw: explicit table list (was every table in four schemas).
--   * new technical identities (no new service, no new application level): job_svc, artifact_svc, ldm_status_ro,
--     audit_ingress, reconciler, disclosure_gate_svc, retention_svc.
--   * relay and worker change outbox, receipts and statuses only through fixed functions.

BEGIN;

-- 1. Roles -----------------------------------------------------------------------------------------
CREATE ROLE cq_owner            NOLOGIN;   -- control plane, catalog, analytical views (operator migrations only)
CREATE ROLE cq_business_owner   NOLOGIN;   -- shared/sales/inventory/hr tables; runs the constrained DDL routine
CREATE ROLE cq_disclosure_owner NOLOGIN;   -- disclosure change log, policies, releases, equations, gate
CREATE ROLE cq_audit_owner      NOLOGIN;   -- outbox, audit chains, checkpoints, relay and ingress functions
CREATE ROLE sales_ro            NOLOGIN;   -- Ask Data, Sales workspace: SELECT on published sales views only
CREATE ROLE inventory_ro        NOLOGIN;   -- Ask Data, Inventory workspace
CREATE ROLE hr_ro               NOLOGIN;   -- Ask Data, HR workspace
CREATE ROLE auth_service        NOLOGIN;   -- authentication / sessions / permissions
CREATE ROLE app_core            NOLOGIN;   -- metadata governance: schema proposals, reviews, catalog drafts, LDM requests
CREATE ROLE job_svc             NOLOGIN;   -- durable AI jobs and D-49 transcripts (in-process scheduler)
CREATE ROLE artifact_svc        NOLOGIN;   -- cross-store artifact references (stage + compare-and-set)
CREATE ROLE db_manager          NOLOGIN;   -- isolated Admin Worker only (AD-04); never held by the API process
CREATE ROLE ldm_status_ro       NOLOGIN;   -- read-only operation / receipt / delivery status for the API
CREATE ROLE loader_rw           NOLOGIN;   -- operator-run synthetic dataset loader (§10.1, CI-06)
CREATE ROLE audit_ingress       NOLOGIN;   -- independent durable audit path for rejected / failed operations
CREATE ROLE outbox_relay        NOLOGIN;   -- sequencer + delivery to the MongoDB audit store
CREATE ROLE reconciler          NOLOGIN;   -- cross-store reconciliation, quarantine, owner-approved resolution
CREATE ROLE disclosure_gate_svc NOLOGIN;   -- runs the disclosure gate; cannot supply a verdict
CREATE ROLE backup_svc          NOLOGIN;   -- coordinated backup capture (read + manifest)
CREATE ROLE retention_svc       NOLOGIN;   -- governed deletion after retention only

DO $$
DECLARE r text;
BEGIN
  FOREACH r IN ARRAY ARRAY['cq_owner','cq_business_owner','cq_disclosure_owner','cq_audit_owner','sales_ro','inventory_ro',
      'hr_ro','auth_service','app_core','job_svc','artifact_svc','db_manager','ldm_status_ro','loader_rw','audit_ingress',
      'outbox_relay','reconciler','disclosure_gate_svc','backup_svc','retention_svc'] LOOP
    EXECUTE format('ALTER ROLE %I NOSUPERUSER NOCREATEDB NOCREATEROLE NOBYPASSRLS NOREPLICATION', r);
  END LOOP;
END $$;

-- 2. Deny by default -------------------------------------------------------------------------------
REVOKE ALL ON DATABASE clearquery_test FROM PUBLIC;
REVOKE CREATE ON SCHEMA public FROM PUBLIC;
REVOKE ALL ON ALL TABLES IN SCHEMA shared, sales, inventory, hr, core, iam, governance, catalog,
              sales_analytics, inventory_analytics, hr_analytics FROM PUBLIC;
REVOKE ALL ON SCHEMA shared, sales, inventory, hr, core, iam, governance, catalog,
              sales_analytics, inventory_analytics, hr_analytics FROM PUBLIC;

-- 3. Ownership -------------------------------------------------------------------------------------
DO $$
DECLARE r record; own text;
BEGIN
  FOR r IN SELECT n.nspname s FROM pg_namespace n        -- schemas stay with the installing operator (v0.7)
           WHERE n.nspname IN ('shared','sales','inventory','hr','core','iam','governance','catalog',
                               'sales_analytics','inventory_analytics','hr_analytics') LOOP
    EXECUTE format('ALTER SCHEMA %I OWNER TO %I', r.s, current_user);
  END LOOP;
  FOR r IN SELECT n.nspname s, c.relname t, c.relkind k FROM pg_class c JOIN pg_namespace n ON n.oid = c.relnamespace
           WHERE n.nspname IN ('shared','sales','inventory','hr','core','iam','governance','catalog',
                               'sales_analytics','inventory_analytics','hr_analytics') AND c.relkind IN ('r','v','S') LOOP
    IF r.k = 'S' AND EXISTS (SELECT 1 FROM pg_depend d WHERE d.objid = (quote_ident(r.s)||'.'||quote_ident(r.t))::regclass AND d.deptype IN ('a','i')) THEN
      CONTINUE;  -- identity / owned sequences follow their table
    END IF;
    own := CASE
      WHEN r.s IN ('shared','sales','inventory','hr') AND r.k <> 'v' THEN 'cq_business_owner'
      WHEN r.s = 'governance' AND r.t IN ('disclosure_data_changes','disclosure_releases','disclosure_equations','disclosure_policies') THEN 'cq_disclosure_owner'
      WHEN r.s = 'governance' AND r.t IN ('transactional_outbox','audit_chains','audit_checkpoints') THEN 'cq_audit_owner'
      ELSE 'cq_owner' END;
    EXECUTE format('ALTER %s %I.%I OWNER TO %I', CASE r.k WHEN 'v' THEN 'VIEW' WHEN 'S' THEN 'SEQUENCE' ELSE 'TABLE' END, r.s, r.t, own);
  END LOOP;
  FOR r IN SELECT p.oid::regprocedure f, n.nspname s, p.proname pn, p.prosecdef d, p.prorettype IN ('trigger'::regtype, 'event_trigger'::regtype) t FROM pg_proc p JOIN pg_namespace n ON n.oid = p.pronamespace
           WHERE n.nspname IN ('shared','sales','inventory','hr','governance','catalog') LOOP
    own := CASE
      WHEN r.pn IN ('run_disclosure_gate','gate_inferable','disclosure_view_set_sha256','trg_disclosure_data_changed','disclosure_data_version') THEN 'cq_disclosure_owner'
      WHEN r.pn LIKE 'audit\_%' OR r.pn IN ('record_independent_event','trg_outbox_guard','trg_append_only','trg_checkpoint_matches_chain') THEN 'cq_audit_owner'
      WHEN r.pn = 'execute_structural_change' THEN 'cq_business_owner'
      ELSE 'cq_owner' END;
    EXECUTE format('ALTER FUNCTION %s OWNER TO %I', r.f, own);
    -- SECURITY DEFINER routines are callable only by the identities granted below. SECURITY INVOKER helpers (rule checks
    -- called from triggers) keep PUBLIC EXECUTE: they run with the caller's own table privileges, so they grant nothing.
    IF r.d OR r.t THEN EXECUTE format('REVOKE ALL ON FUNCTION %s FROM PUBLIC', r.f); END IF;
  END LOOP;
END $$;

-- owners' cross-grants (each owner gets only what its own objects need)
GRANT USAGE ON SCHEMA shared, sales, inventory, hr TO cq_owner, cq_disclosure_owner;
GRANT USAGE ON SCHEMA core, iam, governance, catalog, sales_analytics, inventory_analytics, hr_analytics TO cq_owner;
GRANT USAGE, CREATE ON SCHEMA shared, sales, inventory, hr TO cq_business_owner;                -- CREATE: CREATE INDEX of the DDL routine
GRANT SELECT (product_id, valid_from) ON sales.product_costs TO cq_disclosure_owner;            -- gate: released cost-period keys, never the cost
GRANT USAGE ON SCHEMA governance, catalog, core, iam TO cq_business_owner, cq_disclosure_owner, cq_audit_owner;
GRANT USAGE ON SCHEMA sales_analytics, inventory_analytics TO cq_disclosure_owner;
GRANT SELECT ON ALL TABLES IN SCHEMA shared, sales, inventory, hr TO cq_owner;                 -- analytical and chk_* views read base data
GRANT SELECT ON governance.disclosure_data_changes, governance.disclosure_releases, governance.disclosure_policies TO cq_owner;
GRANT SELECT ON governance.vw_sales_cogs_candidates, governance.vw_disclosure_sales_equations,
                governance.vw_inventory_value_candidates, governance.vw_disclosure_inventory_equations TO cq_disclosure_owner;
GRANT TEMPORARY ON DATABASE clearquery_test TO cq_disclosure_owner;                             -- gate working table
GRANT EXECUTE ON FUNCTION governance.disclosure_view_set_sha256() TO cq_owner;
GRANT INSERT ON governance.transactional_outbox TO cq_owner;                                    -- complete_operation only
GRANT SELECT ON governance.transactional_outbox, governance.audit_chains TO cq_owner;
GRANT EXECUTE ON FUNCTION governance.audit_mutations_allowed() TO cq_owner;
GRANT INSERT ON governance.disclosure_data_changes TO cq_business_owner;
GRANT SELECT ON governance.live_database_changes, governance.operation_confirmations, governance.recovery_artifacts,
                governance.backup_sets, governance.ddl_operation_allowlist, governance.protected_objects,
                governance.operation_dependencies TO cq_business_owner;
GRANT EXECUTE ON FUNCTION governance.compile_structural_change(uuid), governance.structural_dependencies(regclass),
                          governance.complete_operation(uuid, uuid, uuid, varchar, jsonb, integer) TO cq_business_owner;

GRANT CONNECT ON DATABASE clearquery_test TO sales_ro, inventory_ro, hr_ro, auth_service, app_core, job_svc, artifact_svc,
      db_manager, ldm_status_ro, loader_rw, audit_ingress, outbox_relay, reconciler, disclosure_gate_svc, backup_svc, retention_svc;

-- 4. Analytics identities: schema usage only; SELECT per published version (template 02) -------------
GRANT USAGE ON SCHEMA sales_analytics     TO sales_ro;
GRANT USAGE ON SCHEMA inventory_analytics TO inventory_ro;
GRANT USAGE ON SCHEMA hr_analytics        TO hr_ro;
GRANT USAGE ON SCHEMA governance TO sales_ro, inventory_ro;          -- gated views call the view-set fingerprint
GRANT EXECUTE ON FUNCTION governance.disclosure_view_set_sha256() TO sales_ro, inventory_ro;

-- 5. loader_rw: explicit business tables; append/upsert; never DELETE/TRUNCATE; never control plane ---------
GRANT USAGE ON SCHEMA shared, sales, inventory, hr, governance, core TO loader_rw;
GRANT SELECT, INSERT, UPDATE ON shared.product_categories, shared.products, shared.stores, shared.calendar,
      sales.sales_headers, sales.sales_lines, sales.returns, sales.product_costs,
      inventory.stock_movements, inventory.stock_transfers, inventory.inventory_snapshots, inventory.reorder_thresholds,
      hr.departments, hr.positions, hr.work_locations, hr.leave_types, hr.employees, hr.employment_events,
      hr.leave_requests, hr.leave_balances TO loader_rw;
GRANT SELECT, INSERT, UPDATE ON governance.load_batches TO loader_rw;
GRANT INSERT ON governance.disclosure_data_changes TO loader_rw;     -- R1 statement triggers append the change
GRANT SELECT ON core.workspaces TO loader_rw;
GRANT USAGE ON ALL SEQUENCES IN SCHEMA shared, sales, inventory, hr TO loader_rw;

-- 6. db_manager (Admin Worker): Q20.4 DML allowlist + the fixed worker functions; no auth/catalog/audit writes ----
GRANT USAGE ON SCHEMA shared, sales, inventory, hr, core, iam, governance TO db_manager;
GRANT SELECT, INSERT, UPDATE, DELETE ON
      shared.product_categories, shared.products, shared.stores,
      sales.sales_headers, sales.sales_lines, sales.returns,
      inventory.stock_movements, inventory.stock_transfers, inventory.reorder_thresholds,
      hr.departments, hr.employees, hr.employment_events, hr.leave_requests, hr.work_locations
   TO db_manager;
GRANT SELECT ON shared.calendar, sales.product_costs, inventory.inventory_snapshots,
                hr.positions, hr.leave_types, hr.leave_balances TO db_manager;
GRANT UPDATE (used, remaining) ON hr.leave_balances TO db_manager;     -- v0.6 WS-10: leave approval reconciles the balance
GRANT USAGE ON ALL SEQUENCES IN SCHEMA shared, sales, inventory, hr TO db_manager;
GRANT SELECT ON iam.accounts, iam.sessions, iam.workspace_assignments, iam.authorization_levels, core.workspaces TO db_manager;
GRANT SELECT ON governance.live_database_changes, governance.operation_receipts, governance.operation_dependencies,
                governance.ddl_operation_allowlist, governance.protected_objects, governance.backup_sets TO db_manager;
GRANT SELECT, UPDATE (consumed_at) ON governance.operation_confirmations TO db_manager;
GRANT SELECT, INSERT ON governance.recovery_artifacts TO db_manager;
GRANT INSERT ON governance.disclosure_data_changes TO db_manager;
GRANT EXECUTE ON FUNCTION governance.claim_operation(uuid, uuid, char, integer),
                          governance.complete_operation(uuid, uuid, uuid, varchar, jsonb, integer),
                          governance.reconcile_operation(uuid),
                          governance.verify_recovery_point(uuid),
                          governance.execute_structural_change(uuid, uuid, uuid),
                          governance.compile_structural_change(uuid),
                          governance.structural_dependencies(regclass),
                          governance.audit_mutations_allowed() TO db_manager;

-- 7. ldm_status_ro: status reads for the API (uncertain-outcome reconciliation reads the receipt) -------------
GRANT USAGE ON SCHEMA governance TO ldm_status_ro;
GRANT SELECT (operation_id, workspace_id, actor_account_id, status, preview_version, committed_at, affected_count)
      ON governance.live_database_changes TO ldm_status_ro;
GRANT SELECT ON governance.operation_receipts TO ldm_status_ro;
GRANT SELECT (event_id, operation_id, delivery_status, delivered_at) ON governance.transactional_outbox TO ldm_status_ro;

-- 8. auth_service: identity tables only ---------------------------------------------------------------
GRANT USAGE ON SCHEMA iam, core TO auth_service;
GRANT SELECT, INSERT, UPDATE ON ALL TABLES IN SCHEMA iam TO auth_service;
GRANT DELETE ON iam.refresh_tokens, iam.password_reset_tokens, iam.mfa_recovery_codes TO auth_service;
GRANT SELECT ON core.workspaces, core.companies TO auth_service;

-- 9. app_core: proposals, append-only reviews, catalog drafts (status-only updates), LDM requests -----------
GRANT USAGE ON SCHEMA core, iam, governance, catalog TO app_core;
GRANT SELECT ON core.companies, core.workspaces, iam.accounts, iam.workspace_assignments, iam.authorization_levels TO app_core;
GRANT SELECT, INSERT ON governance.schema_proposals, governance.schema_proposal_versions, governance.schema_reviews TO app_core;
GRANT UPDATE (state_code) ON governance.schema_proposal_versions TO app_core;
GRANT SELECT ON governance.review_states, governance.recovery_artifacts, governance.ddl_operation_allowlist,
                governance.protected_objects TO app_core;
GRANT SELECT, INSERT ON governance.live_database_changes, governance.operation_confirmations,
                        governance.operation_dependencies TO app_core;
GRANT UPDATE (status, preview_expires_at, preview_payload_ciphertext, preview_version, operation_code, primary_target,
              structured_proposal, compiled_sql_sha256, canonical_hash, affected_count, requires_double_confirmation, risk_class)
      ON governance.live_database_changes TO app_core;
GRANT EXECUTE ON FUNCTION governance.compile_structural_change(uuid), governance.structural_dependencies(regclass) TO app_core;  -- preview
GRANT SELECT, INSERT ON catalog.catalog_versions, catalog.approved_views, catalog.catalog_views, catalog.metrics,
                        catalog.metric_views, catalog.workspace_catalog_activation TO app_core;
GRANT UPDATE (status, published_at) ON catalog.catalog_versions TO app_core;
GRANT UPDATE (status, validated_at, retired_at, retirement_reason) ON catalog.approved_views TO app_core;
GRANT UPDATE (catalog_version_id, activated_by, activated_at) ON catalog.workspace_catalog_activation TO app_core;
GRANT SELECT ON catalog.view_runtime_grants TO app_core;
GRANT EXECUTE ON FUNCTION catalog.report_retrieval_decision(uuid, uuid, varchar, varchar, bigint, boolean) TO app_core;
GRANT SELECT ON governance.disclosure_releases, governance.disclosure_policies TO app_core;   -- retrieval policy reads them

-- 10. job_svc: jobs and transcripts only through the fixed functions --------------------------------------
GRANT USAGE ON SCHEMA governance TO job_svc;
GRANT SELECT ON governance.ai_jobs TO job_svc;
GRANT SELECT (transcript_id, transcript_version, account_id, session_id, purpose, workspace_id, sandbox_domain, target_id,
              target_version, expected_schema_version, draft_text, state, created_at, expires_at, consumed_at,
              consumed_by_request) ON governance.voice_transcripts TO job_svc;
GRANT INSERT ON governance.voice_transcripts TO job_svc;                 -- DRAFT after local ASR
GRANT EXECUTE ON FUNCTION governance.admit_ai_job(uuid, uuid, uuid, uuid, uuid, varchar, varchar, varchar, varchar, varchar, integer, char, varchar),
                          governance.claim_ai_job(text, interval),
                          governance.complete_ai_job(uuid, text, bigint, varchar, bigint, varchar),
                          governance.cancel_ai_job(uuid, uuid),
                          governance.interrupt_stale_ai_jobs(),
                          governance.ai_job_result_visible(uuid, uuid, uuid),
                          governance.authorize_transcription(uuid, uuid, varchar, varchar, varchar, integer),
                          governance.consume_transcript(uuid, integer, uuid, uuid, varchar, varchar, varchar, varchar, integer, text, uuid),
                          governance.expire_voice_transcripts() TO job_svc;

-- 11. artifact_svc: stage a reference, publish it by compare-and-set ----------------------------------------
GRANT USAGE ON SCHEMA governance TO artifact_svc;
GRANT SELECT, INSERT ON governance.artifact_references TO artifact_svc;
GRANT EXECUTE ON FUNCTION governance.cas_publish_artifact(bigint, integer, char) TO artifact_svc;

-- 12. reconciler: compare, quarantine, record evidence; never delete -----------------------------------------
GRANT USAGE ON SCHEMA governance TO reconciler;
GRANT SELECT ON governance.artifact_references, governance.reconciliation_findings, governance.live_database_changes,
                governance.operation_receipts TO reconciler;
GRANT SELECT, INSERT ON governance.reconciliation_runs TO reconciler;
GRANT UPDATE (finished_at, checked) ON governance.reconciliation_runs TO reconciler;
GRANT EXECUTE ON FUNCTION governance.record_reconciliation_finding(bigint, bigint, varchar, varchar, integer, varchar, char),
                          governance.resolve_reconciliation_finding(bigint, varchar, text, text, char) TO reconciler;

-- 13. audit_ingress and outbox_relay -------------------------------------------------------------------
GRANT USAGE ON SCHEMA governance TO audit_ingress, outbox_relay;
GRANT EXECUTE ON FUNCTION governance.record_independent_event(uuid, uuid, varchar, jsonb, char, smallint, varchar) TO audit_ingress;
GRANT SELECT ON governance.transactional_outbox, governance.audit_chains, governance.audit_checkpoints TO outbox_relay;
GRANT INSERT ON governance.audit_checkpoints TO outbox_relay;
GRANT EXECUTE ON FUNCTION governance.audit_claim_lease(varchar, text, interval),
                          governance.audit_assign_position(varchar, bigint, uuid, bigint, char, integer),
                          governance.audit_mark_delivered(varchar, bigint, uuid, char),
                          governance.audit_record_attempt(varchar, bigint, uuid, varchar, timestamptz) TO outbox_relay;

-- 14. disclosure_gate_svc: runs the gate; reads the outcome ---------------------------------------------
GRANT USAGE ON SCHEMA governance TO disclosure_gate_svc;
GRANT EXECUTE ON FUNCTION governance.run_disclosure_gate(varchar) TO disclosure_gate_svc;
GRANT SELECT ON governance.vw_disclosure_release_status TO disclosure_gate_svc;
GRANT EXECUTE ON FUNCTION governance.disclosure_view_set_sha256() TO disclosure_gate_svc;   -- the status view calls it as the reader

-- 15. backup_svc: explicit read of the listed schemas (no pg_read_all_data) + backup-set manifest ----------
GRANT USAGE ON SCHEMA shared, sales, inventory, hr, core, iam, governance, catalog TO backup_svc;
GRANT SELECT ON ALL TABLES IN SCHEMA shared, sales, inventory, hr, core, iam, governance, catalog TO backup_svc;
GRANT SELECT ON ALL SEQUENCES IN SCHEMA shared, sales, inventory, hr, core, iam, governance, catalog TO backup_svc;
GRANT INSERT ON governance.backup_sets, governance.backup_set_artifacts, governance.restore_tests TO backup_svc;
GRANT UPDATE (status, barrier_released_at, audit_checkpoint_id, pending_outbox_events, outbox_positions) ON governance.backup_sets TO backup_svc;

-- 16. retention_svc: deletion only where the guards allow it (after delivery and retention) ----------------
GRANT USAGE ON SCHEMA governance TO retention_svc;
GRANT SELECT, DELETE ON governance.transactional_outbox, governance.backup_sets, governance.backup_set_artifacts TO retention_svc;
GRANT UPDATE (status) ON governance.backup_sets TO retention_svc;   -- mark EXPIRED

COMMIT;

-- 17. Operator GRANT guard (event trigger; needs superuser to create, so it is part of operator provisioning).
--     Any GRANT or ALTER DEFAULT PRIVILEGES that leaves an analytics identity with a privilege listed by
--     catalog.vw_runtime_grant_violations is rolled back (WS-02). PostgreSQL fires no event trigger for GRANT <role> TO
--     <role> or ALTER ROLE: a forbidden membership is listed by the view and blocks every later GRANT, so the operator
--     checks the view after any role change.
CREATE FUNCTION catalog.evt_runtime_grant_guard() RETURNS event_trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = pg_catalog, pg_temp AS $$
DECLARE v record;
BEGIN
  SELECT * INTO v FROM catalog.vw_runtime_grant_violations LIMIT 1;
  IF FOUND THEN
    RAISE EXCEPTION 'WS-02: GRANT refused: % on % (%)', v.grantee, v.qualified_name, v.violation USING ERRCODE = '42501';
  END IF;
END $$;
REVOKE ALL ON FUNCTION catalog.evt_runtime_grant_guard() FROM PUBLIC;
ALTER FUNCTION catalog.evt_runtime_grant_guard() OWNER TO cq_owner;   -- reads the catalog whoever issues the GRANT
CREATE EVENT TRIGGER cq_runtime_grant_guard ON ddl_command_end WHEN TAG IN ('GRANT', 'ALTER DEFAULT PRIVILEGES')
  EXECUTE FUNCTION catalog.evt_runtime_grant_guard();

-- v0.8 additive grants
BEGIN;

GRANT DELETE ON iam.workspace_assignments TO auth_service;
GRANT EXECUTE ON FUNCTION governance.record_independent_event(
    uuid, uuid, varchar, jsonb, char, smallint, varchar
) TO loader_rw;

COMMIT;
