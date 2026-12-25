window.onPostDataLoaded({
    "index": 0,
    "type": "error",
    "title": "Fix Ubuntu Unable to Locate Package and Unmet Dependencies",
    "slug": "fix-ubuntu-unable-to-locate-package-unmet-dependencies",
    "language": "Linux",
    "code": "E_UNABLE_LOCATE_PKG",
    "tags": [
        "Linux",
        "Error Fix"
    ],
    "analysis": "<p>When installing software via <code>apt install</code> on Ubuntu or Debian, the package manager fails with <code>E: Unable to locate package</code> or aborts with <code>unmet dependencies</code>. This happens when the local repository index is stale, required repository components (such as universe) are disabled, or broken package states prevent new installations.</p>",
    "root_cause": "Outdated local package cache index, missing repository components in <code>/etc/apt/sources.list</code>, or interrupted installations leaving packages in a half-configured state.",
    "bad_code": "Reading package lists... Done\nBuilding dependency tree... Done\nE: Unable to locate package openjdk-17-jdk\n# or\nYou have unmet dependencies. Try 'apt --fix-broken install' with no packages.",
    "solution_desc": "<p>First, refresh the package cache and enable standard repository components. If broken dependencies are preventing package management operations, run <code>apt --fix-broken install</code> to repair or remove conflicting packages.</p>",
    "good_code": "sudo apt update\nsudo add-apt-repository universe\nsudo apt --fix-broken install -y\nsudo apt install -y openjdk-17-jdk",
    "verification": "<p>Confirm that the package installs cleanly and verify package manager consistency by running <code>sudo dpkg --audit</code> and <code>apt-cache policy openjdk-17-jdk</code>.</p>",
    "date": "2026-12-25",
    "id": 1798171128
});