window.onPostDataLoaded({
    "title": "Fix Slack or Notion Stuck on Blank White or Black Screen",
    "slug": "fix-slack-notion-blank-white-black-screen",
    "language": "Windows",
    "code": "BLANK_SCREEN",
    "tags": [
        "Windows",
        "macOS",
        "Error Fix"
    ],
    "analysis": "<p>When launching desktop clients like Slack or Notion, the window opens but displays only a solid white or pitch-black canvas with no interface controls, workspace icons, or text. Keyboard shortcuts may fail to respond, and resizing the window simply redraws the blank canvas.</p><p>This issue commonly strikes Electron-based desktop applications after an application update, an OS graphics driver change, or an abrupt system shutdown that corrupts local cache stores or confuses GPU hardware rendering pipelines.</p>",
    "root_cause": "Corrupted local Chromium application cache (in <code>AppData</code> or <code>Application Support</code>) or an incompatibility between the Electron app's GPU hardware acceleration pipeline and updated display drivers.",
    "bad_code": "Window opens to a solid blank #FFFFFF or #000000 rectangle; UI fails to render and DevTools shows GPU process crash or ERR_CACHE_READ_FAILURE.",
    "solution_desc": "Follow these steps to clear corrupted client cache and disable hardware acceleration: <p>1. Fully terminate the application process using Task Manager or Activity Monitor.</p><p>2. Delete the application cache directories in your user profile.</p><p>3. If the issue persists, launch the app with hardware acceleration disabled via command-line flags or modify the app's internal preferences.</p>",
    "good_code": "# Windows (PowerShell): Clear Slack & Notion cache and launch with GPU disabled\nStop-Process -Name \"slack\",\"notion\" -Force -ErrorAction SilentlyContinue\n\n# Remove cache folders\nRemove-Item -Recurse -Force \"$env:APPDATA\\Slack\\Cache\", \"$env:APPDATA\\Slack\\GPUCache\" -ErrorAction SilentlyContinue\nRemove-Item -Recurse -Force \"$env:APPDATA\\Notion\\Cache\", \"$env:APPDATA\\Notion\\GPUCache\" -ErrorAction SilentlyContinue\n\n# Launch Slack or Notion with disabled GPU acceleration\nStart-Process \"$env:LOCALAPPDATA\\slack\\slack.exe\" -ArgumentList \"--disable-gpu\"\n# Or Notion:\n# Start-Process \"$env:LOCALAPPDATA\\Programs\\Notion\\Notion.exe\" -ArgumentList \"--disable-gpu\"\n\n# macOS (Terminal):\n# killall Slack Notion 2>/dev/null\n# rm -rf ~/Library/Application\\ Support/Slack/Cache ~/Library/Application\\ Support/Slack/GPUCache\n# rm -rf ~/Library/Application\\ Support/Notion/Cache ~/Library/Application\\ Support/Notion/GPUCache\n# open /Applications/Slack.app --args --disable-gpu",
    "verification": "Relaunch the app. The workspace login screen and channels or pages should render immediately. In Slack, verify permanent stability by navigating to <code>Preferences</code> &gt; <code>Advanced</code> and unchecking <code>Use hardware acceleration</code>.",
    "date": "2026-12-26",
    "id": 1798257125,
    "type": "error"
});