window.onPostDataLoaded({
    "title": "Fix Git Error Failed to Push Some Refs Non-Fast-Forward",
    "slug": "fix-git-error-failed-to-push-some-refs-non-fast-forward",
    "language": "Git",
    "code": "NON_FAST_FORWARD",
    "tags": [
        "Git",
        "CMD",
        "PowerShell",
        "Error Fix"
    ],
    "analysis": "<p>When pushing local commits to a remote repository using <code>git push</code>, the push is rejected with <code>error: failed to push some refs</code>. This prevents synchronization when the remote branch contains commits that do not exist in the local commit history.</p><p>Git rejects the update by default to prevent unintentional overwriting of remote changes made by teammates or web UI edits.</p>",
    "root_cause": "A non-fast-forward update occurs because the tip of the remote tracking branch is not an ancestor of the local branch pointer (remote head contains diverging commits).",
    "bad_code": "To https://github.com/example/repo.git\n ! [rejected]        main -> main (non-fast-forward)\nerror: failed to push some refs to 'https://github.com/example/repo.git'\nhint: Updates were rejected because the remote contains work that you do\nhint: not have locally. This is usually caused by another repository pushing\nhint: to the same ref. You may want to first integrate the remote changes\nhint: (e.g., 'git pull ...') before pushing again.",
    "solution_desc": "<p>Integrate remote changes before pushing by rebasing your local commits onto the latest upstream branch:</p><ol><li>Fetch and apply upstream commits using <code>git pull --rebase</code>. This replays local changes on top of the remote state without creating an unnecessary merge commit.</li><li>If merge conflicts arise, resolve them in your editor, stage the files with <code>git add</code>, and run <code>git rebase --continue</code>.</li><li>Push the reconciled commits to the remote branch.</li></ol>",
    "good_code": "# Pull and rebase local commits on top of remote changes\ngit pull --rebase origin main\n\n# If conflicts occur, resolve them and run:\n# git add <resolved-file>\n# git rebase --continue\n\n# Push clean history to remote\ngit push origin main",
    "verification": "<p>Run <code>git status</code> to verify the working tree is clean and <code>git log --oneline -5</code> to confirm local commits sit cleanly ahead of <code>origin/main</code> without non-fast-forward rejections.</p>",
    "date": "2026-12-18",
    "id": 1797594556,
    "type": "error"
});