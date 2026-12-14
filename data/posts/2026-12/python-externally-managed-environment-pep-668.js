window.onPostDataLoaded({
    "title": "Fix Python externally-managed-environment (PEP 668)",
    "slug": "python-externally-managed-environment-pep-668",
    "language": "Python",
    "code": "EXTERNALLY-MANAGED",
    "tags": [
        "Python",
        "Linux",
        "macOS",
        "Error Fix"
    ],
    "analysis": "<p>When attempting to run <code>pip install</code> globally on Ubuntu 24.04 or macOS Homebrew Python installations, the package manager abruptly halts with an <code>externally-managed-environment</code> error.</p>",
    "root_cause": "Enforced by PEP 668 to protect system-level Python environments from conflicting with package managers like apt or brew. Global pip installs are intentionally disabled.",
    "bad_code": "pip install requests\nerror: externally-managed-environment\n\n\u00d7 This environment is externally managed\n\u2570\u2500> To install Python packages system-wide, use 'apt install python3-requests', or consider virtual environments.",
    "solution_desc": "Create and activate a dedicated virtual environment using <code>python3 -m venv venv</code>, then run <code>source venv/bin/activate</code> before installing packages. Alternatively, use <code>pipx</code> for CLI applications.",
    "good_code": "python3 -m venv venv\nsource venv/bin/activate\npip install requests",
    "verification": "Run <code>pip list</code> inside your activated virtual environment to confirm packages install successfully without system interference.",
    "date": "2026-12-14",
    "id": 1797248761,
    "type": "error"
});