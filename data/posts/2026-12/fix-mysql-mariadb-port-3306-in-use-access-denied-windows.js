window.onPostDataLoaded({
    "title": "Fix MySQL Port 3306 in Use and Access Denied Root on Windows",
    "slug": "fix-mysql-mariadb-port-3306-in-use-access-denied-windows",
    "language": "SQL",
    "code": "ERROR 1045 (28000)",
    "tags": [
        "SQL",
        "Windows",
        "PowerShell",
        "CMD",
        "Error Fix"
    ],
    "analysis": "<p>When starting MySQL or MariaDB on Windows, the service may fail with error <code>Access denied for user 'root'@'localhost'</code> or fail to bind because <code>Port 3306 is already in use</code>. This typically occurs after an unexpected shutdown, duplicate service installations (such as standalone MySQL running alongside XAMPP or Docker), or corrupted local root credentials.</p>",
    "root_cause": "A rogue background instance of <code>mysqld.exe</code> is binding port <code>3306</code>, or the authentication plugin in the <code>mysql.user</code> table expects a different password or plugin type than what is being supplied.",
    "bad_code": "ERROR 1045 (28000): Access denied for user 'root'@'localhost' (using password: YES)\n[ERROR] [MY-010262] [Server] Can't start server: Bind on TCP/IP port: No such file or directory\n[ERROR] [MY-010257] [Server] Do you already have another mysqld server running on port: 3306 ?",
    "solution_desc": "<p>First, identify and terminate any processes occupying port <code>3306</code>. Next, stop the service and restart MySQL with <code>--skip-grant-tables</code> to flush and reset the root administrative password.</p>",
    "good_code": "# 1. Find process holding port 3306 and kill it\nGet-Process -Id (Get-NetTCPConnection -LocalPort 3306).OwningProcess | Stop-Process -Force\n\n# 2. Stop existing MySQL/MariaDB service\nStop-Service -Name \"MySQL80\" -Force\n\n# 3. Create reset file C:\\reset.txt with:\n# ALTER USER 'root'@'localhost' IDENTIFIED BY 'NewSecurePassword123!';\n\n# 4. Initialize single run with init-file\n& \"C:\\Program Files\\MySQL\\MySQL Server 8.0\\bin\\mysqld.exe\" --defaults-file=\"C:\\ProgramData\\MySQL\\MySQL Server 8.0\\my.ini\" --init-file=\"C:\\reset.txt\" --console\n\n# 5. Remove reset file and restart service normally\nRemove-Item \"C:\\reset.txt\"\nStart-Service -Name \"MySQL80\"",
    "verification": "Run <code>mysql -u root -p -P 3306</code> in PowerShell, enter the newly set password, and confirm connectivity with <code>SELECT user, host, plugin FROM mysql.user WHERE user='root';</code>.",
    "date": "2026-12-15",
    "id": 1797356534,
    "type": "error"
});