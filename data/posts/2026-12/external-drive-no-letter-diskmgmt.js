window.onPostDataLoaded({
    "index": 0,
    "type": "error",
    "title": "External Drive Spins Up But No Drive Letter in Disk Management",
    "slug": "external-drive-no-letter-diskmgmt",
    "language": "Windows",
    "code": "NO_DRIVE_LETTER",
    "tags": [
        "Windows",
        "Hardware",
        "Error Fix"
    ],
    "analysis": "<p>When an external hard drive physically powers up\u2014meaning you feel it spinning or see its LED indicator light up\u2014but Windows File Explorer fails to display a drive letter, it usually means the operating system detects the hardware bus but hasn't successfully mounted the file system volume.</p><p>Checking <code>diskmgmt.msc</code> (Disk Management) typically reveals the drive listed as <code>Unallocated</code>, <code>Not Initialized</code>, or simply missing a drive letter entirely.</p>",
    "root_cause": "The file system volume lacks an assigned mount point (drive letter), the partition table has become RAW, or Windows auto-assignment failed due to a conflicting signature collision.",
    "bad_code": "Drive spins up, LED is solid, but Explorer shows nothing and Disk Management shows unassigned or RAW partition.",
    "solution_desc": "<p>To resolve this, you need to manually assign or change the drive letter using Disk Management or Command Prompt. Follow these steps:</p><p>1. Press <code>Win + X</code> and select <code>Disk Management</code> (or run <code>diskmgmt.msc</code>).</p><p>2. Locate your external drive in the lower pane, right-click its primary partition, and select <code>Change Drive Letter and Paths...</code>.</p><p>3. Click <code>Add</code>, choose an available letter from the dropdown list, and click <code>OK</code>.</p><p>4. If the drive shows as <code>RAW</code> or unallocated and you cannot assign a letter without formatting, use <code>chkdsk</code> via an elevated terminal to repair file system corruption.</p>",
    "good_code": "diskpart\nlist disk\nselect disk X\ndetail disk\nassign letter=E",
    "verification": "Open File Explorer and verify that the external drive now appears with its assigned letter and is fully accessible.",
    "date": "2026-12-28",
    "id": 1798430731
});