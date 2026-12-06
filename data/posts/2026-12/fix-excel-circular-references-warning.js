window.onPostDataLoaded({
    "title": "Fix Excel Circular References Warning and Locate Errors",
    "slug": "fix-excel-circular-references-warning",
    "language": "Office",
    "code": "CIRCULAR_REF",
    "tags": [
        "Office",
        "Windows",
        "macOS",
        "Error Fix"
    ],
    "analysis": "<p>When opening or calculating a workbook, Excel prompts the warning: <em>\"There are one or more circular references where a formula refers to its own cell either directly or indirectly.\"</em> This freezes dynamic evaluation, causes calculations to return incorrect static values (often 0), and can degrade calculation performance across multi-sheet workbooks.</p>",
    "root_cause": "A formula directly or indirectly includes its own target cell inside its calculation chain (for example, putting <code>=SUM(A1:A10)</code> inside cell <code>A10</code>), creating an infinite dependency loop that Excel cannot resolve without explicit iterative calculation settings enabled.",
    "bad_code": "Formula in cell A10:\n=SUM(A1:A10)\n\nPopup Warning:\nThere are one or more circular references where a formula refers to its own cell either directly or indirectly. This might cause them to calculate incorrectly.",
    "solution_desc": "<p>Locate the offending cell using built-in auditing tools, fix the formula range, or enable iterative calculations if recursion is intended:</p><p>1. Go to the <strong>Formulas</strong> tab in the ribbon.</p><p>2. Click the dropdown arrow next to <strong>Error Checking</strong>.</p><p>3. Hover over <strong>Circular References</strong> and click the cell coordinate listed.</p><p>4. Correct the formula range so it does not include the cell itself.</p><p>5. If deliberate iterative logic is required (e.g., convergence models), enable iterative calculations in Excel Options.</p>",
    "good_code": "# Corrected formula for cell A10 (excluding A10 itself):\n=SUM(A1:A9)\n\n# Optional: To enable deliberate Iterative Calculation (Windows):\nFile > Options > Formulas > Check 'Enable iterative calculation' > Set Maximum Iterations: 100",
    "verification": "Check the bottom status bar in Excel. The word <code>Circular References</code> with a cell coordinate should disappear, and recalculating with <code>Ctrl + Alt + F9</code> completes without modal warnings.",
    "date": "2026-12-06",
    "id": 1796568964,
    "type": "error"
});