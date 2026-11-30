window.onPostDataLoaded({
    "title": "Fix: Microphone Not Picking Up Voice or Muted in Windows Apps",
    "slug": "windows-microphone-not-working-fix",
    "language": "Windows",
    "code": "Microphone Muted",
    "tags": [
        "Windows",
        "Hardware",
        "Gaming",
        "Network",
        "Error Fix"
    ],
    "analysis": "<p>This issue typically manifests as your microphone appearing connected and recognized by Windows, but no sound is picked up, or it's reported as muted in applications like Discord, Zoom, or even the built-in Sound Recorder. This can be frustrating, as basic troubleshooting often doesn't resolve it. The problem usually stems from incorrect privacy settings, application-specific permissions, outdated drivers, or system-wide sound configuration conflicts.</p>",
    "root_cause": "The primary causes are often related to Windows privacy settings restricting microphone access for apps, incorrect input device selection, driver issues, or an application's internal mute setting overriding system settings. Less common causes include hardware failure or a physically muted microphone.",
    "bad_code": "Microphone shows connected in Windows Sound Settings but no input is registered, or other users report you are muted in applications.",
    "solution_desc": "<ol><li><h3>Check Physical Mute & Connections:</h3><p>Ensure your microphone isn't physically muted (some headsets have a mute button/switch). Check all cable connections are secure and in the correct port.</p></li><li><h3>Windows Sound Settings (Input Device):</h3><p>Right-click the speaker icon in the taskbar and select <code>Sound Settings</code>. Under the 'Input' section, ensure the correct microphone is selected as your 'Input device'. Speak into the microphone and check the 'Input volume' bar to see if it reacts.</p></li><li><h3>Windows Privacy Settings for Microphone:</h3><p>Go to <code>Settings &gt; Privacy &amp; security &gt; Microphone</code>.<ul><li>Toggle <code>Microphone access</code> to <code>On</code>.</li><li>Toggle <code>Let apps access your microphone</code> to <code>On</code>.</li><li>Scroll down to 'Let desktop apps access your microphone' and ensure it's <code>On</code>.</li></ul></p></li><li><h3>Application-Specific Microphone Permissions:</h3><p>Some applications have their own internal microphone settings. Open the affected application (e.g., Discord, Zoom) and navigate to its Audio or Voice settings. Ensure the correct microphone is selected and that it's not muted within the app itself.</p></li><li><h3>Update or Reinstall Microphone Drivers:</h3><p>Press <code>Win + X</code> and select <code>Device Manager</code>. Expand 'Audio inputs and outputs'. Right-click your microphone device and select <code>Update driver</code>. If that doesn't work, select <code>Uninstall device</code>, then restart your computer. Windows will usually reinstall the driver automatically. Alternatively, visit your motherboard or headset manufacturer's website for the latest drivers.</p></li><li><h3>Run the Audio Troubleshooter:</h3><p>Go to <code>Settings &gt; System &gt; Troubleshoot &gt; Other troubleshooters</code>. Run the <code>Recording Audio</code> troubleshooter and follow its recommendations.</p></li></ol>",
    "good_code": "1. Settings -> System -> Sound -> Input (select correct device & check volume)\n2. Settings -> Privacy & security -> Microphone (ensure access is ON for system and apps)\n3. Device Manager -> Audio inputs and outputs (Update or Reinstall Driver)",
    "verification": "After applying the fixes, open the Windows Sound Settings again and check the 'Input volume' bar while speaking into your microphone. It should react. Then, open an application like Voice Recorder or Discord and verify that your voice is being picked up correctly.",
    "date": "2026-11-30",
    "id": 1796061536,
    "type": "error"
});