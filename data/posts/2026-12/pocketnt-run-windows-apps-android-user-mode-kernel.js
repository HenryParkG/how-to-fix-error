window.onPostDataLoaded({
    "title": "PocketNT: Run Windows Apps on Android Without a VM",
    "slug": "pocketnt-run-windows-apps-android-user-mode-kernel",
    "language": "C++",
    "code": "Trend",
    "tags": [
        "Tech Trend",
        "GitHub",
        "Linux"
    ],
    "analysis": "<p><code>PocketNT</code> has gained rapid traction on GitHub because it avoids the massive memory and CPU overhead of standard virtual machines or emulators like QEMU. By providing a user-mode NT kernel layer inside Android userspace, it runs Windows ARM64 binaries natively and executes x86/x64 software using Microsoft's own built-in translation architecture.</p>",
    "root_cause": "Implements a custom user-mode NT kernel subsystem that translates <code>ntdll.dll</code> and native system calls directly into Linux/Android primitives, leveraging Windows WOW64 and ARM64EC translation binaries without kernel modifications or root access.",
    "bad_code": "git clone https://github.com/everettjf/PocketNT.git && cd PocketNT",
    "solution_desc": "Best suited for executing lightweight Windows utility tools, running native ARM64 Windows console applications, reverse engineering, and studying Windows NT system call architecture on mobile hardware without deploying a full guest OS.",
    "good_code": "# Compile PocketNT loader using Android NDK toolchain\nndk-build NDK_PROJECT_PATH=. APP_BUILD_SCRIPT=Android.mk\n\n# Run target PE binary through PocketNT user-mode loader in Android shell\n./pocketnt_loader /data/local/tmp/notepad_arm64.exe",
    "verification": "Track releases and PRs on <code>github.com/everettjf/PocketNT</code>. Verify execution by launching standard PE console utilities in Termux or an ADB shell to confirm system call emulation and process exit codes.",
    "date": "2026-12-29",
    "id": 1798553716,
    "type": "trend"
});