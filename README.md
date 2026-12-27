# wricd.github.io

Personal research and engineering portfolio of **Yanchen Wang** — built as a dependency-free static site following `DESIGN/DESIGN.md` (*Lab Monograph*).

- **English primary (`/`)** with a 1:1 synchronized **Chinese mirror (`/zh/`)** and automatic legacy redirects from `/en/*`.
- **Dual Light / Dark theme**: follows the visitor's OS `prefers-color-scheme` by default, with a persistent manual toggle (`localStorage.theme`) and zero-flash `<head>` initialization.
- **Zero external CDNs**: self-hosted WOFF2 typography (`Source Serif 4`, `IBM Plex Sans`, `IBM Plex Mono` in `assets/fonts/`), zero third-party runtime libraries, and SHA-256-audited project figures (`assets/images/cases/manifest.json` & `assets/evidence/`).

## Structure

```text
├── index.html                     # English primary homepage (Masthead, Papers, Research, Engineering, Games)
├── projects/                      # English project index & technical report detail template (?id=...)
├── about/index.html               # English academic & engineering biography
├── resume/index.html              # English public desensitized CV
├── zh/                            # 1:1 Chinese pages (index, projects/, about/, resume/)
├── en/                            # Lightweight compatibility redirects to root English routes
├── 404.html                       # Bilingual 404 page
├── DESIGN/DESIGN.md               # Lab Monograph design system specification
├── css/
│   ├── style.css                  # Global tokens, self-hosted @font-face, monograph layout, Light/Dark & print
│   └── cases.css                  # Technical report layout & ShieldRL boundary inspector styles
├── js/
│   ├── main.js                    # Grouped project rendering entry
│   ├── project-detail.js          # Technical report entry (?id=...)
│   ├── projects.json              # Structured bilingual project records (Problem / Approach / Results / Limit)
│   ├── case-studies.js            # Seven bilingual technical reports
│   ├── case-renderer.js           # Report TOC, sections, metrics, figures, and provenance links
│   ├── case-widgets.js            # Single interactive highlight: ShieldRL 3-mode boundary inspector
│   ├── core/
│   │   ├── dataService.js         # Cached JSON loader & depth-aware toRootPath
│   │   └── ui.js                  # Tier-differentiated Research / Engineering / Games renderers
│   └── components/
│       └── site-header.js         # Custom elements <site-header> (lang + theme switch) & <site-footer>
├── assets/
│   ├── fonts/                     # Self-hosted WOFF2 subsets
│   ├── evidence/                  # Source provenance & evaluation scope notes (.md)
│   ├── images/                    # Empirical figures (cases/) & gameplay captures (project-media/)
│   ├── videos/aftermath-720p.mp4  # Transcoded 720p gameplay trailer
│   └── resume/                    # Public desensitized downloadable PDFs (resume_en.pdf, resume.pdf)
└── scripts/                       # Local preview server, portfolio integrity checker, sitemap & media exporters
```

## Local Verification

```bash
# Start local static preview server at http://127.0.0.1:8765/
node scripts/preview.mjs

# Regenerate sitemap.xml after adding or renaming routes
node scripts/generate-sitemap.mjs

# Validate project schema, bilingual reports, media SHA-256 provenance, and sitemap
node scripts/check-portfolio.mjs
```
