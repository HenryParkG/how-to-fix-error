window.onPostDataLoaded({
    "title": "Fix CMD Syntax Error in Batch File Loops and Quotes",
    "slug": "cmd-syntax-command-incorrect-batch-loops-quotes",
    "language": "CMD",
    "code": "SYNTAX_ERROR",
    "tags": [
        "CMD",
        "Windows",
        "Error Fix"
    ],
    "analysis": "<p>In Windows Command Prompt, executing a batch script containing <code>FOR</code> loops or parenthesized <code>IF</code> statements frequently produces <code>The syntax of the command is incorrect</code>. This error is triggered when paths with spaces, special characters, or unquoted variables are parsed prematurely at script interpretation time.</p>",
    "root_cause": "Batch scripts parse entire parenthesized blocks before execution. Using percent expansion like <code>%VAR%</code> evaluates the variable immediately, breaking syntax if the value contains spaces, quotes, or empty strings. Unmatched double quotes during variable assignment also corrupt statement boundaries.",
    "bad_code": "@echo off\nfor /f \"tokens=*\" %%a in ('dir /b') do (\n    set file=%%a\n    if %file%==test.txt (\n        echo Found: %file%\n    )\n)",
    "solution_desc": "Enable delayed environment variable expansion using <code>setlocal enabledelayedexpansion</code>. Wrap variable assignments and evaluations in protective quotes, and reference loop-scoped variables using exclamation marks <code>!VAR!</code> instead of percent signs.",
    "good_code": "@echo off\nsetlocal enabledelayedexpansion\n\nfor /f \"delims=\" %%a in ('dir /b') do (\n    set \"file=%%a\"\n    if /i \"!file!\"==\"test.txt\" (\n        echo Found: !file!\n    )\n)",
    "verification": "Execute the batch script against files containing spaces and special characters. Verify the script runs to completion and exits with code <code>0</code> without throwing syntax termination warnings.",
    "date": "2026-12-27",
    "id": 1798374478,
    "type": "error"
});