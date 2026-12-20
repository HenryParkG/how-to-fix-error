window.onPostDataLoaded({
    "title": "Fix Mac Spotlight mds_stores High CPU and Battery Drain",
    "slug": "fix-mac-spotlight-mds-stores-high-cpu",
    "language": "macOS",
    "code": "MDS_STORES_HIGH_CPU",
    "tags": [
        "macOS",
        "Hardware",
        "Error Fix"
    ],
    "analysis": "<p>On macOS, fans run at maximum speed and battery life drops rapidly. Launching Activity Monitor reveals that background processes named <code>mds</code> and <code>mds_stores</code> (Spotlight Metadata Services) are consuming 100% to 300% of CPU capacity continuously for hours or days without completing.</p>",
    "root_cause": "A corrupted Spotlight index database or a perpetual indexing loop caused by rapidly changing directories (such as massive <code>node_modules</code>, continuous git clones, build caches, or mounted virtual disks).",
    "bad_code": "Activity Monitor Output:\nPID    Process Name   % CPU    CPU Time   User\n382    mds_stores     148.2    4:12:30    _spotlight\n112    mds             82.4    2:04:15    root",
    "solution_desc": "<p>1. Open <code>System Settings > Siri & Spotlight > Spotlight Privacy</code> and add heavy local development folders or build directories to exclude them from indexing.</p><p>2. Open Terminal and flush the existing corrupted Spotlight database using <code>mdutil</code>.</p><p>3. Re-enable Spotlight and let it construct a clean index without indexing build caches.</p>",
    "good_code": "# Turn off indexing and erase the existing Spotlight store for the root volume\nsudo mdutil -a -i off\nsudo rm -rf /.Spotlight-V100\n\n# Exclude massive local project folders (e.g., dev workspace)\ntouch ~/Developer/.metadata_never_index\n\n# Re-enable indexing cleanly\nsudo mdutil -a -i on\nsudo mdutil -E /",
    "verification": "Run <code>sudo mdutil -s /</code> in Terminal to monitor the rebuild state. Once indexing finishes, verify in <code>Activity Monitor</code> that <code>mds_stores</code> CPU usage drops below 2% during idle operations.",
    "date": "2026-12-20",
    "id": 1797779092,
    "type": "error"
});