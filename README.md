# wricd.github.io

Portfolio site of Richard Wang. The current prototype is a static GitHub Pages-ready homepage with an interactive Three.js starfield, featured project cards, secondary works, exploration topics, and resume/contact entry points.

## Structure

- `index.html`: Three.js starfield homepage, featured projects, secondary works, Now Exploring, and contact sections.
- `js/projects.json`: Shared project data using `id, name, category, short_desc, full_desc, img, video, page, tags, repo, demo`.
- `projects/index.html`: Project grid generated from JSON.
- `projects/template.html`: Project detail template loaded by `?id=...`.
- `about/index.html`: About page placeholder.
- `resume/index.html`: Resume page placeholder.
- `assets/images/`: Generated raster cover placeholders for project cards.
- `assets/models/robot.gltf`: Minimal placeholder model file.

Run a simple static server from the repository root to preview locally.
