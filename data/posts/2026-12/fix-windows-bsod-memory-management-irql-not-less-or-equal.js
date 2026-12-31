window.onPostDataLoaded({
    "title": "Fix Windows BSOD MEMORY_MANAGEMENT & IRQL Crashes",
    "slug": "fix-windows-bsod-memory-management-irql-not-less-or-equal",
    "language": "Windows",
    "code": "0x0000001A / 0x0000000A",
    "tags": [
        "Windows",
        "Hardware",
        "Error Fix"
    ],
    "analysis": "<p>Windows abruptly halts with a Blue Screen of Death (BSOD) displaying stop codes <code>MEMORY_MANAGEMENT</code> (0x0000001A) or <code>IRQL_NOT_LESS_OR_EQUAL</code> (0x0000000A). This usually occurs during intensive disk/RAM usage, gaming, or right after waking from sleep.</p><p>These errors signal that an operating system thread or kernel driver accessed a paged memory address at an invalid Interrupt Request Level (IRQL), or that physical page table corruption was detected by the Windows memory manager.</p>",
    "root_cause": "Faulty physical RAM modules, unstable XMP/DOCP memory overclocks, corrupted kernel system files (such as <code>ntoskrnl.exe</code>), or incompatible third-party drivers accessing unauthorized memory addresses at high interrupt levels.",
    "bad_code": "Stop Code: MEMORY_MANAGEMENT (0x0000001A)\nStop Code: IRQL_NOT_LESS_OR_EQUAL (0x0000000A)\nWhat failed: ntoskrnl.exe",
    "solution_desc": "<p>First, test hardware memory integrity using the built-in Windows Memory Diagnostic tool or MemTest86. Second, verify and repair system files using <code>DISM</code> and <code>sfc</code>. Third, reset memory overclocks (XMP/EXPO) in BIOS to standard JEDEC timings and run Driver Verifier if driver corruption is suspected.</p>",
    "good_code": "# 1. Run Windows Memory Diagnostic immediately\nmdsched.exe\n\n# 2. Repair corrupted Windows component store and system files (Admin PowerShell)\nDISM /Online /Cleanup-Image /RestoreHealth\nsfc /scannow\n\n# 3. Check disk structure integrity\nchkdsk C: /f /r",
    "verification": "<p>After rebooting, review the diagnostic results in Event Viewer under <code>Applications and Services Logs > Microsoft > Windows > MemoryDiagnostics-Results</code>. Run intensive workloads; confirm no new bugchecks appear under <code>C:\\Windows\\Minidump</code> using WinDbg or BlueScreenView.</p>",
    "date": "2026-12-31",
    "id": 1798724632,
    "type": "error"
});