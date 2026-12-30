# Stonic AI Website Analysis (REA Evidence Report)

> **Target URL:** `https://stonicai.com/`
> **Title:** *Stonic AI — The AI Character That Lives in Your PC*
> **Captured:** December 30, 2026 via **REA** (`rea-agents` `list-browser-targets` & `inspect-web-page` over CDP, Chrome `158.0.8127.36`)
> **Evidence Bundle:** [`analysis/rea-evidence.json`](../analysis/rea-evidence.json) (2.93 MB)

---

## 1. Executive Summary

Stonic AI is a dark, cinematic, Apple-inspired marketing landing page for a Windows desktop AI companion (*"an emotional character that lives inside the system"*). The page spans **11,089 px** vertically at a `1440×900` desktop viewport and presents a focused narrative arc:

1. Ambient obsidian space hero with floating glass pill navigation and glowing cyan character silhouette.
2. Full-width desktop application showcase (*"Meet Stonic"*) + 3 pillar callouts.
3. Living core circuit diagram (*"Meet the mind you talk to"*).
4. Interactive Push-to-Talk keyboard widget (*"Hold one key. Talk from any app"*).
5. Personalized daily digest card (*"Your World — Three things for you, every day"*).
6. Mobile companion section (*"Stonic, in your pocket"*).
7. Brand manifesto interstitial (*"This isn't a feature list"*).
8. Dual-row infinite testimonial marquee with rating summary (`4.5 / 5`) and *"View Proof"* badge.
9. Single-tier Lifetime pricing card (`$79 one-time`) + optional Stonic Cloud add-on strip.
10. Founder video section (*"Behind Stonic AI"* — Inventor Usman).
11. Grouped FAQ accordion (About Stonic, Lifetime & Cloud, Payments & Support).
12. Bottom CTA banner + 5-column sitemap footer.

---

## 2. REA Evidence Summary & Technical Architecture

| Metric | Observed Value |
| --- | --- |
| DOM nodes | `2,051` |
| Accessibility nodes | `1,402` (`20,474` bytes text captured) |
| Same-origin scripts | `8` (4 inline + 4 bundled assets) |
| Same-origin resources | `8` |
| DOM metadata URLs | `77` |
| Inline SVGs | `187` |
| Images | `8` (WebP + responsive variants) |
| Videos | `1` (`her-waves-960-CFQY8AUe.mp4`) |
| `localStorage` keys | `stonic_visit_v1`, `stonic_geo_cc`, `stonic_attr`, `lastExternalReferrer`, `lastExternalReferrerTime` |
| `sessionStorage` keys | `tt_sessionId`, `tt_appInfo`, `tt_pixel_session_index`, `tt_pixel_is_enrich_ipv6_triggered_by_enrich_am` |
| Console warnings | `1` (`THREE.THREE.Clock: This module has been deprecated. Please use THREE.Timer instead.` in `SpaceBackground-qC7stw5j.js`) |

### Detected Front-End Stack (from REA Script Bundle Inspection)
- **Bundler / Framework:** Vite (`assets/index-DeMGmIcS.js`, `assets/index-6d0epMGa.css`) + React (`react-dom`, `createRoot`).
- **3D / Starfield Background:** Three.js (`WebGLRenderer`) code-split into `SpaceBackground-qC7stw5j.js` (~873 KB).
- **Styling:** Tailwind CSS utility layer + 20 custom CSS design tokens on `:root`.
- **Animation & Scroll:** Framer Motion + Lenis smooth scroll.
- **Iconography:** Lucide icons (`lucide`).
- **Hosting & Backend Hints:** Cloudflare CDN (with `email-decode.min.js`) and Supabase client references.
- **Analytics & Attribution:** Google Tag (`gtag`), Meta Pixel (`fbq`), TikTok Pixel (`ttq` + `clientParamBuilder.bundle-PNjf_M0Z.js`).

