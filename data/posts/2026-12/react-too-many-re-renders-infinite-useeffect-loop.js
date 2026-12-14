window.onPostDataLoaded({
    "title": "Fix React Too many re-renders or infinite useEffect",
    "slug": "react-too-many-re-renders-infinite-useeffect-loop",
    "language": "React",
    "code": "TOO_MANY_RERENDERS",
    "tags": [
        "React",
        "TypeScript",
        "Frontend & Dev",
        "Error Fix"
    ],
    "analysis": "<p>React crashes with a <code>Too many re-renders. React limits the number of renders to prevent an infinite loop</code> error, freezing the browser tab entirely.</p>",
    "root_cause": "State is being updated unconditionally directly inside the render body or inside a <code>useEffect</code> hook missing its dependency array, causing continuous trigger-render cycles.",
    "bad_code": "function BadComponent() {\n  const [count, setCount] = useState(0);\n  setCount(count + 1); // Triggers infinite re-render\n  return <div>{count}</div>;\n}",
    "solution_desc": "Ensure state updates happen inside event handlers, asynchronous callbacks, or protected <code>useEffect</code> hooks with proper dependency arrays.",
    "good_code": "function GoodComponent() {\n  const [count, setCount] = useState(0);\n  useEffect(() => {\n    // Safe execution or API fetch with empty dependencies\n    console.log('Mounted once');\n  }, []);\n  return <button onClick={() => setCount(count + 1)}>Count: {count}</button>;\n}",
    "verification": "Check your browser console to verify that components mount once and render counts stabilize without cyclic warnings.",
    "date": "2026-12-14",
    "id": 1797248762,
    "type": "error"
});