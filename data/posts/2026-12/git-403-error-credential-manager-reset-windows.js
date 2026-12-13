window.onPostDataLoaded({
    "title": "Fix Git 403 Error and Credential Manager on Windows",
    "slug": "git-403-error-credential-manager-reset-windows",
    "language": "Git",
    "code": "HTTP 403",
    "tags": [
        "Git",
        "Windows",
        "Error Fix"
    ],
    "analysis": "<p>When attempting to push or pull changes from a remote repository, Git throws a <code>fatal: unable to access ... The requested URL returned error: 403</code> error. This typically occurs when Windows Credential Manager has cached an expired, revoked, or incorrect personal access token (PAT) or password for that specific host.</p>",
    "root_cause": "Windows Credential Manager is sending stale authentication headers that are rejected by the remote Git provider (GitHub, GitLab, etc.).",
    "bad_code": "git push origin main\nremote: Support for password authentication was removed\nfatal: unable to access 'https://github.com/user/repo.git/': The requested URL returned error: 403",
    "solution_desc": "Clear the cached credentials via Windows Credential Manager command line utility, or configure Git to use the interactive credential helper prompt.",
    "good_code": "git credential-manager erase\ngit config --global credential.helper manager\ngit push origin main",
    "verification": "Executing <code>git push</code> will trigger a fresh authentication window or prompt where you can input valid credentials, successfully completing the push.",
    "date": "2026-12-13",
    "id": 1797159256,
    "type": "error"
});