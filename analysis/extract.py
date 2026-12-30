import json
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

OUT = Path("/home/antigravity/stonicai-recreation/analysis")
OUT.mkdir(parents=True, exist_ok=True)

# 1. Summarize REA evidence bundle
rea_path = OUT / "rea-evidence.json"
with rea_path.open() as f:
    rea = json.load(f)

nr = rea.get("normalized_result", {})
if not nr and "record" in rea:
    nr = rea["record"].get("normalized_result", {})

summary = {
    "top_keys": list(rea.keys()),
    "normalized_keys": list(nr.keys()),
    "scripts": [
        {
            "url": s.get("url"),
            "length": len(s.get("source", "") or "") if isinstance(s.get("source"), str) else None,
            "has_source_map": bool(s.get("source_map_url")),
            "source_map_url": s.get("source_map_url"),
        }
        for s in (nr.get("scripts") or [])
    ],
    "resources": nr.get("resources") or [],
    "storage_keys": nr.get("storage", {}).get("keys") if isinstance(nr.get("storage"), dict) else None,
    "console_events": nr.get("console_events") or [],
    "metadata_dom_urls": nr.get("metadata", {}).get("dom_urls") if isinstance(nr.get("metadata"), dict) else None,
}
(OUT / "rea-summary.json").write_text(json.dumps(summary, indent=2, default=str))

# Extract accessibility text lines from REA evidence
a11y = nr.get("accessibility", {})
a11y_nodes = a11y.get("nodes", []) if isinstance(a11y, dict) else []
a11y_lines = []
for n in a11y_nodes:
    role = n.get("role", "")
    name = n.get("name", "")
    if role in ("heading", "link", "button", "navigation", "banner", "main", "contentinfo", "StaticText", "image", "region"):
        if name:
            a11y_lines.append(f"[{role}] {name[:200]}")
(OUT / "rea-a11y-outline.txt").write_text("\n".join(a11y_lines[:1500]))

