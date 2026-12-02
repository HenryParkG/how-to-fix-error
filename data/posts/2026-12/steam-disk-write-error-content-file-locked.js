window.onPostDataLoaded({
    "index": 0,
    "type": "error",
    "topic": "Steam \"Disk Write Error\" or \"Content File Locked\" during game download or update",
    "title": "Fix Steam Disk Write Error and Content File Locked",
    "slug": "steam-disk-write-error-content-file-locked",
    "language": "Gaming",
    "code": "DISK_WRITE_ERROR",
    "tags": [
        "Windows",
        "Gaming",
        "Error Fix"
    ],
    "analysis": "<p>When downloading or updating a game on Steam, users frequently encounter <code>Disk Write Error</code> or <code>Content File Locked</code> alerts. This prevents Steam from safely writing downloaded chunks to your storage drive.</p>",
    "root_cause": "Corrupted download cache files, strict NTFS file permissions, or an active antivirus locking the temporary staging files inside the <code>steamapps/downloading</code> directory.",
    "bad_code": "An error occurred while updating [Game Name] (disk write error)",
    "solution_desc": "<p>1. Fully exit Steam by right-clicking the tray icon and selecting <strong>Exit</strong>.<br>2. Navigate to your Steam installation directory, usually <code>C:\\Program Files (x86)\\Steam</code>.<br>3. Open the <code>steamapps</code> folder and delete any folders found inside <code>downloading</code>.<br>4. Launch Steam as Administrator, go to <strong>Settings > Downloads</strong>, and click <strong>Clear Download Cache</strong>.</p>",
    "good_code": "C:\\Program Files (x86)\\Steam\\steamapps\\downloading",
    "verification": "<p>Restart Steam and verify that the download or update resumes and completes past the previous failing percentage without throwing <code>Disk Write Error</code>.</p>",
    "date": "2026-12-02",
    "id": 1796239372
});