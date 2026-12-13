window.onPostDataLoaded({
    "title": "Fix Android ADB Devices Unauthorized on Windows",
    "slug": "android-adb-unauthorized-windows-fix",
    "language": "Windows",
    "code": "device unauthorized",
    "tags": [
        "Windows",
        "Hardware",
        "Error Fix"
    ],
    "analysis": "<p>When running <code>adb devices</code> in the terminal, your connected Android device shows up as <code>unauthorized</code> or the list remains completely empty. This happens because the target machine's RSA public key has not been explicitly trusted by the Android device yet, or the generic Windows USB drivers fail to recognize the device interface.</p>",
    "root_cause": "The RSA security fingerprint authorization popup was ignored/timed out on the phone, or the Windows OEM USB drivers are missing the hardware vendor ID in the local adb_usb.ini file.",
    "bad_code": "List of devices attached\nHT924TM00001    unauthorized",
    "solution_desc": "Revoke USB debugging authorizations on your phone, restart the ADB server daemon with administrative privileges, and re-accept the RSA prompt on your device screen.",
    "good_code": "adb kill-server\nadb start-server\nadb devices",
    "verification": "Running <code>adb devices</code> should now successfully display your device serial number followed by the status <code>device</code> instead of unauthorized.",
    "date": "2026-12-13",
    "id": 1797159255,
    "type": "error"
});