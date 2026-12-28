window.onPostDataLoaded({
    "title": "Fix Linux Tar Extraction Errors & Permissions",
    "slug": "linux-tar-extraction-errors-and-permissions",
    "language": "Linux",
    "code": "PERMISSION_DENIED",
    "tags": [
        "Linux",
        "CLI",
        "Error Fix"
    ],
    "analysis": "<p>When extracting compressed archives in Linux using <code>tar</code>, users frequently encounter permission denied errors, missing ownership details, or altered file modification timestamps. This typically happens when extracting archives created by a different user ID (UID) or when running the extraction command without sufficient privileges.</p>",
    "root_cause": "By default, <code>tar</code> applies the current user's umask and extracts files using the executing user's UID and GID rather than the archived metadata, unless explicitly instructed otherwise.",
    "bad_code": "tar -xzf backup.tar.gz -C /var/www/html/",
    "solution_desc": "To preserve exact file permissions, user/group ownership, and modification times, use the <code>-p</code> (preserve-permissions) and <code>-s</code> or root execution flags. When restoring backups across different users, run the command with <code>sudo</code> and include the <code>--same-owner</code> flag.",
    "good_code": "sudo tar --same-owner -x\u2d63pf backup.tar.gz -C /var/www/html/",
    "verification": "Run <code>ls -l /var/www/html/</code> to verify that the original file ownership, permissions, and timestamps match the archive source.",
    "date": "2026-12-28",
    "id": 1798470559,
    "type": "error"
});