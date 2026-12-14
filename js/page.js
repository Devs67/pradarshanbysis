/* Inner pages: Student Work, Leadership Visit, Supervisors' Reports, Behind the Wheel.
   The page's <body data-page> picks what to build; the content comes from js/data.js (WORK, VISIT, REPORTS, COLEADS).
   Entries marked todo: true render as dashed "To be added" boxes. */
{
  const SITE = window.SITE, G = window.SDGS, KIND = document.body.dataset.page;
  const $ = (q) => document.querySelector(q), $$ = (q) => [...document.querySelectorAll(q)];
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const EASE = "cubic-bezier(.22,1,.36,1)";
  document.documentElement.classList.add("js");
  let lenis = null;

  /* same softened SDG colours as the other pages */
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
  const tone = (n) => (G[n - 1] ? soften(G[n - 1].color) : "");
  const todo = (x) => (x && x.todo ? " todo" : "");
  const tag = (x) => (x && x.todo ? `<span class="todo-tag">To be added</span>` : "");
  const squares = (list) => (list && list.length ? `<span class="sq">${list.map((n) =>
    `<b style="--c:${tone(n)}" title="SDG ${+n}: ${esc(G[n - 1] && G[n - 1].name)}">${+n}</b>`).join("")}</span>` : "");
  const pad = (n) => String(n).padStart(2, "0");
  const initials = (name) => name.replace(/^(Ms|Mr|Mrs|Dr)\.?\s+/i, "").split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();

  /* ---------------- shared parts ---------------- */
  $("#years").innerHTML = SITE.previousYears.map((y) => `<a href="${esc(y.href)}">${esc(y.label)}</a>`).join(" · ");
  const h1 = $(".p-title");
  if (!reduce) h1.innerHTML = h1.textContent.trim().split(" ").map((w, i) => `<span class="w" style="--i:${i}">${esc(w)}</span>`).join(" ");

  const facts = (list) => {
    const dl = $("#pFacts");
    if (!list || !list.length) return dl.remove();
    dl.innerHTML = list.map((f) => `<div class="${todo(f).trim()}"><dt>${esc(f.k)}</dt><dd>${esc(f.v)}</dd></div>`).join("");
  };

  /* the other two pages, and the way back to the wheel */
  const PAGES = [
    { href: "work.html", kind: "work", k: "Student work", t: "This year's projects" },
    { href: "team.html", kind: "team", k: "The team", t: "The team behind Pradarshan" },
    { href: "reports.html", kind: "reports", k: "Service as Action", t: "Supervisors' Reports" },
    { href: "coleads.html", kind: "coleads", k: "Our reflection", t: "Behind the Wheel" },
    { href: "index.html#sdgs", kind: "home", k: "Pradarshan 2026–27", t: "Back to the SDG wheel" }
  ];
  $("#pNext").innerHTML = PAGES.filter((p) => p.kind !== KIND).slice(0, 3).map((p, i) =>
    `<a class="pn rv" href="${p.href}" style="transition-delay:${i * 90}ms"><small>${esc(p.k)}</small><b>${esc(p.t)}</b><i aria-hidden="true">→</i></a>`).join("");

  /* a turning ring of the 17 goals (Behind the Wheel) */
  const wheelSVG = (r = 78, w = 20) => {
    const C = 2 * Math.PI * r, seg = C / 17;
    return `<g class="cw-g">${G.map((g, i) => `<circle cx="100" cy="100" r="${r}" fill="none" stroke="${soften(g.color)}" stroke-width="${w}"
      stroke-dasharray="${(seg - 2).toFixed(2)} ${C.toFixed(2)}" stroke-dashoffset="${(-i * seg).toFixed(2)}" transform="rotate(-90 100 100)"/>`).join("")}</g>`;
  };

  /* ---------------- the viewer: presentations page by page, and photos ----------------
     open({ kicker, title, sets: [{ label, items: [{ src, thumb, alt }] }], set, at }) */
  const MEDIA = window.WORK_MEDIA || { decks: {}, photos: {} };
  const deckItems = (slug) => Array.from({ length: (MEDIA.decks[slug] || [0])[0] }, (_, i) => {
    const n = pad(i + 1), base = `images/2026-27/work/${slug}/${n}`;
    return { src: base + ".webp", thumb: base + "-t.webp", alt: `Page ${i + 1}` };
  });
  const photoItems = (group) => (MEDIA.photos[group] || []).map(([f, w, h]) => {
    const base = `images/2026-27/photos/${group}/${f}`;
    return { src: base + ".webp", thumb: base + "-s.webp", w, h, alt: "" };
  });
  const viewer = (() => {
    let dlg = null, st = null;
    const build = () => {
      dlg = document.createElement("dialog");
      dlg.className = "vw"; dlg.setAttribute("aria-labelledby", "vwT");
      dlg.innerHTML = `<div class="vw-top"><div class="vw-t"><small id="vwK"></small><b id="vwT"></b></div>
          <div class="vw-decks" id="vwDecks" role="group" aria-label="Choose a presentation"></div>
          <span class="vw-n" id="vwN" aria-live="polite"></span><button class="vw-x" id="vwX" aria-label="Close">×</button></div>
        <div class="vw-stage" id="vwStage"><button class="vw-go prev" id="vwPrev" aria-label="Previous">←</button>
          <figure class="vw-fig"><img id="vwImg" alt=""></figure>
          <button class="vw-go next" id="vwNext" aria-label="Next">→</button></div>
        <div class="vw-thumbs" id="vwThumbs"></div>`;
      document.body.appendChild(dlg);
      $("#vwX").addEventListener("click", close);
      $("#vwPrev").addEventListener("click", () => go(st.at - 1));
      $("#vwNext").addEventListener("click", () => go(st.at + 1));
      dlg.addEventListener("cancel", (e) => { e.preventDefault(); close(); });
      dlg.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") go(st.at - 1); if (e.key === "ArrowRight") go(st.at + 1); });
      $("#vwThumbs").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) go(+b.dataset.i); });
      $("#vwDecks").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) setSet(+b.dataset.i, 0); });
      /* swipe on phones */
      let x0 = null;
      const stage = $("#vwStage");
      stage.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") x0 = e.clientX; });
      stage.addEventListener("pointerup", (e) => { if (x0 === null) return; const d = e.clientX - x0; x0 = null; if (Math.abs(d) > 45) go(st.at + (d < 0 ? 1 : -1)); });
      stage.addEventListener("click", (e) => { if (e.target === stage) close(); });
    };
    const items = () => st.sets[st.set].items;
    const go = (i, first) => {
      const list = items();
      if (i < 0 || i >= list.length || (i === st.at && !first)) return;
      const dir = i > st.at ? 1 : -1; st.at = i;
      const img = $("#vwImg"), it = list[i];
      img.src = it.src; img.alt = it.alt || "";
      $("#vwN").textContent = list.length > 1 ? `${i + 1} / ${list.length}` : "";
      $("#vwPrev").disabled = i === 0; $("#vwNext").disabled = i === list.length - 1;
      $$("#vwThumbs button").forEach((b, k) => b.setAttribute("aria-current", k === i));
      const cur = $(`#vwThumbs button[data-i="${i}"]`);
      if (cur) cur.scrollIntoView({ block: "nearest", inline: "center", behavior: reduce || first ? "auto" : "smooth" });
      if (!reduce) img.animate(first ? [{ opacity: 0, transform: "scale(.96)" }, { opacity: 1, transform: "none" }]
        : [{ opacity: 0, transform: `translateX(${dir * 36}px)` }, { opacity: 1, transform: "none" }], { duration: first ? 600 : 450, easing: EASE });
      [list[i + 1], list[i - 1]].forEach((n) => { if (n) new Image().src = n.src; });
    };
    const setSet = (k, at) => {
      st.set = k; st.at = -1;
      $$("#vwDecks button").forEach((b, j) => b.setAttribute("aria-pressed", j === k));
      const list = items(), th = $("#vwThumbs");
      th.hidden = list.length < 2;
      th.innerHTML = list.map((it, i) => `<button type="button" data-i="${i}" aria-label="${esc(it.alt || "Photo " + (i + 1))}"><img src="${esc(it.thumb)}" alt="" loading="lazy"></button>`).join("");
      go(at || 0, true);
    };
    const open = (o) => {
      if (!dlg) build();
      st = { sets: o.sets, set: 0, at: -1 };
      $("#vwK").textContent = o.kicker || ""; $("#vwT").textContent = o.title || "";
      $("#vwDecks").innerHTML = o.sets.length > 1 ? o.sets.map((s, i) => `<button type="button" data-i="${i}">${esc(s.label)}</button>`).join("") : "";
      dlg.showModal(); $("#vwX").focus(); document.documentElement.classList.add("vw-on"); lenis && lenis.stop();
      setSet(o.set || 0, o.at || 0);
    };
    const close = () => {
      if (!dlg.open || dlg.classList.contains("closing")) return;
      const done = () => { dlg.classList.remove("closing"); dlg.close(); document.documentElement.classList.remove("vw-on"); lenis && lenis.start(); };
      if (reduce) return done();
      dlg.classList.add("closing"); setTimeout(done, 330);
    };
    return { open };
  })();
  /* a masonry of photos; each opens the viewer at that photo */
  const gallery = (el, group, kicker, title) => {
    const list = photoItems(group);
    el.innerHTML = list.map((p, i) => `<button type="button" data-i="${i}" aria-label="Open photo ${i + 1} of ${list.length}"><img src="${esc(p.thumb)}" alt="" width="${p.w}" height="${p.h}" loading="lazy"></button>`).join("");
    el.onclick = (e) => { const b = e.target.closest("button"); if (b) viewer.open({ kicker, title, sets: [{ label: title, items: list }], at: +b.dataset.i }); };
    return list.length;
  };

  /* ---------------- Student Work ---------------- */
  if (KIND === "work") {
    const W = window.WORK, nameOf = (n) => (G[n - 1] ? G[n - 1].name : "");
    const pages = W.reduce((t, p) => t + p.decks.reduce((u, d) => u + ((MEDIA.decks[d] || [0])[0]), 0), 0);
    const goals = [...new Set(W.flatMap((p) => p.sdgs))].sort((a, b) => a - b);
    facts([{ k: "Projects", v: String(W.length) }, { k: "Goals", v: String(goals.length) }, { k: "Pages to read", v: String(pages) }]);
    const covers = ["partnerships", "life-below-water", "reworx-eco"].map((id) => W.find((p) => p.id === id)).filter(Boolean);
    $("#wkArt").innerHTML = covers.map((p) => `<figure><img src="images/2026-27/work/${p.decks[0]}/01-s.webp" alt=""></figure>`).join("");

    $("#wkGrid").innerHTML = W.map((p) => {
      const d0 = p.decks[0], n = p.decks.reduce((t, d) => t + (MEDIA.decks[d] || [0])[0], 0);
      const ph = p.photos ? (MEDIA.photos[p.photos] || []) : [];
      const cover = d0 ? `images/2026-27/work/${d0}/01-s.webp` : ph.length ? `images/2026-27/photos/${p.photos}/${ph[0][0]}-s.webp` : "";
      const label = p.decks.length > 1 ? `${p.decks.length} presentations` : n ? `${n} pages` : ph.length ? `${ph.length} photos` : "";
      return `<article class="wk rv" id="p-${esc(p.id)}" data-sdgs="${p.sdgs.join(" ")}" style="--c:${tone(p.sdgs[0])}">
        ${cover ? `<button type="button" class="wk-cov" data-act="${d0 ? "deck" : "photos"}" aria-label="Open ${esc(p.title)}"><img src="${cover}" alt="" loading="lazy">${squares(p.sdgs)}<span class="wk-pages">${label}</span></button>`
          : `<div class="wk-cov plain"><span>${esc(p.title)}</span></div>`}
        <div class="wk-body">
          ${p.grade ? `<p class="wk-grade">${esc(p.grade)}</p>` : ""}
          <h3>${esc(p.title)}</h3>
          ${p.team.length ? `<p class="wk-team">${esc(p.team.join(", "))}</p>` : ""}
          <p class="wk-sum">${esc(p.summary)}</p>
          <div class="wk-acts">
            ${d0 ? `<button type="button" data-act="deck">${p.decks.length > 1 ? "View the presentations" : "View the presentation"} <i aria-hidden="true">→</i></button>` : ""}
            ${ph.length ? `<button type="button" data-act="photos">Photos (${ph.length}) <i aria-hidden="true">→</i></button>` : ""}
            ${p.file ? `<a href="${esc(p.file.href)}" download>${esc(p.file.label)} <i aria-hidden="true">↓</i></a>` : ""}
          </div>
        </div></article>`;
    }).join("");
    const openProject = (p, act) => {
      if (act === "photos") return viewer.open({ kicker: "SDG " + p.sdgs[0] + " · " + nameOf(p.sdgs[0]), title: p.title, sets: [{ label: "Photos", items: photoItems(p.photos) }] });
      viewer.open({ kicker: "SDG " + p.sdgs[0] + " · " + nameOf(p.sdgs[0]), title: p.title,
        sets: p.decks.map((d, i) => ({ label: p.decks.length > 1 ? `Presentation ${i + 1}` : "Presentation", items: deckItems(d) })) });
    };
    $("#wkGrid").addEventListener("click", (e) => {
      const b = e.target.closest("[data-act]"); if (!b) return;
      openProject(W.find((p) => "p-" + p.id === b.closest(".wk").id), b.dataset.act);
    });

    /* the goal filter; cards glide to their new places */
    const cards = $$(".wk"), cap = $("#wkCap");
    const count = (g) => W.filter((p) => !g || p.sdgs.includes(g)).length;
    $("#wkGoals").innerHTML = `<li><button type="button" class="wk-all" data-g="0" aria-pressed="true">All</button></li>` +
      G.map((g, i) => { const n = i + 1, has = goals.includes(n);
        return `<li><button type="button" data-g="${n}" style="--c:${g.color}" aria-pressed="false" ${has ? "" : "disabled"} title="SDG ${n}: ${esc(g.name)}${has ? "" : " (no work yet)"}" aria-label="SDG ${n}: ${esc(g.name)}">${n}</button></li>`; }).join("");
    const setCap = (g) => { const n = count(g);
      cap.innerHTML = g ? `<b>SDG ${g}: ${esc(nameOf(g))}</b> · ${n} project${n > 1 ? "s" : ""}` : `<b>All goals</b> · ${n} projects`; };
    const filter = (g, animate) => {
      $$("#wkGoals button").forEach((x) => x.setAttribute("aria-pressed", +x.dataset.g === g));
      setCap(g);
      const before = new Map(cards.map((c) => [c, c.getBoundingClientRect()])), wasOut = new Set(cards.filter((c) => c.hidden));
      cards.forEach((c) => { c.hidden = !!g && !c.dataset.sdgs.split(" ").includes(String(g)); if (!c.hidden) c.classList.add("in"); });
      history.replaceState(null, "", g ? "#sdg-" + g : location.pathname);
      if (reduce || !animate) return;
      cards.filter((c) => !c.hidden).forEach((c, i) => {
        if (wasOut.has(c)) return c.animate([{ opacity: 0, transform: "translateY(24px) scale(.96)" }, { opacity: 1, transform: "none" }], { duration: 700, easing: EASE, delay: i * 50 });
        const a = before.get(c), z = c.getBoundingClientRect();
        c.animate([{ transform: `translate(${a.left - z.left}px,${a.top - z.top}px)` }, { transform: "none" }], { duration: 750, easing: EASE });
      });
    };
    $("#wkGoals").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b && !b.disabled) filter(+b.dataset.g, true); });
    setCap(0);

    /* photos from the classrooms, grade by grade */
    const groups = [["myp1", "MYP 1"], ["myp2", "MYP 2"], ["myp3", "MYP 3"], ["myp4", "MYP 4"]].filter(([k]) => (MEDIA.photos[k] || []).length);
    $("#galTabs").innerHTML = groups.map(([k, t], i) => `<button type="button" data-k="${k}" aria-pressed="${!i}">${t}</button>`).join("");
    $("#galTabs").hidden = groups.length < 2;
    const showGal = (k) => {
      $$("#galTabs button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.k === k));
      const t = groups.find((g) => g[0] === k)[1], el = $("#gal");
      gallery(el, k, "Photos from the classrooms", t);
      if (!reduce) el.animate([{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "none" }], { duration: 600, easing: EASE });
    };
    $("#galTabs").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) showGal(b.dataset.k); });
    if (groups.length) gallery($("#gal"), groups[0][0], "Photos from the classrooms", groups[0][1]);

    /* deep links: work.html#sdg-7 shows that goal; work.html#p-ecobin-ecoworld scrolls to the project */
    window.PR_READY.then(() => {
      const m = location.hash.match(/^#sdg-(\d{1,2})$/);
      if (m && goals.includes(+m[1])) filter(+m[1], false);
      const el = location.hash.startsWith("#p-") && document.getElementById(location.hash.slice(1));
      if (el) setTimeout(() => { el.classList.add("in"); lenis ? lenis.scrollTo(el, { offset: -90, duration: 1.2 }) : el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" }); }, 300);
    });
  }

  /* ---------------- Team ---------------- */
  if (KIND === "team") {
    facts(null);
    /* support: a bento grid. The ambassador gets the big photo tile; the others show initials */
    $("#support").innerHTML = window.SUPPORT.map((s, i) => `<a class="card rv t-${s.tone}${s.photo ? " c-big" : ""}${s.big ? " c-lg" : ""}" href="${esc(s.href)}">
      ${s.photo ? `<span class="c-pic"><img src="${esc(s.photo)}" alt="" width="800" height="852" loading="lazy"></span>`
        : `<span class="c-mono" aria-hidden="true">${(s.mono || []).map((t, k) => `<em${t.length > 2 ? " class=\"long\"" : ""} style="--k:${k}">${esc(t)}</em>`).join("")}</span>`}<small>${esc(s.role)}</small><b>${esc(s.name)}</b><span class="c-note">${esc(s.note)}</span><i aria-hidden="true">→</i></a>`).join("");
    /* the hero: everyone in the support system as a loose cluster of circles, each drifting on its own beat */
    const SPOTS = [[50, 47, 46], [17, 21, 22], [84, 19, 20], [12, 73, 18], [87, 75, 20], [50, 91, 16]];
    $("#teamArt").innerHTML = `<svg class="ta-orbit" viewBox="0 0 100 100"><circle cx="50" cy="50" r="38"/></svg>` +
      window.SUPPORT.slice(0, SPOTS.length).map((s, i) => { const [x, y, w] = SPOTS[i];
        return `<span class="ta t-${s.tone}" style="left:${x}%;top:${y}%;width:${w}%;--k:${i}" title="${esc(s.name)}">${s.photo
          ? `<img src="${esc(s.photo)}" alt="">` : `<b${(s.mono || [""]).join("").length > 2 ? ' class="long"' : ""}>${esc((s.mono || [initials(s.name)]).join(""))}</b>`}</span>`; }).join("");
  }

  /* ---------------- Leadership Visit ---------------- */
  let routeTick = () => {};
  if (KIND === "visit") {
    const V = window.VISIT;
    facts(V.facts);
    $("#vhArt").innerHTML = V.people.map((p, i) => `<figure class="vh-p vh-${i}">
      <span class="vh-ph">${p.photo ? `<img src="${esc(p.photo)}" alt="" width="800" height="852">` : `<b class="vh-ini">${esc(p.mono || initials(p.name))}</b>`}</span>
      <figcaption><b>${esc(p.name)}</b><small>${esc(p.role)}</small></figcaption></figure>`).join("");

    const route = $("#route");
    route.innerHTML = V.stops.map((s, i) => `<li class="stop rv">
      <span class="st-dot" style="${s.sdgs && s.sdgs.length ? `--c:${tone(s.sdgs[0])}` : ""}">${pad(i + 1)}</span>
      <div class="st-card${todo(s)}${s.photo ? " has-pic" : ""}">
        <div class="st-txt">${tag(s)}
          <p class="st-where">${esc(s.where)}</p>
          <h3>${esc(s.title)}</h3>${squares(s.sdgs)}
          <p>${esc(s.saw)}</p>
          ${s.said ? `<blockquote>“${esc(s.said)}”</blockquote>` : ""}
        </div>
        ${s.photo ? `<img class="st-pic" src="${esc(s.photo)}" alt="" loading="lazy">` : ""}
      </div></li>`).join("");
    /* the line fills as you scroll; each stop's dot lights when the line reaches it */
    const dots = $$(".st-dot");
    routeTick = () => {
      const r = route.getBoundingClientRect();
      if (r.bottom < -100 || r.top > innerHeight + 100) return;
      const at = innerHeight * 0.55, p = reduce ? 1 : Math.min(1, Math.max(0, (at - r.top) / r.height));
      route.style.setProperty("--p", p.toFixed(4));
      dots.forEach((d) => { const b = d.getBoundingClientRect(); d.classList.toggle("lit", reduce || b.top + b.height / 2 < at); });
    };

    const P = Object.fromEntries(V.people.map((p) => [p.name, p]));
    $("#words").innerHTML = V.words.map((w, i) => { const p = P[w.by] || {};
      return `<figure class="wq rv${todo(w)}" style="transition-delay:${i * 120}ms">${tag(w)}
        <blockquote>“${esc(w.quote)}”</blockquote>
        <figcaption>${p.photo ? `<img src="${esc(p.photo)}" alt="" loading="lazy">` : `<span class="wq-mono">${esc(p.mono || initials(w.by))}</span>`}
          <span><b>${esc(w.by)}</b><small>${esc(w.role)}</small></span></figcaption></figure>`; }).join("");

    const strip = $("#strip");
    if (typeof V.photos === "string" && gallery(strip, V.photos, "Leadership visit", "From the walk")) strip.className = "gal rv";
    else strip.innerHTML = Array.from({ length: 4 }, (_, i) => `<figure class="sp rv todo"><span class="todo-tag">Photo to be added</span></figure>`).join("");
  }

  /* ---------------- Supervisors' Reports ---------------- */
  if (KIND === "reports") {
    const R = window.REPORTS;
    facts(null);
    $("#stats").innerHTML = R.stats.map((s, i) => `<div class="stat rv${todo(s)}" style="transition-delay:${200 + i * 110}ms">
      <b${s.todo ? "" : ` data-n="${+s.n}"`}>${s.todo ? "—" : reduce ? +s.n : 0}</b><span>${esc(s.label)}</span></div>`).join("");
    /* count up once the number is in view */
    if (!reduce) {
      const nIO = new IntersectionObserver((es) => es.forEach((e) => {
        if (!e.isIntersecting) return;
        nIO.unobserve(e.target);
        const el = e.target, to = +el.dataset.n, t0 = performance.now() + 250;
        const step = (t) => { const k = Math.min(1, Math.max(0, (t - t0) / 1400)); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 4))); if (k < 1) requestAnimationFrame(step); };
        requestAnimationFrame(step);
      }), { threshold: 0.6 });
      window.PR_READY.then(() => $$(".stat b[data-n]").forEach((b) => nIO.observe(b)));
    }

    const box = $("#reports");
    box.innerHTML = R.reports.map((r, i) => `<article class="rep rv${todo(r)}" data-grade="${esc(r.grade)}" style="transition-delay:${(i % 2) * 100}ms">${tag(r)}
      <header>${r.grade ? `<p class="rep-grade">${esc(r.grade)}</p>` : ""}<h3>${esc(r.cohort)}</h3>${squares(r.sdgs)}</header>
      <p class="rep-sup"><span class="rep-monos" aria-hidden="true">${r.supervisors.map((n, k) => `<em style="--k:${k}">${esc(initials(n))}</em>`).join("")}</span>
        <span><small>Supervised by</small> ${r.supervisors.map(esc).join(", ")}</span></p>
      <p class="rep-sum">${esc(r.summary)}</p>
      ${r.highlights && r.highlights.length ? `<ul class="rep-hl">${r.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>` : ""}
      ${r.href ? `<a class="rep-go" href="${esc(r.href)}" target="_blank" rel="noopener">Read the full report <i aria-hidden="true">↗</i></a>` : ""}
    </article>`).join("");

    /* grade tabs appear once reports carry more than one grade; tiles glide to their new places */
    const grades = [...new Set(R.reports.map((r) => r.grade).filter(Boolean))];
    if (grades.length > 1) {
      const tabs = $("#tabs"), cards = $$(".rep");
      tabs.hidden = false;
      tabs.innerHTML = ["All", ...grades].map((g, i) => `<button type="button" data-g="${esc(g)}"${i ? "" : ' aria-pressed="true"'}${i ? ' aria-pressed="false"' : ""}>${esc(g)}</button>`).join("");
      tabs.addEventListener("click", (e) => {
        const b = e.target.closest("button"); if (!b) return;
        $$("#tabs button").forEach((x) => x.setAttribute("aria-pressed", x === b));
        const g = b.dataset.g, before = new Map(cards.map((c) => [c, c.getBoundingClientRect()]));
        const wasOut = new Set(cards.filter((c) => c.hidden));
        cards.forEach((c) => { c.hidden = g !== "All" && c.dataset.grade !== g; });
        if (reduce) return;
        cards.filter((c) => !c.hidden).forEach((c, i) => {
          if (wasOut.has(c)) return c.animate([{ opacity: 0, transform: "translateY(24px) scale(.96)" }, { opacity: 1, transform: "none" }], { duration: 700, easing: EASE, delay: i * 50 });
          const a = before.get(c), z = c.getBoundingClientRect();
          c.animate([{ transform: `translate(${a.left - z.left}px,${a.top - z.top}px)` }, { transform: "none" }], { duration: 750, easing: EASE });
        });
      });
    }

    const L = R.learnt || [], copies = Math.max(2, Math.ceil(1800 / Math.max(1, L.length * 400)) + 1);
    const card = (q, hide) => `<figure class="v-q${q.todo ? " v-todo" : ""}"${hide ? ' aria-hidden="true"' : ""}><blockquote>“${esc(q.quote)}”</blockquote><figcaption><b>${esc(q.name)}</b> ${esc(q.grade)}</figcaption></figure>`;
    $("#learnt").innerHTML = `<div class="v-strip" style="--copies:${copies}">${Array.from({ length: copies }, (_, k) => L.map((q) => card(q, k > 0)).join("")).join("")}</div>`;
  }

  /* ---------------- Behind the Wheel ---------------- */
  let reflTick = () => {}, spin = () => {};
  if (KIND === "coleads") {
    const C = window.COLEADS;
    facts([{ k: "Co-leads", v: "Three" }, { k: "Goals on the wheel", v: "17" }, { k: "Edition", v: "Fourth" }]);
    $("#heroWheel").innerHTML = wheelSVG();
    $("#sideWheel").innerHTML = wheelSVG(80, 14);
    $("#heroTrio").innerHTML = C.people.map((p, i) => `<em style="--k:${i}">${esc(p.mono || initials(p.name))}</em>`).join("");
    $("#trio").innerHTML = C.people.map((p, i) => `<article class="tr rv${todo(p)}" style="transition-delay:${i * 110}ms">${tag(p)}
      <span class="tr-mono">${esc(p.mono || initials(p.name))}</span>
      <h3>${esc(p.name)}</h3><p class="tr-role">Programme co-lead · ${esc(p.subject)}</p><p>${esc(p.line)}</p></article>`).join("");

    const chs = $("#chapters");
    chs.innerHTML = C.chapters.map((c, i) => `<article class="rc${todo(c)}"><span class="rc-n">${pad(i + 1)}</span>${tag(c)}
      <h3>${esc(c.title)}</h3>${c.text.map((t) => `<p>${esc(t)}</p>`).join("")}</article>`).join("");
    $("#rAll").textContent = pad(C.chapters.length);
    const arts = $$(".rc"), side = $(".refl-side"), sideG = $("#sideWheel .cw-g"), heroG = $("#heroWheel .cw-g");
    let cur = -1;
    const show = (i) => {
      if (i === cur) return;
      const n = $("#rNow"), t = $("#rTitle");
      n.textContent = pad(i + 1); t.textContent = C.chapters[i].title;
      if (!reduce) [n, t].forEach((el) => el.animate([{ opacity: 0, transform: `translateY(${i > cur ? 12 : -12}px)` }, { opacity: 1, transform: "none" }], { duration: 550, easing: EASE }));
      arts.forEach((a, j) => a.classList.toggle("on", j === i));
      cur = i;
    };
    show(0);
    /* the chapter level with the wheel is lit; the wheel turns one segment-run per chapter */
    reflTick = () => {
      if (!side.offsetParent || getComputedStyle(side).display === "none") return;
      const s = side.getBoundingClientRect(), mid = s.top + s.height / 2;
      const box = chs.getBoundingClientRect();
      if (box.bottom < 0 || box.top > innerHeight) return;
      let best = 0, bestD = Infinity;
      arts.forEach((a, i) => {
        const r = a.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - mid);
        if (d < bestD) { bestD = d; best = i; }
        if (!reduce) a.style.opacity = (1 - Math.min(1, d / (innerHeight * 0.55)) * 0.7).toFixed(3);
      });
      show(best);
      if (!reduce) {
        const p = Math.min(1, Math.max(0, (mid - box.top) / box.height));
        sideG.style.transform = `rotate(${(p * 360).toFixed(2)}deg)`;
      }
    };
    spin = (t) => { if (!reduce) heroG.style.transform = `rotate(${(t * 0.006 + scrollY * 0.12).toFixed(2)}deg)`; };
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

  window.PR_READY.then(() => { if (window.Lenis && !reduce) lenis = new window.Lenis({ lerp: 0.085, smoothWheel: true }); });
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.hasAttribute("data-showdown")) return;
    const el = document.getElementById(a.getAttribute("href").slice(1));
    if (!el) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(el, { offset: -80, duration: 1.4 }); else el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  });

  /* one frame loop */
  const nav = $("#nav");
  const frame = (t) => {
    lenis && lenis.raf(t);
    nav.classList.toggle("small", scrollY > 30);
    routeTick(); reflTick(); spin(t);
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
