window.onPostDataLoaded({
    "title": "Fix Chrome STATUS_ACCESS_VIOLATION & Out of Memory Crashes",
    "slug": "fix-chrome-status-access-violation-out-of-memory",
    "language": "Browser",
    "code": "STATUS_ACCESS_VIOLATION",
    "tags": [
        "Browser",
        "Windows",
        "Error Fix"
    ],
    "analysis": "<p>Google Chrome tabs crash abruptly, displaying either <code>STATUS_ACCESS_VIOLATION</code> or <code>Aw, Snap! Out of Memory</code>. This prevents pages from loading properly and frequently kills media streams or heavy web applications.</p>",
    "root_cause": "The Chrome renderer process attempts to read or write to protected/unallocated memory addresses, triggered by RAM instability, insufficient pagefile allocation, rogue extensions, or hardware acceleration conflicts with graphics drivers.",
    "bad_code": "Aw, Snap!\nSomething went wrong while displaying this webpage.\nError code: STATUS_ACCESS_VIOLATION\n# or\nError code: Out of Memory",
    "solution_desc": "Disable browser hardware acceleration, increase Windows virtual memory (pagefile), and launch Chrome in incognito mode to isolate faulty extensions before resetting the browser profile.",
    "good_code": "# 1. Disable Chrome Hardware Acceleration via UI:\n# Settings -> System -> Toggle off \"Use graphics acceleration when available\"\n\n# 2. Test Chrome without extensions via CLI:\nchrome.exe --disable-extensions --incognito\n\n# 3. Increase Windows Pagefile (PowerShell as Admin):\nSet-CimInstance -Query \"Select * from Win32_PageFileSetting\" -Property @{InitialSize = 8192; MaximumSize = 16384}\n\n# 4. Clear browser renderer cache directory:\nrmdir /s /q \"%LOCALAPPDATA%\\Google\\Chrome\\User Data\\Default\\Cache\"",
    "verification": "Navigate to <code>chrome://crashes</code> to confirm no recent crash entries exist. Open multiple memory-intensive tabs and inspect memory usage under <code>Shift + Esc</code> (Chrome Task Manager) to ensure stable operation.",
    "date": "2026-12-21",
    "id": 1797822800,
    "type": "error"
});