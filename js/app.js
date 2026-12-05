/* Website behaviour. You normally don't need to edit this — edit config.js. */
(function () {
  "use strict";
  const S = loveStory;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
  };

  /* ---------- text helpers ---------- */
  const isDate = v => /^\d{4}-\d{2}-\d{2}$/.test(v) && !isNaN(new Date(v + "T00:00:00"));
  const fill = t => String(t ?? "").replace(/\{(\w+)\}/g, (m, k) => typeof S[k] === "string" ? S[k] : m);
  const filled = t => { const v = fill(t); return v.trim() !== "" && !/\[[^\]]*\]/.test(v); };
  S.anniversaryPretty = isDate(S.anniversary)
    ? new Date(S.anniversary + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })
    : S.anniversary;
  /* text -> DOM, highlighting [placeholders] */
  function rich(t) {
    const f = document.createDocumentFragment();
    fill(t).split(/(\[[^\]]*\])/).forEach(part => {
      if (!part) return;
      if (/^\[.*\]$/s.test(part)) { const s = document.createElement("span"); s.className = "ph"; s.textContent = part; f.append(s); }
      else f.append(part);
    });
    return f;
  }
  function el(tag, attrs = {}, ...kids) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) k === "class" ? n.className = v : n.setAttribute(k, v);
    kids.forEach(c => c != null && n.append(c));
    return n;
  }
  const txt = (tag, text, cls) => el(tag, cls ? { class: cls } : {}, rich(text));
  const set = (node, text) => node.replaceChildren(rich(text));
  if (S.highlightPlaceholders) document.body.classList.add("ph-on");
  $$("[data-bind]").forEach(n => set(n, n.dataset.bind.split(".").reduce((o, k) => o?.[k], S)));

  /* photo or friendly placeholder */
  function picture(src, label, hintPath) {
    const holder = () => el("span", { class: "ph-box", role: "img", "aria-label": "Photo placeholder: " + label },
      el("b", {}, "❄"), el("span", {}, src ? "Photo not found" : "Add your photo"), el("code", {}, src || hintPath));
    if (!src) return holder();
    const i = el("img", { src, alt: label, loading: "lazy" });
    i.onerror = () => i.replaceWith(holder());
    return i;
  }

  /* ---------- 1. welcome: stars, tree, gift ---------- */
  const stars = $(".stars");
  for (let i = 0; i < 70; i++) {
    const s = el("i");
    s.style.cssText = `left:${Math.random() * 100}%;top:${Math.random() * 70}%;scale:${.4 + Math.random()};animation-delay:${Math.random() * 3}s`;
    stars.append(s);
  }
  (function tree() {
    let g = '<svg viewBox="0 0 300 360"><defs><linearGradient id="pine" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d7058"/><stop offset="1" stop-color="#123a2a"/></linearGradient><radialGradient id="halo"><stop offset="0" stop-color="#ffd98a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient></defs>';
    g += '<ellipse cx="150" cy="190" rx="170" ry="180" fill="url(#halo)" opacity=".55"/><rect x="134" y="300" width="32" height="42" fill="#4a2c1a"/><ellipse cx="150" cy="346" rx="140" ry="12" fill="#e9eef0" opacity=".85"/>';
    [[150, 150, 130, 310], [150, 103, 106, 245], [150, 66, 84, 180], [150, 34, 58, 118]].forEach(([x, top, half, base]) => {
      let d = `M${x} ${top} L${x + half} ${base}`;
      const step = half / 3;
      for (let i = 0; i < 6; i++) d += ` q${-step / 2} 18 ${-step} 0`;
      g += `<path d="${d} Z" fill="url(#pine)" stroke="#5b8a6e" stroke-opacity=".35"/>`;
    });
    ["M115 100Q150 120 182 98", "M92 158Q150 190 205 150", "M70 218Q150 262 232 212", "M44 280Q150 335 258 276"].forEach(d => g += `<path d="${d}" fill="none" stroke="#e3c58b" stroke-width="1.5" opacity=".75"/>`);
    const lamps = [[118,102],[150,110],[180,99],[96,160],[124,175],[156,178],[186,166],[203,151],[73,220],[104,237],[139,242],[174,238],[207,226],[230,214],[48,282],[80,299],[116,307],[152,309],[190,304],[224,293],[255,278]];
    lamps.forEach(([x, y], i) => g += `<g class="lamp" style="animation-delay:${(i * .37) % 2.2}s"><circle cx="${x}" cy="${y + 5}" r="10" fill="#ffd36e" opacity=".22"/><circle cx="${x}" cy="${y + 5}" r="3.6" fill="#ffe9ac"/></g>`);
    [[140,76,"#a3263b"],[168,134,"#e3c58b"],[118,142,"#a3263b"],[192,196,"#a3263b"],[104,204,"#e3c58b"],[150,214,"#f7eedc"],[214,260,"#e3c58b"],[82,262,"#a3263b"],[160,276,"#a3263b"]].forEach(([x, y, c]) => g += `<circle cx="${x}" cy="${y}" r="7.5" fill="${c}"/><circle cx="${x - 2.5}" cy="${y - 2.5}" r="2" fill="#fff" opacity=".7"/>`);
    g += '<circle cx="150" cy="32" r="30" fill="url(#halo)"/><path class="lamp" d="M150 10l6 16 17 1-13 11 4 17-14-10-14 10 4-17-13-11 17-1z" fill="#ffe3a0"/></svg>';
    $("#tree").innerHTML = g;
  })();

  const gate = $("#gate"), shell = [$("#story"), $("#nav"), $("footer")];
  shell.forEach(n => n.inert = true);
  $("#open-gift").addEventListener("click", e => {
    e.currentTarget.disabled = true;
    $("#gate-gift").classList.add("open");
    gate.classList.add("opening");
    setTimeout(() => {
      scrollTo({ top: 0, behavior: "instant" });
      gate.classList.add("gone");
      document.body.classList.remove("locked");
      shell.forEach(n => n.inert = false);
      $(".brand").focus({ preventScroll: true });
      onScroll();
    }, calm ? 50 : 1500);
  });
  const hideLoader = () => setTimeout(() => $("#loader").classList.add("done"), calm ? 0 : 600);
  document.readyState === "complete" ? hideLoader() : addEventListener("load", hideLoader);
  setTimeout(hideLoader, 2500);   /* never wait forever for slow fonts */

  /* ---------- 2. counters ---------- */
  let days = null, months = null;
  if (isDate(S.anniversary)) {
    const a = new Date(S.anniversary + "T00:00:00"), n = new Date();
    const diff = Math.floor((Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()) - Date.UTC(a.getFullYear(), a.getMonth(), a.getDate())) / 864e5);
    if (diff >= 0) {
      days = diff;
      months = (n.getFullYear() - a.getFullYear()) * 12 + n.getMonth() - a.getMonth();
      const lastDay = new Date(n.getFullYear(), n.getMonth() + 1, 0).getDate();
      if (n.getDate() < Math.min(a.getDate(), lastDay)) months--;
    }
  }
  const manual = v => /^\d+$/.test(String(v).trim()) ? Number(v) : null;
  const memCount = manual(S.counters.numberOfMemories) ?? (S.months.filter(m => filled(m.memory)).length || null);
  const songCount = manual(S.counters.numberOfSongs) ?? (S.songs.filter(s => filled(s.title)).length || null);
  [[days, "Days together", "add your date in config.js"], [months, "Months together", "add your date in config.js"],
   [memCount, "Memories", "fill in your timeline"], [songCount, "Songs that are us", "fill in your songs"]].forEach(([v, label, help]) => {
    const num = el("strong", v == null ? {} : { "data-count": v }, v == null ? "—" : "0");
    $("#counters").append(el("div", { class: "counter" }, num, el("span", {}, label), v == null ? el("small", { class: "ph" }, help) : null));
  });
  function countUp(n) {
    const to = +n.dataset.count, t0 = performance.now();
    if (calm) { n.textContent = to.toLocaleString(); return; }
    (function step(t) {
      const p = Math.min(1, Math.max(0, (t - t0) / 1800));
      n.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))).toLocaleString();
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }

  /* ---------- 3. timeline ---------- */
  S.months.forEach(m => $("#timeline").append(el("li", { class: "reveal" },
    el("span", { class: "dot", "aria-hidden": "true" }, m.icon),
    el("article", { class: "memory" },
      picture(m.photo, m.month + " memory", "assets/photos/" + m.month.toLowerCase() + ".jpg"),
      txt("p", m.kind, "kicker"), txt("h3", m.month), txt("p", m.memory, "hand"), txt("p", m.feeling, "feel")))));

  /* ---------- 4. music ---------- */
  const audio = $("#audio"), player = $(".music"), status = $("#p-status"), playBtn = $("#play");
  let current = 0, deviceUrl = null;
  for (let i = 0; i < 24; i++) { const b = el("i"); b.style.animationDelay = -Math.random() + "s"; b.style.animationDuration = .45 + Math.random() * .6 + "s"; $("#eq").append(b); }
  function setPlaying(on) {
    player.classList.toggle("playing", on);
    playBtn.setAttribute("aria-pressed", on);
    playBtn.textContent = on ? "❚❚ Pause" : "▶ Play";
  }
  function select(i) {
    current = i; const s = S.songs[i];
    set($("#p-label"), s.label); set($("#p-title"), s.title); set($("#p-artist"), s.artist);
    const label = $("#disc span");
    label.style.backgroundImage = s.cover ? `url("${s.cover}")` : "";
    label.textContent = s.cover ? "" : "♪";
    $$(".song").forEach((n, j) => n.classList.toggle("sel", i === j));
    if (!deviceUrl) { audio.pause(); setPlaying(false); s.audio ? audio.src = s.audio : audio.removeAttribute("src"); }
  }
  function play() {
    if (!audio.getAttribute("src")) {
      setPlaying(true);
      status.textContent = "Visualiser only — choose a song from this device, or add an audio path in config.js, to hear it.";
      return;
    }
    audio.play().then(() => { setPlaying(true); status.textContent = "Playing, just for us."; })
      .catch(() => { setPlaying(false); status.textContent = "That audio file couldn't be played. Check its path, or choose another."; });
  }
  playBtn.addEventListener("click", () => {
    if (player.classList.contains("playing")) { audio.pause(); setPlaying(false); status.textContent = "Paused."; } else play();
  });
  audio.addEventListener("pause", () => { if (audio.getAttribute("src") && audio.paused) setPlaying(false); });
  $("#audio-file").addEventListener("change", e => {
    const f = e.target.files[0]; if (!f) return;
    if (deviceUrl) URL.revokeObjectURL(deviceUrl);
    deviceUrl = URL.createObjectURL(f); audio.src = deviceUrl;
    set($("#p-label"), "From this device"); $("#p-title").textContent = f.name.replace(/\.[^.]+$/, ""); $("#p-artist").textContent = "";
    play();
  });
  S.songs.forEach((s, i) => {
    const cover = el("div", { class: "cover", "aria-hidden": "true" }, s.cover ? "" : "♫");
    if (s.cover) cover.style.backgroundImage = `url("${s.cover}")`;
    const pick = el("button", { class: "btn", type: "button" }, "Put on the player");
    pick.addEventListener("click", () => {
      if (deviceUrl) { URL.revokeObjectURL(deviceUrl); deviceUrl = null; audio.pause(); }
      select(i);
      if (innerWidth <= 800) $(".player").scrollIntoView({ block: "center" });
    });
    let link;
    if (s.url || filled(s.title)) {
      const q = fill(s.title) + (filled(s.artist) ? " " + fill(s.artist) : "");
      link = el("a", { class: "btn", target: "_blank", rel: "noopener noreferrer", href: s.url || "https://www.youtube.com/results?search_query=" + encodeURIComponent(q) }, "Listen ↗");
    } else {
      link = el("button", { class: "btn", type: "button" }, "Listen ↗");
      link.addEventListener("click", () => { link.textContent = "Add the title or url in config.js"; });
    }
    $("#song-list").append(el("li", { class: "song reveal" }, cover,
      el("div", {}, txt("p", s.label, "kicker"), txt("h3", s.title), txt("p", s.artist, "artist"), txt("p", s.note, "hand"), el("div", { class: "actions" }, pick, link))));
  });
  select(0);

  /* ---------- 5. special moment ---------- */
  $("#moment-photo").append(picture(S.moment.photo, "Our most special moment", "assets/photos/special.jpg"));
  S.moment.details.forEach(d => $("#facts").append(el("div", { class: "reveal" }, txt("h3", d.heading), txt("p", d.text))));
  $("#secret-btn").addEventListener("click", e => {
    const on = $("#secret").classList.toggle("show");
    e.currentTarget.setAttribute("aria-expanded", on);
    e.currentTarget.textContent = on ? "Keep it between us" : "Read What I Never Told You";
  });

  /* ---------- 6. little things ---------- */
  S.littleThings.forEach(t => {
    const front = el("span", { class: "face front" }, el("b", { "aria-hidden": "true" }, t.icon), txt("span", t.title), el("small", {}, "tap to read"));
    const back = el("span", { class: "face back", "aria-hidden": "true" }, rich(t.text));
    const card = el("button", { class: "flip reveal", type: "button", "aria-pressed": "false" }, el("span", {}, front, back));
    card.addEventListener("click", () => {
      const on = card.getAttribute("aria-pressed") !== "true";
      card.setAttribute("aria-pressed", on);
      back.setAttribute("aria-hidden", !on); front.setAttribute("aria-hidden", on);
    });
    $("#flips").append(card);
  });

  /* ---------- overlays (notes + lightbox) ---------- */
  let openBox = null, opener = null;
  function show(box) {
    opener = document.activeElement; openBox = box; box.hidden = false; box.scrollTop = 0;
    document.body.classList.add("modal-open"); shell.forEach(n => n.inert = true);
    $(".close", box).focus();
  }
  function hide() {
    if (!openBox) return;
    openBox.hidden = true; openBox = null;
    document.body.classList.remove("modal-open"); shell.forEach(n => n.inert = false);
    opener?.focus({ preventScroll: true });
  }
  $$(".overlay").forEach(o => {
    o.addEventListener("click", e => { if (e.target === o) hide(); });
    $(".close", o).addEventListener("click", hide);
  });

  /* ---------- 7. private world ---------- */
  S.world.forEach(w => {
    const b = el("button", { class: "sticky reveal", type: "button", "aria-haspopup": "dialog" }, el("b", { "aria-hidden": "true" }, w.icon), txt("span", w.title), txt("em", w.teaser));
    b.addEventListener("click", () => { $("#m-icon").textContent = w.icon; set($("#m-title"), w.title); set($("#m-teaser"), w.teaser); set($("#m-text"), w.note); show($("#modal")); });
    $("#scrap").append(b);
  });

  /* ---------- 8. gallery ---------- */
  const stickers = ["🎄", "♥", "✨", "❄", "🎀", "⭐"];
  const photoPic = (p, i) => picture(p.src, fill(p.category), "assets/photos/photo" + (i + 1) + ".jpg");
  let at = 0;
  function showPhoto(i) {
    at = (i + S.photos.length) % S.photos.length; const p = S.photos[at];
    $("#l-img").replaceChildren(photoPic(p, at));
    set($("#l-cat"), p.category); set($("#l-cap"), p.caption); set($("#l-mem"), p.memory);
    $("#l-count").textContent = `${at + 1} / ${S.photos.length}`;
  }
  S.photos.forEach((p, i) => {
    const b = el("button", { class: "polaroid reveal", type: "button", "aria-haspopup": "dialog" },
      el("span", { class: "sticker", "aria-hidden": "true" }, stickers[i % stickers.length]), photoPic(p, i), txt("span", p.caption, "cap"), txt("span", p.category, "cat"));
    b.addEventListener("click", () => { showPhoto(i); show($("#lightbox")); });
    $("#gallery").append(b);
  });
  $("#prev").addEventListener("click", () => showPhoto(at - 1));
  $("#next").addEventListener("click", () => showPhoto(at + 1));
  let sx = null;
  $("#lightbox").addEventListener("touchstart", e => sx = e.touches[0].clientX, { passive: true });
  $("#lightbox").addEventListener("touchend", e => { if (sx == null) return; const d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 55) showPhoto(at + (d < 0 ? 1 : -1)); sx = null; });
  addEventListener("keydown", e => {
    if (e.key === "Escape") { hide(); closeMenu(); }
    if (openBox?.id === "lightbox") { if (e.key === "ArrowLeft") showPhoto(at - 1); if (e.key === "ArrowRight") showPhoto(at + 1); }
  });

  /* ---------- 9. hard days ---------- */
  S.hardDays.forEach(h => $("#hard-list").append(el("article", { class: "hard reveal" }, txt("h3", h.title), txt("p", h.text, "hand"))));

  /* ---------- 10. letter ---------- */
  $("#paper").append(txt("p", S.letter.greeting), ...S.letter.paragraphs.map(p => txt("p", p)), txt("p", S.letter.closing), txt("p", S.letter.signature, "sig"));
  const env = $("#envelope");
  function letter(on) {
    env.classList.toggle("open", on); env.setAttribute("aria-expanded", on);
    $(".env-label").textContent = on ? "Opened with love" : "Tap to open";
    setTimeout(() => {
      if (env.classList.contains("open") !== on) return;
      $("#paper-wrap").classList.toggle("show", on);
      if (on) setTimeout(() => { $("#paper").focus({ preventScroll: true }); $("#paper").scrollIntoView({ block: "start", behavior: calm ? "auto" : "smooth" }); }, calm ? 20 : 700);
    }, on && !calm ? 1100 : 0);
  }
  env.addEventListener("click", () => letter(!env.classList.contains("open")));
  $("#fold").addEventListener("click", () => { letter(false); env.focus({ preventScroll: true }); env.scrollIntoView({ block: "center" }); });

  /* ---------- 11. future + bucket list ---------- */
  S.future.cards.forEach(c => $("#plans").append(el("article", { class: "plan reveal" }, el("b", { "aria-hidden": "true" }, c.icon), txt("h3", c.title), txt("p", c.text, "hand"))));
  const saved = store.get("love-bucket", { done: [], added: [] });
  function bucketCount() {
    const all = $$("#bucket input"), n = all.filter(i => i.checked).length;
    $("#bucket-count").textContent = `${n} of ${all.length} adventures lived`;
  }
  function addItem(text, mine) {
    const box = el("input", { type: "checkbox" }); box.checked = saved.done.includes(text);
    box.addEventListener("change", () => { saved.done = saved.done.filter(t => t !== text); if (box.checked) saved.done.push(text); store.set("love-bucket", saved); bucketCount(); });
    const label = el("span"); mine ? label.textContent = text : set(label, text);
    $("#bucket").append(el("li", {}, el("label", {}, box, label)));
  }
  S.future.bucketList.forEach(t => addItem(t, false));
  saved.added.forEach(t => addItem(t, true));
  bucketCount();
  $("#bucket-form").addEventListener("submit", e => {
    e.preventDefault();
    const v = $("#bucket-input").value.trim(); if (!v) return;
    saved.added.push(v); store.set("love-bucket", saved); addItem(v, true); bucketCount(); $("#bucket-input").value = "";
  });

  /* ---------- 12. final surprise ---------- */
  const finale = $("#surprise"), sparks = $("#sparks"), sc = sparks.getContext("2d");
  let bits = [], sparkRun = 0;
  function celebrate() {
    if (calm) return;
    const r = finale.getBoundingClientRect(), g = $("#final-gift").getBoundingClientRect();
    sparks.width = r.width; sparks.height = r.height;
    const ox = g.left - r.left + g.width / 2, oy = g.top - r.top + g.height / 3;
    bits = Array.from({ length: 170 }, () => { const a = -Math.PI / 2 + (Math.random() - .5) * 2.6, v = 2 + Math.random() * 8; return { x: ox, y: oy, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: 1 + Math.random() * 3, life: 1, fade: .004 + Math.random() * .007, c: ["#ffe7ac", "#e3c58b", "#fff8e6", "#d8909b"][Math.random() * 4 | 0] }; });
    const run = ++sparkRun;
    (function tick() {
      if (run !== sparkRun) return;
      sc.clearRect(0, 0, sparks.width, sparks.height);
      bits = bits.filter(b => b.life > 0);
      bits.forEach(b => { b.vx *= .98; b.vy = b.vy * .98 + .07; b.x += b.vx + Math.sin(b.life * 20) * .3; b.y += b.vy; b.life -= b.fade; sc.globalAlpha = Math.max(0, b.life); sc.fillStyle = b.c; sc.beginPath(); sc.arc(b.x, b.y, b.r, 0, 7); sc.fill(); });
      if (bits.length) requestAnimationFrame(tick);
    })();
  }
  const giftBtn = $("#final-gift");
  giftBtn.addEventListener("click", () => {
    if (finale.classList.contains("lit")) { celebrate(); return; }
    finale.classList.add("lit"); giftBtn.classList.add("open"); giftBtn.setAttribute("aria-expanded", "true");
    $("#gift-hint").textContent = "♥"; celebrate();
    setTimeout(() => $("#final-msg").classList.add("show"), calm ? 0 : 900);
  });
  $("#again").addEventListener("click", () => {
    sparkRun++; sc.clearRect(0, 0, sparks.width, sparks.height);
    finale.classList.remove("lit"); giftBtn.classList.remove("open"); giftBtn.setAttribute("aria-expanded", "false");
    $("#final-msg").classList.remove("show"); $("#gift-hint").textContent = "Tap the gift";
    giftBtn.focus({ preventScroll: true }); finale.scrollIntoView();
  });

  /* ---------- navigation, progress, reveals ---------- */
  const menu = $("#menu"), menuBtn = $("#menu-btn");
  function closeMenu() { menu.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); menuBtn.setAttribute("aria-label", "Open menu"); }
  menuBtn.addEventListener("click", () => {
    const on = menu.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", on); menuBtn.setAttribute("aria-label", on ? "Close menu" : "Open menu");
  });
  menu.addEventListener("click", e => { if (e.target.closest("a")) closeMenu(); });
  document.addEventListener("click", e => { if (!e.target.closest("#nav")) closeMenu(); });
  const sections = $$("#story > section");
  function onScroll() {
    const max = document.documentElement.scrollHeight - innerHeight;
    const p = max > 0 ? Math.min(1, scrollY / max) : 0;
    $("#progress i").style.transform = `scaleX(${p})`;
    $("#explored").textContent = Math.round(p * 100) + "% of our story";
    let id = sections[0].id;
    sections.forEach(s => { if (s.getBoundingClientRect().top < innerHeight * .4) id = s.id; });
    const group = { moment: "memories", little: "memories", world: "memories", hard: "photos", surprise: "future" }[id] || id;
    $$("#menu a").forEach(a => a.classList.toggle("active", a.hash === "#" + group));
  }
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  onScroll();
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in"); $$("[data-count]", e.target).forEach(countUp); io.unobserve(e.target);
  }), { threshold: .08 });
  /* counters start only after the gift has been opened */
  $("#open-gift").addEventListener("click", () => setTimeout(() => $$(".reveal").forEach(n => io.observe(n)), calm ? 60 : 1700));

  /* ---------- snow + golden dust ---------- */
  if (!calm) {
    const c = $("#snow"), x = c.getContext("2d");
    let flakes = [], w, h;
    function size() {
      const d = Math.min(devicePixelRatio || 1, 2);
      w = innerWidth; h = innerHeight; c.width = w * d; c.height = h * d; x.setTransform(d, 0, 0, d, 0, 0);
      const n = Math.min(110, Math.round(w / 11) + 20);
      flakes = Array.from({ length: n }, (_, i) => ({ x: Math.random() * w, y: Math.random() * h, r: .6 + Math.random() * 2, s: .2 + Math.random() * .7, p: Math.random() * 6, gold: i % 5 === 0 }));
    }
    size(); addEventListener("resize", size);
    let prev = performance.now();
    (function fall(t) {
      const k = Math.min(3, ((t || prev) - prev) / 16.7); prev = t || prev;
      x.clearRect(0, 0, w, h);
      flakes.forEach(f => {
        f.y += (f.gold ? -f.s * .5 : f.s) * k; f.x += Math.sin((t || 0) / 1400 + f.p) * .3 * k;
        if (f.y > h + 5) { f.y = -5; f.x = Math.random() * w; }
        if (f.y < -5) { f.y = h + 5; f.x = Math.random() * w; }
        x.globalAlpha = f.gold ? .35 + .35 * Math.sin((t || 0) / 500 + f.p) : .55;
        x.fillStyle = f.gold ? "#f4cf7c" : "#fff";
        x.beginPath(); x.arc(f.x, f.y, f.gold ? f.r * .8 : f.r, 0, 7); x.fill();
      });
      requestAnimationFrame(fall);
    })();
  }
})();
