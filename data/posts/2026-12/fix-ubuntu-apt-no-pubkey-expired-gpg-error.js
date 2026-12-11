window.onPostDataLoaded({
    "title": "Fix Ubuntu apt NO_PUBKEY and Expired GPG Errors",
    "slug": "fix-ubuntu-apt-no-pubkey-expired-gpg-error",
    "language": "Linux",
    "code": "NO_PUBKEY",
    "tags": [
        "Linux",
        "Error Fix"
    ],
    "analysis": "<p>Running <code>apt update</code> fails with errors like <code>The following signatures couldn't be verified because the public key is not available: NO_PUBKEY &lt;KEY_ID&gt;</code> or <code>EXPKEYSIG</code>. This occurs when an external repository's cryptographic public key is missing from the local keyring or has expired, causing package managers to reject untrusted package metadata.</p>",
    "root_cause": "The local <code>apt</code> keyring lacks the corresponding public key (<code>NO_PUBKEY</code>) or contains a key whose validity period has elapsed (<code>EXPKEYSIG</code>), preventing cryptographic signature verification of repository metadata.",
    "bad_code": "W: GPG error: https://packages.example.com/ubuntu focal InRelease: The following signatures couldn't be verified because the public key is not available: NO_PUBKEY 8719F34503046D41\nE: The repository 'https://packages.example.com/ubuntu focal InRelease' is not signed.",
    "solution_desc": "<p>Retrieve and store the missing or updated GPG public key into <code>/etc/apt/keyrings/</code> using <code>gpg --dearmor</code> (the modern Debian/Ubuntu standard), then refresh the repository index.</p>",
    "good_code": "# Replace 8719F34503046D41 with your missing key ID\nsudo gpg --no-default-keyring --keyring /etc/apt/keyrings/repo-key.gpg --keyserver keyserver.ubuntu.com --recv-keys 8719F34503046D41\n\n# Alternatively, if importing directly via vendor URL:\ncurl -fsSL https://packages.example.com/gpg.key | sudo gpg --dearmor -o /etc/apt/keyrings/repo-key.gpg\n\n# Refresh repository lists\nsudo apt update",
    "verification": "<p>Run <code>sudo apt update</code>. The command should complete without <code>NO_PUBKEY</code> or <code>EXPKEYSIG</code> warnings, reading all package lists successfully.</p>",
    "date": "2026-12-11",
    "id": 1796993530,
    "type": "error"
});