window.onPostDataLoaded({
    "title": "Keep Linux Tasks Running After Closing SSH Sessions",
    "slug": "keep-linux-tasks-running-after-closing-ssh",
    "language": "Linux",
    "code": "SIGHUP",
    "tags": [
        "Linux",
        "Error Fix"
    ],
    "analysis": "<p>When you close an interactive SSH session or experience a network drop, all child processes spawned by that terminal session automatically receive a <code>SIGHUP</code> (hangup) signal and terminate immediately. This disrupts long-running tasks such as database migrations, ML model training, and backups.</p>",
    "root_cause": "The controlling TTY disconnects on SSH exit, causing the parent shell process to broadcast <code>SIGHUP</code> to all active foreground and background jobs in its process group.",
    "bad_code": "user@server:~$ python3 train_model.py\n# Closing terminal or losing connection terminates the process:\nConnection to 192.168.1.50 closed by remote host.\n# Process exits immediately with signal SIGHUP",
    "solution_desc": "Use <code>nohup</code> for simple one-off scripts, or terminal multiplexers like <code>tmux</code> and <code>screen</code> for interactive sessions that persist indefinitely in detached states.",
    "good_code": "# Option 1: nohup (simple background execution)\nnohup python3 train_model.py > output.log 2>&1 &\n\n# Option 2: tmux (recommended for persistent interactive sessions)\ntmux new -s mytask\npython3 train_model.py\n# Detach: Press Ctrl+B, then release and press D\n# Reattach later after reconnecting SSH:\ntmux attach -t mytask\n\n# Option 3: screen (legacy multiplexer)\nscreen -S mytask\npython3 train_model.py\n# Detach: Press Ctrl+A, then press D\n# Reattach later:\nscreen -r mytask",
    "verification": "Disconnect your SSH session completely using <code>exit</code>, reconnect to the server, and verify process execution by running <code>ps aux | grep train_model.py</code> or checking active multiplexer sessions with <code>tmux ls</code>.",
    "date": "2026-12-21",
    "id": 1797822799,
    "type": "error"
});