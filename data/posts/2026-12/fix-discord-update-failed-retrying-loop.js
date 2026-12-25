window.onPostDataLoaded({
    "title": "Fix Discord Stuck on Update Failed Retrying Loop",
    "slug": "fix-discord-update-failed-retrying-loop",
    "language": "Windows",
    "code": "UPDATE_FAILED",
    "tags": [
        "Windows",
        "Gaming",
        "Network",
        "Error Fix"
    ],
    "analysis": "<p>On Windows startup, Discord can become trapped in an infinite loop displaying <code>Update Failed - Retrying in X sec...</code>. The bootstrapper continuously attempts to contact Discord CDN servers or install cached update packages, but fails to complete initialization.</p><p>This happens when a previously interrupted download corrupts the staging files in <code>%LocalAppData%\\Discord</code> or when an anti-malware filter or locked process prevents <code>Update.exe</code> from swapping out binary packages.</p>",
    "root_cause": "Corrupted update manifests or cached packages inside <code>%LocalAppData%\\Discord\\packages</code>, or file locks held by orphaned background <code>Discord.exe</code> processes on <code>Update.exe</code>.",
    "bad_code": "Update Failed. Retrying in 15 sec... (1/10)",
    "solution_desc": "Terminate all hanging Discord instances via taskkill, clear the staging and cache directories in <code>AppData</code>, temporarily rename the update executable to bypass corrupted update cycles, and relaunch Discord.",
    "good_code": ":: Open Command Prompt (CMD) as Administrator and run:\ntaskkill /F /IM Discord.exe /T\ntaskkill /F /IM Update.exe /T\n\n:: Clear updater cache and corrupt package bundles\nrmdir /S /Q \"%LocalAppData%\\Discord\\packages\"\nrmdir /S /Q \"%AppData%\\discord\\Cache\"\nrmdir /S /Q \"%AppData%\\discord\\Code Cache\"\n\n:: If the error persists, rename the updater executable:\ncd /d \"%LocalAppData%\\Discord\"\nren Update.exe Update.old.exe",
    "verification": "Relaunch Discord from the desktop shortcut or Start Menu. Discord should skip the corrupted update queue, download fresh package binaries, and proceed straight to the login screen.",
    "date": "2026-12-25",
    "id": 1798203134,
    "type": "error"
});