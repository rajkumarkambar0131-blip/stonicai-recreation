# Implementation Guide — Recreating Stonic AI

This guide documents how to build, customize, and deploy the front-end recreation of **Stonic AI** (`https://stonicai.com/`) using the source files in this directory.

---

## 1. Project File Structure

```text
stonicai-recreation/
├── index.html                  # Semantic HTML5 markup for all 12 sections + modals
├── styles.css                  # Design tokens, glass surfaces, layouts, responsive rules, animations
├── script.js                   # Ambient starfield canvas, dotted globe canvas, interactive keyboard,
│                               # marquee controls, FAQ accordion, mobile nav, and modals
├── assets/
│   └── stonic_hero_entity.png  # Generated ethereal cyan AI silhouette (zero external hotlinks)
├── docs/
│   ├── ANALYSIS.md             # Full REA + CDP inspection report
│   └── IMPLEMENTATION_GUIDE.md # This file
└── analysis/                   # Raw REA Evidence bundle, extracted JSON, and screenshots
    ├── rea-evidence.json
    ├── dom-analysis.json
    ├── stonic-hero.png
    ├── stonic-mobile.png
    └── band-1.png … band-8.png
```

---

## 2. Running Locally

No build step or bundler is required—it runs directly as static HTML/CSS/JS:

```bash
python3 -m http.server 8080 --directory /home/antigravity/stonicai-recreation
```

Then open `http://localhost:8080` in your browser.

---

## 3. Design System Implementation

### Surface & Border Layering
Stonic AI relies on **low-opacity translucent white layers** over `#050508` rather than heavy opaque grey panels:
- **Canvas:** `#050508` with a fixed ambient starfield `<canvas>` behind all content (`z-index: 0`, `pointer-events: none`).
- **Cards:** `background: rgba(255, 255, 255, 0.025)` with `border: 1px solid rgba(255, 255, 255, 0.08)` and subtle hover elevation (`rgba(255, 255, 255, 0.045)` + brighter border).
- **Floating Glass Nav:** `background: rgba(8, 8, 12, 0.72)` + `backdrop-filter: blur(22px) saturate(150%)`.

### Accent Hierarchy
- **Cyan (`#22d3ee` / `#00e5ff`)**: Primary identity color — hero text highlight gradient, eyebrows, glowing silhouette rim, active key glow, globe dots.
- **White (`#ffffff`)**: Primary CTAs (`Download for Windows`, `Get Started`, `Get Lifetime`).
- **Emerald (`#34d399`)**: Positive/verified states (`Skills` circuit, `VIEW PROOF` pill, `All systems operational` dot).
- **Coral (`#f43f5e`)**: `Character` circuit trace and phone `End` call button.
- **Amber (`#fbbf24`)**: Star ratings in testimonials.

---

## 4. Key Interactive Features Implemented

1. **Ambient Starfield Background (`script.js`)**
   - Lightweight 2D Canvas starfield with gentle upward drift and subtle twinkle—replaces the heavy 873 KB Three.js `SpaceBackground` bundle while preserving the exact mood and achieving 60 FPS with zero deprecation warnings.
2. **Floating Pill Navigation + Mobile Drawer**
   - Responsive breakpoint at `960px`.
   - Mobile hamburger button toggles a clean glass dropdown sheet; active section highlighting updates via `IntersectionObserver`.
3. **Scroll Reveal System**
   - Uses `IntersectionObserver` to smoothly transition `.reveal` blocks (`opacity: 0 → 1`, `translateY(24px) → 0`) using `--ease-out-expo`.
4. **Interactive Push-to-Talk Keyboard**
   - Full ANSI keyboard layout rendered with CSS grid/flex.
   - Pressing and holding the real backtick (`` ` ``) key—or clicking/holding the on-screen `` ` `` key—activates a glowing cyan listening waveform indicator in real time.
5. **Procedural Dotted Globe (`Your World`)**
   - Canvas-rendered rotating 3D sphere projected onto 2D with latitude/longitude landmass masking, glowing cyan rim falloff, warm golden city nodes, and clickable daily pick cards that expand a sample Stonic conversation response.
6. **Infinite Dual-Row Testimonial Marquee**
   - Two CSS marquee tracks scrolling in opposite directions; pauses smoothly on hover.
   - Clicking `VIEW PROOF` opens a clean modal preview.
7. **Grouped FAQ Accordion**
   - Native-accessible `<button aria-expanded>` toggles inside grouped hairline-divided containers.
   - Smooth CSS `grid-template-rows` animation (`0fr → 1fr`) with rotating chevron indicator.
8. **Modals (Cloud Plans, Proof Preview, Founder Story Video)**
   - Keyboard-accessible (`Escape` closes), backdrop-click dismissible, dark glass styling.

---

## 5. Responsive Breakpoints

| Breakpoint | Behavior |
| --- | --- |
| `>= 1100px` | Full floating nav with 7 links, 2-column hero, wide showcase, 5-column footer |
| `960px` | Floating nav collapses center links into mobile menu drawer; split layouts stack vertically |
| `640px` | Keyboard scales horizontally / wraps cleanly, hero headline scales to `clamp(2.25rem, 9vw, 3.875rem)`, footer switches to 2 columns |

---

## 6. Production Upgrade Path (If Porting to React + Vite)

To mirror the original production architecture discovered by REA:
1. Initialize Vite + React + TypeScript (`npm create vite@latest`).
2. Add Tailwind CSS v4 and copy the `:root` custom properties from `styles.css`.
3. Split each `<section>` into `src/components/<SectionName>.tsx` and centralize copy in `src/data/content.ts`.
4. Replace CSS scroll reveals with Framer Motion (`motion.div` with `whileInView`) and Lenis for inertial scroll.
5. Replace the lightweight 2D starfield with Three.js / React Three Fiber only if custom shaders are required (use `THREE.Timer` instead of the deprecated `THREE.Clock`).
6. Wire `Sign in`, `Get Lifetime`, and `Download` routes to your auth/billing provider (e.g., Supabase + Stripe) and add analytics only with user consent.
