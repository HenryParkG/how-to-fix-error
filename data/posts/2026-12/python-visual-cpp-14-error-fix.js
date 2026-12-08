window.onPostDataLoaded({
    "title": "Fix Python MS Visual C++ 14.0 Error",
    "slug": "python-visual-cpp-14-error-fix",
    "language": "Python",
    "code": "MSVC140_REQUIRED",
    "tags": [
        "Python",
        "Windows",
        "Error Fix"
    ],
    "analysis": "<p>When attempting to install certain Python packages via pip on Windows, the installation process suddenly halts and throws a long compilation traceback ending with an error stating that Microsoft Visual C++ 14.0 or greater is required.</p>",
    "root_cause": "The Python package you are trying to install contains C/C++ extensions that must be compiled locally on your machine during setup. Because your environment lacks a compatible C++ compiler toolchain (such as MSVC), the setup script fails.",
    "bad_code": "error: Microsoft Visual C++ 14.0 or greater is required. Get it with \"Microsoft C++ Build Tools\": https://visualstudio.microsoft.com/visual-cpp-build-tools/",
    "solution_desc": "Instead of downloading the massive Visual Studio IDE, you can quickly install just the lightweight build tools. Download the <code>Microsoft C++ Build Tools</code> installer, run it, and check the box for <code>Desktop development with C++</code>. Ensure that MSVC v14x build tools and the Windows 10/11 SDK are selected in the installation details panel on the right side.",
    "good_code": "winget install Microsoft.VisualStudio.2022.BuildTools --override \"--wait --quiet --add Microsoft.VisualStudio.Workload.VCTools --includeRecommended\"",
    "verification": "After installation completes and you restart your terminal, run <code>pip install <package-name></code> again to confirm that the package compiles and installs successfully without throwing the MSVC error.",
    "date": "2026-12-08",
    "id": 1796722091,
    "type": "error"
});