window.onPostDataLoaded({
    "title": "Fix External Drive Showing RAW or Format Disk Prompt",
    "slug": "fix-external-drive-raw-filesystem-format-disk",
    "language": "Windows",
    "code": "RAW_FILESYSTEM",
    "tags": [
        "Windows",
        "Hardware",
        "CMD",
        "PowerShell",
        "Error Fix"
    ],
    "analysis": "<p>When connecting an external hard drive or SSD to Windows, File Explorer prompts <code>You need to format the disk in drive X: before you can use it</code> or displays <code>The volume does not contain a recognized file system</code>. In Disk Management, the drive partition file system changes to <code>RAW</code> instead of NTFS or exFAT, blocking access to all underlying files.</p>",
    "root_cause": "<code>Corrupted partition boot sector, damaged GUID Partition Table (GPT) or Master Boot Record (MBR) headers, or broken Master File Table (MFT) records caused by unsafe unplugging, sudden power interruption, or bad storage blocks.</code>",
    "bad_code": "The volume does not contain a recognized file system. Please make sure that all required file system drivers are loaded and that the volume is not corrupted.",
    "solution_desc": "<p>Avoid clicking <code>Format disk</code> as it initializes a new file system and complicates recovery. First, attempt a non-destructive file system structural repair using <code>chkdsk</code>. If Windows reports <code>CHKDSK is not available for RAW drives</code>, inspect and restore the damaged partition headers using <code>TestDisk</code>.</p>",
    "good_code": "# 1. Open Command Prompt as Administrator and attempt filesystem check:\nchkdsk E: /f /r\n\n# 2. If CHKDSK reports 'RAW drives not supported', use TestDisk utility:\n# Download and extract TestDisk from cgsecurity.org, then launch:\ntestdisk_win.exe\n\n# Navigation steps in TestDisk CLI:\n# -> Select [Create] to start a new log file\n# -> Choose the affected external disk (e.g., /dev/sdb) -> [Proceed]\n# -> Select partition table type (usually [Intel] for MBR or [EFI GPT])\n# -> Select [Analyse] -> [Quick Search]\n# -> Highlight the found partition, press 'P' to list files and confirm readability\n# -> Press 'Enter' -> Select [Write] to commit the restored partition table to disk\n# -> Restart Windows and reconnect the drive",
    "verification": "<p>Open File Explorer or run <code>Get-Volume</code> in PowerShell. Confirm the drive letter mounts with its original volume label and the file system indicates <code>NTFS</code> or <code>exFAT</code> rather than <code>RAW</code>, with directory structures intact.</p>",
    "date": "2026-12-24",
    "id": 1798117274,
    "type": "error"
});