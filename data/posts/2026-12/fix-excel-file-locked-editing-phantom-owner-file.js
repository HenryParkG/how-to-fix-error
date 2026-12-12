window.onPostDataLoaded({
    "title": "Fix Excel File Locked for Editing by Another User",
    "slug": "fix-excel-file-locked-editing-phantom-owner-file",
    "language": "Office",
    "code": "FILE_LOCKED",
    "tags": [
        "Office",
        "Windows",
        "PowerShell",
        "Error Fix"
    ],
    "analysis": "<p>When opening an Excel spreadsheet from a local drive, network share, or OneDrive folder, Excel displays an alert stating the file is locked for editing by another user (often naming yourself or a coworker who has closed the document). This issue commonly occurs after an unexpected Excel crash, a dropped network share session, or an unclosed background process that failed to release the document lease.</p>",
    "root_cause": "Excel generates a hidden lock file prefixed with <code>~$</code> (for example, <code>~$Budget.xlsx</code>) inside the same folder whenever a file is opened. If Excel terminates abnormally, the SMB session hangs, or sync tools keep file descriptors open, this phantom <code>~$</code> file persists on disk, causing Excel to treat subsequent openings as conflicting multi-user sessions.",
    "bad_code": "File In Use: 'Financial_Model.xlsx' is locked for editing by 'John Doe'.\nOpen 'Read-Only' or click 'Notify' to open read-only and receive notification when the document is no longer in use.",
    "solution_desc": "Close all active Excel instances to ensure no background threads hold the file handle. Enable viewing hidden and protected operating system files in File Explorer, or run a PowerShell command to remove orphaned <code>~$*</code> owner lock files. If the file is on a Windows Server SMB share, release the active handle via <code>Computer Management</code> under <code>Open Files</code>.",
    "good_code": "# 1. Terminate orphaned background Excel processes\nStop-Process -Name \"EXCEL\" -Force -ErrorAction SilentlyContinue\n\n# 2. Recursively find and remove phantom lock files in target directory\nGet-ChildItem -Path \"C:\\SharedDocs\" -Filter \"~$*.xlsx\" -Hidden -Force | Remove-Item -Force\n\n# 3. For Server SMB shares (run as Admin on file server):\n# Get-SmbOpenFile | Where-Object {$_.Path -like \"*Financial_Model.xlsx*\"} | Close-SmbOpenFile -Force",
    "verification": "Reopen the target Excel file in normal mode. Verify that the workbook opens directly with read/write access without prompting the <code>File In Use</code> dialog.",
    "date": "2026-12-12",
    "id": 1797080435,
    "type": "error"
});