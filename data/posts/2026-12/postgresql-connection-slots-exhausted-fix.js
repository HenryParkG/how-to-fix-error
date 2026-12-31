window.onPostDataLoaded({
    "index": 0,
    "type": "error",
    "title": "Fix PostgreSQL Connection Slots Exhausted Error",
    "slug": "postgresql-connection-slots-exhausted-fix",
    "language": "SQL",
    "code": "FATAL: remaining connection slots are reserved",
    "tags": [
        "SQL",
        "Linux",
        "Docker",
        "Error Fix"
    ],
    "analysis": "<p>When your application suddenly fails to connect to the database and throws the <code>FATAL: remaining connection slots are reserved for non-replication superuser</code> error, it means your PostgreSQL instance has hit its configured maximum connection limit. The reserved slots are left empty exclusively for superusers to run diagnostics, leaving regular application queries locked out.</p>",
    "root_cause": "PostgreSQL manages connections via the <code>max_connections</code> parameter in <code>postgresql.conf</code>. A pool leak, sudden traffic surge, or unoptimized ORM configurations can exhaust these available handles, while <code>superuser_reserved_connections</code> protects superuser access.",
    "bad_code": "psycopg2.OperationalError: FATAL: remaining connection slots are reserved for non-replication superuser",
    "solution_desc": "To resolve this immediately, either terminate idle sessions or increase <code>max_connections</code>. First, locate your <code>postgresql.conf</code> file and modify the configuration property. Alternatively, use a connection pooler like PgBouncer to manage application connection overhead.",
    "good_code": "ALTER SYSTEM SET max_connections = '200';\nSELECT pg_reload_conf();\n\n-- Terminate idle connections if locked out:\nSELECT pg_terminate_backend(pid)\nFROM pg_stat_activity\nWHERE state = 'idle'\n  AND state_change < current_timestamp - INTERVAL '10 minutes'\n  AND datname = 'your_database';",
    "verification": "Verify current active database connections and ensure they are well below the max threshold by running <code>SELECT count(*), state FROM pg_stat_activity GROUP BY state;</code>.",
    "date": "2026-12-31",
    "id": 1798691134
});