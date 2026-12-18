window.onPostDataLoaded({
    "title": "Fix Android USB Only Charging and Not Showing MTP Storage",
    "slug": "fix-android-usb-only-charging-no-mtp-storage",
    "language": "Hardware",
    "code": "MTP_NOT_DETECTED",
    "tags": [
        "Hardware",
        "Windows",
        "Linux",
        "Error Fix"
    ],
    "analysis": "<p>Connecting an Android device to a PC via USB often results in the phone drawing power without exposing internal storage. The host operating system does not prompt for Media Transfer Protocol (MTP), and file managers cannot mount the device.</p><p>This occurs when the connection is locked to charge-only mode, the USB cable lacks dedicated D+ and D- data lines, or the host machine has outdated or mismatched MTP driver bindings.</p>",
    "root_cause": "The device handshake defaults to <code>USB_MODE_CHARGING</code> rather than <code>USB_MODE_MTP</code>, or a power-only cable physically lacks data lines, preventing OS enumeration under USB class <code>06/01/01</code>.",
    "bad_code": "Device Manager: Unknown USB Device (Device Descriptor Request Failed)\nFile Explorer: Displays no portable device under 'This PC'\nlsusb (Linux): ID 18d1:4ee7 Google Inc. Nexus/Pixel (Charge Only mode, no MTP endpoint)",
    "solution_desc": "<p>Follow these steps to restore data transfer:</p><ol><li>Unlock your phone before plugging in the cable.</li><li>Swipe down to view the notification shade, tap <code>Charging this device via USB</code>, and change the selection to <code>File Transfer / Android Auto</code>.</li><li>If the prompt does not appear, test with a certified data cable.</li><li>Set MTP as the default in Developer Options: Go to <code>Settings > System > Developer options > Default USB configuration</code> and select <code>File Transfer</code>.</li><li>On Windows, open <code>Device Manager</code>, locate the device under <code>Portable Devices</code> or <code>Other Devices</code>, select <code>Update driver > Browse my computer > Let me pick from a list</code>, and select <code>MTP USB Device</code>.</li></ol>",
    "good_code": "# Windows Device Manager shortcut to inspect drivers\ndevmgmt.msc\n\n# Linux MTP setup verification and mounting tools\nsudo apt install jmtpfs mtp-tools\nlsusb\njmtpfs /media/android",
    "verification": "<p>Verify the fix by opening File Explorer on Windows to check for the phone's model name under <code>This PC</code>, or run <code>mtp-detect</code> on Linux to confirm valid MTP endpoint responses.</p>",
    "date": "2026-12-18",
    "id": 1797594555,
    "type": "error"
});