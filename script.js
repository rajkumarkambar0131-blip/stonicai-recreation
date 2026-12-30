/* ==========================================================================
   Stonic AI — Interactive Front-End Scripts
   - Lightweight 2D ambient starfield canvas
   - Rotating glowing dotted Earth globe (Your World)
   - Push-to-Talk interactive keyboard demo (` key)
   - Scroll reveal IntersectionObserver
   - Mobile navigation drawer
   - Grouped FAQ accordion
   - Modals (Cloud Plans, Proof Preview, Founder Video)
   ========================================================================== */

(() => {
  /* 1. Ambient Starfield Canvas */
  const starCanvas = document.getElementById("starfield");
  if (starCanvas) {
    const ctx = starCanvas.getContext("2d");
    let width = 0;
    let height = 0;
    const stars = [];
    const STAR_COUNT = 150;

    function resizeStars() {
      width = starCanvas.width = window.innerWidth;
      height = starCanvas.height = window.innerHeight;
    }

    function initStars() {
      stars.length = 0;
      for (let i = 0; i < STAR_COUNT; i++) {
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 1.25 + 0.3,
          a: Math.random() * 0.55 + 0.15,
          speed: Math.random() * 0.14 + 0.03,
          twinkle: Math.random() * Math.PI * 2,
        });
      }
    }

    function drawStars() {
      ctx.clearRect(0, 0, width, height);
      for (const s of stars) {
        s.y -= s.speed;
        s.twinkle += 0.015;
        if (s.y < -4) {
          s.y = height + 4;
          s.x = Math.random() * width;
        }
        const alpha = s.a * (0.65 + 0.35 * Math.sin(s.twinkle));
        ctx.fillStyle = `rgba(210, 238, 255, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(drawStars);
    }

    resizeStars();
    initStars();
    window.addEventListener("resize", () => {
      resizeStars();
      initStars();
    });
    drawStars();
  }

  /* 2. Glowing Dotted Globe ("Your World") */
  const globeCanvas = document.getElementById("world-globe");
  if (globeCanvas) {
    const gctx = globeCanvas.getContext("2d");
    const size = 240;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    globeCanvas.width = size * dpr;
    globeCanvas.height = size * dpr;
    gctx.scale(dpr, dpr);

    const cx = size / 2;
    const cy = size / 2;
    const R = 94;
    const points = [];
    const total = 880;
    const golden = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < total; i++) {
      const y = 1 - (i / (total - 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      const lat = Math.asin(y);
      const lon = ((theta % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      // Stylized landmass distribution mask
      const land =
        Math.sin(lon * 2.1 + 0.4) * Math.cos(lat * 2.4) +
        0.55 * Math.cos(lon * 3.7 - lat * 1.9) +
        0.25 * Math.sin(lat * 5.2) > 0.22;
      const city = land && Math.random() > 0.91;
      points.push({ x: Math.cos(theta) * radiusAtY, y, z: Math.sin(theta) * radiusAtY, land, city });
    }

    let angle = 0;
    function renderGlobe() {
      gctx.clearRect(0, 0, size, size);

      // Soft radial aura
      const aura = gctx.createRadialGradient(cx, cy, R * 0.65, cx, cy, R * 1.24);
      aura.addColorStop(0, "rgba(34, 211, 238, 0.14)");
      aura.addColorStop(0.65, "rgba(6, 182, 212, 0.08)");
      aura.addColorStop(1, "rgba(0, 0, 0, 0)");
      gctx.fillStyle = aura;
      gctx.beginPath();
      gctx.arc(cx, cy, R * 1.24, 0, Math.PI * 2);
      gctx.fill();

      // Globe rim
      gctx.strokeStyle = "rgba(34, 211, 238, 0.22)";
      gctx.lineWidth = 1;
      gctx.beginPath();
      gctx.arc(cx, cy, R, 0, Math.PI * 2);
      gctx.stroke();

      angle += 0.004;
      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);

      for (const p of points) {
        const rx = p.x * cosA - p.z * sinA;
        const rz = p.x * sinA + p.z * cosA;
        if (rz < -0.15) continue;

        const px = cx + rx * R;
        const py = cy + p.y * R;
        const depth = (rz + 1) / 2;

        if (p.city) {
          gctx.fillStyle = `rgba(251, 191, 36, ${(0.35 + depth * 0.65).toFixed(2)})`;
          gctx.beginPath();
          gctx.arc(px, py, 1.45, 0, Math.PI * 2);
          gctx.fill();
        } else if (p.land) {
          gctx.fillStyle = `rgba(34, 211, 238, ${(0.22 + depth * 0.72).toFixed(2)})`;
          gctx.beginPath();
          gctx.arc(px, py, 1.05, 0, Math.PI * 2);
          gctx.fill();
        } else {
          gctx.fillStyle = `rgba(34, 211, 238, ${(0.05 + depth * 0.1).toFixed(2)})`;
          gctx.beginPath();
          gctx.arc(px, py, 0.65, 0, Math.PI * 2);
          gctx.fill();
        }
      }
      requestAnimationFrame(renderGlobe);
    }
    renderGlobe();
  }

  /* 3. Scroll Reveal */
  const reveals = document.querySelectorAll(".reveal");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  reveals.forEach((el) => io.observe(el));

  /* 4. Mobile Menu */
  const menuBtn = document.getElementById("mobile-menu-btn");
  const drawer = document.getElementById("mobile-drawer");
  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => {
      const open = drawer.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    drawer.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        drawer.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      })
    );
  }

  /* 5. Interactive Push-to-Talk Keyboard Demo */
  const pttKey = document.getElementById("ptt-key");
  const pttStatus = document.getElementById("ptt-status");
  function setPTT(active) {
    if (!pttKey || !pttStatus) return;
    pttKey.classList.toggle("active", active);
    pttStatus.innerHTML = active
      ? `<span style="color:#22d3ee;font-weight:600">● Listening… release <code>\`</code> to send</span>`
      : `Try it: press and hold the <code>\`</code> key.`;
  }
  window.addEventListener("keydown", (e) => {
    if (e.key === "`" || e.code === "Backquote") setPTT(true);
  });
  window.addEventListener("keyup", (e) => {
    if (e.key === "`" || e.code === "Backquote") setPTT(false);
  });
  if (pttKey) {
    ["pointerdown", "touchstart"].forEach((ev) => pttKey.addEventListener(ev, () => setPTT(true)));
    ["pointerup", "pointerleave", "touchend"].forEach((ev) => pttKey.addEventListener(ev, () => setPTT(false)));
  }

  /* 6. Interactive Your World Picks */
  const pickItems = document.querySelectorAll(".pick-item");
  const worldReply = document.getElementById("world-reply");
  pickItems.forEach((btn) => {
    btn.addEventListener("click", () => {
      pickItems.forEach((b) => b.classList.remove("selected"));
      btn.classList.add("selected");
      if (worldReply) {
        worldReply.textContent = btn.dataset.reply || "";
      }
    });
  });

  /* 7. FAQ Accordion */
  const faqTriggers = document.querySelectorAll(".faq-trigger");
  faqTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".faq-item");
      const isOpen = item.classList.contains("open");
      item.classList.toggle("open", !isOpen);
      trigger.setAttribute("aria-expanded", String(!isOpen));
    });
  });

  /* 8. Modals */
  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const modalClose = document.getElementById("modal-close");

  function openModal(title, html) {
    if (!modalBackdrop) return;
    modalTitle.textContent = title;
    modalBody.innerHTML = html;
    modalBackdrop.classList.add("open");
  }

  function closeModal() {
    if (modalBackdrop) modalBackdrop.classList.remove("open");
  }

  document.querySelectorAll("[data-modal]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      const type = el.dataset.modal;
      if (type === "cloud") {
        openModal(
          "Stonic Cloud Plans",
          `<p>Run Stonic AI on managed servers without setting up your own API keys. Every plan works on up to 3 PCs and unlocks Stonic Remote on mobile.</p>
           <div class="plan-compare">
             <div class="plan-mini"><strong>Basic</strong><div class="plan-price">$19<span>/mo</span></div><span>Daily &amp; monthly usage included. First month free with Lifetime.</span></div>
             <div class="plan-mini"><strong>Power</strong><div class="plan-price">$49<span>/mo</span></div><span>Approx. 3.5× the monthly usage allowance for heavy voice users.</span></div>
           </div>`
        );
      } else if (type === "proof") {
        openModal(
          "Verified WhatsApp Message",
          `<p style="font-style:italic;color:#e5e7eb;border-left:2px solid #34d399;padding-left:1rem;margin-block:1rem">"Stonic AI feels more like a true assistant than a command-based tool. Its ability to understand intent and execute complex tasks naturally is impressive."</p>
           <p style="font-size:0.8rem;color:#86868b">— Zain A., Lahore · 11:42 PM · Direct WhatsApp message submitted by a verified Lifetime user.</p>`
        );
      } else if (type === "founder") {
        openModal(
          "The Journey Behind Stonic AI (1:22)",
          `<p>Founder <strong>Inventor Usman</strong> walks through how a sci-fi movie desktop vision became Stonic AI Generation 3—an emotional, voice-first character that lives inside Windows 10 &amp; 11.</p>
           <div style="margin-top:1.25rem;aspect-ratio:16/9;border-radius:14px;background:radial-gradient(circle,rgba(34,211,238,0.18),#05070a);border:1px solid rgba(34,211,238,0.25);display:grid;place-items:center;color:#22d3ee;font-size:0.88rem">Demo Video Placeholder (1:22)</div>`
        );
      } else if (type === "download") {
        openModal(
          "Download Stonic AI for Windows",
          `<p>Free to download for Windows 10 &amp; 11. A Lifetime licence ($79 one-time) is required to unlock full access.</p>
           <p style="margin-top:0.75rem;font-size:0.82rem;color:#86868b">Latest release observed by REA: <strong>v3.1.22</strong> (Gen 3)</p>`
        );
      }
    });
  });

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
  }
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  /* 9. Dynamic Date in Your World Card */
  const dateEl = document.getElementById("world-date");
  if (dateEl) {
    dateEl.textContent = new Date().toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
    });
  }
})();
