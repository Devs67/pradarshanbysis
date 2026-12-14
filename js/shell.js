/* Shared by every page: the fold-out menu, the giant masthead word, and the Pradarshan intro.
   The intro plays once per visit (sessionStorage), never with reduced motion; any click, key or scroll skips it.
   Pages with a masthead (#mastWord): the intro builds the masthead in place, and scrolling shrinks the word into the header.
   Pages without one: the intro word flies into the header title.
   window.PR_READY resolves when the page should start its own entrance. */
(() => {
  const root = document.documentElement, $ = (q) => document.querySelector(q);
  const EASE = "cubic-bezier(.22,1,.36,1)", SWING = "cubic-bezier(.7,0,.2,1)";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  /* ---------- fold-out menu (narrower screens) ---------- */
  const btn = $("#menuBtn"), menu = $("#menu");
  const setMenu = (open) => { menu.classList.toggle("open", open); btn.setAttribute("aria-expanded", open); };
  btn.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.classList.contains("open")) { setMenu(false); btn.focus(); } });
  document.addEventListener("click", (e) => { if (menu.classList.contains("open") && !e.target.closest(".nav")) setMenu(false); });
  matchMedia("(min-width: 1201px)").addEventListener("change", (m) => m.matches && setMenu(false));

  /* ---------- masthead: the word is sized to a share of the width (--fill) ---------- */
  const mast = $("#mastWord"), mw = mast && mast.querySelector(".mw");
  const fit = () => {
    if (!mast) return;
    mast.style.fontSize = "100px";
    const fill = parseFloat(getComputedStyle(mast).getPropertyValue("--fill")) || 0.995;
    mast.style.fontSize = (100 * mast.clientWidth / mw.offsetWidth * fill).toFixed(2) + "px";
  };
  fit();
  const fontsIn = document.fonts ? Promise.race([document.fonts.ready, sleep(1500)]) : Promise.resolve();
  fontsIn.then(fit);

  /* ---------- scroll: the masthead word and the school logo shrink into the header ---------- */
  if (mast && !reduce) {
    root.classList.add("has-mast");
    const nav = $("#nav"), name = $("#bName"), hl = $("#heroLogo"), bl = nav.querySelector(".b-logo");
    let base = null, lb = null;
    const measure = () => {
      mw.style.transform = "";
      const r = mw.getBoundingClientRect();
      base = { x: r.left, y: r.top + scrollY, fs: parseFloat(getComputedStyle(mast).fontSize) };
      if (hl && bl) {
        const cs = getComputedStyle(hl);
        lb = { iw: hl.offsetWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight) }; /* the logo itself, inside its white box */
      }
    };
    addEventListener("resize", () => { fit(); measure(); });
    fontsIn.then(measure);
    const frame = () => {
      if (base) {
        const n = name.getBoundingClientRect(), s = parseFloat(getComputedStyle(name).fontSize) / base.fs;
        const D = Math.max(1, base.y - n.top);           /* scroll distance until the word's top reaches the title */
        const p = Math.min(1, Math.max(0, scrollY / D)), e = p * p * (3 - 2 * p);
        mw.style.transform = p ? `translate(${((n.left - base.x) * e).toFixed(2)}px,0) scale(${(1 + (s - 1) * e).toFixed(4)})` : "";
        mw.style.visibility = p >= 1 ? "hidden" : "";
        if (lb) {
          /* the logo has its own path: it rises with the page until it is level with the header logo,
             moving left early (ease-out) so it never crosses the menu, and sheds its white box on the way */
          /* where the logo sits in the layout right now (offsets ignore transforms and its entrance animation) */
          const o = hl.offsetParent.getBoundingClientRect(), cx = o.left + hl.offsetLeft + hl.offsetWidth / 2, cy = o.top + hl.offsetTop + hl.offsetHeight / 2;
          const t = bl.getBoundingClientRect(), tx = t.left + t.width / 2, ty = t.top + t.height / 2, k = t.width / lb.iw;
          const q = Math.min(1, Math.max(0, scrollY / Math.max(1, cy + scrollY - ty))), eo = 1 - Math.pow(1 - q, 3);
          hl.style.transform = q ? `translate(${((tx - cx) * eo).toFixed(2)}px,${((ty - cy) * q).toFixed(2)}px) scale(${(1 + (k - 1) * eo).toFixed(4)})` : "";
          hl.style.setProperty("--bx", (1 - eo).toFixed(3));
          hl.style.visibility = p >= 1 ? "hidden" : "";
          hl.style.zIndex = q > 0 && p < 1 ? 61 : "";
          hl.classList.toggle("flying", q > 0);
        }
        mast.style.zIndex = p > 0 && p < 1 ? 61 : "";       /* above the header only while it travels */
        nav.classList.toggle("brand-shown", p >= 1);
      }
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }

  /* ---------- intro ---------- */
  let ready;
  window.PR_READY = new Promise((r) => { ready = r; });

  /* ---------- "Read more" on voices: open and close the hidden paragraphs ---------- */
  document.addEventListener("click", (e) => {
    const b = e.target.closest(".v-more");
    if (!b) return;
    const w = document.getElementById(b.getAttribute("aria-controls")), open = b.getAttribute("aria-expanded") !== "true";
    b.setAttribute("aria-expanded", open);
    w.classList.toggle("open", open);
    w.inert = !open;
    if (!b.dataset.label) b.dataset.label = b.firstElementChild.textContent;
    b.firstElementChild.textContent = open ? "Show less" : b.dataset.label;
  });

  /* ---------- motion every page shares ---------- */
  if (!reduce && "IntersectionObserver" in window) {
    /* looping animations (the wheel's sweep, the drifting quotes, pulses) rest while their section is off screen */
    const loopIO = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("offscreen", !e.isIntersecting)), { rootMargin: "120px 0px" });
    addEventListener("DOMContentLoaded", () => document.querySelectorAll("main > *, .foot").forEach((s) => loopIO.observe(s)));
    /* items that are revealed together come in one after another, in reading order.
       This runs before the next frame is drawn, so the delay applies to the entrance; it is dropped afterwards so hovers answer at once */
    new MutationObserver((recs) => {
      const batch = [];
      recs.forEach((r) => {
        const el = r.target;
        if (!el.classList.contains("rv") || !el.classList.contains("in") || el.dataset.st || el.style.transitionDelay) return;
        el.dataset.st = 1; batch.push(el);
      });
      if (batch.length < 2) return;
      batch.sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
      batch.forEach((el, i) => { el.style.transitionDelay = Math.min(i, 6) * 80 + "ms"; });
      setTimeout(() => batch.forEach((el) => { el.style.transitionDelay = ""; }), 1800);
    }).observe(document.documentElement, { subtree: true, attributes: true, attributeFilter: ["class"] });
  }

  /* ---------- section headings rise word by word as they come into view ---------- */
  if (!reduce && "IntersectionObserver" in window) {
    const hs = [...document.querySelectorAll("main h2")];
    hs.forEach((h) => {
      let i = 0;
      const out = [], wrap = (n) => {
        const o = document.createElement("span"), w = document.createElement("span");
        o.className = "hw"; w.style.setProperty("--i", i++); w.append(n); o.append(w);
        return o;
      };
      [...h.childNodes].forEach((n) => {
        if (n.nodeType !== 3) { out.push(wrap(n)); return; }
        n.textContent.split(/(\s+)/).forEach((t) => {
          if (t) out.push(/^\s+$/.test(t) ? document.createTextNode(" ") : wrap(document.createTextNode(t)));
        });
      });
      h.replaceChildren(...out);
      h.classList.add("hsplit");
    });
    window.PR_READY.then(() => {
      const io = new IntersectionObserver((es) => es.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("h-in"); io.unobserve(e.target); }
      }), { rootMargin: "0px 0px -10% 0px" });
      hs.forEach((h) => io.observe(h));
    });
  }
  if (!root.classList.contains("intro")) { ready(); return; }
  try { sessionStorage.setItem("pr-intro", "1"); } catch (e) {}

  const G = window.SDGS || [], bYear = $("#bYear"), brand = $("#bName"), hl = $("#heroLogo");
  const soft = (hex) => { /* SDG colour mixed 18% toward white, like the wheel */
    const n = parseInt(hex.slice(1), 16), m = (v) => Math.round(v + (255 - v) * 0.18);
    return `rgb(${m(n >> 16)},${m((n >> 8) & 255)},${m(n & 255)})`;
  };
  const A = (el, kf, o) => el.animate(kf, { easing: EASE, fill: "both", ...o });
  const R = 46, C = 2 * Math.PI * R, seg = C / 17;
  const ringHTML = `<div class="i-ring"><svg viewBox="0 0 100 100">${G.map((g, i) =>
    `<circle cx="50" cy="50" r="${R}" fill="none" stroke="${soft(g.color)}" stroke-width="5" stroke-dasharray="${(seg - 1.2).toFixed(2)} ${C.toFixed(2)}"
      stroke-dashoffset="${(-i * seg).toFixed(2)}" transform="rotate(-90 50 50)"/>`).join("")}</svg>
    <img src="images/site/sis-logo.jpg" alt=""></div>`;

  const ov = document.createElement("div");
  ov.className = "intro-ov";
  ov.setAttribute("aria-hidden", "true");
  document.body.appendChild(ov);
  let gone = false, timer = 0, leave = () => {};

  /* the wordmark entrance: the top line draws across, then each letter drops and swings from it */
  const hangIn = (w, at) => {
    A(w, [{ transform: "scaleX(0)" }, { transform: "none" }], { pseudoElement: "::before", duration: 900, delay: at });
    [...w.children].forEach((l, i) => {
      l.style.animation = "none";
      A(l, [{ opacity: 0, transform: "translateY(-.7em) rotate(-16deg)" },
        { opacity: 1, transform: "translateY(.03em) rotate(6deg)", offset: 0.5 },
        { opacity: 1, transform: "rotate(-2.5deg)", offset: 0.75 },
        { opacity: 1, transform: "none" }], { duration: 1100, delay: at + 400 + i * 65, easing: "cubic-bezier(.3,1.2,.4,1)" });
    });
  };

  /* act 1, both modes: the 17 goals draw a ring around the school logo */
  const drawRing = (ring) => {
    const logo = ring.querySelector("img");
    A(ring, [{ transform: "rotate(-120deg) scale(.7)" }, { transform: "none" }], { duration: 1500 });
    [...ring.querySelectorAll("circle")].forEach((a, i) => A(a, [{ opacity: 0, strokeDasharray: `0 ${C}` }, { opacity: 1, strokeDasharray: `${(seg - 1.2).toFixed(2)} ${C}` }], { duration: 700, delay: 80 + i * 45 }));
    A(logo, [{ opacity: 0, transform: "scale(.6)" }, { opacity: 1, transform: "none" }], { duration: 900, delay: 300, easing: "cubic-bezier(.34,1.56,.64,1)" });
  };
  const finishAll = () => ov.getAnimations({ subtree: true }).forEach((a) => a.finish());
  const fadeOut = (then) => {
    ov.style.pointerEvents = "none";
    const bg = getComputedStyle(document.body).backgroundColor;
    ov.style.background = "transparent";
    const f = ov.animate([{ backgroundColor: bg }, { backgroundColor: "transparent" }], { duration: 800, easing: EASE });
    let done = false;
    const tidy = () => { if (done) return; done = true; then && then(); ov.remove(); };
    f.onfinish = tidy;
    setTimeout(tidy, 1400); /* a background tab may never run the animation */
  };

  if (mast) {
    /* ===== masthead mode: the intro builds the top of the page in place ===== */
    root.classList.add("landed"); /* the page's own masthead entrance is replaced by this */
    ov.innerHTML = ringHTML + `<p class="i-skip">Click to skip</p>`;
    const ring = ov.querySelector(".i-ring");
    const pin = (el, r) => Object.assign(el.style, { position: "fixed", margin: 0, left: r.left + "px", top: r.top + "px", width: r.width + "px" });
    const place = () => {
      const r = hl.getBoundingClientRect(), size = r.width / 0.76;
      pin(ring, { left: r.left + r.width / 2 - size / 2, top: r.top + r.height / 2 - size / 2, width: size });
      ring.style.height = size + "px";
    };
    place();
    drawRing(ring);
    A(ov.querySelector(".i-skip"), [{ opacity: 0 }, { opacity: 0.7 }], { duration: 600, delay: 1200 });

    let word = null, line = null;
    fontsIn.then(() => {
      if (gone) return;
      fit(); place();
      /* act 2: the wordmark builds in its real place, then the line below draws out from the centre */
      word = mw.cloneNode(true);
      word.style.fontSize = getComputedStyle(mast).fontSize;
      ov.appendChild(word); pin(word, mw.getBoundingClientRect()); word.style.width = "auto";
      /* the top line draws across, then the letters drop and swing from it */
      word.style.animation = "none";
      hangIn(word, 250);
      const ml = $(".mast-line");
      line = ml.cloneNode(true);
      ov.appendChild(line); pin(line, ml.getBoundingClientRect());
      A(line, [{ opacity: 0, clipPath: "inset(0 50% 0 50%)" }, { opacity: 1, clipPath: "inset(0 0% 0 0%)" }], { duration: 900, delay: 1700 });
    });

    leave = () => {
      if (gone) return; gone = true;
      clearTimeout(timer);
      finishAll();
      root.classList.remove("intro");
      ready();
      A(ring.querySelector("svg"), [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "scale(1.35) rotate(30deg)" }], { duration: 700 });
      A(ov.querySelector(".i-skip"), [{ opacity: 0.7 }, { opacity: 0 }], { duration: 300 });
      fadeOut();
    };
    timer = setTimeout(leave, 3400);
  } else {
    /* ===== header mode: the word writes itself in the middle, then flies into the header title ===== */
    ov.innerHTML = `<div class="i-stack">${ringHTML}
      <div class="i-word">${[..."Pradarshan"].map((ch) => `<span>${ch}</span>`).join("")}</div>
      <p class="i-tag">SDGs in education · an IDU showcase</p>
      ${bYear ? `<span class="i-year">${bYear.textContent}</span>` : ""}
    </div><p class="i-skip">Click to skip</p>`;
    const ring = ov.querySelector(".i-ring"), wordEl = ov.querySelector(".i-word"), tag = ov.querySelector(".i-tag"), yr = ov.querySelector(".i-year");
    drawRing(ring);
    hangIn(wordEl, 700);
    A(tag, [{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }], { duration: 800, delay: 1500 });
    if (yr) A(yr, [{ opacity: 0, transform: "scale(.5)" }, { opacity: 1, transform: "none" }], { duration: 700, delay: 1700, easing: "cubic-bezier(.34,1.56,.64,1)" });
    A(ov.querySelector(".i-skip"), [{ opacity: 0 }, { opacity: 0.7 }], { duration: 600, delay: 1200 });

    leave = () => {
      if (gone) return; gone = true;
      clearTimeout(timer);
      finishAll();
      brand.style.visibility = "hidden"; if (bYear) bYear.style.visibility = "hidden";
      root.classList.remove("intro");
      ready();
      const from = wordEl.getBoundingClientRect(), to = brand.getBoundingClientRect();
      const s = parseFloat(getComputedStyle(brand).fontSize) / parseFloat(getComputedStyle(wordEl).fontSize);
      A(wordEl, [{ transform: "none" }, { transform: `translate(${to.left - from.left}px,${to.top - from.top}px) scale(${s})` }], { duration: 900, easing: SWING });
      if (yr && bYear) {
        const yf = yr.getBoundingClientRect(), yt = bYear.getBoundingClientRect();
        yr.style.transformOrigin = "0 0";
        A(yr, [{ transform: "none" }, { transform: `translate(${yt.left - yf.left}px,${yt.top - yf.top}px) scale(${yt.width / yf.width})` }], { duration: 900, easing: SWING });
      }
      A(ring, [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "scale(1.5) rotate(40deg)" }], { duration: 700 });
      A(tag, [{ opacity: 1 }, { opacity: 0, transform: "translateY(10px)" }], { duration: 400 });
      A(ov.querySelector(".i-skip"), [{ opacity: 0.7 }, { opacity: 0 }], { duration: 300 });
      fadeOut(() => { brand.style.visibility = ""; if (bYear) bYear.style.visibility = ""; });
    };
    timer = setTimeout(leave, 3000);
  }
  ["click", "keydown", "wheel", "touchstart"].forEach((t) => addEventListener(t, () => leave(), { once: true, passive: true }));
})();
