window.onPostDataLoaded({
    "title": "Fix Unknown USB Device (Port Reset Failed) on Windows",
    "slug": "fix-unknown-usb-device-port-reset-failed-windows",
    "language": "Windows",
    "code": "PORT_RESET_FAILED",
    "tags": [
        "Windows",
        "Hardware",
        "PowerShell",
        "Error Fix"
    ],
    "analysis": "<p>When plugging in a USB 3.0 flash drive, external hard drive, or peripheral on Windows, the device fails to enumerate and presents a yellow exclamation mark in Device Manager. The system displays <code>Unknown USB Device (Port Reset Failed)</code> with error Code 43, or the USB port intermittently cuts power and disconnects during heavy data transfer.</p>",
    "root_cause": "The USB xHCI host controller fails to complete a port reset handshake because the USB port enters an unresponsive low-power state (D3cold), or Windows USB Selective Suspend abruptly drops VBUS power to the port.",
    "bad_code": "Device Manager Status:\nUnknown USB Device (Port Reset Failed)\nWindows has stopped this device because it has reported problems. (Code 43)\nA request for the USB device descriptor failed.",
    "solution_desc": "<p>1. Disable USB selective suspend across all active power plans using <code>powercfg</code>.</p><p>2. Open <code>Device Manager</code>, expand <code>Universal Serial Bus controllers</code>, open each <code>USB Root Hub (USB 3.0)</code>, switch to the <code>Power Management</code> tab, and uncheck <code>Allow the computer to turn off this device to save power</code>.</p><p>3. Perform a hardware power cycle (drain flea power): shutdown the PC, unplug the AC power cord, hold the physical power button for 30 seconds, and reconnect power.</p>",
    "good_code": "# Run in an elevated PowerShell to disable USB selective suspend\npowercfg /SETACVALUEINDEX SCHEME_CURRENT 2a737441-1930-4402-8d77-b2bebba4d5a0 48e6b7a6-50f5-4782-a5d4-53bb8f07e226 0\npowercfg /SETDCVALUEINDEX SCHEME_CURRENT 2a737441-1930-4402-8d77-b2bebba4d5a0 48e6b7a6-50f5-4782-a5d4-53bb8f07e226 0\npowercfg /SETACTIVE SCHEME_CURRENT",
    "verification": "Open <code>devmgmt.msc</code>, expand <code>Universal Serial Bus controllers</code>, reconnect the device, and confirm it enumerates under its legitimate vendor name without any yellow warning icons or <code>Code 43</code> warnings.",
    "date": "2026-12-20",
    "id": 1797779091,
    "type": "error"
});