window.onPostDataLoaded({
    "title": "Fix GitHub Push Rejected GH001 Large Files Detected",
    "slug": "fix-github-push-rejected-gh001-large-files",
    "language": "Git",
    "code": "GH001",
    "tags": [
        "Git",
        "GitHub",
        "Error Fix"
    ],
    "analysis": "<p>Running <code>git push</code> fails with remote rejection <code>GH001: Large files detected</code>. GitHub blocks any commit containing a file larger than 100 MB from entering remote repositories.</p><p>Even if you delete the large file in a subsequent commit, standard Git keeps the file in the commit history. Because the push attempts to send all unpushed historical commits, the remote server rejects the entire operation.</p>",
    "root_cause": "Unpushed Git history contains binary or data files exceeding GitHub's hard 100.00 MB limit, persisting in the object database across commit trees.",
    "bad_code": "remote: error: GH001: Large files detected. You may want to try Git Large File Storage - https://git-lfs.github.com.\nremote: error: Trace: 4b29f0c2a8e8f8...\nremote: error: File data/model_weights.bin is 142.30 MB; this exceeds GitHub's file size limit of 100.00 MB\nTo github.com:org/repo.git\n ! [remote rejected] main -> main (pre-receive hook declined)\nerror: failed to push some refs to 'github.com:org/repo.git'",
    "solution_desc": "Remove the file completely from local history using <code>git-filter-repo</code>, then track it properly using <code>git-lfs</code> (Git Large File Storage): <p>1. Install <code>git-filter-repo</code> using <code>pip install git-filter-repo</code>.</p><p>2. Purge the oversized file from all commits in the history.</p><p>3. Initialize Git LFS and track the file pattern before re-committing.</p>",
    "good_code": "# 1. Install git-filter-repo (recommended by Git maintainers over filter-branch)\npip install git-filter-repo\n\n# 2. Strip the large file from all history (replace with your file path)\ngit filter-repo --path data/model_weights.bin --invert-paths --force\n\n# 3. Setup Git LFS for this file type moving forward\ngit lfs install\ngit lfs track \"*.bin\"\ngit add .gitattributes\n\n# 4. Re-add remote origin (filter-repo removes remotes for safety)\ngit remote add origin https://github.com/username/repository.git\n\n# 5. Push cleanly to remote\ngit push -u origin main --force",
    "verification": "Run <code>git rev-list --objects --all | git cat-file --batch-check='%(objecttype) %(objectname) %(objectsize) %(rest)' | awk '$3 >= 104857600'</code> to verify no files over 100MB exist in history, then execute <code>git push origin main</code> to confirm the push succeeds.",
    "date": "2026-12-26",
    "id": 1798257126,
    "type": "error"
});