# 2. Live DOM, computed styles, CSS vars, fonts, images, and screenshots via Playwright CDP
with sync_playwright() as p:
    browser = p.chromium.connect_over_cdp("http://127.0.0.1:9222")
    ctx = browser.contexts[0]
    page = None
    for pg in ctx.pages:
        if "stonicai.com" in pg.url:
            page = pg
            break
    if page is None:
        page = ctx.new_page()
        page.goto("https://stonicai.com/", wait_until="networkidle")

    page.set_viewport_size({"width": 1440, "height": 900})
    page.wait_for_timeout(1500)

    # Hero viewport screenshot
    page.screenshot(path=str(OUT / "stonic-hero.png"), full_page=False)
    # Full page screenshot
    page.screenshot(path=str(OUT / "stonic-full.png"), full_page=True)

    # Mobile screenshot
    page.set_viewport_size({"width": 390, "height": 844})
    page.wait_for_timeout(800)
    page.screenshot(path=str(OUT / "stonic-mobile.png"), full_page=False)
    page.set_viewport_size({"width": 1440, "height": 900})
    page.wait_for_timeout(500)

    info = page.evaluate("""() => {
      const cssVars = {};
      const loadedFonts = [];
      for (const f of document.fonts) {
        if (f.status === 'loaded') {
          loadedFonts.push({ family: f.family, weight: f.weight, style: f.style });
        }
      }
      const stylesheetUrls = [];
      const inlineStyles = [];
      for (const sheet of document.styleSheets) {
        if (sheet.href) stylesheetUrls.push(sheet.href);
        try {
          for (const rule of sheet.cssRules) {
            if (rule.selectorText === ':root' || rule.selectorText === 'html') {
              for (const prop of rule.style) {
                if (prop.startsWith('--')) {
                  cssVars[prop] = rule.style.getPropertyValue(prop).trim();
                }
              }
            }
          }
        } catch (e) {}
      }

      const colorCounts = new Map();
      const bgCounts = new Map();
      const fontMap = new Map();
      const radiusCounts = new Map();
      const bump = (m, k) => { if (k && k !== 'rgba(0, 0, 0, 0)' && k !== 'transparent') m.set(k, (m.get(k) || 0) + 1); };

      const els = Array.from(document.querySelectorAll('*'));
      for (const el of els) {
        const cs = getComputedStyle(el);
        bump(colorCounts, cs.color);
        bump(bgCounts, cs.backgroundColor);
        const fKey = `${cs.fontFamily} | ${cs.fontSize} | ${cs.fontWeight} | ${cs.lineHeight} | ${cs.letterSpacing}`;
        bump(fontMap, fKey);
        if (cs.borderRadius && cs.borderRadius !== '0px') bump(radiusCounts, cs.borderRadius);
      }

      const headings = Array.from(document.querySelectorAll('h1,h2,h3,h4')).map(h => {
        const cs = getComputedStyle(h);
        const r = h.getBoundingClientRect();
        return {
          tag: h.tagName,
          text: h.innerText.trim().slice(0, 200),
          font: cs.fontFamily,
          size: cs.fontSize,
          weight: cs.fontWeight,
          lineHeight: cs.lineHeight,
          letterSpacing: cs.letterSpacing,
          color: cs.color,
          top: Math.round(r.top + window.scrollY),
        };
      });

      const links = Array.from(document.querySelectorAll('a[href]')).map(a => ({
        text: a.innerText.trim().slice(0, 100),
        href: a.getAttribute('href'),
        inHeader: !!a.closest('header, nav'),
        inFooter: !!a.closest('footer'),
      }));

      const buttons = Array.from(document.querySelectorAll('button')).map(b => {
        const cs = getComputedStyle(b);
        return {
          text: b.innerText.trim().slice(0, 100),
          bg: cs.backgroundColor,
          color: cs.color,
          radius: cs.borderRadius,
          font: `${cs.fontFamily} ${cs.fontSize} ${cs.fontWeight}`,
          border: cs.border,
        };
      });

      const images = Array.from(document.querySelectorAll('img')).map(img => ({
        src: img.currentSrc || img.src,
        alt: img.alt,
        w: img.width,
        h: img.height,
        natW: img.naturalWidth,
        natH: img.naturalHeight,
      }));

      const videos = Array.from(document.querySelectorAll('video')).map(v => ({
        src: v.currentSrc || v.src || (v.querySelector('source')?.src ?? ''),
        poster: v.poster,
        w: v.getBoundingClientRect().width,
        h: v.getBoundingClientRect().height,
      }));

      const sections = Array.from(document.querySelectorAll('header, nav, main, section, footer')).map(el => {
        const cs = getComputedStyle(el);
        const r = el.getBoundingClientRect();
        return {
          tag: el.tagName,
          id: el.id,
          className: (typeof el.className === 'string' ? el.className : '').slice(0, 150),
          top: Math.round(r.top + window.scrollY),
          height: Math.round(r.height),
          bg: cs.backgroundColor,
          bgImage: cs.backgroundImage && cs.backgroundImage !== 'none' ? cs.backgroundImage.slice(0, 200) : null,
          textPreview: el.innerText.trim().replace(/\\s+/g, ' ').slice(0, 220),
        };
      });

      const meta = {};
      for (const m of document.querySelectorAll('meta')) {
        const k = m.getAttribute('name') || m.getAttribute('property');
        if (k) meta[k] = m.getAttribute('content');
      }

      const sortMap = (m, n=25) => Array.from(m.entries()).sort((a,b)=>b[1]-a[1]).slice(0,n);

      return {
        title: document.title,
        url: location.href,
        scrollHeight: document.documentElement.scrollHeight,
        bodyBg: getComputedStyle(document.body).backgroundColor,
        bodyColor: getComputedStyle(document.body).color,
        bodyFont: getComputedStyle(document.body).fontFamily,
        meta,
        stylesheetUrls,
        cssVars,
        loadedFonts: loadedFonts.filter((v, i, a) => a.findIndex(x => x.family===v.family && x.weight===v.weight && x.style===v.style)===i),
        topColors: sortMap(colorCounts, 20),
        topBgs: sortMap(bgCounts, 20),
        topFonts: sortMap(fontMap, 20),
        topRadii: sortMap(radiusCounts, 15),
        headings,
        links,
        buttons,
        images,
        videos,
        sections,
        fullText: document.body.innerText,
        headerHtml: document.querySelector('header')?.outerHTML?.slice(0, 4000) || '',
        footerHtml: document.querySelector('footer')?.outerHTML?.slice(0, 4000) || '',
        svgCount: document.querySelectorAll('svg').length,
      };
    }""")

    (OUT / "dom-analysis.json").write_text(json.dumps(info, indent=2))
    print("DONE! scrollHeight:", info["scrollHeight"], "headings:", len(info["headings"]), "images:", len(info["images"]), "videos:", len(info["videos"]), "sections:", len(info["sections"]), "svgs:", info["svgCount"])
    print("Loaded fonts:", info["loadedFonts"])
    print("Top keys of REA:", summary["top_keys"])
    print("Scripts from REA:", len(summary["scripts"]))
    print("A11y outline lines:", len(a11y_lines))
