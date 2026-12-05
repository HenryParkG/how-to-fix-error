window.onPostDataLoaded({
    "title": "Fix Windows Update Errors 0x80070005 and 0x80070002",
    "slug": "fix-windows-update-error-0x80070005-0x80070002",
    "language": "Windows",
    "code": "0x80070005",
    "tags": [
        "Windows",
        "PowerShell",
        "CMD",
        "Error Fix"
    ],
    "analysis": "<p>Windows Update halts during download or installation with error codes <code>0x80070005</code> (Access Denied) or <code>0x80070002</code> (The system cannot find the file specified). This problem typically arises when temporary download manifests become corrupted, background service tokens fail, or file access permissions in the update cache directory are disrupted.</p>",
    "root_cause": "Corrupted update staging files or locked metadata databases inside <code>C:\\Windows\\SoftwareDistribution</code> and <code>C:\\Windows\\System32\\catroot2</code> prevent the Windows Update Agent from indexing or applying packages.",
    "bad_code": "There were some problems installing updates, but we'll try again later. (0x80070005) or (0x80070002)",
    "solution_desc": "Stop the core Windows Update and Background Intelligent Transfer services, rename the corrupted cache directories to create clean fallbacks, and restart the services.",
    "good_code": "net stop wuauserv\nnet stop cryptSvc\nnet stop bits\nnet stop msiserver\nren C:\\Windows\\SoftwareDistribution SoftwareDistribution.old\nren C:\\Windows\\System32\\catroot2 catroot2.old\nnet start wuauserv\nnet start cryptSvc\nnet start bits\nnet start msiserver",
    "verification": "Navigate to <code>Settings > Windows Update</code>, select <code>Check for updates</code>, and verify that packages download and install without triggering <code>0x80070005</code> or <code>0x80070002</code>.",
    "date": "2026-12-05",
    "id": 1796447773,
    "type": "error"
});