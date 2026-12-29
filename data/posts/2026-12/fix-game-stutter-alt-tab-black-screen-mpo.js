window.onPostDataLoaded({
    "index": 1,
    "type": "error",
    "title": "Fix Game Stutter and Alt-Tab Black Screen Delay in Windows",
    "slug": "fix-game-stutter-alt-tab-black-screen-mpo",
    "language": "Gaming",
    "code": "MPO_DISPLAY_STUTTER",
    "tags": [
        "Gaming",
        "Windows",
        "Hardware",
        "Error Fix"
    ],
    "analysis": "<p>PC games experience momentary freezing, frame pacing stutter, or a multi-second black screen delay when pressing <code>Alt + Tab</code> to switch tasks. This happens when modern display compositing systems conflict with exclusive fullscreen modes and multi-plane hardware overlays handled by the GPU driver and Windows DWM (Desktop Window Manager).</p>",
    "root_cause": "Windows <b>Multi-Plane Overlay (MPO)</b> driver regressions trigger display buffer synchronization stalls on NVIDIA and AMD graphics cards, and legacy <b>Fullscreen Exclusive (FSE)</b> mode forces display mode switching delays when swapping focus with the Windows desktop.",
    "bad_code": "Symptom: 2-5 second black screen on Alt+Tab switching, micro-stutters during high refresh rate gameplay with DWM composition errors in Event Viewer.",
    "solution_desc": "<p>Resolve the display buffer delays by disabling Multi-Plane Overlay (MPO) via the Windows Registry and switching your game to borderless windowed mode or disabling Windows Fullscreen Optimizations on the game executable.</p><ol><li>Open Registry Editor by pressing <code>Win + R</code>, typing <code>regedit</code>, and navigating to <code>HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Windows\\Dwm</code>.</li><li>Create a <code>DWORD (32-bit) Value</code> named <code>OverlayTestMode</code> and set its value to <code>5</code> to disable MPO.</li><li>Reboot your computer to apply the MPO change.</li><li>Locate the target game's <code>.exe</code> file, right-click and select <b>Properties &gt; Compatibility</b>, and check <b>Disable fullscreen optimizations</b>.</li><li>In the game's in-game display settings, set display mode to <b>Borderless Windowed</b> instead of <b>Exclusive Fullscreen</b>.</li></ol>",
    "good_code": "Windows Registry Editor Version 5.00\n\n[HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Windows\\Dwm]\n\"OverlayTestMode\"=dword:00000005",
    "verification": "Reboot Windows, launch the target game, and press <code>Alt + Tab</code> repeatedly. The desktop switch should happen instantaneously without a black screen pause or display signal drop, and frame-time monitoring tools (such as RTSS or CapFrameX) should show consistent 1% low frame rates.",
    "date": "2026-12-29",
    "id": 1798521622
});