### Observed Script Assets
| URL | Size (approx. chars) | Role |
| --- | --- | --- |
| `https://stonicai.com/assets/index-DeMGmIcS.js` | `1,481,771` | Main React app bundle (routing, UI, Supabase, analytics) |
| `https://stonicai.com/assets/SpaceBackground-qC7stw5j.js` | `873,605` | Three.js WebGL ambient starfield / space background |
| `https://stonicai.com/assets/clientParamBuilder.bundle-PNjf_M0Z.js` | `54,956` | TikTok / ad attribution parameter builder |
| `https://stonicai.com/cdn-cgi/scripts/5c5dd728/cloudflare-static/email-decode.min.js` | `1,434` | Cloudflare email obfuscation decoder |
| `https://stonicai.com/assets/index-6d0epMGa.css` | — | Compiled Tailwind + custom properties stylesheet |

---

## 3. Navigation & Information Architecture

### Header Navigation (Floating Glass Pill)
- **Left:** Brand mark (`logo-mark.webp`) + `STONIC AI` wordmark → `/`
- **Center links:**
  - `Home` → `/`
  - `About` → `/about`
  - `Pricing` → `/pricing`
  - `Download` → `/download`
  - `Blog` → `/blog`
  - `Guide` → `/guide`
  - `Contact` → `/contact`
- **Right actions:**
  - `Sign in` (ghost text link) → `/account`
  - `Get Started →` (solid white pill CTA)
- **Mobile (`390×844`):** Logo mark left, `Sign in`, `Get Started →` pill, and hamburger menu toggle right.

### Footer Sitemap (5 Columns)
- **PRODUCT:** Overview, AI Character for PC, Pricing, Stonic Cloud, Download, Releases, Changelog, Reviews
- **FEATURES:** Voice Control, Everyday Help, Privacy & Control
- **RESOURCES:** Use Cases, Compare, Copilot Alternative, Cortana Replacement, Urdu / Hindi, Android and iPhone, Is Stonic AI Free?
- **COMPANY:** About, Blog, Guide, FAQ, Contact
- **LEGAL:** Terms, Privacy, Refund, Delivery
- **Contact & Social:** `Punjab, Multan Road, Vehari, Pakistan`, `support@stonicai.com`, WhatsApp, Instagram, YouTube, TikTok.
- **Bottom bar:** `© 2026 Stonic AI. All rights reserved.` | `Crafted for Windows 10 & 11` | `● All systems operational` (emerald status dot).

---

## 4. Page Structure & Section Inventory

