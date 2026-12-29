window.onPostDataLoaded({
    "title": "Fix Zoom Quit Unexpectedly and Blocked Mic or Camera",
    "slug": "fix-zoom-quit-unexpectedly-blocked-camera-mic",
    "language": "macOS",
    "code": "ZOOM_CRASH_OR_PERM",
    "tags": [
        "macOS",
        "Windows",
        "Error Fix"
    ],
    "analysis": "<p>Zoom crashes immediately upon launch with a \"Zoom quit unexpectedly\" dialog or fails to access audio/video streams with camera and microphone blocked errors. This typically happens after operating system updates where system permission databases become corrupted or conflicting virtual audio/video drivers panic Zoom's media engine.</p>",
    "root_cause": "Corrupted TCC (Transparency, Consent, and Control) security framework entries, stale audio/video HAL plugins in <code>/Library/CoreMediaIO/Plug-Ins/DAL/</code>, or damaged preferences in <code>~/Library/Preferences/us.zoom.config.plist</code>.",
    "bad_code": "Zoom quit unexpectedly.\nZoom cannot detect your camera or microphone. Please check system permissions.",
    "solution_desc": "Reset media access permissions via terminal using <code>tccutil</code>, remove stale virtual camera drivers, and clear corrupted Zoom local cache files.",
    "good_code": "tccutil reset Camera us.zoom.xos\ntccutil reset Microphone us.zoom.xos\nrm -rf ~/Library/Application\\ Support/zoom.us\nrm -rf ~/Library/Caches/us.zoom.xos\nsudo rm -rf /Library/CoreMediaIO/Plug-Ins/DAL/*",
    "verification": "Relaunch Zoom, join a test meeting, and verify that macOS prompts for camera and microphone access. Confirm that video feed and audio meters function under <code>Settings > Audio</code> and <code>Settings > Video</code>.",
    "date": "2026-12-29",
    "id": 1798553714,
    "type": "error"
});