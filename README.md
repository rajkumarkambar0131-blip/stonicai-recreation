# Stonic AI — REA Analysis & Front-End Recreation

Complete reverse-engineering analysis and standalone front-end recreation of **https://stonicai.com/** (*"Stonic AI — The AI Character That Lives in Your PC"*), captured using **REA (`rea-agents`)** over Chrome DevTools Protocol.

## Contents

- **[`index.html`](index.html)** — Semantic HTML5 recreation of all 12 page sections, navigation, pricing, FAQ, footer, and modals.
- **[`styles.css`](styles.css)** — Exact extracted design tokens (`:root` variables), glassmorphism surfaces, animations, and responsive layout rules.
- **[`script.js`](script.js)** — Ambient starfield canvas, rotating dotted globe (`Your World`), interactive Push-to-Talk keyboard (hold `` ` ``), scroll reveals, mobile drawer, FAQ accordion, and modals.
- **[`assets/stonic_hero_entity.jpg`](assets/stonic_hero_entity.jpg)** — Self-contained ethereal cyan AI silhouette artwork (zero external hotlinks).
- **[`docs/ANALYSIS.md`](docs/ANALYSIS.md)** — Full REA evidence report (architecture, scripts, storage keys, console warnings, color palette, typography, section inventory, media, components).
- **[`docs/IMPLEMENTATION_GUIDE.md`](docs/IMPLEMENTATION_GUIDE.md)** — Detailed implementation and React/Vite migration instructions.
- **[`analysis/`](analysis/)** — Raw `rea-evidence.json` (2.93 MB), `dom-analysis.json`, and captured desktop/mobile/band screenshots.

## Preview Locally

```bash
python3 -m http.server 8080 --directory /home/antigravity/stonicai-recreation
```
Open `http://localhost:8080`.
