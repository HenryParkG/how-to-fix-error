window.onPostDataLoaded({
    "title": "Fix Excel Pivot Table Date Grouping and Data Refresh Issue",
    "slug": "fix-excel-pivot-table-date-grouping-refresh",
    "language": "Office",
    "code": "CANNOT_GROUP_SELECTION",
    "tags": [
        "Office",
        "Windows",
        "macOS",
        "Error Fix"
    ],
    "analysis": "<p>When refreshing an Excel Pivot Table, new rows added to the source dataset fail to populate, or attempting to group dates returns the error: <code>Cannot group that selection</code>. This occurs when the Pivot Table source range is static or when the date column contains non-date text representations, blank cells, or invalid data types.</p>",
    "root_cause": "The Pivot Table references a static range (e.g., <code>Sheet1!$A$1:$F$100</code>) rather than a dynamic Excel Table or structured reference, and the date column contains blank cells or string values stored as text that prevent Excel's internal grouping engine from recognizing the series as serial date numbers.",
    "bad_code": "Error: Cannot group that selection.\nPivot Table Range: Sheet1!$A$1:$E$50 (New data in row 51 ignored)",
    "solution_desc": "<p>Convert the source data into a structured Excel Table so ranges expand dynamically. Then sanitize the date column to remove blanks and force Excel to parse strings into genuine numeric dates.</p><ol><li>Highlight your raw data range and press <code>Ctrl + T</code> (or <code>Cmd + T</code> on macOS) to convert it to an official Excel Table named <code>Table1</code>.</li><li>Check the date column for empty cells or text dates. Convert text dates by selecting the column, going to <b>Data &gt; Text to Columns</b>, selecting <b>Delimited</b>, clicking next twice, selecting <b>Date: MDY</b> (or your regional format), and clicking <b>Finish</b>.</li><li>Select the Pivot Table, open <b>PivotTable Analyze &gt; Change Data Source</b>, and update the source reference to <code>Table1</code>.</li><li>Right-click any date in the Pivot Table and choose <b>Group</b>, then select <b>Months</b>, <b>Quarters</b>, or <b>Years</b>.</li></ol>",
    "good_code": "1. Convert Range to Table: Ctrl + T (Create Table dialog -> Check 'My table has headers' -> OK)\n2. PivotTable Analyze -> Change Data Source -> Table/Range: Table1\n3. Convert Dates: Select Column -> Data -> Text to Columns -> Delimited -> Next -> Next -> Date: YMD/MDY -> Finish\n4. Right-click Date Cell in Pivot Table -> Group -> Select Months / Years",
    "verification": "Add a new row of data at the bottom of <code>Table1</code>, right-click the Pivot Table, select <b>Refresh</b>, and confirm the new row is included. Right-click the date field, verify that the <b>Group</b> menu opens without errors, and confirm that dates properly aggregate into months or years.",
    "date": "2026-12-29",
    "id": 1798521621,
    "type": "error"
});