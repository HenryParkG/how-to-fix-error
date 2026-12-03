window.onPostDataLoaded({
    "index": 1,
    "type": "error",
    "title": "Fix Browser CORS Policy Fetch Blocked Error",
    "slug": "fix-browser-cors-policy-fetch-blocked-error",
    "language": "Browser",
    "code": "Access-Control-Allow-Origin",
    "tags": [
        "Browser",
        "Node.js",
        "React",
        "TypeScript",
        "Error Fix"
    ],
    "analysis": "<p>When a web application makes an XMLHttpRequest or Fetch API request to a different domain, port, or protocol than the one serving the app, the browser blocks the response with a <code>CORS policy</code> error in the console.</p>",
    "root_cause": "The server handling the API request did not include the necessary <code>Access-Control-Allow-Origin</code> response headers permitting requests from your frontend application's origin.",
    "bad_code": "Access to fetch at 'https://api.example.com/data' from origin 'http://localhost:3000' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.",
    "solution_desc": "<p>Configure your backend server to send the appropriate CORS headers. For Node.js/Express backends, install the <code>cors</code> middleware package and enable it using <code>app.use(cors())</code>. For local development without backend access, configure a dev server proxy in your Vite or React configuration.</p>",
    "good_code": "const express = require('express');\nconst cors = require('cors');\nconst app = express();\n\napp.use(cors({\n  origin: 'http://localhost:3000'\n}));\n\napp.listen(5000);",
    "verification": "Open your browser Developer Tools, navigate to the Network tab, trigger the fetch request, and verify that the response headers include <code>Access-Control-Allow-Origin: *</code> or your specific frontend domain.",
    "date": "2026-12-03",
    "id": 1796338814
});