| # | Section | Top (px) | Height (px) | Eyebrow / Headline | Key Elements |
| - | --- | ---: | ---: | --- | --- |
| 1 | **Hero** | `0` | `900` | *"It's an emotional character that lives inside the system."* | 2-col split, gradient H1 (`emotional character` in cyan), subtitle, white pill `Download for Windows` CTA, microcopy, right-side glowing silhouette video (`her-waves`) |
| 2 | **App Showcase** | `900` | `~1,350` | `INSIDE STONIC` · *"Meet Stonic."* | Centered headline, real desktop UI screenshot (`stonic-interface-2026-11-1200.webp`), caption, 3 feature pillar cards (Voice, System Core, Characters) |
| 3 | **The Character** | `~2,250` | `~700` | `THE CHARACTER` · *"Meet the mind you talk to."* | Split layout: left circuit diagram card (`MEMORY`, `SKILLS`, `CHARACTER`, `SETTING` wired into glowing silhouette), right 4 bullet points with color-coded dots |
| 4 | **Push-to-Talk** | `~2,950` | `~730` | `PUSH-TO-TALK` · *"Hold one key. Talk from any app."* | Split layout: 3 bullets + interactive full QWERTY keyboard mockup with highlighted `` ` `` key and live *"Try it: press and hold the ` key."* feedback |
| 5 | **Your World** | `~3,680` | `~1,000` | `YOUR WORLD` · *"Three things for you, every day."* | Split layout: left bullets + note, right glass card with glowing dotted cyan globe & daily pick skeleton/items |
| 6 | **Stonic Remote** | `~4,680` | `~780` | `STONIC REMOTE` · *"Stonic, in your pocket."* | Left phone call mockup (`Mute`, `Pocket`, `End`), right diagram (`AT HOME` laptop → dotted beam → phone → earbud `ANYWHERE`) + 3-step setup list |
| 7 | **Manifesto** | `~5,460` | `~500` | *"This isn't a feature list."* | Centered monumental H3 + *"It's the closest thing to having a sci-fi AI of your own inside your PC."* + `Experience Stonic` link |
| 8 | **Social Proof** | `5,998` | `~1,050` | `FROM PEOPLE WHO RUN IT` · *"They Didn't Buy Software. They Lived It."* | `4.5 / 5` stat pill (`25 in-app ratings since Nov 2026`, `88% rated 4★ or higher`), 2-row horizontal infinite marquee of review cards (`IN-APP` & `WHATSAPP` badges, `VIEW PROOF` button) |
| 9 | **Pricing** | `7,051` | `1,299` | *"Own it for lifetime."* | 3-item summary strip (`Edition`, `Payment`, `Renewals`), large `$79 one-time` card (`GET LIFETIME`, What You Own, AI Fuel, Support & Community), horizontal `Stonic Cloud` optional add-on bar |
| 10 | **Founder** | `8,350` | `915` | `THE FOUNDER` · *"Behind Stonic AI"* | Video card (`MEET THE FOUNDER · 1:22`, `The journey behind Stonic AI`), play button overlay, avatar + `Inventor Usman / Founder of Stonic AI` + `Our story →` |
| 11 | **FAQ** | `9,265` | `1,075` | `FAQ` · *"Common Questions"* | 3 grouped accordion cards: `ABOUT STONIC` (3), `LIFETIME AND CLOUD` (3), `PAYMENTS AND SUPPORT` (3) |
| 12 | **Footer CTA & Footer** | `10,340` | `760` | *"Your desktop is waiting."* | Horizontal CTA row (`Download for Windows`, `View Pricing →`) + 5-column sitemap + status bar |

---

## 5. Color Palette & Surface Tokens

### Exact `:root` CSS Custom Properties Extracted
```css
--dark-bg: #050508;
--surface-1: rgba(255, 255, 255, 0.02);
--surface-2: rgba(255, 255, 255, 0.04);
--surface-3: rgba(255, 255, 255, 0.07);
--border-subtle: rgba(255, 255, 255, 0.06);
--border-medium: rgba(255, 255, 255, 0.10);
--border-strong: rgba(255, 255, 255, 0.16);
--text-primary: #f5f5f7;
--text-secondary: #a1a1a6;
--text-muted: #86868b;
--accent-gold: #d4a853;
--accent-gold-soft: rgba(212, 168, 83, 0.15);
--accent-blue: #5b8def;
--accent-blue-soft: rgba(91, 141, 239, 0.10);
--accent-cta: #ff6600;
```

### Most Frequently Observed Computed Colors
| Swatch Role | Computed Value | Usage |
| --- | --- | --- |
| Deep obsidian canvas | `#050508` (`rgb(5, 5, 8)`) | Page background |
| Elevated card dark | `#121519` (`rgb(18, 21, 25)`) | UI panels, keyboard keys, testimonial cards |
| Pure white | `#ffffff` | Primary headings, solid pill CTAs |
| Soft white | `#f5f5f7` | Body text, footer CTA |
| Secondary grey | `#a1a1a6` / `#9ca3af` | Subtitles, nav links |
| Muted grey | `#86868b` / `#6b7280` | Footnotes, micro-labels, copyright |
| Electric cyan accent | `#22d3ee` / `#00e5ff` / `#67e8f9` | Eyebrows, *"emotional character"* gradient, glowing core, active states |
| Amber / Star gold | `#fbbf24` | 5-star review ratings |
| Emerald green | `#34d399` | *"View Proof"* badge, *"All systems operational"* status dot |
| Coral red | `#fb7185` / `#ef4444` | Character circuit accent, phone *"End"* button |

---

## 6. Typography

