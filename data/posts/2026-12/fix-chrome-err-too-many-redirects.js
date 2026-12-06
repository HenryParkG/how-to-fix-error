window.onPostDataLoaded({
    "title": "Fix Chrome ERR_TOO_MANY_REDIRECTS Loop Error",
    "slug": "fix-chrome-err-too-many-redirects",
    "language": "Browser",
    "code": "ERR_TOO_MANY_REDIRECTS",
    "tags": [
        "Browser",
        "Network",
        "Error Fix"
    ],
    "analysis": "<p>Google Chrome halts navigation and displays <code>ERR_TOO_MANY_REDIRECTS</code> when a web request enters an infinite redirection loop. The browser detects that the server has sent a cyclical sequence of <code>301 Moved Permanently</code> or <code>302 Found</code> responses and terminates the connection to prevent resource exhaustion.</p>",
    "root_cause": "A circular redirect configuration between client and server, commonly caused by stale browser cookies, flawed rewrite rules in <code>.htaccess</code> or Nginx, or an SSL termination mismatch where a reverse proxy (e.g., Cloudflare Flexible SSL) requests HTTP while the origin forces HTTPS.",
    "bad_code": "This page isn\u2019t working\nexample.com redirected you too many times.\nTry clearing your cookies.\nERR_TOO_MANY_REDIRECTS",
    "solution_desc": "<p>First, isolate the issue by clearing cookies for the specific site or testing in Incognito mode. If the issue originates on the server or CDN, inspect the HTTP redirect chain with <code>curl</code>. If using Cloudflare or a reverse proxy with an origin HTTPS rewrite, switch the SSL/TLS encryption mode from <code>Flexible</code> to <code>Full (Strict)</code> to stop origin-to-proxy loops.</p>",
    "good_code": "# 1. Trace the redirect chain to identify the loop\ncurl -IL https://example.com\n\n# 2. Example Nginx fix: avoid looping HTTPS to HTTP\nserver {\n    listen 80;\n    server_name example.com www.example.com;\n    return 301 https://$host$request_uri;\n}\n\nserver {\n    listen 443 ssl;\n    server_name example.com www.example.com;\n    # Do not redirect to http:// from here\n}",
    "verification": "<p>Run <code>curl -I https://example.com</code> and confirm that the response returns an <code>HTTP/2 200</code> or <code>HTTP/1.1 200 OK</code> status code rather than repeating <code>301</code> or <code>302</code> location headers.</p>",
    "date": "2026-12-06",
    "id": 1796532880,
    "type": "error"
});