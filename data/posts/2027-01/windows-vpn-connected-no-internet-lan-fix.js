window.onPostDataLoaded({
    "title": "Fix Windows VPN Connected but No Internet or LAN Access",
    "slug": "windows-vpn-connected-no-internet-lan-fix",
    "language": "Windows",
    "code": "VPN_NO_TRAFFIC",
    "tags": [
        "Windows",
        "Network",
        "PowerShell",
        "Error Fix"
    ],
    "analysis": "<p>When connected to a VPN on Windows, local LAN devices become inaccessible and web browsing fails even though the adapter status shows <code>Connected, Secured</code>.</p>",
    "root_cause": "Windows automatically configures the default gateway of the remote network interface as priority <code>0.0.0.0/0</code>, overriding local network routing without enabling split tunneling or while misconfiguring primary DNS servers.",
    "bad_code": "# Local routing fails while VPN is connected\nping 192.168.1.1\n# Destination host unreachable",
    "solution_desc": "Enable split tunneling via PowerShell or adapter IPv4 properties so general internet and local subnet traffic bypass the remote VPN gateway.",
    "good_code": "# 1. Enable Split Tunneling for the VPN connection\nSet-VpnConnection -Name \"WorkVPN\" -SplitTunneling $True\n\n# 2. Add explicit subnet route to target remote corporate resources\nAdd-VpnConnectionRoute -ConnectionName \"WorkVPN\" -DestinationPrefix \"10.0.0.0/8\"\n\n# 3. Flush DNS client cache\nClear-DnsClientCache",
    "verification": "Run <code>tracert 1.1.1.1</code> to confirm local traffic routes through your local ISP gateway, and run <code>ping 192.168.1.1</code> to confirm local LAN devices are reachable.",
    "date": "2027-01-01",
    "id": 1798812822,
    "type": "error"
});