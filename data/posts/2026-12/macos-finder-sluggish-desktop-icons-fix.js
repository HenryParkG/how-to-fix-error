window.onPostDataLoaded({
    "index": 1,
    "type": "error",
    "title": "macOS Finder Sluggish or Desktop Icons Missing (killall Finder)",
    "slug": "macos-finder-sluggish-desktop-icons-fix",
    "language": "macOS",
    "code": "FINDER_FREEZE",
    "tags": [
        "macOS",
        "Error Fix"
    ],
    "analysis": "<p>Sometimes the macOS graphical shell encounters a memory leak, heavy caching conflict, or unresponsive background process, leading to a sluggish Finder, a spinning beach ball when clicking folders, or complete disappearance of all desktop icons.</p><p>Rather than rebooting your entire Mac, you can force the Finder application process to safely terminate and automatically relaunch itself.</p>",
    "root_cause": "The Finder process (<code>com.apple.finder</code>) has encountered a thread lock, corrupted cache state, or desktop rendering timeout.",
    "bad_code": "Finder is unresponsive, desktop icons are missing, and navigating directories results in a permanent spinning beach ball.",
    "solution_desc": "<p>To force restart the Finder process and clear its state:</p><p>1. Open the <code>Terminal</code> app via Spotlight or your Applications folder.</p><p>2. Type the command <code>killall Finder</code> and press Enter.</p><p>3. Alternatively, press <code>Cmd + Option + Esc</code>, select <code>Finder</code>, and click <code>Relaunch</code>.</p>",
    "good_code": "killall Finder",
    "verification": "Confirm that the desktop icons reappear within a few seconds and Finder windows respond normally to user input.",
    "date": "2026-12-28",
    "id": 1798430732
});