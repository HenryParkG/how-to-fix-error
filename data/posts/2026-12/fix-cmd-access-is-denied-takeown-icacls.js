window.onPostDataLoaded({
    "title": "Fix CMD \"Access is denied\" Using takeown and icacls",
    "slug": "fix-cmd-access-is-denied-takeown-icacls",
    "language": "CMD",
    "code": "ACCESS_DENIED",
    "tags": [
        "CMD",
        "Windows",
        "PowerShell",
        "Error Fix"
    ],
    "analysis": "<p>When attempting to execute, modify, move, or delete files or directories in Command Prompt, the console returns <code>Access is denied</code>. This occurs even when running commands as an administrator if the underlying NTFS permissions do not grant the current security principal explicit write or ownership rights.</p>",
    "root_cause": "The file or directory has restrictive NTFS Access Control Lists (ACLs) or is owned by <code>TrustedInstaller</code> or <code>SYSTEM</code>, preventing administrative write operations until ownership is taken and full control permissions are granted.",
    "bad_code": "C:\\Windows\\System32> del C:\\LockedFolder\\app_data.bin\nAccess is denied.",
    "solution_desc": "Launch Command Prompt as Administrator. Use <code>takeown</code> to transfer resource ownership to the administrators group, then use <code>icacls</code> to grant full control permissions.",
    "good_code": ":: 1. Take ownership of the target file or directory\ntakeown /f \"C:\\LockedFolder\\app_data.bin\" /r /d y\n\n:: 2. Grant Full Control (F) permissions to Administrators\nicacls \"C:\\LockedFolder\\app_data.bin\" /grant administrators:F /t\n\n:: 3. Retry the operation\ndel \"C:\\LockedFolder\\app_data.bin\"",
    "verification": "Run <code>icacls \"C:\\LockedFolder\\app_data.bin\"</code> in CMD and verify that <code>BUILTIN\\Administrators:(F)</code> is present in the output access list.",
    "date": "2026-12-09",
    "id": 1796860038,
    "type": "error"
});