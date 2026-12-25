window.onPostDataLoaded({
    "index": 1,
    "type": "error",
    "title": "Fix NET::ERR_CERT_AUTHORITY_INVALID Corporate Proxy Error",
    "slug": "fix-net-err-cert-authority-invalid-corporate-proxy",
    "language": "Browser",
    "code": "NET::ERR_CERT_AUTHORITY_INVALID",
    "tags": [
        "Browser",
        "Network",
        "Windows",
        "macOS",
        "Error Fix"
    ],
    "analysis": "<p>Chromium-based browsers display <code>NET::ERR_CERT_AUTHORITY_INVALID</code> when loading secure HTTPS web pages inside corporate environments or behind antivirus security suites. The connection is halted because the certificate presented by the server fails validation against the system trust store.</p>",
    "root_cause": "Corporate proxies or antivirus software perform deep packet inspection (SSL/TLS interception) by resigning traffic with an internal root certificate that has not been imported into the operating system or browser trusted root store.",
    "bad_code": "Your connection is not private\nAttackers might be trying to steal your information from github.com...\nNET::ERR_CERT_AUTHORITY_INVALID",
    "solution_desc": "<p>Obtain the organization's custom root CA certificate from the network administrator (or export it from the antivirus settings) and install it into the system trusted root certification authority store.</p>",
    "good_code": "# Windows (PowerShell as Administrator):\nImport-Certificate -FilePath \"C:\\certs\\CompanyRootCA.crt\" -CertStoreLocation \"Cert:\\LocalMachine\\Root\"\n\n# macOS (Terminal):\nsudo security add-trusted-cert -d -r trustRoot -k /Library/Keychains/System.keychain /path/to/CompanyRootCA.crt",
    "verification": "<p>Restart the browser, navigate to the target HTTPS URL, and click the lock icon in the address bar to confirm the certificate hierarchy is verified without security warnings.</p>",
    "date": "2026-12-25",
    "id": 1798171129
});