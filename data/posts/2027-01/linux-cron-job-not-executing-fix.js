window.onPostDataLoaded({
    "title": "Fix Linux Cron Job Not Running: PATH & Permission Guide",
    "slug": "linux-cron-job-not-executing-fix",
    "language": "Linux",
    "code": "CRON_NOT_RUNNING",
    "tags": [
        "Linux",
        "Error Fix"
    ],
    "analysis": "<p>Cron jobs frequently appear to fail silently without producing visible error output in interactive sessions. A script runs successfully when executed manually via <code>bash script.sh</code>, but never triggers or completes under the cron daemon.</p>",
    "root_cause": "The cron execution environment is non-interactive and defines a minimal <code>PATH</code> (defaulting to <code>/usr/bin:/bin</code>). Scripts relying on commands in <code>/usr/local/bin</code> fail, or scripts lack executable permissions (<code>chmod +x</code>).",
    "bad_code": "# Crontab entry that fails silently\n* * * * * backup.sh",
    "solution_desc": "Define explicit <code>PATH</code> variables and use absolute paths inside crontab. Verify file permissions with <code>chmod</code> and redirect output to capture debugging information in syslog or custom logs.",
    "good_code": "# 1. Grant execute permissions\nchmod +x /opt/scripts/backup.sh\n\n# 2. Open crontab editor\ncrontab -e\n\n# 3. Add explicit environment definitions and logging\nSHELL=/bin/bash\nPATH=/usr/local/sbin:/usr/local/bin:/sbin:/bin:/usr/sbin:/usr/bin\n\n* * * * * /opt/scripts/backup.sh >> /var/log/backup_cron.log 2>&1",
    "verification": "Inspect execution logs with <code>grep CRON /var/log/syslog</code> or <code>journalctl -u cron -n 20</code>, and confirm standard output is written to <code>/var/log/backup_cron.log</code>.",
    "date": "2027-01-01",
    "id": 1798812821,
    "type": "error"
});