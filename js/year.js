/* Year pages: hero, this year's projects, focus goals, idea-to-impact path, sticky story, films, gallery + lightbox, CSP orbit.
   Content lives in the page's HTML; this file only adds behaviour, so the same script serves every year. */
{
  const SITE = window.SITE, G = window.SDGS;
  const $ = (q) => document.querySelector(q), $$ = (q) => [...document.querySelectorAll(q)];
  const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const EASE = "cubic-bezier(.22,1,.36,1)";
  const YEAR = document.body.dataset.year, DIR = "images/" + YEAR.replace("–", "-") + "/";
  /* photo paths: numbered JPEGs by default; a page can name its own pattern with data-thumb / data-full, where {n} is the photo */
  const B = document.body.dataset;
  const thumb = (n) => (B.thumb ? B.thumb.replace("{n}", n) : DIR + "thumbs/" + n + ".jpg");
  const full = (n) => (B.full ? B.full.replace("{n}", n) : DIR + n + ".jpg");
  document.documentElement.classList.add("js");
  let lenis = null;

  /* same softened SDG colours as the home page */
  const soften = (hex, sat = 0.8, lift = 0.12) => {
    let [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l0 = (mx + mn) / 2, d = mx - mn;
    let h = 0, s = 0;
    if (d) {
      s = d / (1 - Math.abs(2 * l0 - 1));
      h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
      if (h < 0) h += 6;
    }
    s *= sat; const l = l0 + (1 - l0) * lift;
    const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs((h % 2) - 1)), m = l - c / 2;
    const [R, Gr, B] = h < 1 ? [c, x, 0] : h < 2 ? [x, c, 0] : h < 3 ? [0, c, x] : h < 4 ? [0, x, c] : h < 5 ? [x, 0, c] : [c, 0, x];
    return "#" + [R, Gr, B].map((v) => Math.round((v + m) * 255).toString(16).padStart(2, "0")).join("");
  };

  /* this year's project cards (2026–27), from work.js; built first so the reveal below picks them up */
  if ($("#wkGrid") && window.PR_WORK) window.PR_WORK.projects();

  /* ---------------- hero ---------------- */
  const years = [...SITE.previousYears, { label: SITE.year, href: SITE.yearPage || "index.html" }];
  $("#yearTabs").innerHTML = years.map((y) =>
    `<a href="${esc(y.href)}"${y.label === YEAR ? ' aria-current="page"' : ""}>${esc(y.label)}</a>`).join("");
  $("#years").innerHTML = SITE.previousYears.map((y) => `<a href="${esc(y.href)}">${esc(y.label)}</a>`).join(" · ");

  const h1 = $("#yTitle");
  if (!reduce) h1.innerHTML = h1.textContent.trim().split(" ").map((w, i) => `<span class="w" style="--i:${i}">${esc(w)}</span>`).join(" ");

  const fan = $("#fan"), cards = [...fan.querySelectorAll(".f")];
  if (!reduce && matchMedia("(hover: hover)").matches) {
    fan.addEventListener("pointermove", (e) => {
      const r = fan.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      cards.forEach((c, i) => { const k = c.classList.contains("f0") ? 10 : 22 + i * 4;
        c.style.setProperty("--mx", (x * k).toFixed(1) + "px"); c.style.setProperty("--my", (y * k).toFixed(1) + "px"); });
    });
    fan.addEventListener("pointerleave", () => cards.forEach((c) => { c.style.setProperty("--mx", "0px"); c.style.setProperty("--my", "0px"); }));
  }

  /* ---------------- pinned opening ----------------
     On two-column screens the hero holds in place: it opens on the cover alone, large and centred;
     scrolling shrinks it into the fan, deals the other photos out from behind it, and slides the text in. */
  const top = $("#yTop"), copyKids = [...$("#yCopy").children], cue = $("#yCue"), cover = fan.querySelector(".f0");
  const others = cards.filter((c) => c !== cover);
  const pinQ = matchMedia("(min-width: 901px) and (min-height: 560px)");
  const ease = (x) => { x = Math.min(1, Math.max(0, x)); return 1 - Math.pow(1 - x, 3); };
  let run = 0, geo = null, settled = false;
  const heroSize = () => {
    const on = !reduce && pinQ.matches;
    top.classList.toggle("pinned", on);
    run = on ? Math.round(innerHeight * 1.1) : 0;
    top.style.height = on ? innerHeight + run + "px" : "";
    settled = false;
    if (!on) { geo = null; [...cards, ...copyKids, cue].forEach((el) => { el.style.transform = ""; el.style.opacity = ""; }); top.classList.remove("moving"); return; }
    /* final spots come from the layout itself (offsets ignore transforms) */
    const fr = fan.getBoundingClientRect(), sr = top.firstElementChild.getBoundingClientRect();
    const spot = (el) => ({ x: fr.left - sr.left + el.offsetLeft + el.offsetWidth / 2, y: fr.top - sr.top + el.offsetTop + el.offsetHeight / 2, w: el.offsetWidth, h: el.offsetHeight });
    const c = spot(cover), head = Math.min(96, Math.max(64, innerHeight * 0.09));
    const h0 = Math.min((innerHeight - head) * 0.82, (innerWidth * 0.8) * (c.h / c.w));
    const off = top.getBoundingClientRect().top + scrollY;
    geo = { c, s0: h0 / c.h, x0: sr.width / 2, y0: head + (innerHeight - head) / 2 - off / 2, o: others.map(spot), r: others.map((el) => parseFloat(getComputedStyle(el).getPropertyValue("--r")) || 0) };
  };
  const heroTick = () => {
    if (!geo) return;
    const t = top.getBoundingClientRect().top;
    if (t > innerHeight || t < -run - innerHeight) return;
    const p = Math.min(1, Math.max(0, -t / run));
    if (p >= 1) {
      if (!settled) { settled = true; top.classList.remove("moving"); [...cards, ...copyKids].forEach((el) => { el.style.transform = ""; el.style.opacity = ""; }); cue.style.opacity = 0; }
      return;
    }
    settled = false; top.classList.add("moving");
    const { c, s0, x0, y0 } = geo, e = ease(p / 0.7), k = 1 - e;
    const cx = c.x + (x0 - c.x) * k, cy = c.y + (y0 - c.y) * k;
    cover.style.transform = `translate(${((x0 - c.x) * k).toFixed(1)}px,${((y0 - c.y) * k).toFixed(1)}px) scale(${(s0 + (1 - s0) * e).toFixed(4)}) rotate(${(-2 * e).toFixed(2)}deg)`;
    others.forEach((el, i) => {
      const q = ease((p - 0.22 - i * 0.08) / 0.5), o = geo.o[i];
      el.style.opacity = q.toFixed(3);
      el.style.transform = `translate(${((cx - o.x) * (1 - q)).toFixed(1)}px,${((cy - o.y) * (1 - q)).toFixed(1)}px) scale(${(0.55 + 0.45 * q).toFixed(4)}) rotate(${(geo.r[i] * q).toFixed(2)}deg)`;
    });
    copyKids.forEach((el, i) => {
      const q = ease((p - 0.32 - i * 0.06) / 0.45);
      el.style.opacity = q.toFixed(3);
      el.style.transform = `translateX(${(-70 * (1 - q)).toFixed(1)}px)`;
    });
    cue.style.opacity = Math.max(0, 1 - p * 5).toFixed(3);
  };
  heroSize();
  addEventListener("resize", heroSize);
  pinQ.addEventListener("change", heroSize);
  if (document.fonts) document.fonts.ready.then(heroSize);

  /* hero facts: the focus goals as small SDG-coloured squares */
  const yg = $(".y-goals");
  if (yg) yg.innerHTML = yg.dataset.goals.split(",").map((n) => {
    const g = G[+n - 1];
    return `<b style="--c:${soften(g.color)}" title="SDG ${+n}: ${esc(g.name)}">${+n}</b>`;
  }).join("");

  /* ---------------- focus goals ---------------- */
  const fg = $("#focusGoals");
  if (fg) fg.innerHTML = fg.dataset.goals.split(",").map((n, i) => {
    const g = G[+n - 1];
    return `<li class="rv" style="--c:${soften(g.color)};transition-delay:${i * 80}ms"><b>${+n}</b>${esc(g.name)}</li>`;
  }).join("");

  /* ---------------- story: sticky frame follows the chapter in view ---------------- */
  const chapters = $$(".ch"), framePics = $("#framePics");
  framePics.innerHTML = chapters.map((c, i) => {
    const n = c.dataset.pic;
    return `<img src="${thumb(n)}" srcset="${thumb(n)} 720w, ${full(n)} 1600w" sizes="(max-width:900px) 1px, 50vw" alt=""${i ? ' loading="lazy"' : ""}>`;
  }).join("");
  const pics = [...framePics.children];
  $("#fAll").textContent = String(chapters.length).padStart(2, "0");
  let cur = -1;
  const showChapter = (i) => {
    if (i === cur) return;
    pics.forEach((p, j) => { p.classList.toggle("was", j === cur); p.classList.toggle("on", j === i); });
    chapters.forEach((c, j) => c.classList.toggle("on", j === i));
    const num = $("#fNow");
    num.textContent = String(i + 1).padStart(2, "0");
    if (!reduce) num.animate([{ opacity: 0, transform: `translateY(${i > cur ? 10 : -10}px)` }, { opacity: 1, transform: "none" }], { duration: 500, easing: EASE });
    cur = i;
  };
  showChapter(0);
  /* the chapter whose text sits level with the photo is the lit one; brightness follows the scroll */
  const frameBox = $(".frame");
  const storyTick = () => {
    if (!frameBox.offsetParent) return;
    const f = frameBox.getBoundingClientRect(), mid = f.top + f.height / 2;
    if (f.bottom < 0 || f.top > innerHeight) return;
    let best = 0, bestD = Infinity;
    chapters.forEach((c, i) => {
      const r = c.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - mid);
      if (d < bestD) { bestD = d; best = i; }
      c.style.opacity = (1 - Math.min(1, d / (f.height * 0.6)) * 0.72).toFixed(3);
    });
    showChapter(best);
  };

  /* ---------------- films: load the Drive player only when asked ---------------- */
  $$(".film").forEach((f) => {
    const id = f.dataset.drive, btn = f.querySelector(".play"), cap = f.querySelector("figcaption");
    cap.insertAdjacentHTML("beforeend", ` <a href="https://drive.google.com/file/d/${esc(id)}/view" target="_blank" rel="noopener">Open in Drive ↗</a>`);
    btn.addEventListener("click", () => {
      btn.outerHTML = `<iframe src="https://drive.google.com/file/d/${esc(id)}/preview" title="${esc(cap.firstChild.textContent.trim())}" allow="autoplay; fullscreen" allowfullscreen></iframe>`;
    });
  });

  /* ---------------- gallery ---------------- */
  /* the filter buttons name the groups; the grid lists each group's photos (data-<group>) and the larger tiles (data-big, data-tall) */
  const grid = $("#grid"), cats = Object.fromEntries($$("#filters button").filter((b) => b.dataset.f !== "all").map((b) => [b.dataset.f, b.textContent.trim()]));
  const photos = Object.keys(cats).flatMap((k) => grid.dataset[k].trim().split(/\s+/).map((n) => ({ n, k })));
  if (photos.every((p) => /^\d+$/.test(p.n))) photos.sort((a, b) => a.n.localeCompare(b.n));
  const list = (v) => (v || "").trim().split(/\s+/), BIG = list(grid.dataset.big), TALL = list(grid.dataset.tall);
  grid.innerHTML = photos.map((p, i) => `<button class="tile${BIG.includes(p.n) ? " big" : ""}${TALL.includes(p.n) ? " tall" : ""}" data-n="${p.n}" data-k="${p.k}" aria-label="Open photo ${/^\d+$/.test(p.n) ? +p.n : i + 1} (${cats[p.k]})">
    <img src="${thumb(p.n)}" alt="" loading="lazy" decoding="async"></button>`).join("");
  const tiles = [...grid.children];
  if (!reduce) {
    const tIO = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.animate([{ opacity: 0, transform: "translateY(26px) scale(.96)" }, { opacity: 1, transform: "none" }],
        { duration: 900, easing: EASE, delay: (tiles.indexOf(e.target) % 4) * 70, fill: "backwards" });
      tIO.unobserve(e.target);
    }), { rootMargin: "0px 0px -6% 0px" });
    tiles.forEach((t) => tIO.observe(t));
  }

  /* filter with FLIP so tiles glide to their new places */
  $$("#filters button").forEach((b) => b.addEventListener("click", () => {
    $$("#filters button").forEach((x) => x.classList.toggle("on", x === b));
    const f = b.dataset.f, before = new Map(tiles.map((t) => [t, t.getBoundingClientRect()]));
    const wasOut = new Set(tiles.filter((t) => t.classList.contains("out")));
    tiles.forEach((t) => t.classList.toggle("out", f !== "all" && t.dataset.k !== f));
    if (reduce) return;
    tiles.filter((t) => !t.classList.contains("out")).forEach((t, i) => {
      const a = before.get(t), z = t.getBoundingClientRect();
      if (wasOut.has(t)) return t.animate([{ opacity: 0, transform: "scale(.85)" }, { opacity: 1, transform: "none" }], { duration: 600, easing: EASE, delay: i * 25 });
      t.animate([{ transform: `translate(${a.left - z.left}px,${a.top - z.top}px) scale(${a.width / z.width},${a.height / z.height})`, transformOrigin: "0 0" },
        { transform: "none", transformOrigin: "0 0" }], { duration: 750, easing: EASE });
    });
  }));

  /* lightbox: the clicked photo grows out of its tile */
  const lb = $("#lb"), lbImg = $("#lbImg");
  let li = -1;
  const shown = () => tiles.filter((t) => !t.classList.contains("out"));
  const fit = (w, h) => {
    const mw = Math.min(innerWidth * 0.92, 1400), mh = innerHeight * (innerWidth <= 600 ? 0.72 : 0.84), s = Math.min(mw / w, mh / h);
    const fw = w * s, fh = h * s;
    return { fw, fh, x: (innerWidth - fw) / 2, y: (innerHeight - fh) / 2 };
  };
  const place = (t) => {
    const th = t.querySelector("img"), r = fit(th.naturalWidth || 1600, th.naturalHeight || 1038);
    Object.assign(lbImg.style, { width: r.fw + "px", height: r.fh + "px", left: r.x + "px", top: r.y + "px" });
    lbImg.src = th.currentSrc || th.src;
    const big = new Image(); big.src = full(t.dataset.n);
    big.onload = () => { if (shown()[li] === t) lbImg.src = big.src; };
    lbImg.alt = `Pradarshan ${YEAR}, ${cats[t.dataset.k]}`;
    $("#lbCount").textContent = `${li + 1} / ${shown().length} · ${cats[t.dataset.k]}`;
    return r;
  };
  const fromTile = (t, r) => {
    const a = t.getBoundingClientRect(), s = Math.max(a.width / r.fw, a.height / r.fh);
    const ix = Math.max(0, (r.fw - a.width / s) / 2), iy = Math.max(0, (r.fh - a.height / s) / 2);
    return { transform: `translate(${a.left + a.width / 2 - (r.x + r.fw / 2)}px,${a.top + a.height / 2 - (r.y + r.fh / 2)}px) scale(${s})`,
      clipPath: `inset(${iy}px ${ix}px round ${12 / s}px)` };
  };
  const openLb = (t) => {
    li = shown().indexOf(t);
    const r = place(t);
    lb.showModal(); lenis && lenis.stop();
    if (!reduce) lbImg.animate([fromTile(t, r), { transform: "none", clipPath: "inset(0px 0px round 10px)" }], { duration: 650, easing: EASE });
  };
  const go = (d) => {
    const list = shown(), next = list[(li + d + list.length) % list.length];
    if (reduce) { li = list.indexOf(next); place(next); return; }
    lbImg.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: `translateX(${-d * 50}px)` }], { duration: 200, easing: "ease-in" }).onfinish = () => {
      li = list.indexOf(next); place(next);
      lbImg.animate([{ opacity: 0, transform: `translateX(${d * 50}px)` }, { opacity: 1, transform: "none" }], { duration: 450, easing: EASE });
    };
  };
  const closeLb = () => {
    if (!lb.open || lb.classList.contains("closing")) return;
    const done = () => { lb.classList.remove("closing"); lb.close(); };
    if (reduce) return done();
    const t = shown()[li], a = t && t.getBoundingClientRect();
    lb.classList.add("closing");
    const onScreen = a && a.bottom > 0 && a.top < innerHeight;
    const r = { fw: parseFloat(lbImg.style.width), fh: parseFloat(lbImg.style.height), x: parseFloat(lbImg.style.left), y: parseFloat(lbImg.style.top) };
    const to = onScreen ? fromTile(t, r) : { opacity: 0, transform: "scale(.9)" };
    lbImg.animate([{ transform: "none", clipPath: "inset(0px 0px round 10px)", opacity: 1 }, { opacity: 1, ...to }], { duration: 480, easing: EASE, fill: "forwards" }).onfinish = (e) => { done(); e.target.cancel(); };
  };
  tiles.forEach((t) => t.addEventListener("click", () => openLb(t)));
  $("#lbClose").addEventListener("click", closeLb);
  $("#lbPrev").addEventListener("click", () => go(-1));
  $("#lbNext").addEventListener("click", () => go(1));
  lb.addEventListener("cancel", (e) => { e.preventDefault(); closeLb(); });
  lb.addEventListener("close", () => lenis && lenis.start());
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
  lb.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") go(-1); if (e.key === "ArrowRight") go(1); });
  let sx = null;
  lb.addEventListener("pointerdown", (e) => { sx = e.clientX; });
  lb.addEventListener("pointerup", (e) => { if (sx !== null && Math.abs(e.clientX - sx) > 50) go(e.clientX < sx ? 1 : -1); sx = null; });

  /* ---------------- CSP orbit: six disciplines join one team ---------------- */
  const orbit = $("#orbit");
  if (orbit) {
    /* the nodes and the hub's two lines come from data-nodes and data-hub ("big|small") */
    const subs = (orbit.dataset.nodes || "Biology,Physics,Chemistry,ESS,Design,Computer Science").split(","), step = (2 * Math.PI) / subs.length;
    const [hubBig, hubSmall] = (orbit.dataset.hub || "8–10|learners, one team").split("|");
    const at = (a, r) => [200 + r * Math.cos(a), 200 + r * Math.sin(a)];
    orbit.innerHTML = `<circle class="ln" cx="200" cy="200" r="150" style="--len:943"/>` +
      subs.map((s, i) => { const [x, y] = at(-Math.PI / 2 + i * step, 150);
        return `<line class="ln" x1="200" y1="200" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" style="--len:150;transition-delay:${200 + i * 90}ms"/>`; }).join("") +
      `<g class="nd" style="transition-delay:100ms"><circle class="hub" cx="200" cy="200" r="64"/>
        <text x="200" y="190" font-weight="800" font-size="22">${esc(hubBig)}</text>
        <text x="200" y="214" font-weight="600" font-size="13">${esc(hubSmall)}</text></g>` +
      subs.map((s, i) => { const [x, y] = at(-Math.PI / 2 + i * step, 150), two = s.length > 10 && s.includes(" ");
        return `<g class="nd" style="transition-delay:${500 + i * 110}ms"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="42" class="nc"/>
          ${two ? s.split(" ").map((w, k) => `<text x="${x.toFixed(1)}" y="${(y - 8 + k * 16).toFixed(1)}" font-weight="700" font-size="13">${w}</text>`).join("")
            : `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-weight="700" font-size="14">${s}</text>`}</g>`; }).join("");
    if (reduce || !("IntersectionObserver" in window)) orbit.classList.add("in");
    else { const oIO = new IntersectionObserver((es) => { if (es[0].isIntersecting) { orbit.classList.add("in"); oIO.disconnect(); } }, { threshold: 0.35 }); oIO.observe(orbit); }
  }

  /* ---------------- shared: showdown links, reveal, nav pill, smooth scroll ---------------- */
  $$("[data-showdown]").forEach((a) => { a.href = SITE.showdownUrl; a.target = "_blank"; a.rel = "noopener"; });

  window.PR_READY.then(() => {
  if ("IntersectionObserver" in window && !reduce) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { rootMargin: "0px 0px -8% 0px" });
    $$(".rv").forEach((el) => io.observe(el));
  } else $$(".rv").forEach((el) => el.classList.add("in"));
  });

  const menu = $("#menu"), pill = $("#pill");
  const movePill = (a) => {
    pill.style.opacity = a ? 1 : 0;
    menu.querySelectorAll("a").forEach((x) => x.classList.toggle("lit", x === a));
    if (!a) return;
    pill.style.width = a.offsetWidth + "px"; pill.style.height = a.offsetHeight + "px";
    pill.style.transform = `translate(${a.offsetLeft}px,${a.offsetTop}px)`;
  };
  menu.querySelectorAll("a").forEach((a) => { a.addEventListener("pointerenter", () => movePill(a)); a.addEventListener("focus", () => movePill(a)); });
  menu.addEventListener("pointerleave", () => movePill(null));
  menu.addEventListener("focusout", () => movePill(null));

  window.PR_READY.then(() => { if (window.Lenis && !reduce) window.PR_LENIS = lenis = new window.Lenis({ lerp: 0.085, smoothWheel: true }); });
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.hasAttribute("data-showdown")) return;
    const el = document.getElementById(a.getAttribute("href").slice(1));
    if (!el) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(el, { offset: -80, duration: 1.4 }); else el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  });

  /* one frame loop: nav size, idea-to-impact line */
  const nav = $("#nav"), path = $(".path"), steps = path ? [...path.children] : [];
  const frame = (t) => {
    lenis && lenis.raf(t);
    nav.classList.toggle("small", scrollY > 30);
    heroTick();
    storyTick();
    if (path) {
      const r = path.getBoundingClientRect(), p = reduce ? 1 : Math.min(1, Math.max(0, (innerHeight * 0.8 - r.top) / (r.height + innerHeight * 0.25)));
      path.style.setProperty("--p", p.toFixed(3));
      steps.forEach((s, i) => s.classList.toggle("lit", p >= i / (steps.length - 1) - 0.001));
    }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
