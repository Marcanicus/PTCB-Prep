/* Top-240 drugs: Pill Rush game, flashcards (SRS), quiz, type-it, match game, browse. */
(function () {
  "use strict";
  var A = window.App, h = A.h, D = window.DRUGS;
  A.shell("drugs");
  var view = A.$("#view"), dirSel = A.$("#dir"), deckSel = A.$("#deck"), info = A.$("#deckInfo");
  var mode = "cards";

  function key(d, dir) { return "d" + d.n + ":" + dir; }
  function rec(d, dir) { var p = A.Store.profile(); return p && p.cards[key(d, dir)]; }
  function dirFor() { var v = dirSel.value; return v === "mix" ? A.pick(["b2g", "g2b", "g2c"]) : v; }
  function firstBrand(d) { return d.brand.split("/")[0].trim(); }

  function deck() {
    var v = deckSel.value, dir = dirSel.value === "mix" ? "b2g" : dirSel.value;
    var list = D.slice();
    if (v === "ctrl") list = list.filter(function (d) { return d.sched; });
    else if (/^r\d$/.test(v)) { var i = +v[1] - 1; list = list.slice(i * 60, i * 60 + 60); }
    else if (v === "due") {
      var due = list.filter(function (d) { var r = rec(d, dir); return r && A.SRS.isDue(r); });
      var fresh = list.filter(function (d) { return !rec(d, dir); }).slice(0, 20);
      list = due.concat(fresh);
    } else if (v === "weak") {
      list = list.filter(function (d) { var r = rec(d, dir); return r && (r.c / r.n < 0.75 || r.box <= 1); });
    }
    return list;
  }
  function updateInfo() {
    var dir = dirSel.value === "mix" ? "b2g" : dirSel.value, p = A.Store.profile();
    var seen = 0, mastered = 0, due = 0;
    D.forEach(function (d) { var r = rec(d, dir); if (r) { seen++; if (A.SRS.mastered(r)) mastered++; if (A.SRS.isDue(r)) due++; } });
    info.innerHTML = "";
    [["Seen", seen + "/240"], ["Mastered", mastered], ["Due now", due], ["This deck", deck().length]].forEach(function (x) {
      info.appendChild(h("span", { class: "chip" }, [x[0] + ": ", h("b", { text: String(x[1]), style: "color:var(--cream)" })]));
    });
  }

  function prompt(d, dir) {
    if (dir === "b2g") return { q: firstBrand(d), qLbl: "Brand", a: d.generic, aLbl: "Generic" };
    if (dir === "g2b") return { q: d.generic, qLbl: "Generic", a: d.brand, aLbl: "Brand" };
    return { q: d.generic, qLbl: "Generic", a: d.cls, aLbl: "Class" };
  }
  function details(d) {
    return h("div", { class: "small", style: "margin-top:12px;line-height:1.7" }, [
      h("div", {}, [h("span", { class: "faint", text: "Brand: " }), d.brand]),
      h("div", {}, [h("span", { class: "faint", text: "Generic: " }), d.generic]),
      h("div", {}, [h("span", { class: "faint", text: "Class: " }), d.cls]),
      h("div", {}, [h("span", { class: "faint", text: "Professor's category: " }), d.prof]),
      d.ind ? h("div", { class: "clin" }, [
        h("div", { class: "clin-row" }, [h("span", { class: "clin-lbl use", text: "Used for" }), h("span", { text: d.ind })]),
        h("div", { class: "clin-row" }, [h("span", { class: "clin-lbl ae", text: "Side effects" }), h("span", { text: d.ae })]),
        h("div", { class: "clin-row" }, [h("span", { class: "clin-lbl bad", text: /^Boxed/.test(d.aeSerious) ? "⚠ Serious" : "Watch for" }), h("span", { text: d.aeSerious })])
      ]) : null,
      d.sched ? h("div", {}, h("span", { class: "chip red", text: "DEA " + d.sched })) : null,
      d.lasa ? h("div", { class: "muted" }, "⚠ Look-alike/sound-alike: " + d.lasa.map(function (n) { var x = D[n - 1]; return x.generic + " (" + firstBrand(x) + ")"; }).join(", ")) : null,
      d.note ? h("div", { class: "callout gold", style: "text-align:left;margin-top:10px" }, d.note) : null
    ]);
  }
  function empty(msg) {
    view.innerHTML = "";
    view.appendChild(h("div", { class: "card center pad-lg" }, [h("h3", { text: msg }), h("p", { class: "muted", text: "Try the \"All 240\" deck or pick a number range." }),
      h("button", { class: "btn primary", text: "Study all 240", onclick: function () { deckSel.value = "all"; render(); } })]));
  }

  /* ---------- Flashcards ---------- */
  function cards() {
    var list = A.shuffle(deck()); if (!list.length) return empty("Nothing due right now — nice.");
    var i = 0, flipped = false, d, dir, pr;
    view.innerHTML = "";
    var counter = h("div", { class: "small muted" });
    var card = h("div", { class: "flip", tabindex: "0", role: "button", "aria-label": "Flip card" });
    var inner = h("div", { class: "inner" }); card.appendChild(inner);
    var front = h("div", { class: "face" }), back = h("div", { class: "face back" });
    inner.appendChild(front); inner.appendChild(back);
    var btns = h("div", { class: "grid", style: "grid-template-columns:1fr 1fr;margin-top:14px" }, [
      h("button", { class: "btn", style: "border-color:rgba(239,91,91,.45)", text: "✗ Missed it", onclick: function () { grade(false); } }),
      h("button", { class: "btn primary", text: "✓ Knew it", onclick: function () { grade(true); } })
    ]);
    view.appendChild(h("div", { class: "row between mb" }, [counter, h("span", { class: "tiny faint", text: "Space = flip · ← missed · → knew it" })]));
    view.appendChild(card); view.appendChild(btns);
    function show() {
      d = list[i]; dir = dirFor(); pr = prompt(d, dir); flipped = false; card.classList.remove("on");
      counter.textContent = "Card " + (i + 1) + " of " + list.length;
      front.innerHTML = ""; back.innerHTML = "";
      front.appendChild(h("div", { class: "eyebrow", text: pr.qLbl })); front.appendChild(h("div", { class: "big", text: pr.q }));
      if (d.sched && dir !== "g2c") front.appendChild(h("span", { class: "chip red", style: "margin-top:10px", text: d.sched }));
      front.appendChild(h("div", { class: "hint", text: "Tap to flip" }));
      back.appendChild(h("div", { class: "eyebrow", text: pr.aLbl })); back.appendChild(h("div", { class: "big", style: "font-size:clamp(1.3rem,5vw,1.9rem)", text: pr.a }));
      back.appendChild(details(d));
      back.style.overflowY = "auto"; back.style.justifyContent = "flex-start"; back.style.paddingTop = "34px";
    }
    function flip() { flipped = !flipped; card.classList.toggle("on", flipped); }
    function grade(ok) {
      A.Store.cardGrade(key(d, dir), ok);
      i++; updateInfo();
      if (i >= list.length) { done(); return; }
      show();
    }
    function done() {
      view.innerHTML = ""; view.appendChild(h("div", { class: "card center pad-lg" }, [h("h2", { text: "Deck complete 🎉" }),
        h("p", { class: "muted", text: "Missed cards come back today; known cards are scheduled further out." }),
        h("button", { class: "btn primary", text: "Go again", onclick: render })]));
    }
    card.addEventListener("click", flip);
    var sx = null;
    card.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
    card.addEventListener("touchend", function (e) { if (sx == null || !flipped) return; var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 70) grade(dx > 0); sx = null; });
    keyHandler = function (e) {
      if (e.key === " " || e.key === "Enter") { e.preventDefault(); flip(); }
      else if (e.key === "ArrowRight") grade(true); else if (e.key === "ArrowLeft") grade(false);
    };
    show();
  }

  /* ---------- Multiple-choice quiz ---------- */
  function distractors(d, dir) {
    // Prefer same-class / LASA distractors to make it harder.
    var pool = D.filter(function (x) { return x.n !== d.n && x.generic !== d.generic; });
    var near = pool.filter(function (x) { return (d.lasa || []).indexOf(x.n) >= 0 || x.cls === d.cls || x.generic.slice(-4) === d.generic.slice(-4); });
    var pickFrom = A.shuffle(near).concat(A.shuffle(pool));
    var seen = {}, out = [], ans = prompt(d, dir).a; seen[ans] = 1;
    for (var i = 0; i < pickFrom.length && out.length < 3; i++) { var a = prompt(pickFrom[i], dir).a; if (!seen[a]) { seen[a] = 1; out.push(a); } }
    return out;
  }
  function quiz() {
    var list = A.shuffle(deck()).slice(0, 20); if (!list.length) return empty("Nothing due right now.");
    var i = 0, score = 0;
    view.innerHTML = "";
    var box = h("div", { class: "card pad-lg" }); view.appendChild(box);
    function show() {
      var d = list[i], dir = dirFor(), pr = prompt(d, dir);
      var opts = A.shuffle([pr.a].concat(distractors(d, dir)));
      var ans = opts.indexOf(pr.a);
      box.innerHTML = "";
      box.appendChild(h("div", { class: "row between mb" }, [h("span", { class: "small muted", text: "Question " + (i + 1) + " / " + list.length }), h("span", { class: "chip", text: "Score " + score })]));
      box.appendChild(h("div", { class: "eyebrow", text: pr.qLbl + " → " + pr.aLbl }));
      box.appendChild(h("h2", { text: pr.q }));
      var o = h("div", { class: "opts" }); box.appendChild(o);
      var next = h("button", { class: "btn primary block mt hide", text: i + 1 < list.length ? "Next →" : "See results", onclick: function () { i++; i < list.length ? show() : results(); } });
      var bs = opts.map(function (t, j) {
        var b = h("button", { class: "opt" }, [h("span", { class: "key", text: A.LETTERS[j] }), h("span", { text: t })]);
        b.onclick = function () {
          var ok = j === ans; if (ok) score++;
          bs.forEach(function (x, k) { x.disabled = true; if (k === ans) x.classList.add("right"); else if (k === j) x.classList.add("wrong"); });
          A.Store.cardGrade(key(d, dir), ok);
          box.appendChild(details(d)); next.classList.remove("hide"); box.appendChild(next); next.focus(); updateInfo();
        };
        o.appendChild(b); return b;
      });
      keyHandler = function (e) { var k = "1234".indexOf(e.key); if (k < 0) k = "abcd".indexOf(e.key.toLowerCase()); if (k >= 0 && bs[k] && !bs[k].disabled) bs[k].click(); };
    }
    function results() {
      box.innerHTML = "";
      box.appendChild(h("div", { class: "center" }, [h("div", { class: "eyebrow", text: "Quiz complete" }), h("h1", { text: score + " / " + list.length }),
        h("p", { class: "muted", text: A.pct(score, list.length) + "% — missed drugs are now due for review." }),
        h("button", { class: "btn primary", text: "New quiz", onclick: quiz })]));
    }
    show();
  }

  /* ---------- Type the answer ---------- */
  function norm(s) { return s.toLowerCase().replace(/\(.*?\)/g, "").replace(/[^a-z0-9+]/g, ""); }
  function typeIt() {
    var list = A.shuffle(deck()).slice(0, 20); if (!list.length) return empty("Nothing due right now.");
    var i = 0, score = 0;
    view.innerHTML = ""; var box = h("div", { class: "card pad-lg" }); view.appendChild(box);
    function show() {
      var d = list[i], dir = A.pick(["b2g", "g2b"]); if (dirSel.value === "b2g" || dirSel.value === "g2b") dir = dirSel.value;
      var pr = prompt(d, dir);
      box.innerHTML = "";
      box.appendChild(h("div", { class: "row between mb" }, [h("span", { class: "small muted", text: (i + 1) + " / " + list.length }), h("span", { class: "chip", text: "Score " + score })]));
      box.appendChild(h("div", { class: "eyebrow", text: "Type the " + pr.aLbl.toLowerCase() + " name" }));
      box.appendChild(h("h2", { text: pr.q }));
      var inp = h("input", { class: "input", autocomplete: "off", autocapitalize: "off", spellcheck: "false", placeholder: pr.aLbl + " name…" });
      var fb = h("div");
      var go = h("button", { class: "btn primary", text: "Check" });
      box.appendChild(h("div", { class: "row" }, [h("div", { style: "flex:1;min-width:200px" }, inp), go])); box.appendChild(fb);
      var answered = false;
      function check() {
        if (answered) { i++; i < list.length ? show() : res(); return; }
        var accepted = pr.a.split("/").map(norm), v = norm(inp.value);
        var ok = v && accepted.some(function (a) { return a === v || (v.length > 4 && a.indexOf(v) === 0 && v.length >= a.length - 1); });
        answered = true; if (ok) score++;
        A.Store.cardGrade(key(d, dir), !!ok);
        fb.innerHTML = "";
        fb.appendChild(h("div", { class: "explain" }, [h("h4", { html: ok ? '<span style="color:var(--ok)">✓ Correct</span>' : '<span style="color:var(--bad)">✗ Answer: ' + A.esc(pr.a) + "</span>" }), details(d)]));
        go.textContent = i + 1 < list.length ? "Next →" : "Results"; go.focus(); updateInfo();
      }
      go.onclick = check; inp.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); check(); } });
      setTimeout(function () { inp.focus(); }, 20);
    }
    function res() { box.innerHTML = ""; box.appendChild(h("div", { class: "center" }, [h("h1", { text: score + " / " + list.length }), h("p", { class: "muted", text: "Spelling counts on the job — keep drilling the ones you missed." }), h("button", { class: "btn primary", text: "Again", onclick: typeIt })])); }
    keyHandler = null; show();
  }

  /* ---------- Match game ---------- */
  function match() {
    var list = A.shuffle(deck().length >= 6 ? deck() : D).slice(0, 6);
    var dir = dirSel.value === "g2c" ? "g2c" : "b2g";
    var left = A.shuffle(list), right = A.shuffle(list), selL = null, matched = 0, misses = 0, t0 = Date.now();
    view.innerHTML = "";
    var box = h("div", { class: "card pad-lg" }); view.appendChild(box);
    box.appendChild(h("div", { class: "row between mb" }, [h("h3", { style: "margin:0", text: "Match " + (dir === "g2c" ? "generic ↔ class" : "brand ↔ generic") }), h("span", { class: "small muted", text: "Tap one on the left, then its match." })]));
    var grid = h("div", { class: "grid", style: "grid-template-columns:1fr 1fr" }); box.appendChild(grid);
    var colL = h("div", { class: "stack" }), colR = h("div", { class: "stack" }); grid.appendChild(colL); grid.appendChild(colR);
    var Lb = left.map(function (d) { var b = h("button", { class: "opt", style: "min-height:52px", text: prompt(d, dir).q }); b.onclick = function () { Lb.forEach(function (x) { x.classList.remove("sel"); }); b.classList.add("sel"); selL = d; }; colL.appendChild(b); b._d = d; return b; });
    right.forEach(function (d) {
      var b = h("button", { class: "opt", style: "min-height:52px", text: prompt(d, dir).a });
      b.onclick = function () {
        if (!selL) return;
        var lb = Lb.filter(function (x) { return x._d === selL; })[0];
        if (selL === d) {
          b.classList.add("right"); lb.classList.remove("sel"); lb.classList.add("right"); b.disabled = lb.disabled = true; matched++; A.Store.cardGrade(key(d, dir), true);
          if (matched === list.length) {
            var s = Math.round((Date.now() - t0) / 1000);
            box.appendChild(h("div", { class: "center mt" }, [h("h2", { text: "Matched in " + s + "s · " + misses + " miss" + (misses === 1 ? "" : "es") }), h("button", { class: "btn primary", text: "New round", onclick: match })]));
          }
        } else {
          misses++; A.Store.cardGrade(key(selL, dir), false); b.classList.add("wrong"); setTimeout(function () { b.classList.remove("wrong"); }, 500);
        }
        selL = null; updateInfo();
      };
      colR.appendChild(b);
    });
    keyHandler = null;
  }

  /* ---------- Pill Rush: timed arcade game + 240-square conquest board ----------
     Each drug has 3 stars: brand→generic, generic→brand, generic→class. A star is earned by a
     correct answer and lost by a wrong one; a drug with all 3 is "captured". Questions favor
     missing stars, and a drug you miss comes back a few questions later in the same round. */
  var DIRS = ["b2g", "g2b", "g2c"], DIRNAME = { b2g: "Brand → Generic", g2b: "Generic → Brand", g2c: "Generic → Class" };
  var memGame = { stars: {}, best: 0 };
  function G() {
    var p = A.Store.profile(); if (!p) return memGame;
    if (!p.game) p.game = { stars: {}, best: 0 };
    return p.game;
  }
  function stars(d) { return G().stars[d.n] || [0, 0, 0]; }
  function starCount(d) { return stars(d).reduce(function (a, b) { return a + b; }, 0); }
  function captured() { return D.filter(function (d) { return starCount(d) === 3; }).length; }
  function setStar(d, dir, ok) {
    var g = G(), s = (g.stars[d.n] || [0, 0, 0]).slice(), i = DIRS.indexOf(dir), before = s[i];
    s[i] = ok ? 1 : 0; g.stars[d.n] = s;
    return ok && !before; // newly earned
  }

  function board(highlight) {
    var wrap = h("div", { class: "rush-board", role: "img", "aria-label": captured() + " of 240 drugs captured" });
    D.forEach(function (d) {
      var c = starCount(d);
      var cell = h("button", { class: "rcell s" + c + (highlight && highlight[d.n] ? " new" : ""), title: "#" + d.n + " " + d.generic + " (" + firstBrand(d) + ") · " + c + "/3 stars" });
      cell.onclick = function () {
        var s = stars(d);
        A.modal([h("div", { class: "eyebrow", text: "#" + d.n + " · " + c + "/3 stars" }), h("h2", { text: d.generic }),
          h("div", { class: "row small" }, DIRS.map(function (k, i) { return h("span", { class: "chip " + (s[i] ? "gold" : ""), text: (s[i] ? "★ " : "☆ ") + DIRNAME[k] }); })),
          details(d)]);
      };
      wrap.appendChild(cell);
    });
    return wrap;
  }
  function boardLegend() {
    return h("div", { class: "row tiny muted", style: "gap:14px;margin-top:10px" }, [0, 1, 2, 3].map(function (n) {
      return h("span", { class: "row", style: "gap:6px" }, [h("span", { class: "rcell s" + n, style: "width:12px;height:12px;display:inline-block" }), n === 3 ? "Captured" : n + " ★"]);
    }));
  }

  function rush() {
    keyHandler = null; view.innerHTML = "";
    var g = G(), cap = captured(), totalStars = D.reduce(function (a, d) { return a + starCount(d); }, 0);
    var box = h("div", { class: "card pad-lg" }); view.appendChild(box);
    box.appendChild(h("div", { class: "row between" }, [
      h("div", {}, [h("div", { class: "eyebrow", text: "Game" }), h("h2", { style: "margin:4px 0", text: "Pill Rush" }),
        h("p", { class: "muted small", style: "margin:0;max-width:560px", text: "60 seconds on the clock. Right answers add time and build a combo; wrong answers cost time, show you the answer and come back later in the round. Every right answer earns a star. Get all 3 stars on a drug to capture it, and fill the board to capture all 240." })]),
      h("div", { class: "center" }, [h("div", { class: "stat" }, [h("div", { class: "num", text: cap + "/240" }), h("div", { class: "lbl", text: "captured" })])])
    ]));
    box.appendChild(h("div", { class: "row mt" }, [h("span", { class: "chip gold", text: "★ " + totalStars + " / 720 stars" }), h("span", { class: "chip", text: "Best score " + (g.best || 0) })]));
    box.appendChild(h("div", { class: "mt" }, board()));
    box.appendChild(boardLegend());
    var start = h("button", { class: "btn primary block mt", text: "▶ Start rush", onclick: play });
    box.appendChild(start);
    box.appendChild(h("p", { class: "tiny faint center", style: "margin:8px 0 0", text: "Uses the deck menu above (\"Due\" and \"All 240\" both play the whole list, favoring stars you don't have). Keys 1–4 answer. Tap a square to see that drug." }));
    keyHandler = function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); play(); } };
    setTimeout(function () { start.focus(); }, 20);
  }

  function play() {
    var v = deckSel.value;
    var pool = (v === "due" || v === "all") ? D.slice() : deck();
    if (pool.length < 4) pool = D.slice();
    var fixedDir = dirSel.value === "mix" ? null : dirSel.value;
    var T0 = 60, timeLeft = T0 * 1000, last = performance.now(), running = true, paused = false, raf = null;
    var score = 0, combo = 0, bestCombo = 0, right = 0, asked = 0, earned = {}, newStars = 0, missed = [];
    var comeback = [], recent = [], qStart = 0, cur = null, locked = false;

    function choose() {
      // a missed drug returns after 3 more questions
      for (var i = 0; i < comeback.length; i++) if (asked - comeback[i].at >= 3) return comeback.splice(i, 1)[0].item;
      var cands = [];
      A.shuffle(pool).slice(0, 40).forEach(function (d) {
        if (recent.indexOf(d.n) >= 0) return;
        var s = stars(d);
        (fixedDir ? [fixedDir] : DIRS).forEach(function (dir) {
          var w = s[DIRS.indexOf(dir)] ? 1 : 6;          // missing stars are 6x likelier
          var r = rec(d, dir); if (r && A.SRS.isDue(r)) w += 2;
          cands.push({ d: d, dir: dir, w: w });
        });
      });
      if (!cands.length) { recent = []; return choose(); }
      var tot = cands.reduce(function (a, c) { return a + c.w; }, 0), x = Math.random() * tot;
      for (var j = 0; j < cands.length; j++) { x -= cands[j].w; if (x <= 0) return cands[j]; }
      return cands[cands.length - 1];
    }

    view.innerHTML = "";
    var box = h("div", { class: "card pad-lg rush-play" }); view.appendChild(box);
    var bar = h("div", { class: "rush-time" }, h("i"));
    var tEl = h("span", { class: "timer" }), sEl = h("span", { class: "chip gold" }), cEl = h("span", { class: "chip" });
    box.appendChild(h("div", { class: "row between mb" }, [h("div", { class: "row" }, [sEl, cEl]), tEl]));
    box.appendChild(bar);
    var stage = h("div", { style: "margin-top:16px" }); box.appendChild(stage);
    var quit = h("button", { class: "btn small mt", text: "End round", onclick: function () { end(); } });
    box.appendChild(quit);

    function hud() {
      var s = Math.max(0, timeLeft / 1000);
      tEl.textContent = s.toFixed(1) + "s"; tEl.classList.toggle("low", s < 10);
      bar.firstChild.style.width = Math.min(100, (timeLeft / (T0 * 1000)) * 100) + "%";
      bar.classList.toggle("low", s < 10);
      sEl.textContent = "Score " + score;
      var m = mult(); cEl.textContent = combo ? "Combo " + combo + (m > 1 ? " · ×" + m : "") : "Combo 0";
      cEl.className = "chip" + (m > 1 ? " red" : "");
    }
    function mult() { return Math.min(5, 1 + Math.floor(combo / 3)); }
    function tick(now) {
      if (!running) return;
      var dt = now - last; last = now;
      if (!paused) { timeLeft -= dt; if (timeLeft <= 0) { timeLeft = 0; hud(); end(); return; } }
      hud(); raf = requestAnimationFrame(tick);
    }

    function next() {
      cur = choose(); locked = false; paused = false; asked++;
      recent.push(cur.d.n); if (recent.length > 8) recent.shift();
      var d = cur.d, dir = cur.dir, pr = prompt(d, dir);
      var opts = A.shuffle([pr.a].concat(distractors(d, dir))), ans = opts.indexOf(pr.a);
      stage.innerHTML = "";
      var s = stars(d);
      stage.appendChild(h("div", { class: "row between" }, [h("div", { class: "eyebrow", text: DIRNAME[dir] }),
        h("span", { class: "tiny faint", text: s.map(function (x) { return x ? "★" : "☆"; }).join("") + "  #" + d.n })]));
      stage.appendChild(h("h2", { class: "rush-q", text: pr.q }));
      var o = h("div", { class: "opts" }); stage.appendChild(o);
      var bs = opts.map(function (t, j) {
        var b = h("button", { class: "opt" }, [h("span", { class: "key", text: String(j + 1) }), h("span", { text: t })]);
        b.onclick = function () { answer(j, ans, bs, pr); };
        o.appendChild(b); return b;
      });
      keyHandler = function (e) { var k = "1234".indexOf(e.key); if (k >= 0 && bs[k]) bs[k].click(); };
      qStart = performance.now();
    }

    function answer(j, ans, bs, pr) {
      if (locked || !running) return; locked = true;
      var d = cur.d, dir = cur.dir, ok = j === ans;
      bs.forEach(function (x, k) { x.disabled = true; if (k === ans) x.classList.add("right"); else if (k === j) x.classList.add("wrong"); });
      A.Store.cardGrade(key(d, dir), ok);
      var gained = setStar(d, dir, ok);
      if (gained) { newStars++; earned[d.n] = 1; }
      if (ok) {
        right++; combo++; bestCombo = Math.max(bestCombo, combo);
        var secs = (performance.now() - qStart) / 1000, speed = Math.max(0, Math.round((4 - secs) * 15));
        var pts = (100 + speed) * mult(); score += pts;
        timeLeft += 1500;
        pop("+" + pts + (gained ? "  ★" : ""), true);
        hud(); setTimeout(function () { if (running) next(); }, 380);
      } else {
        combo = 0; timeLeft -= 3000; paused = true;
        missed.push({ d: d, dir: dir, a: pr.a, q: pr.q });
        comeback.push({ at: asked, item: { d: d, dir: dir } });
        pop("−3s", false); hud();
        stage.appendChild(h("div", { class: "callout", style: "margin-top:12px;text-align:left" }, [
          h("b", { text: pr.q + " → " + pr.a }),
          h("div", { class: "tiny muted", style: "margin-top:4px", text: d.generic + " · " + d.brand + " · " + d.cls + (d.sched ? " · " + d.sched : "") }),
          d.ind ? h("div", { class: "tiny", style: "margin-top:4px" }, [h("span", { style: "color:var(--ok);font-weight:700", text: "Used for: " }), d.ind]) : null,
          h("div", { class: "tiny faint", style: "margin-top:6px", text: "Comes back in a few questions. Tap or press any key to continue." })]));
        var go = function () { if (!running) return; keyHandler = null; stage.onclick = null; last = performance.now(); next(); };
        setTimeout(function () { stage.onclick = go; keyHandler = function (e) { e.preventDefault(); go(); }; }, 350);
        if (timeLeft <= 0) { timeLeft = 0; hud(); end(); }
      }
    }
    function pop(txt, ok) {
      var p = h("div", { class: "rush-pop " + (ok ? "ok" : "bad"), text: txt }); box.appendChild(p);
      setTimeout(function () { p.remove(); }, 800);
    }

    function end() {
      if (!running) return; running = false; cancelAnimationFrame(raf); keyHandler = null;
      var g = G(), isBest = score > (g.best || 0); if (isBest) g.best = score;
      A.Store.save(); updateInfo();
      view.innerHTML = "";
      var r = h("div", { class: "card pad-lg" }); view.appendChild(r);
      r.appendChild(h("div", { class: "center" }, [h("div", { class: "eyebrow", text: isBest ? "New best score!" : "Round over" }),
        h("h1", { style: "margin:6px 0", text: String(score) }),
        h("p", { class: "muted", text: right + " / " + asked + " right (" + A.pct(right, asked) + "%) · best combo " + bestCombo + " · " + newStars + " new star" + (newStars === 1 ? "" : "s") + " · " + captured() + "/240 captured" })]));
      if (missed.length) {
        var seen = {}, rows = missed.filter(function (m) { var k = m.d.n + m.dir; if (seen[k]) return false; return (seen[k] = 1); });
        r.appendChild(h("h3", { class: "mt", text: "Review these" }));
        r.appendChild(h("div", { class: "tablewrap" }, h("table", { class: "t" }, [h("thead", {}, h("tr", {}, ["Asked", "Answer", "Class"].map(function (t) { return h("th", { text: t }); }))),
          h("tbody", {}, rows.map(function (m) { return h("tr", {}, [h("td", { text: m.q }), h("td", { text: m.a }), h("td", { class: "small muted", text: m.d.cls })]); }))])));
      }
      r.appendChild(h("h3", { class: "mt", text: "Your board" }));
      r.appendChild(board(earned)); r.appendChild(boardLegend());
      var again = h("button", { class: "btn primary block mt", text: "▶ Play again", onclick: play });
      r.appendChild(again);
      setTimeout(function () { keyHandler = function (e) { if (e.key === "Enter") { e.preventDefault(); play(); } }; again.focus(); }, 600);
    }

    rushStop = function () { if (running) { running = false; cancelAnimationFrame(raf); A.Store.save(); } };
    next(); hud(); last = performance.now(); raf = requestAnimationFrame(tick);
  }
  var rushStop = null;

  /* ---------- Browse ---------- */
  function list() {
    view.innerHTML = "";
    var q = h("input", { class: "input", placeholder: "Search brand, generic, class or use (e.g. gout)…", "aria-label": "Search" });
    var tb = h("tbody");
    var c = h("div", { class: "card" }, [q, h("div", { class: "tablewrap mt" }, h("table", { class: "t" }, [h("thead", {}, h("tr", {}, ["#", "Generic", "Brand", "Class", "Notes"].map(function (t) { return h("th", { text: t }); }))), tb]))]);
    view.appendChild(c);
    function draw() {
      var s = q.value.toLowerCase().trim(); tb.innerHTML = "";
      deck().filter(function (d) { return !s || (d.generic + " " + d.brand + " " + d.cls + " " + d.prof + " " + (d.ind || "")).toLowerCase().indexOf(s) >= 0; }).forEach(function (d) {
        tb.appendChild(h("tr", {}, [h("td", { class: "faint", text: d.n }), h("td", { text: d.generic }), h("td", { text: d.brand }),
          h("td", {}, [d.cls, h("div", { class: "tiny faint", text: "Prof: " + d.prof })]),
          h("td", {}, [d.sched ? h("span", { class: "chip red", text: d.sched }) : null, d.note ? h("div", { class: "tiny", style: "color:var(--gold);margin-top:4px", text: d.note }) : null])]));
      });
    }
    q.addEventListener("input", draw); draw(); keyHandler = null;
  }

  var keyHandler = null;
  document.addEventListener("keydown", function (e) { if (e.target.tagName === "INPUT" || e.target.tagName === "SELECT") return; if (keyHandler) keyHandler(e); });

  function render() {
    if (rushStop) { rushStop(); rushStop = null; }
    updateInfo(); keyHandler = null;
    ({ rush: rush, cards: cards, quiz: quiz, type: typeIt, match: match, list: list })[mode]();
  }
  A.$$("#modeSeg button").forEach(function (b) {
    b.onclick = function () { A.$$("#modeSeg button").forEach(function (x) { x.classList.remove("on"); }); b.classList.add("on"); mode = b.dataset.m; render(); };
  });
  dirSel.onchange = render; deckSel.onchange = render;
  var p = A.Store.profile(); if (p && !Object.keys(p.cards).length) deckSel.value = "r1";
  render();
})();
