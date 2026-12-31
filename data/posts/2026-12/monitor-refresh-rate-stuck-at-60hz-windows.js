window.onPostDataLoaded({
    "index": 1,
    "type": "error",
    "title": "Fix Monitor Refresh Rate Stuck at 60Hz on Windows",
    "slug": "monitor-refresh-rate-stuck-at-60hz-windows",
    "language": "Windows",
    "code": "REFRESH_RATE_LOCKED",
    "tags": [
        "Windows",
        "Hardware",
        "Error Fix"
    ],
    "analysis": "<p>Many users with high-refresh-rate displays (144Hz, 240Hz, or higher) discover that Windows defaults their screen to 60Hz. This often leads to motion stuttering and underutilized hardware during gaming or day-to-day multitasking workflows.</p>",
    "root_cause": "Windows frequently defaults to generic display drivers, or incorrect cable standards (such as using an older HDMI cable instead of DisplayPort or high-speed HDMI 2.1) are restricting the required video bandwidth.",
    "bad_code": "Display settings showing only 59Hz and 60Hz options for a high-performance 144Hz/240Hz gaming monitor.",
    "solution_desc": "Navigate to advanced display properties in Windows settings to manually select your monitor's maximum advertised refresh rate. Ensure you are using a certified DisplayPort or HDMI 2.1 cable, and update your dedicated GPU graphics drivers (NVIDIA, AMD, or Intel).",
    "good_code": "1. Open Windows Settings > System > Display > Advanced display.\n2. Locate 'Choose a refresh rate'.\n3. Select 144Hz, 240Hz, or higher from the dropdown menu.\n4. If missing, open NVIDIA Control Panel / AMD Software and create a custom resolution.",
    "verification": "Confirm the updated refresh rate is active by navigating back to <code>Advanced display settings</code> or checking the live refresh rate readout built into your physical monitor's OSD (On-Screen Display) hardware menu.",
    "date": "2026-12-31",
    "id": 1798691135
});