window.onPostDataLoaded({
    "title": "Fix Windows 100% Disk Usage (SysMain, Search & StorAHCI)",
    "slug": "fix-windows-100-percent-disk-usage-sysmain-storahci",
    "language": "Windows",
    "code": "100_DISK_USAGE",
    "tags": [
        "Windows",
        "PowerShell",
        "CMD",
        "Hardware",
        "Error Fix"
    ],
    "analysis": "<p>In Windows Task Manager, the Disk active time spikes to and stays pinned at 100%, causing severe system latency, unresponsive applications, and sluggish boot times even when total read/write throughput is near zero.</p>",
    "root_cause": "Aggressive background caching by <code>SysMain</code> (Superfetch), unconstrained file indexing via <code>WSearch</code>, or a firmware/driver bug in <code>StorAHCI.sys</code> where Message Signaled Interrupt (MSI) mode causes storage controller lockups on non-enterprise AHCI SATA controllers.",
    "bad_code": "Task Manager -> Performance -> Disk 0 (C:): Active time 100%, Average response time: 3500ms, Read/Write speed: 0.1 MB/s",
    "solution_desc": "Disable <code>SysMain</code> and <code>Windows Search</code> services using administrative PowerShell, then disable MSI mode in the Windows Registry for the affected standard SATA AHCI storage controller.",
    "good_code": "# 1. Stop and disable SysMain & Windows Search\nStop-Service -Name \"SysMain\" -Force; Set-Service -Name \"SysMain\" -StartupType Disabled\nStop-Service -Name \"WSearch\" -Force; Set-Service -Name \"WSearch\" -StartupType Disabled\n\n# 2. Fix StorAHCI MSI Bug (Registry):\n# Navigate to: HKLM\\SYSTEM\\CurrentControlSet\\Enum\\PCI\\<AHCI Controller Device ID>\\Device Parameters\\Interrupt Management\\MessageSignaledInterruptProperties\n# Set DWORD: MSISupported = 0\n# Restart Windows",
    "verification": "Open Task Manager using <code>Ctrl + Shift + Esc</code>, navigate to the <code>Performance</code> tab, and select <code>Disk</code>. During system idle, active time should stay under <code>10%</code> and average response time should drop below <code>20ms</code>.",
    "date": "2026-12-16",
    "id": 1797417549,
    "type": "error"
});