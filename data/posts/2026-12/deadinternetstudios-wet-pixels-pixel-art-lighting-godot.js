window.onPostDataLoaded({
    "title": "Wet-Pixels: Dynamic 3D Lighting & Weather for Pixel Art",
    "slug": "deadinternetstudios-wet-pixels-pixel-art-lighting-godot",
    "language": "Python",
    "code": "Trend",
    "tags": [
        "Tech Trend",
        "GitHub",
        "Python",
        "Gaming"
    ],
    "analysis": "<p><code>DeadInternetStudios/wet-pixels</code> is surging on GitHub because it tackles one of indie game development's most labor-intensive bottlenecks: generating consistent normal maps, heightmaps, and dynamic environmental interactions for 2D pixel art. By pairing an automated Python pipeline with an agent skill and Godot 4 shaders, it enables 2D sprites to respond realistically to real-time 3D lighting, wetness, puddles, and dynamic weather systems.</p>",
    "root_cause": "Provides automated normal and heightmap generation specifically tuned for low-resolution sprites, coupled with a production-ready Godot 4 shader suite for surface wetness, dynamic point/spot lights, and weather reflections without breaking pixel-grid aesthetics.",
    "bad_code": "git clone https://github.com/DeadInternetStudios/wet-pixels.git\ncd wet-pixels\npip install -r requirements.txt",
    "solution_desc": "<p>Ideal for 2D and 2.5D game developers seeking high visual fidelity (such as atmospheric cyberpunk or grimdark aesthetics) without manually painting custom normal and specular maps for thousands of animation frames. It integrates cleanly into automated CI/CD asset pipelines or local Godot projects.</p>",
    "good_code": "from wet_pixels import PixelLightingPipeline\n\n# Initialize pipeline with Godot 4 export target\npipeline = PixelLightingPipeline(engine=\"godot4\", pixel_snap=True)\n\n# Generate diffuse, normal, roughness, and depth maps\nprocessed_sprite = pipeline.process_sprite(\n    input_image=\"assets/hero_run.png\",\n    generate_normals=True,\n    wetness_map=True\n)\n\n# Save assets directly to Godot project folder\nprocessed_sprite.save_to_godot(output_dir=\"res://assets/characters/hero/\")",
    "verification": "<p>As AI agents become standard co-developers in game engines, expect <code>wet-pixels</code> and similar toolkits to transition into native Godot and Unity editor plugins, standardizing runtime multi-pass lighting for 2D pixel games.</p>",
    "date": "2026-12-31",
    "id": 1798724634,
    "type": "trend"
});