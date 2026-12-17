window.onPostDataLoaded({
    "title": "Fix Windows Ethernet Unidentified Network and 169.254 APIPA",
    "slug": "fix-windows-ethernet-unidentified-network-apipa-169-254",
    "language": "Windows",
    "code": "APIPA_169_254",
    "tags": [
        "Windows",
        "Network",
        "PowerShell",
        "CMD",
        "Error Fix"
    ],
    "analysis": "<p>When connecting via an Ethernet cable on Windows, the network status may show <code>Unidentified network</code> or state <code>Ethernet doesn't have a valid IP configuration</code>.</p><p>Opening <code>ipconfig</code> reveals an IPv4 address starting with <code>169.254.x.x</code>, indicating that Automatic Private IP Addressing (APIPA) kicked in because Windows failed to obtain a DHCP lease from your router or gateway.</p>",
    "root_cause": "The Windows DHCP Client failed to receive a DHCP offer from the local gateway due to corrupted Winsock/TCP/IP stacks, driver power-state conflicts, or incorrect Fast Startup wake behavior.",
    "bad_code": "Ethernet adapter Ethernet:\n   Connection-specific DNS Suffix  . :\n   Autoconfiguration IPv4 Address . . : 169.254.182.45\n   Subnet Mask . . . . . . . . . . . : 255.255.0.0\n   Default Gateway . . . . . . . . . :",
    "solution_desc": "<p>Open an elevated Command Prompt or PowerShell terminal as Administrator.</p><p>Reset the network stack using <code>netsh winsock reset</code> and clear the TCP/IP catalog with <code>netsh int ip reset</code>.</p><p>Flush the DNS resolver cache and trigger a fresh DHCP discovery negotiation using <code>ipconfig /release</code> followed by <code>ipconfig /renew</code>.</p><p>Restart Windows to apply complete socket catalog changes.</p>",
    "good_code": "# Run in Administrator Command Prompt or PowerShell\nnetsh winsock reset\nnetsh int ip reset\nipconfig /flushdns\nipconfig /release\nipconfig /renew\nshutdown /r /t 0",
    "verification": "After rebooting, run <code>ipconfig</code> in CMD or PowerShell. Confirm that <code>IPv4 Address</code> displays a standard local subnet (e.g., <code>192.168.x.x</code> or <code>10.x.x.x</code>) and that <code>Default Gateway</code> is populated.",
    "date": "2026-12-17",
    "id": 1797509211,
    "type": "error"
});