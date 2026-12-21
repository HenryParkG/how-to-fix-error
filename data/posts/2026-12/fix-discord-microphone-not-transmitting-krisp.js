window.onPostDataLoaded({
    "index": 1,
    "type": "error",
    "title": "Fix Discord Microphone Not Transmitting or Cutting Out",
    "slug": "fix-discord-microphone-not-transmitting-krisp",
    "language": "Gaming",
    "code": "MIC_CUTTING_OUT",
    "tags": [
        "Windows",
        "Gaming",
        "Hardware",
        "Error Fix"
    ],
    "analysis": "<p>If your Discord microphone cuts out mid-sentence, fails to transmit entirely, or sounds muffled, it is often caused by aggressive automatic input sensitivity detection or conflicts with Discord's noise suppression algorithm, Krisp.</p>",
    "root_cause": "Discord's automatic input sensitivity slider incorrectly identifies your voice as background noise and gates the audio signal, or audio driver sample rates conflict with the Krisp noise cancellation processor.",
    "bad_code": "Microphone output drops during quiet speech or fails to register voice activation levels.",
    "solution_desc": "<p>Apply the following configuration updates in Discord: 1. Go to <code>User Settings</code> -> <code>Voice & Video</code>. 2. Scroll down to <code>Input Sensitivity</code> and toggle off <code>Determine input sensitivity automatically</code>. 3. Manually adjust the threshold slider so the green bar lights up when you speak quietly without gating. 4. Under <code>Advanced</code>, disable <code>Krisp</code> noise suppression or switch the audio subsystem from <code>Experimental</code> to <code>Standard</code>.</p>",
    "good_code": "Settings Path: User Settings > Voice & Video > Input Sensitivity\nAction: Disable 'Determine input sensitivity automatically' and set manual slider threshold to -45dB.",
    "verification": "<p>Test your audio using the <code>Let's Check</code> button under Voice & Video settings. Your voice should playback clearly without clipping or cutting out during soft spoken words.</p>",
    "date": "2026-12-21",
    "id": 1797861022
});