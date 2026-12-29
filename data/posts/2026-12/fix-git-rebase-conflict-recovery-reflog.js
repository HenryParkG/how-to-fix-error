window.onPostDataLoaded({
    "title": "Fix Broken Git Rebase and Recover Lost Commits with Reflog",
    "slug": "fix-git-rebase-conflict-recovery-reflog",
    "language": "Git",
    "code": "REBASE_HEAD_DETACHED",
    "tags": [
        "Git",
        "Linux",
        "macOS",
        "Windows",
        "Error Fix"
    ],
    "analysis": "<p>During a <code>git rebase -i</code>, resolving conflicts improperly, accidentally invoking <code>git rebase --skip</code>, or terminating the process can leave your branch in a detached HEAD state or discard unpushed commits. Developers often panic and attempt manual merges, compounding the history corruption.</p>",
    "root_cause": "The Git working tree remains stuck in <code>.git/rebase-merge</code> or <code>.git/rebase-apply</code>, while erroneous resolution commands point the branch tip away from original commit SHAs.",
    "bad_code": "interactive rebase in progress; onto abc1234\nerror: could not apply def5678... feature commit\nfatal: It seems that there is already a rebase-merge directory, and I cannot continue.",
    "solution_desc": "First, attempt to cleanly abort the rebase with <code>git rebase --abort</code>. If the rebase was already finalized with missing commits, use <code>git reflog</code> to locate the pre-rebase commit pointer and restore the branch with <code>git reset --hard</code>.",
    "good_code": "# Step 1: Safely cancel active rebase if still in progress\ngit rebase --abort\n\n# Step 2: If rebase finished incorrectly and commits are missing, inspect history\ngit reflog\n\n# Step 3: Find the point before 'rebase -i (start)' (e.g., HEAD@{4} or commit SHA 9f2b8c1)\ngit reset --hard HEAD@{4}",
    "verification": "Run <code>git status</code> to verify the working tree is clean and detached HEAD is resolved. Run <code>git log --oneline -n 5</code> to ensure all original commit SHAs are present in branch history.",
    "date": "2026-12-29",
    "id": 1798553715,
    "type": "error"
});