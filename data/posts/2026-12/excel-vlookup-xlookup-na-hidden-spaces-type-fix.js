window.onPostDataLoaded({
    "title": "Fix Excel VLOOKUP and XLOOKUP #N/A Hidden Spaces & Type Errors",
    "slug": "excel-vlookup-xlookup-na-hidden-spaces-type-fix",
    "language": "Office",
    "code": "#N/A",
    "tags": [
        "Office",
        "Windows",
        "macOS",
        "Error Fix"
    ],
    "analysis": "<p>When using <code>VLOOKUP</code> or <code>XLOOKUP</code>, Excel often returns an <code>#N/A</code> error even when the lookup value visually matches a row in the lookup table. This occurs because Excel requires an exact binary match when exact match mode is enabled.</p><p>The discrepancy is typically caused by invisible leading or trailing spaces, non-breaking web spaces (ASCII 160), or mismatched data formats where one value is formatted as text and the target value is stored as a true number.</p>",
    "root_cause": "The lookup value and source key differ in character encoding or data type. Excel does not equate the string <code>\"101\"</code> with the numeric integer <code>101</code>, and treats standard spaces (<code>CHAR(32)</code>) differently from non-breaking spaces (<code>CHAR(160)</code>) commonly copied from web pages or ERP exports.",
    "bad_code": "=VLOOKUP(A2, D:E, 2, FALSE) // Returns #N/A because A2 has trailing spaces or text formatting",
    "solution_desc": "To resolve data mismatches, sanitize whitespace using <code>TRIM</code> and <code>CLEAN</code>, replace non-breaking spaces with standard spaces, or coerce the lookup value into the target type using <code>--</code> (text to number) or <code>&\"\"</code> (number to text).",
    "good_code": "// 1. Strip standard spaces and web non-breaking spaces (CHAR 160):\n=XLOOKUP(TRIM(SUBSTITUTE(A2, CHAR(160), \" \")), TRIM(SUBSTITUTE(D2:D100, CHAR(160), \" \")), E2:E100)\n\n// 2. Coerce text input to number when lookup column contains numeric integers:\n=VLOOKUP(--TRIM(A2), D:E, 2, FALSE)\n\n// 3. Coerce numeric input to text when lookup column contains strings:\n=VLOOKUP(TRIM(A2) & \"\", D:E, 2, FALSE)",
    "verification": "Test the equality of both cells in an empty column using <code>=EXACT(TRIM(A2), TRIM(D2))</code>. If it returns <code>TRUE</code> and your updated formula outputs the target cell value instead of <code>#N/A</code>, the mismatch is resolved.",
    "date": "2026-12-25",
    "id": 1798203133,
    "type": "error"
});