/* Full PTCE simulation: 90 questions, domain-weighted per the 2026 outline, 1 h 50 min timer,
   flag/review, navigator, resume after reload, detailed report. */
(function () {
  "use strict";
  var A = window.App, h = A.h, O = A.outline(), E = O.exam;
  A.shell("exam");
  var root = A.$("#root");
  var SKEY = "ptcbprep.exam.inprogress";

  function pkey() { return SKEY + ":" + (A.Store.state().current || "anon"); }

  function intro() {
    var p = A.Store.profile(), past = (p && p.exams) || [];
    root.innerHTML = "";
    root.appendChild(h("div", { class: "eyebrow", text: "Full-length simulation" }));
    root.appendChild(h("h1", { text: "PTCE Practice Exam" }));
    var spec = h("div", { class: "grid g4 mb anim" }, [
      stat(E.items, "questions"), stat("1:50", "hours:minutes"), stat("4", "domains, weighted"), stat("~73 s", "per question")
    ]);
    root.appendChild(spec);
    root.appendChild(h("div", { class: "card pad-lg mb" }, [
      h("h3", { text: "How this works" }),
      h("ul", { class: "muted", style: "padding-left:18px;margin:0 0 14px" }, [
        h("li", { text: "Questions are drawn to match the 2026 domain weights: Medications 35%, Federal 18.75%, Patient Safety 23.75%, Order Entry 22.5%." }),
        h("li", { text: "On the real exam 10 of the 90 items are unscored pilot questions you can't identify — so treat every question as if it counts." }),
        h("li", { text: "No answers are shown until you submit. Flag questions to revisit. Your progress is saved if the page closes." }),
        h("li", { text: "Your report shows results by domain and outline item, plus a rough scaled-score estimate. PTCB doesn't publish its conversion, so the estimate is unofficial." })
      ]),
      h("div", { class: "row" }, [
        h("button", { class: "btn primary", text: "Start full exam (90)", onclick: function () { start(90, 110); } }),
        h("button", { class: "btn", text: "Half exam (45 · 55 min)", onclick: function () { start(45, 55); } })
      ])
    ]));
    if (past.length) {
      root.appendChild(h("h2", { text: "Past exams" }));
      var tb = h("tbody");
      past.slice().reverse().forEach(function (x) {
        tb.appendChild(h("tr", {}, [h("td", { text: new Date(x.at).toLocaleDateString() }), h("td", { text: x.c + "/" + x.n }), h("td", { text: A.pct(x.c, x.n) + "%" }),
          h("td", { text: x.n >= 90 ? "≈ " + A.scaledEstimate(A.pct(x.c, x.n)) : "—" }), h("td", { text: Math.round(x.secs / 60) + " min" })]));
      });
      root.appendChild(h("div", { class: "card tablewrap" }, h("table", { class: "t" }, [h("thead", {}, h("tr", {}, ["Date", "Score", "%", "Est. scaled*", "Time"].map(function (t) { return h("th", { text: t }); }))), tb])));
      root.appendChild(h("p", { class: "tiny faint mt", text: "* Unofficial estimate. 1400 is the passing scaled score on a 1000–1600 scale." }));
    }
    var saved = load();
    if (saved) {
      root.insertBefore(h("div", { class: "callout gold mb" }, [
        h("b", { text: "You have an exam in progress. " }),
        saved.ans.filter(function (a) { return a != null; }).length + " of " + saved.ids.length + " answered, " + fmtTime(saved.left) + " left. ",
        h("button", { class: "btn sm primary", style: "margin-left:8px", text: "Resume", onclick: function () { resume(saved); } }),
        h("button", { class: "btn sm ghost", text: "Discard", onclick: function () { localStorage.removeItem(pkey()); intro(); } })
      ]), spec);
    }
  }
  function stat(n, l) { return h("div", { class: "card stat" }, [h("div", { class: "num", text: String(n) }), h("div", { class: "lbl", text: l })]); }
  function fmtTime(s) { s = Math.max(0, Math.round(s)); var m = Math.floor(s / 60), x = s % 60; return (m >= 60 ? Math.floor(m / 60) + ":" + String(m % 60).padStart(2, "0") : m) + ":" + String(x).padStart(2, "0"); }

  /* Draw questions: weighted by domain, spread across outline items, prefer unseen/missed, include generated calcs in Order Entry */
  function drawExam(n) {
    var p = A.Store.profile() || { q: {} }, B = A.bank(), out = [];
    O.domains.forEach(function (d) {
      var k = Math.round(n * d.weight / 100);
      var dq = B.filter(function (q) { return q.domain === d.id; });
      var nGen = d.id === "order" ? Math.round(k * 0.35) : d.id === "meds" ? Math.round(k * 0.08) : 0;
      var keys = Object.keys(window.MATHGEN).filter(function (g) { return window.MATHGEN[g].outline[0] === String(d.n); });
      if (!keys.length) nGen = 0;
      // rank: unseen first, then missed, then the rest — shuffled within ranks
      function rank(q) { var r = p.q[q.id]; return !r ? 0 : r.c < r.n ? 1 : 2; }
      var pool = A.shuffle(dq).sort(function (a, b) { return rank(a) - rank(b); });
      // round-robin over outline items for coverage
      var byItem = {}; pool.forEach(function (q) { (byItem[q.outline] = byItem[q.outline] || []).push(q); });
      var itemsList = A.shuffle(Object.keys(byItem)), picked = [];
      while (picked.length < k - nGen && itemsList.some(function (i) { return byItem[i].length; })) {
        itemsList.forEach(function (i) { if (picked.length < k - nGen && byItem[i].length) picked.push(byItem[i].shift()); });
      }
      for (var g = 0; g < nGen; g++) { var mq = window.mathQuestion(keys); picked.push(mq); }
      out = out.concat(picked);
    });
    while (out.length > n) out.pop();
    return A.shuffle(out);
  }

  function start(n, mins) {
    var qs = drawExam(n);
    var state = { at: Date.now(), n: n, mins: mins, left: mins * 60, ids: [], gen: {}, ans: new Array(qs.length).fill(null), flag: new Array(qs.length).fill(false), i: 0, order: [] };
    qs.forEach(function (q, k) {
      var pq = A.prepQuestion(q);
      state.ids.push(q.id);
      state.order.push(pq.options.map(function (o) { return q.options.indexOf(o); }));
      if (q.generated) state.gen[q.id] = q;
    });
    save(state); resume(state);
  }
  function save(s) { try { localStorage.setItem(pkey(), JSON.stringify(s)); } catch (e) {} }
  function load() { try { return JSON.parse(localStorage.getItem(pkey())); } catch (e) { return null; } }

  function rebuild(state) {
    var byId = {}; A.bank().forEach(function (q) { byId[q.id] = q; });
    return state.ids.map(function (id, k) {
      var q = byId[id] || state.gen[id]; if (!q) return null;
      var ord = state.order[k];
      return { src: q, id: q.id, domain: q.domain, outline: q.outline, stem: q.stem, rx: q.rx, difficulty: q.difficulty,
        options: ord.map(function (i) { return q.options[i]; }), why: ord.map(function (i) { return q.whyWrong ? q.whyWrong[i] : ""; }),
        answer: ord.indexOf(q.answer), rationale: q.rationale, source: q.source };
    }).filter(Boolean);
  }

  function resume(state) {
    var qs = rebuild(state);
    if (qs.length !== state.ids.length) { A.toast("Some questions changed since this exam started; starting fresh."); localStorage.removeItem(pkey()); intro(); return; }
    root.innerHTML = "";
    var head = h("div", { class: "row between mb" });
    var timer = h("span", { class: "timer", "aria-live": "off" });
    var counter = h("span", { class: "chip" });
    var flagBtn = h("button", { class: "btn sm", text: "⚑ Flag" });
    var navBtn = h("button", { class: "btn sm", text: "Navigator" });
    head.appendChild(h("div", { class: "row" }, [counter, flagBtn])); head.appendChild(h("div", { class: "row" }, [navBtn, timer]));
    var box = h("div", { class: "card pad-lg" });
    var prev = h("button", { class: "btn", text: "← Prev" }), next = h("button", { class: "btn primary", text: "Next →" });
    var submit = h("button", { class: "btn", style: "margin-left:auto", text: "Review & submit" });
    var nav = h("div", { class: "navgrid card mt hide" });
    root.appendChild(head); root.appendChild(box); root.appendChild(h("div", { class: "row mt" }, [prev, next, submit])); root.appendChild(nav);

    function show() {
      var i = state.i, q = qs[i];
      counter.textContent = "Q " + (i + 1) + " / " + qs.length;
      flagBtn.textContent = state.flag[i] ? "⚑ Flagged" : "⚑ Flag";
      flagBtn.classList.toggle("primary", state.flag[i]);
      A.renderQuestion(q, box, { tutor: false, selected: state.ans[i], onAnswer: function (c) { state.ans[i] = c; save(state); drawNav(); } });
      // hide domain chips during the exam (real exam doesn't label domains)
      var meta = box.firstChild; if (meta) meta.innerHTML = "";
      prev.disabled = i === 0; next.textContent = i + 1 < qs.length ? "Next →" : "Review →";
      drawNav();
    }
    function drawNav() {
      nav.innerHTML = "";
      qs.forEach(function (_, k) {
        var b = h("button", { class: (state.ans[k] != null ? "ans " : "") + (state.flag[k] ? "flag " : "") + (k === state.i ? "cur" : ""), text: String(k + 1), "aria-label": "Question " + (k + 1) });
        b.onclick = function () { state.i = k; save(state); show(); };
        nav.appendChild(b);
      });
    }
    prev.onclick = function () { if (state.i > 0) { state.i--; save(state); show(); } };
    next.onclick = function () { if (state.i + 1 < qs.length) { state.i++; save(state); show(); window.scrollTo({ top: 0 }); } else review(); };
    flagBtn.onclick = function () { state.flag[state.i] = !state.flag[state.i]; save(state); show(); };
    navBtn.onclick = function () { nav.classList.toggle("hide"); };
    submit.onclick = review;
    document.onkeydown = function (e) {
      if (e.key === "ArrowRight") next.click(); else if (e.key === "ArrowLeft") prev.click();
      else if (e.key.toLowerCase() === "f") flagBtn.click(); else if (box._key) box._key(e);
    };

    var last = Date.now();
    var tick = setInterval(function () {
      var now = Date.now(); state.left -= (now - last) / 1000; last = now;
      timer.textContent = "⏱ " + fmtTime(state.left);
      timer.classList.toggle("low", state.left < 600);
      if (Math.round(state.left) % 10 === 0) save(state);
      if (state.left <= 0) { clearInterval(tick); A.toast("Time's up — submitting"); grade(); }
    }, 500);
    timer.textContent = "⏱ " + fmtTime(state.left);

    function review() {
      var un = state.ans.filter(function (a) { return a == null; }).length, fl = state.flag.filter(Boolean).length;
      var m = A.modal([
        h("h2", { text: "Submit exam?" }),
        h("p", { class: "muted", text: (qs.length - un) + " answered · " + un + " unanswered · " + fl + " flagged · " + fmtTime(state.left) + " left" }),
        un ? h("p", { class: "callout gold", text: "Unanswered questions count as wrong — on the real PTCE there's no penalty for guessing." }) : null,
        h("div", { class: "navgrid mb" }, qs.map(function (_, k) {
          var b = h("button", { class: (state.ans[k] != null ? "ans " : "") + (state.flag[k] ? "flag" : ""), text: String(k + 1) });
          b.onclick = function () { m.close(); state.i = k; show(); }; return b;
        })),
        h("div", { class: "row" }, [h("button", { class: "btn", text: "Keep working", onclick: function () { m.close(); } }), h("button", { class: "btn primary", style: "margin-left:auto", text: "Submit", onclick: function () { m.close(); grade(); } })])
      ]);
    }

    function grade() {
      clearInterval(tick); document.onkeydown = null;
      var secs = state.mins * 60 - Math.max(0, state.left), c = 0, byDom = {}, byItem = {};
      qs.forEach(function (q, k) {
        var ok = state.ans[k] === q.answer; if (ok) c++;
        var d = byDom[q.domain] || (byDom[q.domain] = [0, 0]); d[0]++; if (ok) d[1]++;
        var it = byItem[q.outline] || (byItem[q.outline] = [0, 0]); it[0]++; if (ok) it[1]++;
        if (state.ans[k] != null) A.Store.answer(q.src.generated ? { id: "gen:" + (q.src.gen || "x"), domain: q.domain } : q.src, ok, "exam");
      });
      A.Store.addExam({ at: state.at, n: qs.length, c: c, secs: Math.round(secs), dom: byDom, item: byItem });
      localStorage.removeItem(pkey());
      report(qs, state, c, byDom, byItem, secs);
    }
    show();
  }

  function report(qs, state, c, byDom, byItem, secs) {
    root.innerHTML = "";
    var pc = A.pct(c, qs.length), est = A.scaledEstimate(pc);
    root.appendChild(h("div", { class: "card pad-lg hero mb center" }, [
      h("div", { class: "eyebrow", text: "Exam report" }),
      h("h1", { text: c + " / " + qs.length + "  ·  " + pc + "%" }),
      qs.length >= 90 ? h("p", { class: "muted", html: "Rough scaled estimate: <b style='color:var(--cream)'>" + est + "</b> (pass = 1400). " + (est >= 1400 ? "On track — keep pushing your weak items." : "Below passing — focus on the weakest domains below.") + "<br><span class='tiny faint'>Unofficial. PTCB doesn't publish how raw scores convert.</span>" }) : null,
      h("p", { class: "small faint", text: "Time used: " + Math.round(secs / 60) + " of " + state.mins + " min" })
    ]));
    var g = h("div", { class: "grid g2 mb" });
    O.domains.forEach(function (d) {
      var x = byDom[d.id] || [0, 0], p = A.pct(x[1], x[0]);
      g.appendChild(h("div", { class: "card" }, [
        h("div", { class: "row between" }, [h("h3", { style: "margin:0", text: d.n + ". " + d.name }), h("b", { text: p + "%" })]),
        h("div", { class: "bar mt" + (p >= 75 ? " ok" : "") }, h("i", { style: "width:" + p + "%" })),
        h("div", { class: "small muted mt" }, d.items.filter(function (i) { return byItem[i.id]; }).map(function (i) {
          var y = byItem[i.id]; return h("div", { class: "row between" }, [h("a", { href: "practice.html?item=" + i.id, text: i.id + " " + i.label }), h("span", { text: y[1] + "/" + y[0] })]);
        }))
      ]));
    });
    root.appendChild(g);
    root.appendChild(h("div", { class: "row mb" }, [
      h("a", { class: "btn primary", href: "practice.html?set=weak&go=1", text: "Practice my weak spots" }),
      h("button", { class: "btn", text: "Back to exam home", onclick: intro })
    ]));
    root.appendChild(h("h2", { text: "Answer review" }));
    var filt = h("div", { class: "seg mb" }, [h("button", { class: "on", text: "Missed" }), h("button", { text: "Flagged" }), h("button", { text: "All" })]);
    root.appendChild(filt);
    var list = h("div"); root.appendChild(list);
    function draw(which) {
      list.innerHTML = "";
      qs.forEach(function (q, k) {
        var ok = state.ans[k] === q.answer;
        if (which === 0 && ok) return; if (which === 1 && !state.flag[k]) return;
        var d = h("details", { class: "acc" }, [h("summary", {}, [h("span", { class: "chip " + (ok ? "ok" : "bad"), text: ok ? "✓" : state.ans[k] == null ? "—" : "✗" }), h("span", { class: "small", text: (k + 1) + ". " + q.stem.slice(0, 100) + (q.stem.length > 100 ? "…" : "") })])]);
        var body = h("div", { class: "body" }); d.appendChild(body);
        d.addEventListener("toggle", function () { if (d.open && !body.firstChild) A.renderQuestion(q, body, { selected: state.ans[k], reveal: true }); });
        list.appendChild(d);
      });
      if (!list.firstChild) list.appendChild(h("p", { class: "muted", text: "Nothing here." }));
    }
    A.$$("button", filt).forEach(function (b, j) { b.onclick = function () { A.$$("button", filt).forEach(function (x) { x.classList.remove("on"); }); b.classList.add("on"); draw(j); }; });
    draw(0);
    window.scrollTo({ top: 0 });
  }

  intro();
})();
