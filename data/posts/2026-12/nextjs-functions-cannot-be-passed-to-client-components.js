window.onPostDataLoaded({
    "title": "Fix Next.js Functions Passed to Client Components",
    "slug": "nextjs-functions-cannot-be-passed-to-client-components",
    "language": "Next.js",
    "code": "ERR_FUNC_CLIENT_COMP",
    "tags": [
        "Next.js",
        "React",
        "TypeScript",
        "Error Fix"
    ],
    "analysis": "<p>Next.js throws an error when you pass a standard JavaScript function (such as a Server Action or a callback) as a prop from a Server Component across a <code>'use client'</code> boundary.</p>",
    "root_cause": "React Server Components (RSCs) serialize props before passing them across the network boundary to Client Components. Functions cannot be serialized into JSON, resulting in the runtime boundary violation error.",
    "bad_code": "// Page (Server Component)\nimport ClientComponent from './ClientComponent';\n\nexport default function Page() {\n  async function saveData() { 'use server'; /* ... */ }\n  return <ClientComponent onSubmit={saveData} />;\n}",
    "solution_desc": "<p>Move the function definition directly inside the Client Component file with the <code>'use client'</code> directive, or pass functions via proper API routes and Server Actions imported directly inside the client module rather than passing them down as props.</p>",
    "good_code": "// ClientComponent.jsx\n'use client';\nimport { saveDataAction } from './actions';\n\nexport default function ClientComponent() {\n  return <button onClick={saveDataAction}>Submit</button>;\n}",
    "verification": "<p>Build your application using <code>npm run build</code> and ensure that the bundle compiler compiles Server and Client Components without serialization errors.</p>",
    "date": "2026-12-23",
    "id": 1797999161,
    "type": "error"
});