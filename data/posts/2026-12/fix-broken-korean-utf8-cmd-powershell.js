window.onPostDataLoaded({
    "title": "Fix Broken Korean and UTF-8 Text in CMD and PowerShell",
    "slug": "fix-broken-korean-utf8-cmd-powershell",
    "language": "PowerShell",
    "code": "CHCP_UTF8",
    "tags": [
        "Windows",
        "PowerShell",
        "CMD",
        "Error Fix"
    ],
    "analysis": "<p>Korean Hangul and standard UTF-8 characters render as broken question marks (<code>???</code>), mojibake, or garbled symbols inside Windows Command Prompt (cmd.exe) and Windows PowerShell. This happens when the console session runs under legacy locale-specific OEM code pages.</p>",
    "root_cause": "The default console code page is set to legacy encodings such as <code>949</code> (Korean EUC-KR) or <code>437</code> (OEM US) instead of code page <code>65001</code> (UTF-8), combined with standard output streams defaulting to ANSI encodings.",
    "bad_code": "type korean_text.txt\n# Output:  ?? ??? ??",
    "solution_desc": "Switch the active console code page to <code>65001</code> using <code>chcp</code> and configure the PowerShell output streams to use UTF-8 encoding in your profile.",
    "good_code": "# Run immediately or add to your PowerShell $PROFILE:\n[Console]::OutputEncoding = [System.Text.Encoding]::UTF8\n$OutputEncoding = [System.Text.Encoding]::UTF8\nchcp 65001 > $null",
    "verification": "Execute <code>chcp</code> to confirm the terminal reports <code>Active code page: 65001</code>, then print or read any UTF-8 Korean file to verify clear text rendering.",
    "date": "2026-12-05",
    "id": 1796447774,
    "type": "error"
});