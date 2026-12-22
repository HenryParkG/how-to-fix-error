window.onPostDataLoaded({
    "title": "Fix Git Filename Too Long Error on Windows",
    "slug": "fix-git-filename-too-long-windows",
    "language": "Git",
    "code": "ENAMETOOLONG",
    "tags": [
        "Git",
        "Windows",
        "CMD",
        "Error Fix"
    ],
    "analysis": "<p>When cloning or working with repositories containing deeply nested directory structures on Windows, Git may throw a <code>Filename too long</code> error. This occurs because the legacy Windows API limits paths to 260 characters.</p>",
    "root_cause": "The Windows default MAX_PATH limitation restricts file paths to 260 characters, and Git's internal <code>core.longpaths</code> configuration is disabled by default.",
    "bad_code": "fatal: unable to checkout working tree\nfatal: checkout error: could not write ...: Filename too long",
    "solution_desc": "Enable long path support globally in your Git configuration by executing the configuration command in your terminal.",
    "good_code": "git config --system core.longpaths true",
    "verification": "Run <code>git config --get core.longpaths</code> in your terminal and verify that the output returns <code>true</code>.",
    "date": "2026-12-22",
    "id": 1797915244,
    "type": "error"
});