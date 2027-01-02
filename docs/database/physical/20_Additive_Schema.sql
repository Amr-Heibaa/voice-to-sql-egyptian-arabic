BEGIN;

ALTER TABLE iam.accounts
    ADD COLUMN must_change_password boolean NOT NULL DEFAULT false,
    ADD COLUMN row_version integer NOT NULL DEFAULT 1;

CREATE TABLE iam.step_up_grants (
    step_up_id uuid NOT NULL,
    session_id uuid NOT NULL,
    purpose text NOT NULL,
    expires_at timestamptz NOT NULL,
    consumed_at timestamptz,
    CONSTRAINT pk_step_up_grants PRIMARY KEY (step_up_id),
    CONSTRAINT fk_step_up_grants_session_id FOREIGN KEY (session_id)
        REFERENCES iam.sessions (session_id) ON DELETE RESTRICT
);
CREATE INDEX ix_step_up_grants_session_id ON iam.step_up_grants (session_id);

ALTER TABLE governance.load_batches
    ADD COLUMN rows_loaded bigint,
    ADD COLUMN rows_rejected bigint,
    ADD CONSTRAINT ck_load_batches_row_counts
        CHECK (rows_loaded >= 0 AND rows_rejected >= 0);

CREATE VIEW sales_analytics.vw_units_sold_v1 WITH (security_barrier = true) AS
SELECT (h.sold_at AT TIME ZONE 'Africa/Cairo')::date AS sale_date,
       h.store_id,
       l.product_id,
       sum(l.quantity) AS units_sold
FROM sales.sales_headers AS h
JOIN sales.sales_lines AS l ON l.sale_id = h.sale_id
WHERE h.status = 'completed'
GROUP BY 1, 2, 3;

COMMENT ON VIEW sales_analytics.vw_units_sold_v1 IS 'Candidate quantity-only Sales view. Completed sale lines by Cairo day, store and product. Returns are excluded from the calculation.';

COMMIT;
