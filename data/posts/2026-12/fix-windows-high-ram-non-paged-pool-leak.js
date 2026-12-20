window.onPostDataLoaded({
    "title": "Fix High RAM and Non-Paged Pool Leak in Windows",
    "slug": "fix-windows-high-ram-non-paged-pool-leak",
    "language": "Windows",
    "code": "RAM_LEAK_NTOSKRNL",
    "tags": [
        "Windows",
        "Hardware",
        "PowerShell",
        "Error Fix"
    ],
    "analysis": "<p>Windows users often experience system slowdowns where RAM usage climbs to 90-99% even with few applications running. In Task Manager under <code>Performance &gt; Memory</code>, the <code>Non-paged pool</code> often consumes multiple gigabytes (normal range is 200MB-600MB). In the Processes tab, <code>System</code> (<code>ntoskrnl.exe</code>) or <code>Antimalware Service Executable</code> (<code>MsMpEng.exe</code>) reports abnormally high memory or handles.</p>",
    "root_cause": "Non-paged pool leaks occur when kernel-mode drivers (most commonly outdated network drivers or the Windows Network Data Usage monitoring driver <code>Ndu.sys</code>) allocate kernel pool memory without returning it. Additionally, Windows Defender (<code>MsMpEng.exe</code>) can enter recursive scanning loops over temporary system directories, bloating working sets inside <code>ntoskrnl.exe</code>.",
    "bad_code": "Task Manager: Memory: 98% | Non-paged pool: 12.8 GB | Process: System (ntoskrnl.exe)",
    "solution_desc": "Disable the faulty Network Data Usage (<code>NDU</code>) driver via Registry to halt pool exhaustion, exclude the Windows Defender engine process from self-scanning, and clean corrupted paging file allocations.",
    "good_code": "# 1. Run PowerShell as Administrator to disable the Ndu driver leak\nSet-ItemProperty -Path \"HKLM:\\SYSTEM\\CurrentControlSet\\Services\\Ndu\" -Name \"Start\" -Value 4\n\n# 2. Exclude MsMpEng.exe from redundant Defender self-monitoring\nAdd-MpPreference -ExclusionProcess \"MsMpEng.exe\"\n\n# 3. Restart Windows to purge the exhausted non-paged pool\nRestart-Computer",
    "verification": "After restarting, open Task Manager, navigate to <code>Performance &gt; Memory</code>, and verify that <code>Non-paged pool</code> remains stable between <code>200 MB</code> and <code>500 MB</code> over extended uptime.",
    "date": "2026-12-20",
    "id": 1797735621,
    "type": "error"
});