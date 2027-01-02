BEGIN;

GRANT DELETE ON iam.workspace_assignments TO auth_service;
GRANT EXECUTE ON FUNCTION governance.record_independent_event(
    uuid, uuid, varchar, jsonb, char, smallint, varchar
) TO loader_rw;

COMMIT;
