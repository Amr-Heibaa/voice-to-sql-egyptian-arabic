-- Test-only candidate extension for the proposed Sales catalog used by the v0.7 seed.
INSERT INTO catalog.approved_views
    (view_id, workspace_id, view_key, version_no, qualified_name, definition_sha256,
     allowed_columns_json, status, disclosure_class)
VALUES ('4e59064f-4547-436e-b9de-8db749933875', 'sales', 'vw_units_sold', 1, 'sales_analytics.vw_units_sold_v1', 'b646862f1052c6a9bab0ccaee5df3c5a09863ad4d30601dd9ed6fcf9b8a30cb6',
        '["sale_date","store_id","product_id","units_sold"]', 'PROPOSED', 'NO_MONEY');

INSERT INTO catalog.catalog_views VALUES ('bfb335ea-c1bb-5614-8dc2-d861ba479ff0', '4e59064f-4547-436e-b9de-8db749933875', 'sales');
INSERT INTO catalog.metrics VALUES
    ('bfb335ea-c1bb-5614-8dc2-d861ba479ff0', 'units_sold', 'عدد الوحدات المباعة', 'Units Sold', 'Sum of completed sale line quantities before returns.',
     '["الكمية المباعة","عدد القطع المباعة","units sold"]', '["date","store","product"]',
     'SUM', 'UNITS', '{"workspace":"sales","levels":["USER","DESIGNER","ADMIN"]}',
     'Q10.14: outside Sales coverage → OUTSIDE_COVERAGE; no matching sales on covered dates → NO_MATCHING_ROWS (0); computed zero → VALID_ZERO.', 'ENABLED');
INSERT INTO catalog.metric_views VALUES
    ('bfb335ea-c1bb-5614-8dc2-d861ba479ff0', 'units_sold', '4e59064f-4547-436e-b9de-8db749933875'),
    ('bfb335ea-c1bb-5614-8dc2-d861ba479ff0', 'units_sold', 'abe11c5d-952b-5736-8c20-4efa9291820c');
