window.onPostDataLoaded({
    "title": "Fix Stubborn Word Horizontal Line Under Header or Text",
    "slug": "fix-word-stubborn-horizontal-line-border",
    "language": "Office",
    "code": "WORD_STUBBORN_BORDER",
    "tags": [
        "Office",
        "Windows",
        "Error Fix"
    ],
    "analysis": "<p>When typing three hyphens (<code>---</code>), underscores (<code>___</code>), or equals signs (<code>===</code>) followed by Enter, Microsoft Word automatically converts them into a horizontal line. Users often try clicking, selecting, or pressing <code>Backspace</code> or <code>Delete</code>, but the line refuses to budge. This happens because the line is not an independent graphic shape or drawing object; it is an applied paragraph border attached to the paragraph directly above it.</p>",
    "root_cause": "Word's <code>AutoFormat As You Type</code> rule converts repeated delimiter characters into a paragraph bottom border (<code>BorderBottom</code>) style rather than an inline graphical separator.",
    "bad_code": "Symptom: Typing '---' + Enter creates a line that cannot be highlighted, selected with mouse cursor, or deleted with Backspace/Delete.",
    "solution_desc": "<p>Remove the border formatting by targeting the paragraph immediately preceding the line:</p><ol><li>Click your cursor directly into the paragraph immediately above the line (or inside the header text if the line is attached to a header).</li><li>On the <code>Home</code> tab, locate the <code>Paragraph</code> group.</li><li>Click the dropdown arrow next to the <code>Borders</code> icon.</li><li>Select <code>No Border</code>.</li><li>If the line persists across multiple lines, select the paragraph above and below the line, then press <code>Ctrl + Q</code> to reset paragraph formatting to default.</li></ol>",
    "good_code": "Quick Shortcut:\n1. Place cursor directly above the line.\n2. Press: Ctrl + Q (Resets paragraph formatting to style defaults)\n\nRibbon Navigation:\nHome Tab -> Paragraph Group -> Borders Dropdown -> Select 'No Border'\n\nDisable Permanent Behavior:\nFile -> Options -> Proofing -> AutoCorrect Options -> 'AutoFormat As You Type' -> Uncheck 'Border lines'",
    "verification": "Place the cursor above where the line used to be and press <code>Enter</code>. Confirm that text flows naturally without any border lines reappearing.",
    "date": "2027-01-02",
    "id": 1798862776,
    "type": "error"
});