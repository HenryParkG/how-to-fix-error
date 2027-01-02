window.onPostDataLoaded({
    "title": "Fix Windows Phone Link Failing to Pair or Sync SMS",
    "slug": "fix-windows-phone-link-sync-sms-pairing-error",
    "language": "Windows",
    "code": "PHONE_LINK_SYNC_FAIL",
    "tags": [
        "Windows",
        "Network",
        "Error Fix"
    ],
    "analysis": "<p>Windows Phone Link (Link to Windows) stalls during QR code pairing, fails to connect to the paired Android device, or abruptly halts SMS and notification syncing. This occurs when local session tokens become corrupt in the Windows app cache, or when Android aggressive battery-saving features revoke background network sockets for the companion service.</p>",
    "root_cause": "Background process suspension by Android battery optimization and corrupted local app cache in <code>Microsoft.YourPhone_8wekyb3d8bbwe</code> preventing persistent cross-device TLS synchronization.",
    "bad_code": "Phone Link: We can't connect to your phone. Check that your PC and phone are connected to the same Wi-Fi network and turned on.",
    "solution_desc": "<p>1. On your Android phone, go to <code>Settings > Apps > Link to Windows > Battery</code> and set it to <code>Unrestricted</code>.</p><p>2. Enable <code>Allow background data usage</code> and <code>Allow data usage while Data saver is on</code> under Mobile Data permissions.</p><p>3. On Windows, reset the companion package via PowerShell or through <code>Settings > Apps > Installed apps > Phone Link > Advanced options > Reset</code>.</p><p>4. Re-open Phone Link and pair the devices again via QR code.</p>",
    "good_code": "# PowerShell (Run as Administrator)\nGet-AppxPackage *YourPhone* | Reset-AppxPackage\n\n# Android Settings:\n# Settings > Apps > Link to Windows > Permissions > SMS & Notifications -> Allow\n# Settings > Apps > Link to Windows > Battery -> Unrestricted",
    "verification": "<p>Open Phone Link on your Windows PC and verify that the status indicator shows <code>Connected</code>. Send a test SMS to the device; the message and desktop alert should appear simultaneously without manual refresh.</p>",
    "date": "2027-01-02",
    "id": 1798894455,
    "type": "error"
});