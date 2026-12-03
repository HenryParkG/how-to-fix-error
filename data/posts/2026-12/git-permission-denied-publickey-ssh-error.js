window.onPostDataLoaded({
    "index": 0,
    "type": "error",
    "title": "Fix Git Permission Denied Publickey SSH Error",
    "slug": "git-permission-denied-publickey-ssh-error",
    "language": "Git",
    "code": "Permission denied (publickey)",
    "tags": [
        "Git",
        "Windows",
        "macOS",
        "Linux",
        "Error Fix"
    ],
    "analysis": "<p>When attempting to push, pull, or clone a repository via SSH, Git terminates the connection with a <code>Permission denied (publickey)</code> error. This indicates that the remote server rejected your public SSH key because it could not authenticate your identity.</p>",
    "root_cause": "The SSH client is either not offering the correct private key to the remote host, the SSH agent is not running, or the corresponding public key has not been added to your GitHub, GitLab, or Bitbucket account.",
    "bad_code": "git@github.com: Permission denied (publickey).\nfatal: Could not read from remote repository.\n\nPlease make sure you have the correct access rights\nand the repository exists.",
    "solution_desc": "<p>First, ensure the SSH agent is running and your private key is added using <code>eval $(ssh-agent -s)</code> on macOS/Linux or starting the OpenSSH Authentication Service on Windows. Next, add your key with <code>ssh-add ~/.ssh/id_ed25519</code>. Finally, ensure your public key (found in <code>~/.ssh/id_ed25519.pub</code>) is correctly pasted into your remote Git hosting service settings.</p>",
    "good_code": "eval \"$(ssh-agent -s)\"\nssh-add ~/.ssh/id_ed25519\ncat ~/.ssh/id_ed25519.pub",
    "verification": "Run <code>ssh -T git@github.com</code> in your terminal. You should see a successful authentication message greeting you by username.",
    "date": "2026-12-03",
    "id": 1796338813
});