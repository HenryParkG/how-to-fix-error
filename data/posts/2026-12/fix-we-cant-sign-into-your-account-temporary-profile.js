window.onPostDataLoaded({
    "title": "Fix \"We can't sign into your account\" Windows Error",
    "slug": "fix-we-cant-sign-into-your-account-temporary-profile",
    "language": "Windows",
    "code": "TEMP_PROFILE",
    "tags": [
        "Windows",
        "PowerShell",
        "Error Fix"
    ],
    "analysis": "<p>When signing into Windows, the desktop appears blank and displays the notification: \"We can't sign into your account. This problem can often be fixed by signing out of your account and then signing back in.\" Any files saved or settings modified during the session disappear upon restart because Windows mounted a temporary profile at <code>C:\\Users\\TEMP</code>.</p>",
    "root_cause": "The Windows User Profile Service (<code>ProfSvc</code>) failed to read the profile hive file <code>NTUSER.DAT</code> due to file system locks, disk errors, or an ungraceful shutdown. Windows generated a fallback entry and marked the primary Security Identifier (SID) in <code>HKLM\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\ProfileList</code> with a <code>.bak</code> suffix.",
    "bad_code": "We can't sign into your account. This problem can often be fixed by signing out of your account and then signing back in.",
    "solution_desc": "Open Registry Editor (<code>regedit.exe</code>) as Administrator. Navigate to <code>HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Windows NT\\CurrentVersion\\ProfileList</code>. Find your user SID folder that ends with <code>.bak</code> and check if a duplicate folder exists without <code>.bak</code>. If present, rename the duplicate to <code>.old</code>. Remove <code>.bak</code> from your primary SID folder. Verify <code>ProfileImagePath</code> points to your user folder (e.g., <code>C:\\Users\\Username</code>). Double-click <code>State</code> and set it to <code>0</code>, then set <code>RefCount</code> to <code>0</code>.",
    "good_code": "# Quick diagnostic check in PowerShell (Run as Administrator)\nGet-CimInstance Win32_UserProfile | Select-Object LocalPath, SID, Loaded, Special | Format-Table\n\n# Restart the machine after registry correction\nRestart-Computer -Force",
    "verification": "Reboot the PC and sign in. Run <code>$env:USERPROFILE</code> in PowerShell to verify the active profile path resolves to <code>C:\\Users\\<Username></code> rather than <code>TEMP</code>.",
    "date": "2026-12-24",
    "id": 1798085791,
    "type": "error"
});