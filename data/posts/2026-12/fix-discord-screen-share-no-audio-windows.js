window.onPostDataLoaded({
    "title": "Fix Discord Screen Share Audio Not Working on Windows 10/11",
    "slug": "fix-discord-screen-share-no-audio-windows",
    "language": "Gaming",
    "code": "AUDIO_STREAM_SILENT",
    "tags": [
        "Gaming",
        "Windows",
        "Error Fix"
    ],
    "analysis": "<p>Streaming a game, browser, or media player via Discord screen share transmits video smoothly while viewers hear complete silence. This happens because Discord fails to hook into the source application's direct audio endpoint or lacks capture privileges under modern Windows Core Audio APIs.</p>",
    "root_cause": "Discord cannot hook the audio pipeline when sharing an entire display via <code>Screens</code> rather than a specific application window, when target processes run elevated as Administrator, or when Discord's audio capture driver encounters conflicts with the active Windows sound subsystem.",
    "bad_code": "Screen share video active, but viewers report zero application audio or game sound.",
    "solution_desc": "Apply these fixes: 1) Share the target <code>Application Window</code> rather than the entire <code>Screen</code> option, which cannot capture independent audio streams. 2) Run Discord as Administrator to grant audio hook permissions over elevated games. 3) Reset Discord's audio subsystem to <code>Standard</code> and enable the experimental capture driver in Voice & Video settings.",
    "good_code": "1. Screen Share Setup: Select 'Applications' tab > choose target window (avoid 'Screens' tab)\n2. Run Discord as Admin: Right-click Discord shortcut > Properties > Compatibility > 'Run this program as an administrator'\n3. Discord Settings > Voice & Video > Audio Subsystem: select 'Standard'\n4. Discord Settings > Voice & Video > Screen Share: Toggle 'Use an experimental method to capture audio from applications' to ON",
    "verification": "Stream a browser playing sound or a game to a voice channel. Ask participants to confirm audio reception, or monitor the green voice transmission border around your avatar in the voice room.",
    "date": "2026-12-18",
    "id": 1797563833,
    "type": "error"
});