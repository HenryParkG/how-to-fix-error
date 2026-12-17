window.onPostDataLoaded({
    "title": "Fix macOS System Data Storage Ballooning and Snapshots",
    "slug": "fix-macos-system-data-storage-ballooning-tm-snapshots",
    "language": "macOS",
    "code": "SYSTEM_DATA_FULL",
    "tags": [
        "macOS",
        "CMD",
        "Error Fix"
    ],
    "analysis": "<p>macOS System Settings reports excessive disk consumption under the <code>System Data</code> category, often consuming 100 GB or more of drive capacity. This growth is predominantly driven by uncommitted local APFS Time Machine snapshots and unpurged caches in <code>~/Library/Caches</code>.</p>",
    "root_cause": "APFS retains hidden local read-only differential snapshots (<code>com.apple.TimeMachine.xxx</code>) when Time Machine backup targets are detached, leaving storage marked as purgeable rather than free until manually pruned via <code>tmutil</code>.",
    "bad_code": "Your disk is almost full. Save space by optimizing storage.\nSystem Data: 182.4 GB / 256 GB used",
    "solution_desc": "<p>1. List active APFS local snapshots using <code>tmutil listlocalsnapshots /</code>.<br>2. Iterate through and delete each snapshot date stamp using <code>tmutil deletelocalsnapshots</code>.<br>3. Purge developer derived data and user application cache directories.</p>",
    "good_code": "# 1. List and prune all local Time Machine snapshots\nfor snapshot in $(tmutil listlocalsnapshots / | grep -o '20[0-9-]*'); do\n  sudo tmutil deletelocalsnapshots \"$snapshot\"\ndone\n\n# 2. Force APFS to thin remaining purgeable storage (10 GB target)\nsudo tmutil thinlocalsnapshots / 10000000000 4\n\n# 3. Clean user caches and Xcode derived data\nrm -rf ~/Library/Caches/*\nrm -rf ~/Library/Developer/Xcode/DerivedData/*",
    "verification": "<p>Run <code>df -h /</code> in Terminal or open <code>System Settings > General > Storage</code> to verify that <code>System Data</code> has normalized to baseline levels (typically 15 GB to 30 GB).</p>",
    "date": "2026-12-17",
    "id": 1797479761,
    "type": "error"
});