window.onPostDataLoaded({
    "title": "Fix Windows Second Monitor Not Detected HDMI or DP",
    "slug": "fix-windows-second-monitor-not-detected",
    "language": "Windows",
    "code": "DISPLAY_NOT_DETECTED",
    "tags": [
        "Windows",
        "Hardware",
        "Error Fix"
    ],
    "analysis": "<p>Windows fails to recognize an external monitor plugged into HDMI, DisplayPort, or USB-C DisplayPort Alt Mode. The display remains in standby or displays a <code>No Signal</code> warning, while Windows Display Settings shows only a single active display and reports <code>Didn't detect another display</code> when manually scanning.</p>",
    "root_cause": "The Windows Display Driver Model (WDDM) communication layer froze, display detection cache in the registry became corrupted, or the GPU output port failed to negotiate the initial hot-plug detection (HPD) handshake signal.",
    "bad_code": "Settings > System > Display > Multiple displays\n\"Didn't detect another display\"\nMonitor Status: \"No Signal / Entering Power Saving Mode\"",
    "solution_desc": "<p>First, issue the direct graphics pipeline restart hotkey. If the display is still not acquired, force a driver detection poll via Device Manager or re-enable the display adapter to renegotiate EDID handshakes.</p>",
    "good_code": "# Step 1: Force restart graphics driver subsystem\nPress: Win + Ctrl + Shift + B (screen flickers and beeps)\n\n# Step 2: Rescan hardware in elevated PowerShell\npnpunattend.exe\n\n# Step 3: Clear persistent display topology cache via Registry\n# Run CMD as Admin:\nreg delete \"HKLM\\SYSTEM\\CurrentControlSet\\Control\\GraphicsDrivers\\Configuration\" /f\nreg delete \"HKLM\\SYSTEM\\CurrentControlSet\\Control\\GraphicsDrivers\\Connectivity\" /f\nshutdown /r /t 0",
    "verification": "<p>Press <code>Win + P</code>, select <code>Extend</code>, and verify both displays appear under <code>Settings &gt; System &gt; Display</code> with active resolution options.</p>",
    "date": "2026-12-27",
    "id": 1798342483,
    "type": "error"
});