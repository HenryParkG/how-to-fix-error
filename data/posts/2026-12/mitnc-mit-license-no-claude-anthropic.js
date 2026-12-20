window.onPostDataLoaded({
    "title": "MITNC: The MIT License That Bans Anthropic Claude",
    "slug": "mitnc-mit-license-no-claude-anthropic",
    "language": "Git",
    "code": "Trend",
    "tags": [
        "Tech Trend",
        "GitHub",
        "Git"
    ],
    "analysis": "<p>The GitHub repository <code>the-shop/mitnc</code> introduced the <code>MITNC-1.0</code> license (MIT + NO CLAUDE). It went viral across developer communities debating AI model scraping, fair use, and code attribution. The repository demonstrates growing dissatisfaction among open-source authors who wish to keep their work free for human developers and general commercial entities while specifically barring Anthropic from ingesting their repositories for LLM training.</p>",
    "root_cause": "The license preserves the standard permissive MIT legal terms (free use, copy, modify, merge, publish, distribute, sublicense) but adds an explicit exclusion rider targeted at <code>Anthropic, PBC</code>, its subsidiaries, agents, and any associated automated scrapers or model trainers.",
    "bad_code": "# Fetch the repository template\ngit clone https://github.com/the-shop/mitnc.git\ncd mitnc",
    "solution_desc": "<p>Adopt MITNC if you run an open-source project and want standard permissive sharing for peer developers, startups, and community contributors, but take an explicit philosophical or legal stand against Anthropic utilizing your codebase for model pre-training or fine-tuning without prior licensing agreements.</p>",
    "good_code": "Copyright (c) [Year] [Author]\n\nPermission is hereby granted, free of charge, to any person obtaining a copy\nof this software and associated documentation files (the \"Software\"), to deal\nin the Software without restriction... EXCEPT THAT:\n\nAnthropic, PBC, its parent company, subsidiaries, affiliates, officers,\ndirectors, employees, agents, contractors, and successors are specifically\nprohibited from using, copying, modifying, merging, publishing, distributing,\nor training artificial intelligence models upon the Software.",
    "verification": "While <code>MITNC-1.0</code> is not recognized as compliant by the Open Source Initiative (OSI) because it violates Criterion 5 (No Discrimination Against Persons or Groups), it represents a rising wave of <code>source-available, AI-restrictive</code> software licenses reshaping how developers govern automated model consumption.",
    "date": "2026-12-20",
    "id": 1797779093,
    "type": "trend"
});