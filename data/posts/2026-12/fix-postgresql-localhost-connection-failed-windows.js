window.onPostDataLoaded({
    "title": "Fix PostgreSQL Localhost Connection Failed on Windows",
    "slug": "fix-postgresql-localhost-connection-failed-windows",
    "language": "Windows",
    "code": "ECONNREFUSED_10061",
    "tags": [
        "Windows",
        "SQL",
        "PowerShell",
        "CMD",
        "Error Fix"
    ],
    "analysis": "<p>When attempting to connect to PostgreSQL via <code>psql</code> or an application database client on Windows, the connection is immediately rejected with error code <code>0x0000274D/10061</code>. This occurs because the PostgreSQL daemon process is either inactive, listening on an unexpected port/address, or blocked by a lingering lock file from an abnormal system shutdown.</p>",
    "root_cause": "The Windows Service <code>postgresql-x64-&lt;version&gt;</code> is stopped, or the daemon cannot bind to <code>127.0.0.1:5432</code> due to an orphaned <code>postmaster.pid</code> file blocking startup after a crash.",
    "bad_code": "psql: error: connection to server at \"localhost\" (::1), port 5432 failed: Connection refused (0x0000274D/10061)\nIs the server running on that host and accepting TCP/IP connections?",
    "solution_desc": "<p>Check the status of the PostgreSQL Windows service using PowerShell and start it. If it fails to start, navigate to the PostgreSQL <code>data</code> directory, remove the stale <code>postmaster.pid</code> file, and initiate the service again.</p>",
    "good_code": "# Run PowerShell as Administrator:\nGet-Service -Name postgresql*\nStart-Service -Name postgresql-x64-16\n\n# If service fails to start, remove stale PID lock:\nRemove-Item \"C:\\Program Files\\PostgreSQL\\16\\data\\postmaster.pid\" -ErrorAction SilentlyContinue\nStart-Service -Name postgresql-x64-16\n\n# Verify port listening state:\nGet-NetTCPConnection -LocalPort 5432 -State Listen",
    "verification": "<p>Run <code>psql -U postgres -h localhost -p 5432</code> in CMD or PowerShell. Provide the password when prompted; a successful connection opens the <code>postgres=#</code> interactive console.</p>",
    "date": "2026-12-27",
    "id": 1798342482,
    "type": "error"
});