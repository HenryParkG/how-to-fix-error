window.onPostDataLoaded({
    "title": "Fix Valorant VAN 9003 TPM 2.0 and Secure Boot Error",
    "slug": "fix-valorant-van-9003-tpm-secure-boot-windows-11",
    "language": "Gaming",
    "code": "VAN_9003",
    "tags": [
        "Gaming",
        "Windows",
        "Hardware",
        "Error Fix"
    ],
    "analysis": "<p>Launching Valorant on Windows 11 fails with a Vanguard popup stating: <code>VAN 9003: This build of Vanguard requires TPM version 2.0 and Secure Boot to be enabled in order to play</code>. Windows 11 mandates these hardware security features, and Riot Vanguard kernel driver blocks startup if the motherboard firmware reports either feature as disabled or operating under legacy mode.</p>",
    "root_cause": "The Riot Vanguard kernel service (<code>vgk.sys</code>) verifies UEFI security parameters at boot time. The error triggers when the motherboard BIOS runs in legacy <code>CSM</code> (Compatibility Support Module) mode instead of pure UEFI, when the disk uses an <code>MBR</code> partition scheme instead of <code>GPT</code>, or when <code>Secure Boot</code> and <code>TPM 2.0</code> (Intel PTT / AMD fTPM) are toggled off in firmware settings.",
    "bad_code": "VAN 9003: This build of Vanguard requires TPM version 2.0 and Secure Boot to be enabled in order to play.",
    "solution_desc": "Verify that your Windows partition style is <code>GPT</code>. Then reboot into motherboard UEFI/BIOS settings, disable <code>CSM Support</code>, enable <code>Secure Boot</code> (set mode to <code>Standard</code>), and toggle on <code>AMD fTPM</code> (for AMD processors) or <code>Intel PTT</code> (for Intel processors). Save changes, reboot into Windows, and ensure the <code>vgc</code> service is running.",
    "good_code": ":: 1. Check current TPM and Secure Boot status in Windows\ntpm.msc\npowershell -Command \"Confirm-SecureBootUEFI\"\n\n:: 2. If disk is MBR, convert to GPT without data loss (Run in Admin CMD)\nmbr2gpt /validate /allowFullOS\nmbr2gpt /convert /allowFullOS\n\n:: 3. Ensure Vanguard services are set to automatic start\nsc config vgc start= demand\nsc config vgk start= system\nnet start vgc",
    "verification": "Open PowerShell and run <code>Confirm-SecureBootUEFI</code>; it should return <code>True</code>. Launch the Riot Client and start Valorant to confirm the client launches into the main lobby without the <code>VAN 9003</code> prompt.",
    "date": "2026-12-12",
    "id": 1797080436,
    "type": "error"
});