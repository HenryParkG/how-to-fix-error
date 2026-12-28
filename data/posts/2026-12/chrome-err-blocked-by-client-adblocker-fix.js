window.onPostDataLoaded({
    "title": "Fix Chrome ERR_BLOCKED_BY_CLIENT Error",
    "slug": "chrome-err-blocked-by-client-adblocker-fix",
    "language": "Browser",
    "code": "ERR_BLOCKED_BY_CLIENT",
    "tags": [
        "Browser",
        "Network",
        "Error Fix"
    ],
    "analysis": "<p>The <code>ERR_BLOCKED_BY_CLIENT</code> error in Google Chrome occurs when a browser extension (such as an ad blocker, privacy protector, or script blocker) or a built-in content security filter intercepts and prevents an outgoing web application request, script execution, or API call from loading.</p>",
    "root_cause": "An aggressive filter list or user rule inside an extension (like uBlock Origin, AdBlock, or Brave Shields) matches the URL pattern, tracker name, or script endpoint, causing the browser to abort the connection before it leaves the client.",
    "bad_code": "GET https://api.example.com/v1/analytics/track net::ERR_BLOCKED_BY_CLIENT",
    "solution_desc": "Identify the blocking extension by opening Chrome Incognito mode or disabling extensions one by one. Whitelist the affected application domain in your ad blocker settings, or inspect the console using <code>F12</code> to see which specific rule triggered the block.",
    "good_code": "1. Open Chrome Extensions menu.\n2. Locate your ad blocker.\n3. Click 'Pause on this site' or add the domain to 'Trusted Sites'.\n4. Hard refresh the page using Ctrl+F5.",
    "verification": "Refresh the web application and check the Network tab in Chrome DevTools to ensure API requests return a <code>200 OK</code> status instead of <code>ERR_BLOCKED_BY_CLIENT</code>.",
    "date": "2026-12-28",
    "id": 1798470560,
    "type": "error"
});