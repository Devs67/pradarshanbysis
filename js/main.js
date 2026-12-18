{
  const SITE = window.SITE, G = window.SDGS, R = window.RINGS;
  const $ = (q) => document.querySelector(q);
  const esc = (v) => String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const EASE = "cubic-bezier(.22,1,.36,1)", SPRING = "cubic-bezier(.34,1.56,.64,1)";
  document.documentElement.classList.add("js");

  /* soften the official SDG colours: a little less saturated, a little lighter */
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
  G.forEach((g) => { g.color = soften(g.color); });
  const RIM = soften("#3FA9F5");

  /* ---------------- the wheel ---------------- */
  const C = 320, STEP = 360 / 17;
  const pt = (r, a) => [C + r * Math.cos(a * Math.PI / 180), C + r * Math.sin(a * Math.PI / 180)];
  const f = (n) => n.toFixed(2);
  const sector = (r0, r1, a0, a1) => {
    const L = a1 - a0 > 180 ? 1 : 0, [x1, y1] = pt(r1, a0), [x2, y2] = pt(r1, a1), [x3, y3] = pt(r0, a1), [x4, y4] = pt(r0, a0);
    return `M${f(x1)} ${f(y1)}A${r1} ${r1} 0 ${L} 1 ${f(x2)} ${f(y2)}L${f(x3)} ${f(y3)}A${r0} ${r0} 0 ${L} 0 ${f(x4)} ${f(y4)}Z`;
  };
  const wrap = (s, max) => s.split(" ").reduce((ls, w) => {
    const last = ls[ls.length - 1];
    if (last && (last + " " + w).length <= max) ls[ls.length - 1] = last + " " + w; else ls.push(w);
    return ls;
  }, []);
  /* quadrants: top, right, bottom, left. Labels run along an arc in the middle of the ring;
     the bottom arc is drawn right-to-left so its text stays upright. */
  const QUAD = [[-135, -45], [-45, 45], [45, 135], [135, 225]];
  const arc = (r, a0, a1, ccw) => {
    const [x1, y1] = pt(r, ccw ? a1 : a0), [x2, y2] = pt(r, ccw ? a0 : a1);
    return `M${f(x1)} ${f(y1)}A${r} ${r} 0 0 ${ccw ? 0 : 1} ${f(x2)} ${f(y2)}`;
  };
  const ring = (items, r0, r1, fill, hi, cls) => items.map((it, j) => {
    const [a0, a1] = QUAD[j], id = `${cls}-arc-${j}`, full = it.lines.join(" ");
    const tp = (txt, c) => `<text class="${c}"><textPath href="#${id}" startOffset="50%">${esc(txt)}</textPath></text>`;
    return `<g class="ring-item ${cls}" tabindex="0" role="button" data-ring="${cls}" data-i="${j}" aria-label="${esc(full)}: ${esc(it.title)}" style="--hi:${hi}">
      <path d="${sector(r0, r1, a0, a1)}" fill="${fill}"/>
      <path class="arcp" id="${id}" d="${arc((r0 + r1) / 2, a0, a1, j === 2)}" fill="none" stroke="none"/>
      ${it.short ? tp(full, "long") + tp(it.short, "short") : tp(full, "")}</g>`;
  }).join("");

  /* curved navy pill on the rim with its label following the curve; top runs over the top, bottom stays upright.
     Two pill lengths: d = desktop, m = phone (bigger text). */
  const rimPill = (pos, txt, spanD, spanM) => {
    const bot = pos === "bot", a = (s) => bot ? arc(302, 90 - s, 90 + s, true) : arc(302, -90 - s, -90 + s, false);
    const pill = (s, c) => `<path class="pw ${c}" d="${a(s)}"/><path class="pn ${c}" d="${a(s)}"/>`;
    return `<g class="rpill rp-${pos}">${pill(spanD, "d")}${pill(spanM, "m")}
      <path id="rp-${pos}" d="${a(30)}" fill="none" stroke="none"/>
      <text><textPath href="#rp-${pos}" startOffset="50%">${txt}</textPath></text></g>`;
  };

  const svg = $("#wheel");
  svg.innerHTML = `
  <defs>
    <linearGradient id="sw" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".42"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  </defs>
  <g class="rim" id="rim">
    <circle cx="${C}" cy="${C}" r="302" fill="none" stroke="${RIM}" stroke-width="26"/>
    ${rimPill("top", "THINK GLOBAL", 14, 19)}
    ${rimPill("bot", "ACT LOCAL", 11, 15)}
  </g>
  <g id="segs">${G.map((g, i) => {
    const n = i + 1, a0 = -90 + i * STEP, mid = a0 + STEP / 2, [bx, by] = pt(251, mid);
    const tx = Math.cos(mid * Math.PI / 180) * 12, ty = Math.sin(mid * Math.PI / 180) * 12;
    return `<a class="seg" href="#sdg-${n}" data-n="${n}" aria-label="SDG ${n}: ${esc(g.name)}" style="--tx:${f(tx)}px;--ty:${f(ty)}px">
      <path d="${sector(214, 288, a0, a0 + STEP)}" fill="${g.color}"/>
      <g class="badge"><circle cx="${f(bx)}" cy="${f(by)}" r="15"/><text x="${f(bx)}" y="${f(by)}" fill="${g.color}">${n}</text></g></a>`;
  }).join("")}</g>
  <g class="sweep" aria-hidden="true"><path d="${sector(214, 288, -104, -76)}" fill="url(#sw)"/></g>
  <g id="practice">${ring(R.practice, 150, 212, "#1A2747", "#2C4170", "practice")}</g>
  <g id="people">${ring(R.people, 92, 148, "#26385F", "#355086", "people")}</g>
  <g class="centre" id="centre" tabindex="0" role="button" aria-label="The Learner: IB Learner Profile">
    <circle cx="${C}" cy="${C}" r="90" fill="#fff" stroke="#3FA9F5" stroke-width="3"/>
    <g class="c-a">
      <g class="learner">
        <path d="M303 307Q320 288 337 307Z" fill="#1A2747"/>
        <circle cx="320" cy="285" r="9" fill="#1A2747"/>
        <path d="M300 272L320 263L340 272L320 281Z" fill="#1A2747" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>
        <path d="M336 273v9" stroke="#1A2747" stroke-width="2" stroke-linecap="round"/>
      </g>
      <text class="c-title" x="${C}" y="${C + 7}">The Learner</text>
      <text class="c-sub" x="${C}" y="${C + 30}">IB Learner Profile</text>
    </g>
    <g class="c-b" aria-hidden="true"><text class="c-num" id="cNum" x="${C}" y="${C - 22}"></text><g id="cName"></g></g>
  </g>`;

  /* the goal strip under the wheel; the caption above it names the goal in focus */
  $("#goals").innerHTML = G.map((g, i) => `<li><a href="#sdg-${i + 1}" data-n="${i + 1}" style="--c:${g.color}" aria-label="SDG ${i + 1}: ${esc(g.name)}">${i + 1}</a></li>`).join("");
  const gsCap = $("#gsCap"), gsNum = $("#gsNum"), gsName = $("#gsName"), gsHint = gsName.textContent;

  /* linked highlighting: list ⇄ wheel ⇄ centre */
  const wheelBox = $("#wheelBox"), segs = [...svg.querySelectorAll(".seg")], links = [...document.querySelectorAll(".goals a[data-n]")];
  let active = 0;
  const setActive = (n) => {
    if (n === active) return;
    active = n;
    wheelBox.classList.toggle("active", !!n);
    segs.forEach((s) => s.classList.toggle("on", +s.dataset.n === n));
    links.forEach((a) => a.classList.toggle("on", +a.dataset.n === n));
    gsCap.classList.toggle("on", !!n);
    gsNum.textContent = n || ""; gsName.textContent = n ? G[n - 1].name : gsHint;
    if (!n) return;
    gsNum.style.setProperty("--c", G[n - 1].color);
    const g = G[n - 1], num = $("#cNum");
    num.textContent = n; num.setAttribute("fill", g.color);
    const lines = wrap(g.name, 17);
    $("#cName").innerHTML = lines.map((l, i) => `<text class="c-name" x="${C}" y="${C + 26 + i * 19}">${esc(l)}</text>`).join("");
  };
  const bindHover = (el) => {
    el.addEventListener("pointerenter", () => setActive(+el.dataset.n));
    el.addEventListener("pointerleave", () => setActive(0));
    el.addEventListener("focus", () => setActive(+el.dataset.n));
    el.addEventListener("blur", () => setActive(0));
    el.addEventListener("click", (e) => { e.preventDefault(); openGoal(+el.dataset.n); });
  };
  segs.forEach(bindHover); links.forEach(bindHover);

  /* ---------------- side sheet ---------------- */
  const sheet = $("#sheet");
  let lenis = null, current = 0;
  const showSheet = () => {
    if (!sheet.open) { sheet.showModal(); lenis && lenis.stop(); }
  };
  const openGoal = (n) => {
    current = n;
    const g = G[n - 1], work = (window.WORK || []).filter((d) => d.sdgs.includes(n));
    sheet.style.setProperty("--c", g.color);
    $("#sNum").textContent = n;
    $("#sKicker").textContent = `Sustainable Development Goal ${n}`;
    $("#s-title").textContent = g.name;
    $("#sBody").innerHTML = `<p class="goal">${esc(g.goal)}</p>
      <h4>This year's projects</h4>` + (work.length ? work.map((d) => `<div class="idu"><b>${esc(d.title)}</b>
        <small>${esc([d.grade, (d.team || []).join(", ")].filter(Boolean).join(" · "))}</small>
        ${d.summary ? `<p>${esc(d.summary)}</p>` : ""}
        <a class="s-link" href="work.html#p-${esc(d.id)}">${(d.decks || []).length ? "Read the presentation" : "See the project"} →</a></div>`).join("")
        + `<a class="s-link" href="work.html#sdg-${n}">All the work on this goal →</a>`
      : `<p class="empty">No projects on this goal have been added yet.</p>`);
    $("#sFoot").hidden = false;
    history.replaceState(null, "", "#sdg-" + n);
    showSheet();
  };
  const openRing = (it) => {
    current = 0;
    sheet.style.setProperty("--c", "#1A2747");
    $("#sNum").innerHTML = it.photo ? `<img src="${esc(it.photo)}" alt="">` : "";
    $("#sKicker").textContent = it.kicker;
    $("#s-title").textContent = it.title;
    $("#sBody").innerHTML = `<p class="goal">${esc(it.text)}</p>` +
      (it.link ? `<a class="s-link" href="${esc(it.link.href)}">${esc(it.link.label)} →</a>` : "");
    $("#sFoot").hidden = true;
    showSheet();
  };
  const closeSheet = () => {
    if (!sheet.open || sheet.classList.contains("closing")) return;
    const done = () => { sheet.classList.remove("closing"); sheet.close(); };
    if (reduce) return done();
    sheet.classList.add("closing");
    setTimeout(done, 380);
  };
  sheet.addEventListener("close", () => { lenis && lenis.start(); history.replaceState(null, "", location.pathname); });
  sheet.addEventListener("cancel", (e) => { e.preventDefault(); closeSheet(); });
  sheet.addEventListener("click", (e) => { if (e.target === sheet) closeSheet(); });
  $("#sClose").addEventListener("click", closeSheet);
  const step = (d) => current && openGoal(((current - 1 + d + 17) % 17) + 1);
  $("#sPrev").addEventListener("click", () => step(-1));
  $("#sNext").addEventListener("click", () => step(1));
  sheet.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1); });

  svg.querySelectorAll(".ring-item").forEach((el) => {
    const it = R[el.dataset.ring][+el.dataset.i];
    el.addEventListener("click", () => openRing(it));
    el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openRing(it); } });
  });
  const centre = $("#centre");
  centre.addEventListener("click", () => openRing(R.centre));
  centre.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openRing(R.centre); } });

  /* ---------------- sections ---------------- */
  $("#myp").innerHTML = window.MYP.map((m, i) => `<div class="rv" style="transition-delay:${(i % 2) * 70 + Math.floor(i / 2) * 90}ms"><dt>${esc(m.k)}</dt><dd>${esc(m.v)}</dd></div>`).join("");

  /* small turning SDG rings that echo the wheel: beside the MYP list, and on this year's card */
  const sdgRing = (w, label) => {
    const r = 44, c = 2 * Math.PI * r, seg = c / 17;
    return `<svg viewBox="0 0 100 100"><g class="turn">${G.map((g, i) =>
      `<circle cx="50" cy="50" r="${r}" fill="none" stroke="${g.color}" stroke-width="${w}" stroke-dasharray="${(seg - 1.4).toFixed(2)} ${c.toFixed(2)}" stroke-dashoffset="${(-i * seg).toFixed(2)}"/>`).join("")}</g>${label}</svg>`;
  };
  $("#mypRing").innerHTML = sdgRing(7, '<text x="50" y="46">IB</text><text x="50" y="60">MYP</text>');
  $("#yrsRing").innerHTML = sdgRing(4, '<text x="50" y="45">17</text><text x="50" y="56">GOALS</text>');

  /* the voices markup, shared by the home page (rendered from data.js) and the year pages (generated once into the HTML) */
  const voicesHTML = (V, pre) => {
    const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    const tones = ["var(--red)", "var(--green)", "var(--orange)", "var(--navy)"];
    const initials = (n) => n.replace(/^(Ms|Mr|Mrs|Dr)\.?\s+/, "").split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
    const more = (rest, id, label) => rest.length
      ? `<div class="v-more-wrap" id="${id}" inert><div>${rest.map((p) => `<p>${esc(p)}</p>`).join("")}</div></div>
            <button class="v-more" type="button" aria-expanded="false" aria-controls="${id}"><span>${label}</span></button>`
      : "";
    const people = (V.people || []).map((p, i) => `
        <article class="v-person rv${p.todo ? " v-todo" : ""}" style="--tone:${tones[i % 4]}">
          <div class="v-photo">${p.photo ? `<img src="${esc(p.photo)}" alt="${esc(p.name)}" width="${p.w}" height="${p.h}" loading="lazy">` : `<span>Photo</span>`}</div>
          <div class="v-body">
            <p class="v-role">${esc(p.role)}</p>
            <h3 class="v-name">${esc(p.name)}</h3>
            ${p.quote ? `<blockquote class="v-quote">“${esc(p.quote)}”</blockquote>` : ""}
            <p>${esc(p.text[0])}</p>
            ${more(p.text.slice(1), `${pre}p${i}`, "Read the full reflection")}
          </div>
        </article>`).join("");
    const mentors = (V.mentors || []).map((m, i) => `
        <article class="v-mentor rv" style="--tone:${tones[(i + 2) % 4]};transition-delay:${i * 90}ms">
          <span class="v-mono" aria-hidden="true">${initials(m.name)}</span>
          <div>
            <p class="v-role">${esc(m.role)}</p>
            <h3 class="v-name">${esc(m.name)}</h3>
            <p>${esc(m.text[0])}</p>
            ${more(m.text.slice(1), `${pre}m${i}`, "Read more")}
          </div>
        </article>`).join("");
    const s = V.students || [];
    const copies = Math.max(2, Math.ceil(1800 / Math.max(1, s.length * 400)) + 1);
    const card = (q, hide) => `<figure class="v-q${q.todo ? " v-todo" : ""}"${hide ? ' aria-hidden="true"' : ""}><blockquote>“${esc(q.quote)}”</blockquote><figcaption><b>${esc(q.name)}</b> ${esc(q.grade)}</figcaption></figure>`;
    const strip = Array.from({ length: copies }, (_, k) => s.map((q) => card(q, k > 0)).join("")).join("");
    return `<div class="v-people">${people}
      </div>${mentors ? `
      <div class="v-mentors">${mentors}
      </div>` : ""}${s.length ? `
      <h3 class="v-sub rv">What students thought</h3>
      <div class="v-students rv"><div class="v-strip" style="--copies:${copies}">${strip}</div></div>` : ""}`;
  };
  /* only finished entries show on the home page; with none yet, the whole Voices section stays hidden */
  const real = (a) => (a || []).filter((x) => !x.todo), VO = window.VOICES || {};
  const VR = { people: real(VO.people), mentors: real(VO.mentors), students: real(VO.students) };
  if (VR.people.length + VR.mentors.length + VR.students.length) $("#voices").innerHTML = voicesHTML(VR, "v");
  else $("#voices").closest("section").hidden = true;

  const A = window.AMBASSADOR;
  if (A && A.quote) {
    $("#word").hidden = false;
    $("#quote").textContent = `“${A.quote}”`;
    $("#quoteBy").innerHTML = (A.photo ? `<img class="w-photo" src="${esc(A.photo)}" alt="">` : "") + `<span>${esc(A.name)} · ${esc(A.role)}</span>`;
  } else $("#momentsBand").classList.add("solo");

  /* a moment without a photo shows its goals as tiles instead of a stand-in picture */
  const art = (sdgs) => {
    const c = (n) => (G[n - 1] || G[0]).color;
    return `<span class="m-chips">${sdgs.map((n) => `<i style="--c:${c(n)}" title="SDG ${n}: ${esc((G[n - 1] || {}).name || "")}">${n}</i>`).join("")}</span>`;
  };
  $("#moments").innerHTML = window.MOMENTS.map((m, i) => {
    const href = m.href === "SHOWDOWN" ? SITE.showdownUrl : m.href;
    const c0 = (G[(m.sdgs || [1])[0] - 1] || G[0]).color;
    const pic = m.photo ? `<div class="m-pic"><img src="${esc(m.photo)}" alt="" loading="lazy"></div>` : `<div class="m-pic m-goals" style="--c:${c0}">${art(m.sdgs || [])}</div>`;
    const inner = `${pic}<b>${esc(m.title)}</b>`;
    const ext = m.href === "SHOWDOWN" ? ' target="_blank" rel="noopener"' : "";
    return href ? `<a class="moment rv" href="${esc(href)}"${ext} style="transition-delay:${i * 90}ms">${inner}</a>`
      : `<div class="moment rv" style="transition-delay:${i * 90}ms">${inner}</div>`;
  }).join("");

  document.querySelectorAll("[data-showdown]").forEach((a) => { a.href = SITE.showdownUrl; a.target = "_blank"; a.rel = "noopener"; });
  $("#years").innerHTML = SITE.previousYears.map((y) => `<a href="${esc(y.href)}">${esc(y.label)}</a>`).join(" · ");

  /* SDG Showdown board: the 17 goals and a question tile. After the tiles flip in, one turns every so often */
  const board = $("#sdBoard");
  board.innerHTML = G.map((g, i) => `<b style="--c:${soften(g.color)};--i:${(i % 6) + Math.floor(i / 6)}">${i + 1}</b>`).join("") + `<b class="sd-q" style="--i:7">?</b>`;
  if (!reduce && "IntersectionObserver" in window) {
    const tiles = [...board.children].slice(0, 17);
    let seen = false, last = -1;
    new IntersectionObserver((es) => { seen = es[0].isIntersecting; }).observe(board);
    new MutationObserver((_, o) => { if (board.classList.contains("in")) { o.disconnect(); setTimeout(() => board.classList.add("done"), 1900); } }).observe(board, { attributes: true, attributeFilter: ["class"] });
    setInterval(() => {
      if (!seen || document.hidden || !board.classList.contains("done")) return;
      let k; do k = Math.floor(Math.random() * tiles.length); while (k === last || tiles[k].matches(":hover"));
      last = k;
      tiles[k].animate([{ transform: "none" }, { transform: "rotateY(180deg) scale(1.08)", offset: 0.5 }, { transform: "rotateY(360deg)" }], { duration: 1100, easing: "cubic-bezier(.45,0,.2,1)" });
    }, 2200);
  }

  /* headline writes itself in word by word; the italic words keep their shimmer */
  if (!reduce) {
    let wi = 0;
    const split = (node) => [...node.childNodes].forEach((n) => {
      if (n.nodeType !== 3) return split(n);
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach((t) => {
        if (!t) return;
        if (/^\s+$/.test(t)) return frag.append(t);
        const s = document.createElement("span"); s.className = "w"; s.style.setProperty("--i", wi++); s.textContent = t; frag.append(s);
      });
      n.replaceWith(frag);
    });
    const h1 = $("#title"); split(h1); h1.classList.remove("rise");
  }

  /* ---------------- entrance choreography (after the intro, if it plays) ---------------- */
  window.PR_READY.then(() => {
    if (reduce) return;
    const anim = (el, from, opt) => el.animate([from, { opacity: 1, transform: "none" }], { easing: EASE, fill: "backwards", ...opt });
    anim($("#centre"), { opacity: 0, transform: "scale(.3)" }, { duration: 1000, delay: 80, easing: SPRING });
    svg.querySelectorAll(".people").forEach((el, j) => anim(el, { opacity: 0, transform: "scale(.55) rotate(-40deg)" }, { duration: 1100, delay: 180 + j * 70 }));
    svg.querySelectorAll(".practice").forEach((el, j) => anim(el, { opacity: 0, transform: "scale(.7) rotate(40deg)" }, { duration: 1100, delay: 300 + j * 70 }));
    segs.forEach((el, i) => anim(el, { opacity: 0, transform: "rotate(-28deg) scale(.8)" }, { duration: 1000, delay: 420 + i * 42 }));
    anim($("#rim"), { opacity: 0, transform: "rotate(-90deg) scale(.92)" }, { duration: 1700, delay: 250 });
    $("#rim").style.transformBox = "view-box"; $("#rim").style.transformOrigin = "320px 320px";
    links.forEach((a, k) => anim(a, { opacity: 0, transform: "translateY(16px) scale(.7)" }, { duration: 800, delay: 700 + k * 35, easing: SPRING }));
    anim($(".gs-cap"), { opacity: 0, transform: "translateY(8px)" }, { duration: 800, delay: 650 });
    anim($(".gs-rep"), { opacity: 0 }, { duration: 800, delay: 1300 });
  });

  /* ---------------- scroll reveal ---------------- */
  window.PR_READY.then(() => {
  if ("IntersectionObserver" in window && !reduce) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      el.classList.add("in"); io.unobserve(el);
      /* the stagger delay is only for the entrance: drop it so hovers respond at once */
      setTimeout(() => { el.style.transitionDelay = ""; }, 1800);
    }), { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".rv").forEach((el) => io.observe(el));
  } else document.querySelectorAll(".rv").forEach((el) => el.classList.add("in"));
  });

  /* ---------------- nav: sliding pill ---------------- */
  const menu = $("#menu"), pill = $("#pill"), home = menu.querySelector("a.on");
  const movePill = (a) => {
    pill.style.opacity = a ? 1 : 0;
    if (!a) return;
    pill.style.width = a.offsetWidth + "px"; pill.style.height = a.offsetHeight + "px";
    pill.style.transform = `translate(${a.offsetLeft}px,${a.offsetTop}px)`;
    menu.querySelectorAll("a").forEach((x) => x.classList.toggle("lit", x === a));
  };
  menu.querySelectorAll("a").forEach((a) => {
    a.addEventListener("pointerenter", () => movePill(a));
    a.addEventListener("focus", () => movePill(a));
  });
  menu.addEventListener("pointerleave", () => movePill(home));
  menu.addEventListener("focusout", () => movePill(home));
  const navRO = new ResizeObserver(() => movePill(home));
  navRO.observe(menu);

  /* ---------------- smooth scroll ---------------- */
  window.PR_READY.then(() => { if (window.Lenis && !reduce) lenis = new window.Lenis({ lerp: 0.085, smoothWheel: true }); });
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.closest(".goals") || a.closest("#wheel") || a.hasAttribute("data-showdown")) return;
    const el = document.getElementById(a.getAttribute("href").slice(1));
    if (!el) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(el, { offset: -80, duration: 1.3 }); else el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  });

  /* ---------------- through the years ----------------
     The section pins and scrolling up or down slides the track sideways.
     With reduced motion it is a plain swipeable row. */
  const yrs = $("#yrs"), track = $("#yrsTrack"), yCards = [...track.children], yBar = $("#yrsBar"), yNow = $("#yrsNow");
  /* K: page scroll per pixel of sideways travel. 0.5 means the four years pass in half the scrolling */
  const K = 0.5;
  let span = 0, yCentres = [], yIdx = -1;
  const yrsSize = () => {
    const on = !reduce;
    yrs.classList.toggle("pinned", on);
    track.style.transform = "";
    const last = yCards[yCards.length - 1], padR = parseFloat(getComputedStyle(track).paddingRight);
    span = on ? Math.max(0, last.offsetLeft + last.offsetWidth + padR - track.clientWidth) : 0;
    yrs.style.height = on ? innerHeight + span * K + "px" : "";
    yCentres = yCards.map((c) => c.offsetLeft + c.offsetWidth / 2);
  };
  yrsSize();
  addEventListener("resize", yrsSize);
  /* keyboard: bring a focused card into view by scrolling the page, not the clipped track */
  track.addEventListener("focusin", (e) => {
    if (!span) return;
    const i = yCards.indexOf(e.target.closest(".yr"));
    const t = Math.min(span, Math.max(0, yCentres[i] - innerWidth / 2));
    const y = yrs.getBoundingClientRect().top + scrollY + t * K;
    lenis ? lenis.scrollTo(y, { immediate: true }) : scrollTo(0, y);
  });
  const yrsTick = () => {
    let x;
    if (span) {
      const top = yrs.getBoundingClientRect().top;
      if (top > innerHeight || top < -span * K - innerHeight) return;
      x = Math.min(span, Math.max(0, -top / K));
      track.style.transform = `translate3d(${(-x).toFixed(1)}px,0,0)`;
      yBar.style.setProperty("--p", (x / span).toFixed(4));
    } else {
      x = track.scrollLeft;
      yBar.style.setProperty("--p", (x / Math.max(1, track.scrollWidth - track.clientWidth)).toFixed(4));
    }
    const vw = innerWidth;
    let best = 0;
    yCards.forEach((c, i) => {
      const d = (yCentres[i] - x - vw / 2) / vw;
      if (Math.abs(d) < Math.abs((yCentres[best] - x - vw / 2) / vw)) best = i;
      if (reduce) return;
      const a = c.firstElementChild;
      a.style.setProperty("--s", (1 - Math.min(Math.abs(d), 1) * 0.08).toFixed(4));
      a.style.setProperty("--px", (d * -7).toFixed(2) + "%");
      a.style.setProperty("--nx", (d * 90).toFixed(1) + "px");
    });
    if (best !== yIdx) { yIdx = best; yNow.textContent = String(best + 1).padStart(2, "0"); }
  };

  /* ---------------- one frame loop ---------------- */
  const nav = $("#nav"), pics = [...document.querySelectorAll(".m-pic")];
  let tx = 0, ty = 0, cx = 0, cy = 0;
  if (!reduce && matchMedia("(hover: hover)").matches) {
    wheelBox.addEventListener("pointermove", (e) => {
      const r = wheelBox.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5); ty = ((e.clientY - r.top) / r.height - 0.5);
    });
    wheelBox.addEventListener("pointerleave", () => { tx = 0; ty = 0; });
  }
  /* leaders' film: play loads the (privacy-enhanced) YouTube player in place of the preview */
  const film = $("#leadFilm");
  film.querySelector(".lf-play").addEventListener("click", (e) => {
    const id = film.dataset.yt, label = e.currentTarget.getAttribute("aria-label").replace("Play the video: ", "");
    e.currentTarget.outerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0" title="${esc(label)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
  });
  /* the frame grows from 86% to full size, and its corners tighten, as it rises into view */
  const filmTick = () => {
    if (reduce) return;
    const r = film.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    const p = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight * 0.75)));
    const e = 1 - Math.pow(1 - p, 3);
    film.style.setProperty("--s", (0.86 + 0.14 * e).toFixed(4));
    film.style.setProperty("--r", (48 - 24 * e).toFixed(1) + "px");
  };
  const frame = (t) => {
    lenis && lenis.raf(t);
    filmTick();
    nav.classList.toggle("small", scrollY > 30);
    yrsTick();
    if (!reduce) {
      cx += (tx - cx) * 0.07; cy += (ty - cy) * 0.07;
      wheelBox.style.transform = `perspective(1400px) rotateY(${(cx * 7).toFixed(3)}deg) rotateX(${(-cy * 7).toFixed(3)}deg)`;
      const vh = innerHeight;
      pics.forEach((p) => {
        const r = p.getBoundingClientRect();
        if (r.bottom > 0 && r.top < vh) p.style.setProperty("--py", ((r.top + r.height / 2 - vh / 2) * -0.06).toFixed(1) + "px");
      });
    }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);

  /* deep link: index.html#sdg-13 opens that goal */
  const m = location.hash.match(/^#sdg-(\d{1,2})$/);
  if (m && +m[1] >= 1 && +m[1] <= 17) window.PR_READY.then(() => setTimeout(() => openGoal(+m[1]), reduce ? 0 : 900));

  /* ---------------- trailer: pops up once per visit after the intro, muted until asked ---------------- */
  const tr = $("#trailer"), trV = $("#trVideo"), trSound = $("#trSound"), trOpen = $("#trOpen");
  const openTrailer = (withSound) => {
    if (tr.open) return;
    trV.muted = !withSound; trSound.hidden = withSound; trOpen.hidden = true;
    tr.showModal(); lenis && lenis.stop();
    if (withSound || !reduce) trV.play().catch(() => {});
  };
  const closeTrailer = () => { if (tr.open) tr.close(); };
  tr.addEventListener("close", () => { trV.pause(); lenis && lenis.start(); trOpen.hidden = false; });
  tr.addEventListener("click", (e) => { if (e.target === tr) closeTrailer(); });
  $("#trClose").addEventListener("click", closeTrailer);
  trSound.addEventListener("click", () => { trV.muted = false; trV.currentTime = 0; trV.play().catch(() => {}); trSound.hidden = true; });
  trV.addEventListener("volumechange", () => { if (!trV.muted) trSound.hidden = true; });
  trV.addEventListener("ended", () => { closeTrailer(); trV.currentTime = 0; });
  trOpen.addEventListener("click", () => openTrailer(true));
  let seen = false;
  try { seen = !!sessionStorage.getItem("pr-trailer"); sessionStorage.setItem("pr-trailer", "1"); } catch (e) {}
  if (seen || m) trOpen.hidden = false;
  else window.PR_READY.then(() => setTimeout(() => openTrailer(false), reduce ? 0 : 1200));
}
