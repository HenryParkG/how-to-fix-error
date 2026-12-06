window.onPostDataLoaded({
    "title": "Fix Linux Permission Denied with chmod and chown",
    "slug": "fix-linux-permission-denied-chmod-chown",
    "language": "Linux",
    "code": "EACCES",
    "tags": [
        "Linux",
        "Error Fix"
    ],
    "analysis": "<p>The <code>Permission denied</code> error occurs when a user or background process attempts to read, write, or execute a file or directory without holding the necessary POSIX permission bits or ownership. This frequently breaks automated deployment scripts and web servers like Nginx or Apache trying to serve documents from <code>/var/www/</code>.</p>",
    "root_cause": "The target file lacks the required execution bit (<code>+x</code>) or the executing process user (such as <code>www-data</code> or <code>nginx</code>) does not match the UID/GID owner of the directory structure.",
    "bad_code": "$ ./deploy.sh\nbash: ./deploy.sh: Permission denied\n\n$ touch /var/www/html/index.php\ntouch: cannot touch '/var/www/html/index.php': Permission denied",
    "solution_desc": "<p>First, add executable permissions to user scripts using <code>chmod +x</code>. For web document roots, transfer ownership to the web server user and group using <code>chown -R</code>, then enforce standard permissions (<code>755</code> for directories and <code>644</code> for files) to maintain security without blocking execution.</p>",
    "good_code": "# 1. Grant execution rights to the shell script\nchmod +x deploy.sh\n\n# 2. Set web root ownership to the web server user\nsudo chown -R www-data:www-data /var/www/html\n\n# 3. Standardize folder (755) and file (644) permissions\nsudo find /var/www/html -type d -exec chmod 755 {} +\nsudo find /var/www/html -type f -exec chmod 644 {} +",
    "verification": "<p>Verify the permissions by running <code>ls -ld /var/www/html</code> to check ownership and <code>ls -l deploy.sh</code> to confirm the <code>-rwxr-xr-x</code> mode flags. Run the script directly with <code>./deploy.sh</code> to verify execution.</p>",
    "date": "2026-12-06",
    "id": 1796532879,
    "type": "error"
});