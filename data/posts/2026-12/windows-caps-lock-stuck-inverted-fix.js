window.onPostDataLoaded({
    "title": "Fix Windows Caps Lock Stuck or Inverted",
    "slug": "windows-caps-lock-stuck-inverted-fix",
    "language": "Windows",
    "code": "CAPS_LOCK_INVERTED",
    "tags": [
        "Windows",
        "Hardware",
        "Error Fix"
    ],
    "analysis": "<p>The Caps Lock key types lowercase letters when the light is on, or typing results in the exact opposite casing of what the keyboard indicator light displays, causing persistent typing errors.</p>",
    "root_cause": "Language input switcher hotkeys, third-party keyboard remappers, or corrupted hardware registry mappings can cause the Caps Lock state to become unsynchronized with the operating system language profile.",
    "bad_code": "cAPSLOCK IS INVERTED COMPARED TO THE LED INDICATOR LIGHT.",
    "solution_desc": "Open <code>PowerShell</code> as administrator and inspect your layout bindings, or use the Advanced Keyboard Settings in Windows to change the language switch key from Caps Lock to <code>Ctrl + Shift</code>. Alternatively, toggle the Caps Lock key once while holding down the <code>Shift</code> key.",
    "good_code": "Set-WinLanguageBarOption -UseLegacyLanguageBar",
    "verification": "Type inside Notepad and confirm that the case matches the hardware LED indicator light status consistently.",
    "date": "2026-12-09",
    "id": 1796806978,
    "type": "error"
});