window.onPostDataLoaded({
    "title": "Fix macOS Caps Lock Language Toggle Delay and Input Freeze",
    "slug": "fix-macos-caps-lock-language-toggle-delay-freeze",
    "language": "macOS",
    "code": "IME_SWITCH_LAG",
    "tags": [
        "macOS",
        "Error Fix"
    ],
    "analysis": "<p>When using the <code>Caps Lock</code> key to switch between Latin (ABC) and Korean (Hangul) or other multilingual input sources on macOS Sonoma or Sequoia, fast typing causes missed switch triggers, dropped characters, or momentary input freezes. The menu bar input menu lags behind physical keypresses.</p>",
    "root_cause": "Apple builds an intentional hardware/kernel-level debounce delay into <code>Caps Lock</code> to prevent accidental capitalization. When mapped as an input source switcher, rapid keypresses fall within this debounce window, causing the system to ignore the toggle event or overload <code>com.apple.TextInputMenuAgent</code>.",
    "bad_code": "Caps Lock tap -> input mode fails to switch -> Hangul entered as romanized Latin characters -> TextInputMenuAgent CPU spikes briefly",
    "solution_desc": "<p>Disable the native Caps Lock input switch option in System Settings. Instead, remap Caps Lock to an unused function key such as <code>F18</code> at the kernel HID level using <code>hidutil</code>, and assign that function key to toggle input sources instantly without debounce delay.</p>",
    "good_code": "# 1. Reset hung text input daemon\nkillall TextInputMenuAgent\n\n# 2. Remap Caps Lock (0x700000039) to F18 (0x70000006D) without debounce delay\nhidutil property --set '{\"UserKeyMapping\":[{\"HIDKeyboardModifierMappingSrc\":0x700000039,\"HIDKeyboardModifierMappingDst\":0x70000006D}]}'\n\n# 3. Configure shortcut:\n# Open System Settings -> Keyboard -> Keyboard Shortcuts -> Input Sources\n# Double-click 'Select next source in Input menu' and press Caps Lock (now detected as F18)",
    "verification": "<p>Open TextEdit or Terminal and tap <code>Caps Lock</code> at high speed while typing. Confirm the input source switches instantly on each press with zero dropped keystrokes or UI beachballs.</p>",
    "date": "2026-12-05",
    "id": 1796482722,
    "type": "error"
});