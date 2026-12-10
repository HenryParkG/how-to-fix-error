window.onPostDataLoaded({
    "title": "Fix macOS External Drive Read-Only NTFS Error",
    "slug": "fix-macos-external-drive-read-only-ntfs",
    "language": "macOS",
    "code": "NTFS_READ_ONLY",
    "tags": [
        "macOS",
        "Hardware",
        "Error Fix"
    ],
    "analysis": "<p>When connecting an external hard drive or USB flash drive formatted with the Windows NTFS file system to a Mac, macOS natively mounts the drive in <strong>read-only</strong> mode. Users can view and copy files off the drive, but cannot modify, delete, or write new files to it.</p>",
    "root_cause": "macOS has full read support for the proprietary Microsoft NTFS file system out of the box, but lacks safe, native write capabilities due to licensing limitations.",
    "bad_code": "Unable to copy files to 'MyExternalDrive'; paste option is greyed out and files show a lock icon.",
    "solution_desc": "If you need cross-platform read/write access without third-party software, the best approach is to back up your data and reformat the drive to <code>exFAT</code> via Disk Utility. If you must keep NTFS, you can install certified third-party drivers like <code>Microsoft NTFS for Mac by Tuxera</code> or enable experimental native write support via Terminal.",
    "good_code": "# To reformat the drive to exFAT (WARNING: Erases all data)\n1. Open Disk Utility from Applications > Utilities\n2. Select your external drive in the left sidebar\n3. Click Erase, choose 'ExFAT' as the format, and click Erase\n\n# Alternative: Enable experimental native NTFS write in Terminal\nsudo nano /etc/fstab\n# Add line: LABEL=YourDriveName none ntfs rw,auto,nobrowse",
    "verification": "Open Terminal and run <code>mount</code> to verify the drive is mounted with <code>read-write</code> permissions, or attempt to create a new folder directly on the external drive volume.",
    "date": "2026-12-10",
    "id": 1796904297,
    "type": "error"
});