window.onPostDataLoaded({
    "title": "Fix Git Octal Escape Sequences for Unicode Filenames",
    "slug": "git-unicode-filenames-octal-escape-sequences",
    "language": "Git",
    "code": "OCTAL_ESCAPE",
    "tags": [
        "Git",
        "CLI",
        "Error Fix"
    ],
    "analysis": "<p>Running commands like <code>git status</code>, <code>git diff</code>, or <code>git log</code> displays non-ASCII characters (such as Korean, Japanese, or Cyrillic) as octal byte escape sequences like <code>\"\\355\\225...\"</code> instead of readable text.</p>",
    "root_cause": "Git defaults <code>core.quotepath</code> to <code>true</code>, which forces any byte values higher than 0x7E (non-ASCII characters) to be quoted and printed in octal notation to avoid console encoding bugs in older environments.",
    "bad_code": "$ git status\nUntracked files:\n  (use \"git add <file>...\" to include in what will be committed)\n\t\"\\355\\205\\214\\354\\212\\244\\355\\212\\278.txt\"",
    "solution_desc": "<p>Disable path quoting globally by configuring <code>core.quotepath</code> to <code>false</code> in your Git settings so non-ASCII file names pass directly through to UTF-8 enabled terminals.</p>",
    "good_code": "# Apply globally for the current user\ngit config --global core.quotepath false\n\n# Or apply only to the current repository\ngit config core.quotepath false",
    "verification": "<p>Run <code>git status</code> or <code>git log --oneline</code> inside the repository. File names with Unicode or Korean characters should now render as plain text (e.g., <code>\ud14c\uc2a4\ud2b8.txt</code>).</p>",
    "date": "2026-11-28",
    "id": 1795877323,
    "type": "error"
});