window.onPostDataLoaded({
    "title": "Fix TypeScript TS2307 Cannot Find Module or Declarations",
    "slug": "typescript-ts2307-cannot-find-module-fix",
    "language": "TypeScript",
    "code": "TS2307",
    "tags": [
        "TypeScript",
        "Node.js",
        "React",
        "Error Fix"
    ],
    "analysis": "<p>During compilation or within your IDE, the TypeScript compiler fails with error <code>TS2307: Cannot find module '...' or its corresponding type declarations</code>. This error halts builds and disables type checking for the imported resource.</p><p>It occurs when importing untyped third-party packages, custom path aliases not mapped correctly in your compiler options, or static assets such as <code>.svg</code>, <code>.png</code>, or <code>.module.css</code> files.</p>",
    "root_cause": "The TypeScript resolver cannot find a matching <code>.ts</code>, <code>.tsx</code>, or <code>.d.ts</code> file corresponding to the module specifier due to missing <code>@types/</code> packages, improper <code>moduleResolution</code> settings in <code>tsconfig.json</code>, or missing ambient module declarations for non-code assets.",
    "bad_code": "// App.tsx\nimport lodash from 'lodash';\nimport logo from './assets/logo.svg';\nimport styles from './App.module.css';\n\n// Error: TS2307: Cannot find module 'lodash' or its corresponding type declarations.\n// Error: TS2307: Cannot find module './assets/logo.svg' or its corresponding type declarations.",
    "solution_desc": "<p>1. For untyped npm packages, install their corresponding DefinitelyTyped declarations via <code>npm install -D @types/[package]</code>.</p><p>2. For static assets (SVG, CSS modules, images), create an ambient declaration file named <code>globals.d.ts</code> in your source directory.</p><p>3. In <code>tsconfig.json</code>, verify that <code>moduleResolution</code> is set to <code>\"bundler\"</code> (for modern tools like Vite/Next.js) or <code>\"node16\"</code>/<code>\"nodenext\"</code>, and verify your <code>paths</code> mapping includes corresponding files.</p>",
    "good_code": "// 1. Terminal: Install missing type definitions\n// npm install -D @types/lodash\n\n// 2. src/declarations.d.ts (Ambient module declarations for assets)\ndeclare module '*.svg' {\n  const content: string;\n  export default content;\n}\n\ndeclare module '*.module.css' {\n  const classes: { [key: string]: string };\n  export default classes;\n}\n\n// 3. tsconfig.json\n{\n  \"compilerOptions\": {\n    \"target\": \"ES2022\",\n    \"module\": \"ESNext\",\n    \"moduleResolution\": \"bundler\",\n    \"resolveJsonModule\": true,\n    \"esModuleInterop\": true,\n    \"include\": [\"src/**/*\", \"src/declarations.d.ts\"]\n  }\n}",
    "verification": "Execute <code>npx tsc --noEmit</code> in your project root. If the command exits with code 0 and no error <code>TS2307</code> is printed, TypeScript successfully resolves all imported modules and type bindings.",
    "date": "2026-12-30",
    "id": 1798637467,
    "type": "error"
});