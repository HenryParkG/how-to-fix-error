window.onPostDataLoaded({
    "title": "Fix Matplotlib Korean Fonts Showing as Squares (\u25a1\u25a1\u25a1)",
    "slug": "matplotlib-seaborn-korean-font-squares-fix",
    "language": "Python",
    "code": "GLYPH_NOT_FOUND",
    "tags": [
        "Python",
        "Linux",
        "Windows",
        "macOS",
        "Error Fix"
    ],
    "analysis": "<p>When rendering charts with Korean titles, axis labels, or legends in Matplotlib and Seaborn, Korean characters often render as empty rectangular boxes or squares (\u25a1\u25a1\u25a1). This is accompanied by runtime warnings such as <code>UserWarning: Glyph missing from current font</code>.</p><p>Matplotlib defaults to the <code>DejaVu Sans</code> font family, which contains standard Latin and mathematical glyphs but lacks CJK (Chinese, Japanese, Korean) Unicode character sets.</p>",
    "root_cause": "Matplotlib's default font family <code>DejaVu Sans</code> does not contain glyph mappings for Korean Unicode blocks (Hangul Syllables <code>AC00-D7A3</code>). Additionally, Matplotlib enforces a negative sign glyph issue when swapping fonts unless <code>axes.unicode_minus</code> is disabled.",
    "bad_code": "import matplotlib.pyplot as plt\nimport seaborn as sns\n\nsns.set_theme()\nplt.title(\"\uc6d4\ubcc4 \ub9e4\ucd9c \ub3d9\ud5a5\")\nplt.xlabel(\"\uae30\uac04 (\uc6d4)\")\nplt.ylabel(\"\ub9e4\ucd9c\uc561 (-10% \ub300\ube44)\")\nplt.plot([1, 2, 3], [-10, 20, 30])\nplt.show()\n# Warning: Glyph 50900 (\\uc6d4) missing from font(s) DejaVu Sans.",
    "solution_desc": "<p>Configure Matplotlib to use a native Korean font installed on your operating system, and set <code>rcParams['axes.unicode_minus'] = False</code> to prevent the hyphen/minus symbol from rendering as an empty square.</p><p>Alternatively, install the <code>koreanize-matplotlib</code> package for an automated cross-platform solution.</p>",
    "good_code": "# Option 1: Native Matplotlib rcParams (Cross-Platform)\nimport platform\nimport matplotlib.pyplot as plt\n\nos_name = platform.system()\nif os_name == \"Windows\":\n    plt.rc(\"font\", family=\"Malgun Gothic\")\nelif os_name == \"Darwin\":  # macOS\n    plt.rc(\"font\", family=\"AppleGothic\")\nelse:  # Linux (Ubuntu/Debian)\n    # Requires: sudo apt-get install fonts-nanum\n    plt.rc(\"font\", family=\"NanumGothic\")\n\n# Ensure minus signs render correctly\nplt.rcParams[\"axes.unicode_minus\"] = False\n\n# Option 2: Plug-and-play package\n# pip install koreanize-matplotlib\n# import koreanize_matplotlib",
    "verification": "Run a test plot with Korean characters and negative values. If the title, labels, and negative axis numbers display cleanly without any <code>UserWarning: Glyph missing</code> messages in the terminal, the font mapping is functional.",
    "date": "2026-12-30",
    "id": 1798637466,
    "type": "error"
});