window.onPostDataLoaded({
    "title": "Fix Linux Too Many Open Files Error with ulimit and limits.conf",
    "slug": "fix-linux-too-many-open-files-ulimit-limits-conf",
    "language": "Linux",
    "code": "EMFILE",
    "tags": [
        "Linux",
        "Docker",
        "Error Fix"
    ],
    "analysis": "<p>When applications like NGINX, Node.js, databases, or high-throughput network services attempt to open new sockets, file descriptors, or database connections, Linux rejects the call with an <code>errno 24 (EMFILE)</code>: <code>Too many open files</code>.</p><p>This occurs when a process or a specific user exceeds the maximum allowed file descriptor limit allocated by the operating system or systemd unit settings.</p>",
    "root_cause": "The soft or hard file descriptor limit (<code>nofile</code>) configured via <code>ulimit -n</code> or <code>/etc/security/limits.conf</code> is set too low (default often 1024), capping the total open file handles and network sockets per process.",
    "bad_code": "java.io.IOException: Too many open files\n# or\nnginx: [alert] 1234#1234: *5678 socket() failed (24: Too many open files)",
    "solution_desc": "<p>First, test higher limits dynamically in the current shell session using <code>ulimit -n</code>.</p><p>Second, persist user limits system-wide by appending configuration entries in <code>/etc/security/limits.conf</code>.</p><p>Third, for background services managed by <code>systemd</code>, configure <code>LimitNOFILE</code> directly inside the service unit file.</p><p>Finally, raise the global system-level file handle ceiling in <code>/etc/sysctl.conf</code> if system resources allow.</p>",
    "good_code": "# 1. Persist user limits in /etc/security/limits.conf\necho '* soft nofile 65535' | sudo tee -a /etc/security/limits.conf\necho '* hard nofile 65535' | sudo tee -a /etc/security/limits.conf\necho 'root soft nofile 65535' | sudo tee -a /etc/security/limits.conf\necho 'root hard nofile 65535' | sudo tee -a /etc/security/limits.conf\n\n# 2. Adjust system-wide limit in /etc/sysctl.conf\necho 'fs.file-max = 2097152' | sudo tee -a /etc/sysctl.conf\nsudo sysctl -p\n\n# 3. For systemd services, override in /etc/systemd/system/<service>.service.d/override.conf\n# [Service]\n# LimitNOFILE=65535",
    "verification": "Log out and log back in, then run <code>ulimit -n</code> to confirm it outputs <code>65535</code>. For running processes, verify real limits via <code>cat /proc/<PID>/limits | grep 'Max open files'</code>.",
    "date": "2026-12-17",
    "id": 1797509210,
    "type": "error"
});