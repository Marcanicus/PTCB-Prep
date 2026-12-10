/* ==========================================================================
   PTCB Prep v2 — core: profiles, storage, spaced repetition, UI shell, helpers
   Everything is stored per profile in localStorage. No accounts, no server.
   ========================================================================== */
(function () {
  "use strict";
  var KEY = "ptcbprep.v2";
  var DAY = 86400000;

  /* ---------------- tiny DOM helpers ---------------- */
  function h(tag, attrs, kids) {
    var n = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      var v = attrs[k];
      if (v == null || v === false) continue;
      if (k === "class") n.className = v;
      else if (k === "html") n.innerHTML = v;
      else if (k === "text") n.textContent = v;
      else if (k.slice(0, 2) === "on") n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? "" : v);
    }
    (kids == null ? [] : [].concat(kids)).forEach(function (c) {
      if (c == null || c === false) return;
      n.appendChild(typeof c === "string" || typeof c === "number" ? document.createTextNode(String(c)) : c);
    });
    return n;
  }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function today() { var d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); }
  function dayKey(t) { var d = new Date(t || Date.now()); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function pct(a, b) { return b ? Math.round((a / b) * 100) : 0; }

  /* ---------------- storage ---------------- */
  function blankProfile(name) {
    return { name: name, created: Date.now(), testDate: "", q: {}, cards: {}, exams: [], log: {}, settings: { dailyGoal: 40 } };
  }
  function load() {
    try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && s.profiles) return s; } catch (e) {}
    return { current: null, profiles: {} };
  }
  var state = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { toast("Couldn't save progress (storage full?)"); } }
  function P() { return state.current && state.profiles[state.current]; }
  function slug(name) { return name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "me"; }

  var Store = {
    state: function () { return state; },
    profile: P,
    profiles: function () { return Object.keys(state.profiles).map(function (k) { return { id: k, name: state.profiles[k].name }; }); },
    addProfile: function (name) {
      var id = slug(name), n = 2; while (state.profiles[id]) id = slug(name) + "-" + n++;
      state.profiles[id] = blankProfile(name.trim()); state.current = id; save(); return id;
    },
    use: function (id) { if (state.profiles[id]) { state.current = id; save(); } },
    remove: function (id) { delete state.profiles[id]; if (state.current === id) state.current = Object.keys(state.profiles)[0] || null; save(); },
    save: save,
    setTestDate: function (d) { P().testDate = d; save(); },
    /* record one answered question */
    answer: function (q, correct, mode) {
      var p = P(); if (!p) return;
      var r = p.q[q.id] || { n: 0, c: 0, box: 0, due: 0, last: 0, wrongStreak: 0 };
      r.n++; if (correct) r.c++;
      r.last = Date.now(); r.lastOk = !!correct;
      SRS.grade(r, correct);
      p.q[q.id] = r;
      logToday(p, correct, q.domain, mode);
      save();
    },
    cardGrade: function (key, correct) {
      var p = P(); if (!p) return;
      var r = p.cards[key] || { n: 0, c: 0, box: 0, due: 0, last: 0 };
      r.n++; if (correct) r.c++; r.last = Date.now();
      SRS.grade(r, correct);
      p.cards[key] = r;
      logToday(p, correct, "drugs", "cards");
      save();
    },
    addExam: function (rec) { P().exams.push(rec); save(); },
    export: function () { return JSON.stringify({ app: "ptcbprep", v: 2, exported: new Date().toISOString(), profile: P() }, null, 1); },
    import: function (txt) {
      var o = JSON.parse(txt);
      if (!o || o.app !== "ptcbprep" || !o.profile || !o.profile.name) throw new Error("Not a PTCB Prep backup file");
      var id = slug(o.profile.name); state.profiles[id] = o.profile; state.current = id; save(); return o.profile.name;
    }
  };
  function logToday(p, correct, domain, mode) {
    var k = dayKey(); var L = p.log[k] || (p.log[k] = { n: 0, c: 0, d: {} });
    L.n++; if (correct) L.c++;
    var d = L.d[domain] || (L.d[domain] = [0, 0]); d[0]++; if (correct) d[1]++;
  }

  /* ---------------- spaced repetition (Leitner, 6 boxes) ----------------
     box 0 = new/failed (due now). Correct → up one box; wrong → back to box 1.
     Intervals (days) per box: 1:1, 2:3, 3:7, 4:16, 5:35 */
  var INTERVALS = [0, 1, 3, 7, 16, 35];
  var SRS = {
    grade: function (r, correct) {
      r.box = correct ? Math.min(5, (r.box || 0) + 1) : 1;
      r.due = today() + INTERVALS[r.box] * DAY - (correct ? 0 : DAY); // wrong → due today
      if (!correct) r.wrongStreak = (r.wrongStreak || 0) + 1; else r.wrongStreak = 0;
    },
    isDue: function (r) { return r && r.due <= Date.now(); },
    mastered: function (r) { return r && r.box >= 4; }
  };

  /* ---------------- question helpers ---------------- */
  var LETTERS = ["A", "B", "C", "D", "E"];
  /* Return a display copy of q with options shuffled; keeps whyWrong aligned. */
  function prepQuestion(q) {
    var idx = shuffle(q.options.map(function (_, i) { return i; }));
    return {
      src: q, id: q.id, domain: q.domain, outline: q.outline, stem: q.stem, rx: q.rx,
      options: idx.map(function (i) { return q.options[i]; }),
      why: idx.map(function (i) { return q.whyWrong ? q.whyWrong[i] : ""; }),
      answer: idx.indexOf(q.answer),
      rationale: q.rationale, source: q.source, difficulty: q.difficulty, type: q.type
    };
  }
  function bank() { return (window.QBANK || []).slice(); }
  function outline() { return window.OUTLINE; }
  function domainOf(id) { return outline().domains.filter(function (d) { return d.id === id; })[0]; }
  function itemLabel(oid) {
    var out = null; outline().domains.forEach(function (d) { d.items.forEach(function (i) { if (i.id === oid) out = i.label; }); }); return out || oid;
  }

  /* Stats per domain and per outline item from a profile */
  function stats(p) {
    p = p || P(); var B = bank(); var byQ = {}; B.forEach(function (q) { byQ[q.id] = q; });
    var dom = {}, item = {}, tot = { n: 0, c: 0, seen: 0, mastered: 0 };
    Object.keys((p && p.q) || {}).forEach(function (id) {
      var r = p.q[id], q = byQ[id]; if (!q) return;
      tot.seen++; tot.n += r.n; tot.c += r.c; if (SRS.mastered(r)) tot.mastered++;
      var d = dom[q.domain] || (dom[q.domain] = { n: 0, c: 0, seen: 0 }); d.n += r.n; d.c += r.c; d.seen++;
      var it = item[q.outline] || (item[q.outline] = { n: 0, c: 0, seen: 0 }); it.n += r.n; it.c += r.c; it.seen++;
    });
    return { dom: dom, item: item, tot: tot, bankSize: B.length };
  }

  /* Readiness: weighted domain accuracy × coverage, 0–100. Unofficial. */
  function readiness(p) {
    var s = stats(p), O = outline(), sum = 0;
    O.domains.forEach(function (d) {
      var x = s.dom[d.id] || { n: 0, c: 0, seen: 0 };
      var total = bank().filter(function (q) { return q.domain === d.id; }).length || 1;
      var acc = x.n ? x.c / x.n : 0;
      var cov = Math.min(1, x.seen / (total * 0.6));
      sum += d.weight * acc * (0.35 + 0.65 * cov);
    });
    return Math.round(sum);
  }

  /* Rough, UNOFFICIAL scaled-score estimate from a raw % (PTCB does not publish a conversion). */
  function scaledEstimate(rawPct) {
    // Anchor: ~70% raw ≈ 1400 (pass), 100% = 1600, 0% = 1000; piecewise-linear.
    var s = rawPct <= 70 ? 1000 + (rawPct / 70) * 400 : 1400 + ((rawPct - 70) / 30) * 200;
    return Math.round(s / 10) * 10;
  }

  /* ---------------- UI: shell ---------------- */
  var ICONS = {
    home: '<path d="M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    learn: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5zM4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/>',
    practice: '<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/>',
    exam: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/>',
    drugs: '<rect x="3" y="8" width="18" height="8" rx="4" transform="rotate(-35 12 12)"/><path d="M9.2 7.9l5.6 8.2" />',
    math: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 11h2M14 11h2M8 15h2M14 15h2M8 19h2M14 19h2"/>',
    progress: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'
  };
  function icon(name, cls) { return '<svg class="' + (cls || "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[name] + "</svg>"; }
  var PAGES = [
    { id: "home", href: "index.html", label: "Home" },
    { id: "learn", href: "learn.html", label: "Learn" },
    { id: "practice", href: "practice.html", label: "Practice" },
    { id: "exam", href: "exam.html", label: "Exam" },
    { id: "drugs", href: "drugs.html", label: "Drugs" },
    { id: "math", href: "math.html", label: "Math" },
    { id: "progress", href: "progress.html", label: "Progress" }
  ];
  var TABS = ["home", "learn", "practice", "drugs", "exam"];

  function shell(active) {
    var p = P();
    var top = h("header", { class: "topbar" }, h("div", { class: "wrap" }, [
      h("a", { class: "brand", href: "index.html", html: '<img src="assets/logo.svg" alt="" width="34" height="34"><span>PTCB <b>Prep</b></span>' }),
      h("nav", { class: "nav", "aria-label": "Main" }, PAGES.map(function (pg) {
        return h("a", { href: pg.href, class: pg.id === active ? "active" : "", text: pg.label });
      })),
      h("button", { class: "profile-chip", id: "profileChip", onclick: profilePicker, "aria-label": "Switch profile" }, [
        h("span", { class: "avatar", text: p ? p.name[0].toUpperCase() : "?" }),
        h("span", { class: "pname", text: p ? p.name : "Who's studying?" })
      ]),
      h("button", { class: "burger", id: "burger", "aria-label": "Open menu", "aria-expanded": "false", "aria-controls": "drawer",
        html: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path class="l1" d="M4 7h16"/><path class="l2" d="M4 12h16"/><path class="l3" d="M4 17h16"/></svg>' })
    ]));
    document.body.insertBefore(top, document.body.firstChild);
    var drawer = h("nav", { class: "drawer", id: "drawer", "aria-label": "Menu", "aria-hidden": "true" }, PAGES.map(function (pg) {
      return h("a", { href: pg.href, class: pg.id === active ? "active" : "", html: icon(pg.id) + "<span>" + pg.label + "</span>" });
    }).concat([h("button", { class: "drawer-profile", onclick: function () { toggleMenu(false); profilePicker(); }, text: "Switch profile" })]));
    var scrim = h("div", { class: "scrim", "aria-hidden": "true" });
    document.body.appendChild(scrim); document.body.appendChild(drawer);
    function toggleMenu(open) {
      document.body.classList.toggle("menu-open", open);
      var b = document.getElementById("burger"); b.setAttribute("aria-expanded", open ? "true" : "false"); b.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      drawer.setAttribute("aria-hidden", open ? "false" : "true");
      if (open) { var f = drawer.querySelector("a"); if (f) f.focus(); }
    }
    document.getElementById("burger").addEventListener("click", function () { toggleMenu(!document.body.classList.contains("menu-open")); });
    scrim.addEventListener("click", function () { toggleMenu(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && document.body.classList.contains("menu-open")) toggleMenu(false); });
    var tabs = h("nav", { class: "tabbar", "aria-label": "Tabs" }, TABS.map(function (id) {
      var pg = PAGES.filter(function (x) { return x.id === id; })[0];
      return h("a", { href: pg.href, class: id === active ? "active" : "", html: icon(id) + "<span>" + pg.label + "</span>" });
    }));
    document.body.appendChild(tabs);
    var foot = h("footer", { class: "foot" }, h("div", { class: "wrap row between" }, [
      h("span", { html: "PTCB Prep · aligned to the PTCE Content Outline v1.4 (effective Jan 6, 2026). Original study material — not affiliated with or endorsed by PTCB." }),
      h("span", { html: '<a href="math.html">Math</a> · <a href="progress.html">Progress</a> · <a href="learn.html">Guides</a>' })
    ]));
    document.body.appendChild(foot);
    if (!p) profilePicker(true);
    if ("serviceWorker" in navigator && location.protocol.indexOf("http") === 0) {
      navigator.serviceWorker.register("sw.js").catch(function () {});
    }
  }

  function modal(content, opts) {
    opts = opts || {};
    var bg = h("div", { class: "modal-bg", role: "dialog", "aria-modal": "true" });
    var box = h("div", { class: "card pad-lg modal" }, content);
    bg.appendChild(box);
    function close() { bg.remove(); document.removeEventListener("keydown", onKey); }
    function onKey(e) { if (e.key === "Escape" && !opts.locked) close(); }
    if (!opts.locked) bg.addEventListener("click", function (e) { if (e.target === bg) close(); });
    document.addEventListener("keydown", onKey);
    document.body.appendChild(bg);
    var f = box.querySelector("input,button"); if (f) setTimeout(function () { f.focus(); }, 30);
    return { close: close, el: box };
  }
  function toast(msg) {
    var t = h("div", { class: "toast", role: "status", text: msg }); document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 2400);
  }

  function profilePicker(forced) {
    var list = Store.profiles();
    var input = h("input", { class: "input", placeholder: "Your name", maxlength: "24", "aria-label": "Name" });
    var m;
    function add() { var v = input.value.trim(); if (!v) { input.focus(); return; } Store.addProfile(v); location.reload(); }
    input.addEventListener("keydown", function (e) { if (e.key === "Enter") add(); });
    var kids = [
      h("img", { src: "assets/logo.svg", alt: "", width: "54", height: "54", style: "margin-bottom:14px" }),
      h("h2", { text: "Who's studying?" }),
      h("p", { class: "muted small", text: "Each person gets their own progress, saved on this device." })
    ];
    if (list.length) kids.push(h("div", { class: "stack mb" }, list.map(function (pr) {
      return h("div", { class: "row" }, [
        h("button", { class: "btn block" + (pr.id === state.current ? " primary" : ""), style: "flex:1;justify-content:flex-start",
          onclick: function () { Store.use(pr.id); location.reload(); } }, [h("span", { class: "avatar", text: pr.name[0].toUpperCase() }), pr.name]),
        h("button", { class: "btn sm ghost", title: "Delete profile", "aria-label": "Delete " + pr.name, onclick: function () {
          if (confirm("Delete " + pr.name + "'s progress on this device? This can't be undone (export a backup first from Progress).")) { Store.remove(pr.id); location.reload(); }
        }, text: "✕" })
      ]);
    })));
    kids.push(h("label", { class: "field", text: list.length ? "Add someone" : "Your name" }));
    kids.push(h("div", { class: "row" }, [h("div", { style: "flex:1" }, input), h("button", { class: "btn primary", onclick: add, text: "Start" })]));
    m = modal(kids, { locked: forced === true && !list.length });
  }

  /* ---------------- question renderer (shared by Practice + Exam + Math) ----------------
     opts: { tutor: bool, onAnswer(choiceIdx, correct), selected: idx|null, reveal: bool } */
  function renderQuestion(pq, mount, opts) {
    opts = opts || {};
    mount.innerHTML = "";
    var meta = h("div", { class: "row mb" }, [
      h("span", { class: "chip red", text: (domainOf(pq.domain) || {}).name || pq.domain }),
      pq.outline ? h("span", { class: "chip", text: pq.outline + " · " + itemLabel(pq.outline) }) : null,
      pq.difficulty === 3 ? h("span", { class: "chip gold", text: "Hard" }) : null
    ]);
    mount.appendChild(meta);
    mount.appendChild(h("div", { class: "q-stem", text: pq.stem }));
    if (pq.rx) mount.appendChild(h("div", { class: "rx", text: pq.rx }));
    var opts$ = h("div", { class: "opts", role: "radiogroup" });
    var btns = pq.options.map(function (o, i) {
      var b = h("button", { class: "opt", role: "radio", "aria-checked": "false" }, [h("span", { class: "key", text: LETTERS[i] }), h("span", { text: o })]);
      b.addEventListener("click", function () { choose(i); });
      opts$.appendChild(b); return b;
    });
    mount.appendChild(opts$);
    var exp = h("div");
    mount.appendChild(exp);
    var locked = false;
    function paintSel(i) { btns.forEach(function (b, j) { b.classList.toggle("sel", j === i); b.setAttribute("aria-checked", j === i ? "true" : "false"); }); }
    function reveal(i) {
      locked = true;
      btns.forEach(function (b, j) { b.disabled = true; b.classList.remove("sel"); if (j === pq.answer) b.classList.add("right"); else if (j === i) b.classList.add("wrong"); });
      var ok = i === pq.answer;
      var why = [];
      pq.options.forEach(function (o, j) { if (j !== pq.answer && pq.why[j]) why.push(h("li", {}, [h("b", { text: LETTERS[j] + ". " }), pq.why[j]])); });
      exp.innerHTML = "";
      exp.appendChild(h("div", { class: "explain" }, [
        h("h4", { html: ok ? '<span style="color:var(--ok)">✓ Correct</span>' : (i == null ? '<span style="color:var(--gold)">Answer</span>' : '<span style="color:var(--bad)">✗ Not quite</span>') + ' — ' + LETTERS[pq.answer] + ". " + esc(pq.options[pq.answer]) }),
        h("div", { text: pq.rationale }),
        why.length ? h("ul", {}, why) : null,
        pq.source ? h("div", { class: "src", html: "Source: " + (pq.source.url ? '<a target="_blank" rel="noopener" href="' + esc(pq.source.url) + '">' + esc(pq.source.name) + "</a>" : esc(pq.source.name)) }) : null
      ]));
    }
    function choose(i) {
      if (locked) return;
      if (opts.tutor) { reveal(i); opts.onAnswer && opts.onAnswer(i, i === pq.answer); }
      else { paintSel(i); opts.onAnswer && opts.onAnswer(i, i === pq.answer); }
    }
    if (opts.selected != null) paintSel(opts.selected);
    if (opts.reveal) reveal(opts.selected);
    /* keyboard: 1-4 / a-d */
    mount._key = function (e) {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
      var k = e.key.toLowerCase(); var i = "1234".indexOf(k); if (i < 0) i = "abcd".indexOf(k);
      if (i >= 0 && i < pq.options.length) { e.preventDefault(); choose(i); }
    };
    return { reveal: reveal, choose: choose };
  }

  function countdown(p) {
    p = p || P(); if (!p || !p.testDate) return null;
    var t = new Date(p.testDate + "T00:00:00").getTime();
    return Math.ceil((t - today()) / DAY);
  }
  function streak(p) {
    p = p || P(); if (!p) return 0; var n = 0, t = today();
    if (!p.log[dayKey(t)]) t -= DAY;
    while (p.log[dayKey(t)]) { n++; t -= DAY; }
    return n;
  }

  window.App = {
    h: h, $: $, $$: $$, esc: esc, shuffle: shuffle, pick: pick, pct: pct, today: today, dayKey: dayKey, DAY: DAY,
    Store: Store, SRS: SRS, shell: shell, modal: modal, toast: toast, icon: icon, profilePicker: profilePicker,
    prepQuestion: prepQuestion, renderQuestion: renderQuestion, bank: bank, outline: outline, domainOf: domainOf, itemLabel: itemLabel,
    stats: stats, readiness: readiness, scaledEstimate: scaledEstimate, countdown: countdown, streak: streak, LETTERS: LETTERS
  };
})();
