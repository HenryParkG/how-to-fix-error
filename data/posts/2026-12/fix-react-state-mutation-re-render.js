window.onPostDataLoaded({
    "title": "Fix React useState Mutation Not Triggering Re-render",
    "slug": "fix-react-state-mutation-re-render",
    "language": "React",
    "code": "STATE_NO_RERENDER",
    "tags": [
        "React",
        "TypeScript",
        "Error Fix"
    ],
    "analysis": "<p>In React, calling a state setter function after directly mutating an array or object (such as calling <code>items.push()</code> or reassigning an object property) fails to trigger a re-render. The internal state holds the updated values, but the user interface remains unchanged.</p>",
    "root_cause": "React uses shallow referential equality (<code>Object.is</code>) to determine whether state has changed. Direct in-place mutation retains the original reference identity, causing React to bail out of the reconciliation cycle.",
    "bad_code": "const [items, setItems] = useState(['Item 1', 'Item 2']);\n\nconst addItem = () => {\n  items.push('Item 3'); // Direct mutation preserves array reference\n  setItems(items);      // React sees Object.is(prev, next) === true; skips render\n};",
    "solution_desc": "<p>1. Always create a new object or array reference using the spread operator <code>[...]</code> or <code>{...}</code>.</p><p>2. Use the functional state updater pattern (<code>setItems(prev => [...prev, newItem])</code>) to prevent race conditions during asynchronous batches.</p><p>3. For nested structures, create copies at every modified level or use immutable update utilities.</p>",
    "good_code": "import React, { useState } from 'react';\n\nexport const ItemList: React.FC = () => {\n  const [items, setItems] = useState<string[]>(['Item 1', 'Item 2']);\n  const [user, setUser] = useState({ name: 'Alex', active: false });\n\n  // Array update: create a new array reference\n  const handleAddItem = (newItem: string) => {\n    setItems(prevItems => [...prevItems, newItem]);\n  };\n\n  // Object update: spread existing fields into a new object\n  const handleToggleStatus = () => {\n    setUser(prevUser => ({ ...prevUser, active: !prevUser.active }));\n  };\n\n  return (\n    <div>\n      <button onClick={() => handleAddItem('Item 3')}>Add Item</button>\n      <button onClick={handleToggleStatus}>Toggle Status</button>\n      <p>User: {user.name} ({user.active ? 'Active' : 'Inactive'})</p>\n      <ul>{items.map((item, idx) => <li key={idx}>{item}</li>)}</ul>\n    </div>\n  );\n};",
    "verification": "Check the React DevTools Component tree or add a <code>console.log('Rendered')</code> statement inside the component body to confirm it re-renders immediately upon updating state.",
    "date": "2026-12-19",
    "id": 1797649811,
    "type": "error"
});