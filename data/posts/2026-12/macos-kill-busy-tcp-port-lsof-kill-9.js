window.onPostDataLoaded({
    "title": "Kill Busy TCP Port Listener on macOS Using lsof and kill",
    "slug": "macos-kill-busy-tcp-port-lsof-kill-9",
    "language": "macOS",
    "code": "EADDRINUSE",
    "tags": [
        "macOS",
        "Network",
        "Node.js",
        "Error Fix"
    ],
    "analysis": "<p>Starting a local development server or containerized service on macOS fails with <code>Error: listen EADDRINUSE: address already in use :::3000</code> or similar binding errors. An orphaned child process or previous crashed instance continues holding the TCP socket open in the background.</p>",
    "root_cause": "<code>An existing daemon or orphaned process maintains an active TCP listener binding on the requested port, causing the BSD socket bind system call to return an address conflict error.</code>",
    "bad_code": "Error: listen EADDRINUSE: address already in use :::3000",
    "solution_desc": "<p>Query the operating system's open socket table using <code>lsof</code> filtered by port and state to identify the exact Process ID (<code>PID</code>). Send a graceful termination signal (<code>kill -15</code>), or issue an immediate force-kill (<code>kill -9</code>) if the process remains stuck.</p>",
    "good_code": "# 1. Inspect which process is actively listening on target port (e.g., 3000):\nlsof -nP -iTCP:3000 -sTCP:LISTEN\n\n# 2. Terminate the listener gracefully by PID:\nkill -15 <PID>\n\n# 3. If unresponsive, force terminate:\nkill -9 <PID>\n\n# Automated one-liner to find and terminate the blocking process immediately:\nlsof -tiTCP:3000 -sTCP:LISTEN | xargs kill -9",
    "verification": "<p>Execute <code>lsof -nP -iTCP:3000 -sTCP:LISTEN</code> again. The command should exit cleanly with no output and return code <code>1</code>. Restart your local application to verify successful binding.</p>",
    "date": "2026-12-24",
    "id": 1798117275,
    "type": "error"
});