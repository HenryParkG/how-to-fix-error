window.onPostDataLoaded({
    "title": "Fix MySQL 8 caching_sha2_password Authentication Error",
    "slug": "mysql-8-client-does-not-support-authentication-protocol-caching-sha2-password",
    "language": "SQL",
    "code": "ER_NOT_SUPPORTED_AUTH_MODE",
    "tags": [
        "SQL",
        "Node.js",
        "Docker",
        "Linux",
        "Error Fix"
    ],
    "analysis": "<p>When connecting to MySQL 8.0+ from legacy database drivers, ORMs, or Node.js libraries like <code>mysql</code> (v2), the connection fails immediately with <code>ER_NOT_SUPPORTED_AUTH_MODE: Client does not support authentication protocol requested by server; consider upgrading MySQL client</code>. This happens because legacy client libraries only support the older <code>mysql_native_password</code> authentication algorithm and lack implementation for SHA-256 password hashing introduced as default in MySQL 8.</p>",
    "root_cause": "MySQL 8.0 set <code>caching_sha2_password</code> as the default authentication plugin. Older client drivers do not implement the challenge-response handshake required by <code>caching_sha2_password</code>, triggering an authentication rejection from the server.",
    "bad_code": "Error: ER_NOT_SUPPORTED_AUTH_MODE: Client does not support authentication protocol requested by server; consider upgrading MySQL client\n    at Handshake.Sequence._packetToError (/node_modules/mysql/lib/protocol/sequences/Sequence.js:47:14)",
    "solution_desc": "<p>You can resolve this either by altering the MySQL user account to use <code>mysql_native_password</code>, or preferably by upgrading your application client driver to a version supporting <code>caching_sha2_password</code> (such as switching from <code>mysql</code> to <code>mysql2</code> in Node.js).</p>",
    "good_code": "-- Option 1: Alter user to use legacy authentication in MySQL shell\nALTER USER 'root'@'localhost' IDENTIFIED WITH mysql_native_password BY 'YourStrongPassword';\nFLUSH PRIVILEGES;\n\n-- Option 2: Node.js upgrade fix (recommended)\n-- npm uninstall mysql\n-- npm install mysql2\nconst mysql = require('mysql2/promise');\nconst pool = mysql.createPool({\n  host: 'localhost',\n  user: 'root',\n  password: 'YourStrongPassword',\n  database: 'app_db'\n});",
    "verification": "Test the connection by running your application or connecting via the updated client. Run <code>SELECT user, host, plugin FROM mysql.user;</code> in MySQL shell to verify the user authentication plugin reflects <code>mysql_native_password</code> or confirm that modern drivers successfully authenticate under <code>caching_sha2_password</code>.",
    "date": "2026-12-19",
    "id": 1797678901,
    "type": "error"
});