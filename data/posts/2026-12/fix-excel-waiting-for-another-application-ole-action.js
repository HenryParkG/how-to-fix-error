window.onPostDataLoaded({
    "title": "Fix Excel Waiting for Another Application OLE Action Freeze",
    "slug": "fix-excel-waiting-for-another-application-ole-action",
    "language": "Office",
    "code": "OLE_ACTION_FREEZE",
    "tags": [
        "Office",
        "Windows",
        "Error Fix"
    ],
    "analysis": "<p>Excel hangs or displays a modal dialogue reading <code>Microsoft Excel is waiting for another application to complete an OLE action</code>. This typically occurs when an add-in, background process, or linked external COM server (such as Outlook, Word, or an ERP connector) fails to release the Object Linking and Embedding (OLE) thread channel.</p>",
    "root_cause": "A synchronous <code>COM/OLE</code> RPC call dispatched by Excel remains blocked waiting for a response from an external COM server or third-party add-in process that is frozen, hidden behind an unaddressed modal window, or executing across mismatched user privilege levels.",
    "bad_code": "Microsoft Excel is waiting for another application to complete an OLE action.",
    "solution_desc": "Follow these steps to resolve the freeze: 1) Enable <code>Ignore other applications that use DDE</code> in Advanced Excel Options. 2) Disable conflicting COM Add-ins (e.g., Adobe Acrobat, Abbyy, or third-party ERP plugins). 3) Ensure Excel and integrated apps share identical execution privileges rather than running one as Administrator.",
    "good_code": "1. File > Options > Advanced > General > Check 'Ignore other applications that use Dynamic Data Exchange (DDE)'\n2. File > Options > Add-ins > Manage: COM Add-ins > Go... > Uncheck third-party add-ins\n3. Restart Excel via Task Manager (taskkill /F /IM excel.exe)",
    "verification": "Restart Excel and run the automated workbook, macro, or linked data refresh. Confirm that workbooks open immediately without triggering modal <code>OLE</code> wait popups.",
    "date": "2026-12-18",
    "id": 1797563832,
    "type": "error"
});