window.onPostDataLoaded({
    "title": "Fix NVIDIA Display Settings Are Not Available or Missing",
    "slug": "fix-nvidia-display-settings-not-available",
    "language": "Windows",
    "code": "NV_DISPLAY_UNAVAILABLE",
    "tags": [
        "Windows",
        "Hardware",
        "Gaming",
        "Error Fix"
    ],
    "analysis": "<p>Right-clicking the Windows desktop or opening the NVIDIA Control Panel fails with the error: <code>NVIDIA Display settings are not available. You are not currently using a display attached to an NVIDIA GPU.</code> In other cases, the control panel icon disappears from the system tray and context menu entirely.</p>",
    "root_cause": "The monitor video cable (HDMI/DisplayPort) is physically connected to the motherboard's integrated graphics output instead of the dedicated NVIDIA GPU port, or the <code>NVDisplay.ContainerLocalSystem</code> background service has stopped or crashed.",
    "bad_code": "Error: \"NVIDIA Display settings are not available. You are not currently using a display attached to an NVIDIA GPU.\"",
    "solution_desc": "<p>Resolve the connection routing and restart the NVIDIA display container service:</p><ol><li>Inspect the rear of your PC: Ensure the monitor cable is plugged into the horizontal ports on the dedicated GPU, not the vertical ports on the motherboard.</li><li>Open <code>services.msc</code> via <code>Win + R</code>.</li><li>Locate <code>NVIDIA Display Container LS</code>, right-click it, and select <code>Restart</code>. Ensure Startup type is set to <code>Automatic</code>.</li><li>If the service fails to start or the app is missing, reinstall the clean NVIDIA DCH drivers or reset the NVIDIA app package via PowerShell.</li></ol>",
    "good_code": "# Run PowerShell as Administrator to restart NVIDIA services and verify GPU detection\nGet-Service -Name \"NVDisplay.ContainerLocalSystem\" | Restart-Service -Force\n\n# Verify NVIDIA GPU is detected by the OS\nGet-PnpDevice -Class \"Display\" | Select-Object FriendlyName, Status\n\n# Test driver CLI utility\nnvidia-smi",
    "verification": "Right-click the desktop and click <code>NVIDIA Control Panel</code>. It should launch immediately and display 3D Settings, Display, and Video menus without warning dialogues.",
    "date": "2027-01-02",
    "id": 1798862777,
    "type": "error"
});