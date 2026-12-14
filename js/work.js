/* This year's student work, shared by the Student Work page and the 2026–27 year page:
   the project cards with their goal filter, the viewer that shows presentations page by page, and photo galleries.
   Pages call window.PR_WORK.projects() where the cards go; the smooth scroller is read from window.PR_LENIS. */
{
  const G = window.SDGS, MEDIA = window.WORK_MEDIA || { decks: {}, photos: {} };
  const $ = (q) => document.querySelector(q), $$ = (q) => [...document.querySelectorAll(q)];
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const EASE = "cubic-bezier(.22,1,.36,1)";
  const pad = (n) => String(n).padStart(2, "0");
  const L = () => window.PR_LENIS;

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
  const squares = (list) => (list && list.length ? `<span class="sq">${list.map((n) =>
    `<b style="--c:${tone(n)}" title="SDG ${+n}: ${esc(G[n - 1] && G[n - 1].name)}">${+n}</b>`).join("")}</span>` : "");

  /* ---------------- the viewer: presentations page by page, and photos ----------------
     open({ kicker, title, sets: [{ label, items: [{ src, thumb, alt }] }], set, at }) */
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
      dlg.showModal(); $("#vwX").focus(); document.documentElement.classList.add("vw-on"); L() && L().stop();
      setSet(o.set || 0, o.at || 0);
    };
    const close = () => {
      if (!dlg.open || dlg.classList.contains("closing")) return;
      const done = () => { dlg.classList.remove("closing"); dlg.close(); document.documentElement.classList.remove("vw-on"); L() && L().start(); };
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

  /* ---------------- the project cards, with the goal filter (#wkGrid, #wkGoals, #wkCap) ---------------- */
  const W = window.WORK || [], nameOf = (n) => (G[n - 1] ? G[n - 1].name : "");
  const pages = W.reduce((t, p) => t + p.decks.reduce((u, d) => u + ((MEDIA.decks[d] || [0])[0]), 0), 0);
  const goals = [...new Set(W.flatMap((p) => p.sdgs))].sort((a, b) => a - b);

  const projects = () => {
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

    /* deep links: #sdg-7 shows that goal; #p-ecobin-ecoworld scrolls to the project */
    window.PR_READY.then(() => {
      const m = location.hash.match(/^#sdg-(\d{1,2})$/);
      if (m && goals.includes(+m[1])) filter(+m[1], false);
      const el = location.hash.startsWith("#p-") && document.getElementById(location.hash.slice(1));
      if (el) setTimeout(() => { el.classList.add("in"); L() ? L().scrollTo(el, { offset: -90, duration: 1.2 }) : el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" }); }, 300);
    });
  };

  window.PR_WORK = { projects, viewer, gallery, photoItems, deckItems, count: { projects: W.length, goals: goals.length, pages } };
}