- **Primary Font Stack:** `Inter, -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Segoe UI", sans-serif`
- **Base Body:** `16px` / `400` / `line-height: 24px` / `letter-spacing: -0.16px`
- **Type Scale:**
  - **Hero H1:** `62px` / `600` (with cyan-to-white linear gradient clipped to text)
  - **Section H2 (Monumental):** `72px` / `500` (*"Meet Stonic."*) and `72px` / `900` (*"Own it for lifetime."*)
  - **Feature H2:** `48px` / `500`–`700`
  - **Manifesto H3:** `60px` / `500`
  - **FAQ / Footer H2:** `36px` / `600`–`700`
  - **Eyebrow Labels:** `12px`–`13px` / `700` / uppercase / wide tracking (`0.12em`–`0.2em`) in cyan `#00e5ff` / `#22d3ee`
  - **Footer Column Headings:** `11px` / `700` / uppercase / `#6b7280`
- **Radii Scale:**
  - Pill buttons & badges: `9999px` / `980px`
  - Large cards / modals: `20px` (`--radius-lg`), `28px` (`--radius-xl`), `36px` (`--radius-2xl`)
  - Compact tiles & keys: `4px`–`6px`, `12px`, `16px`
- **Easing Functions:**
  - `--ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1)`
  - `--ease-apple: cubic-bezier(0.4, 0, 0.2, 1)`

---

## 7. Images & Media Inventory

| Asset | Dimensions | Role |
| --- | --- | --- |
| `logo-mark.webp` | `32×32` | Header & footer brand emblem (glowing cyan crack inside dark stone) |
| `her-waves-960-CFQY8AUe.mp4` + `her-waves-ylpSr2Zz.webp` | `1280×720` | Looping ambient ethereal cyan silhouette in Hero |
| `stonic-interface-2026-11-1200.webp` | `1152×618` | Full desktop app screenshot (`Stonic AI v3.1.22`) |
| `stonic-core-2026-11-640.webp` | `544×311` | Living core circuit diagram close-up |
| `stonic-mobile-call-320.webp` | `290×643` | Stonic Remote phone call interface |
| `stonic-demo-thumb-960.webp` | `896×504` | Founder story video poster (`1:22`) |
| `iu.webp` | `36×36` | Founder avatar (`Inventor Usman`) |

---

## 8. Reusable Design Components

1. **Floating Glass Pill Navbar:** Fixed centered container (`border-radius: 9999px`, dark translucent bg + `backdrop-filter: blur(20px)` + `1px solid rgba(255,255,255,0.09)`), collapsing cleanly into mobile drawer on `<960px`.
2. **Primary Pill Button:** Pure white background `#fff`, black text `#050508`, `font-weight: 600`, `border-radius: 9999px`, trailing Lucide icon.
3. **Secondary Ghost/Outline Button:** Dark surface `rgba(255,255,255,0.04)`, `1px solid rgba(255,255,255,0.14)`, white text.
4. **Eyebrow Badge:** Small pill or uppercase cyan tracked text (`rgba(255,255,255,0.04)` pill with dot/icon for Founder/FAQ).
5. **Interactive Circuit Node Card:** 4 color-coded node pills (`Memory` cyan, `Skills` emerald, `Character` coral, `Settings` slate) wired via animated SVG traces into the character core.
6. **Interactive Push-to-Talk Keyboard:** Full ANSI key grid with physical keystroke listener (highlighting the pressed `` ` `` key and cycling live listening state).
7. **Glowing Dotted Globe Card (`Your World`):** Procedural canvas dot-matrix Earth with subtle rotation, warm golden city cluster dots, cyan rim aura, and 3 clickable daily pick cards.
8. **Dual-Row Infinite Testimonial Marquee:** Seamless CSS-animated horizontal scroll (opposite directions per row, pause on hover) with rating stars, source pills (`IN-APP`, `WHATSAPP`), and proof modal.
9. **Lifetime Pricing Card + Add-on Strip:** High-contrast subtle border-lit card with 3 structured checklist groups and horizontal Stonic Cloud CTA strip.
10. **Grouped FAQ Accordion:** Stacked glass containers divided by `1px solid rgba(255,255,255,0.07)` hairlines with smooth height/opacity transitions and rotating chevrons.
