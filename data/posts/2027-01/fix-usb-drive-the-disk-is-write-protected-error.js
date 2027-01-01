window.onPostDataLoaded({
    "title": "Fix USB Drive 'The Disk Is Write Protected' Error",
    "slug": "fix-usb-drive-the-disk-is-write-protected-error",
    "language": "Windows",
    "code": "WRITE_PROTECTED",
    "tags": [
        "Windows",
        "CMD",
        "Hardware",
        "Error Fix"
    ],
    "analysis": "<p>When attempting to copy files, delete content, or format a USB flash drive in Windows, File Explorer stops the operation and displays the prompt: <code>The disk is write protected. Remove the write-protection or use another disk.</code></p>",
    "root_cause": "The storage volume or partition table has the hardware or software <code>readonly</code> attribute enabled, marking the partition immutable at the disk controller or volume driver level.",
    "bad_code": "The disk is write protected. Remove the write-protection or use another disk.",
    "solution_desc": "<p>Clear the read-only attribute using the built-in Windows <code>diskpart</code> command-line utility:</p><ol><li>Press <code>Win + X</code> and select <b>Terminal (Admin)</b> or <b>Command Prompt (Admin)</b>.</li><li>Launch the partition tool by executing <code>diskpart</code>.</li><li>List all connected physical drives using <code>list disk</code>.</li><li>Identify the target USB drive number and run <code>select disk X</code> (replace <code>X</code> with the actual drive index).</li><li>Clear the flag by running <code>attributes disk clear readonly</code>.</li><li>Type <code>exit</code> to terminate the session.</li></ol>",
    "good_code": "diskpart\nlist disk\nselect disk 1\nattributes disk clear readonly\nexit",
    "verification": "Re-enter <code>diskpart</code>, select the USB drive, and run <code>detail disk</code>. Verify that both <code>Read-only</code> and <code>Current Read-only State</code> display <code>No</code>, then copy a test file to the drive.",
    "date": "2027-01-01",
    "id": 1798778469,
    "type": "error"
});