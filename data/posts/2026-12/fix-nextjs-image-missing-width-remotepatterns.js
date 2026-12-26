window.onPostDataLoaded({
    "title": "Fix Next.js Image Missing Width and remotePatterns Error",
    "slug": "fix-nextjs-image-missing-width-remotepatterns",
    "language": "Next.js",
    "code": "NEXT_IMAGE_INVALID_SRC",
    "tags": [
        "Next.js",
        "React",
        "TypeScript",
        "Error Fix"
    ],
    "analysis": "<p>Next.js throws an error when rendering the <code>next/image</code> component if external image sources are not explicitly safelisted in the project configuration, or if dimensions are omitted on static or remote images without layout instructions. This prevents layout shift (CLS) and secures the image optimization API against malicious remote fetches.</p>",
    "root_cause": "The <code>Image</code> component requires either explicit <code>width</code> and <code>height</code> attributes, an imported static object, or the <code>fill</code> boolean prop. Additionally, fetching from external domains without defining <code>images.remotePatterns</code> in <code>next.config.js</code> violates Next.js domain security checks.",
    "bad_code": "// Error: Image with src \"https://images.unsplash.com/photo-1\" is missing required \"width\" property.\n// Error: Invalid src prop on `next/image`, hostname \"images.unsplash.com\" is not configured under images in your `next.config.js`\n\nimport Image from 'next/image';\n\nexport default function Hero() {\n  return <Image src=\"https://images.unsplash.com/photo-1\" alt=\"Hero\" />;\n}",
    "solution_desc": "<p>Add the external domain to <code>images.remotePatterns</code> inside <code>next.config.js</code> or <code>next.config.mjs</code>. Then, supply explicit numeric <code>width</code> and <code>height</code> properties, or use <code>fill</code> paired with a parent container that has <code>position: relative</code>.</p>",
    "good_code": "// next.config.mjs\n/** @type {import('next').NextConfig} */\nconst nextConfig = {\n  images: {\n    remotePatterns: [\n      {\n        protocol: 'https',\n        hostname: 'images.unsplash.com',\n        pathname: '/**',\n      },\n    ],\n  },\n};\nexport default nextConfig;\n\n// components/Hero.tsx\nimport Image from 'next/image';\n\nexport default function Hero() {\n  return (\n    <div className=\"relative w-full h-64\">\n      <Image\n        src=\"https://images.unsplash.com/photo-1\"\n        alt=\"Hero\"\n        fill\n        sizes=\"(max-width: 768px) 100vw, 50vw\"\n        className=\"object-cover\"\n        priority\n      />\n    </div>\n  );\n}",
    "verification": "<p>Run <code>npm run build</code> followed by <code>npm run dev</code>. Load the target page in the browser and verify that the image renders with optimal WebP/AVIF formats in DevTools Network tab with no console warnings.</p>",
    "date": "2026-12-26",
    "id": 1798286964,
    "type": "error"
});