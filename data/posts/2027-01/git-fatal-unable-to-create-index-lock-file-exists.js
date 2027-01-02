window.onPostDataLoaded({
    "title": "Fix Git fatal Unable to create index.lock File exists",
    "slug": "git-fatal-unable-to-create-index-lock-file-exists",
    "language": "Git",
    "code": "INDEX_LOCK_EXISTS",
    "tags": [
        "Git",
        "Linux",
        "PowerShell",
        "CMD",
        "Error Fix"
    ],
    "analysis": "<p>Git commands such as <code>git commit</code>, <code>git add</code>, or <code>git checkout</code> terminate with <code>fatal: Unable to create '.git/index.lock': File exists</code>. Git uses this lock file as a concurrency safeguard while staging changes. When a Git operation is aborted forcefully, or when background processes (like IDE git watchers or linters) crash mid-write, the lock file remains behind in the repository directory.</p>",
    "root_cause": "A lingering <code>.git/index.lock</code> file left by an interrupted Git command or concurrent filesystem access by IDE background tasks and file-sync agents.",
    "bad_code": "fatal: Unable to create '/workspace/project/.git/index.lock': File exists.\nAnother git process seems to be running in this repository, e.g.\nan editor opened by 'git commit'. Please make sure all processes\nare terminated then try again. If it still fails, a git process\nmay have crashed in this repository earlier: remove the file\nmanually to continue.",
    "solution_desc": "<p>1. Ensure no active Git processes or commit editors are currently running.</p><p>2. Remove the orphaned <code>index.lock</code> file from the root <code>.git</code> directory.</p><p>3. Re-run your desired Git command.</p>",
    "good_code": "# macOS / Linux\nrm -f .git/index.lock\n\n# Windows PowerShell\nRemove-Item -Force .git/index.lock\n\n# Windows Command Prompt (CMD)\ndel /f /q .git\\index.lock",
    "verification": "<p>Run <code>git status</code> in the project directory. The output should display the branch status normally without throwing the <code>index.lock</code> fatal error.</p>",
    "date": "2027-01-02",
    "id": 1798894456,
    "type": "error"
});