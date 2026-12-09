window.onPostDataLoaded({
    "title": "Fix Windows Update Error 0x800f081f or 0x80240034",
    "slug": "fix-windows-update-error-0x800f081f-0x80240034",
    "language": "Windows",
    "code": "0x800F081F",
    "tags": [
        "Windows",
        "PowerShell",
        "CMD",
        "Error Fix"
    ],
    "analysis": "<p>Cumulative updates fail during download or installation with error codes <code>0x800f081f</code> (CBS_E_SOURCE_NOT_FOUND) or <code>0x80240034</code> (WU_E_DOWNLOAD_FAILED). The update progress often stalls at 20% or 100% and then automatically rolls back, indicating missing dependency payloads or component corruption.</p>",
    "root_cause": "The Windows Component Store (<code>WinSxS</code>) contains missing or corrupted manifest files, or the local update cache directory (<code>SoftwareDistribution</code>) contains partially downloaded and damaged cabinet (.cab) files.",
    "bad_code": "There were some problems installing updates, but we'll try again later.\nError 0x800f081f / 0x80240034 - Updates failed to install.",
    "solution_desc": "Open an elevated Command Prompt. Stop Windows Update background services, clean the corrupted download cache, repair the component store using <code>DISM</code> and <code>SFC</code>, and restart the update pipeline.",
    "good_code": "net stop wuauserv\nnet stop cryptSvc\nnet stop bits\nnet stop msiserver\nren C:\\Windows\\SoftwareDistribution SoftwareDistribution.old\nren C:\\Windows\\System32\\catroot2 catroot2.old\nnet start wuauserv\nnet start cryptSvc\nnet start bits\nnet start msiserver\nDISM.exe /Online /Cleanup-image /Restorehealth\nsfc /scannow",
    "verification": "Navigate to <code>Settings > Windows Update</code> and click <code>Check for updates</code>. Alternatively, run <code>Get-WindowsUpdateLog</code> in PowerShell to confirm package staging completes without CBS errors.",
    "date": "2026-12-09",
    "id": 1796860037,
    "type": "error"
});