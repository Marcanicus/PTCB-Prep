/* Practice: filtered quizzes in tutor or test mode, with SRS tracking. */
(function () {
  "use strict";
  var A = window.App, h = A.h, O = A.outline();
  A.shell("practice");
  var set = "all", len = 25, mode = "tutor";
  var dom = A.$("#dom"), item = A.$("#item"), diff = A.$("#diff"), calc = A.$("#calc");

  O.domains.forEach(function (d) { dom.appendChild(h("option", { value: d.id, text: d.n + ". " + d.name + " (" + d.weight + "%)" })); });
  function fillItems() {
    item.innerHTML = ""; item.appendChild(h("option", { value: "", text: "All items" }));
    O.domains.filter(function (d) { return !dom.value || d.id === dom.value; }).forEach(function (d) {
      d.items.forEach(function (i) { item.appendChild(h("option", { value: i.id, text: i.id + " " + i.label })); });
    });
  }
  fillItems();
  var B = A.bank();
  A.$("#bankInfo").textContent = B.length + " written questions plus unlimited generated calculations, all tagged to the 2026 PTCE outline.";

  function seg(sel, attr, cb) {
    A.$$(sel + " button").forEach(function (b) { b.onclick = function () { A.$$(sel + " button").forEach(function (x) { x.classList.remove("on"); }); b.classList.add("on"); cb(b.dataset[attr]); info(); }; });
  }
  seg("#setSeg", "s", function (v) { set = v; });
  seg("#lenSeg", "n", function (v) { len = +v; });
  seg("#modeSeg", "m", function (v) { mode = v; });
  [dom, item, diff, calc].forEach(function (s) { s.onchange = function () { if (s === dom) fillItems(); info(); }; });

  /* weak outline items = lowest accuracy among items with ≥3 answers, else unseen items */
  function weakItems() {
    var st = A.stats(), list = [];
    O.domains.forEach(function (d) { d.items.forEach(function (i) { var x = st.item[i.id]; list.push({ id: i.id, acc: x && x.n >= 3 ? x.c / x.n : (x ? 0.5 : 0.4) }); }); });
    list.sort(function (a, b) { return a.acc - b.acc; });
    return list.slice(0, 6).map(function (x) { return x.id; });
  }

  function pool() {
    var p = A.Store.profile() || { q: {} }, Q = B.slice();
    if (dom.value) Q = Q.filter(function (q) { return q.domain === dom.value; });
    if (item.value) Q = Q.filter(function (q) { return q.outline === item.value; });
    if (diff.value) Q = Q.filter(function (q) { return q.difficulty >= +diff.value; });
    if (set === "unseen") Q = Q.filter(function (q) { return !p.q[q.id]; });
    if (set === "missed") Q = Q.filter(function (q) { var r = p.q[q.id]; return r && r.c < r.n; });
    if (set === "due") Q = Q.filter(function (q) { var r = p.q[q.id]; return r && A.SRS.isDue(r); });
    if (set === "weak") { var w = weakItems(); Q = Q.filter(function (q) { return w.indexOf(q.outline) >= 0; }); }
    return Q;
  }
  function genKeys() {
    var keys = Object.keys(window.MATHGEN);
    if (dom.value) keys = keys.filter(function (k) { var o = window.MATHGEN[k].outline; return (dom.value === "meds" && o[0] === "1") || (dom.value === "federal" && o[0] === "2") || (dom.value === "safety" && o[0] === "3") || (dom.value === "order" && o[0] === "4"); });
    if (item.value) keys = keys.filter(function (k) { return window.MATHGEN[k].outline === item.value; });
    return keys;
  }
  function info() {
    var n = calc.value === "only" ? 0 : pool().length, g = calc.value === "none" ? 0 : genKeys().length;
    A.$("#matchInfo").textContent = (calc.value === "only" ? "" : n + " written question" + (n === 1 ? "" : "s") + " match") + (g ? (calc.value === "only" ? "" : " · ") + g + " calculation generator" + (g === 1 ? "" : "s") + " available" : "") + ".";
  }
  info();

  /* Weighted draw across domains when "all domains" is selected */
  function draw(n) {
    var P = A.shuffle(pool());
    if (calc.value === "only") P = [];
    var keys = calc.value === "none" ? [] : genKeys();
    var want = n || (P.length + (keys.length ? 10 : 0));
    var nGen = keys.length ? (calc.value === "only" ? want : Math.round(want * 0.15)) : 0;
    var out = [];
    if (!dom.value && !item.value && P.length) {
      O.domains.forEach(function (d) {
        var k = Math.round((want - nGen) * d.weight / 100);
        out = out.concat(P.filter(function (q) { return q.domain === d.id; }).slice(0, k));
      });
      var rest = P.filter(function (q) { return out.indexOf(q) < 0; });
      while (out.length < want - nGen && rest.length) out.push(rest.shift());
    } else out = P.slice(0, Math.max(0, want - nGen));
    for (var i = 0; i < nGen; i++) out.push(window.mathQuestion(keys));
    return A.shuffle(out);
  }

  A.$("#start").onclick = function () {
    var qs = draw(len);
    if (!qs.length) { A.toast("No questions match. Widen the filters."); return; }
    run(qs.map(A.prepQuestion));
  };

  function run(qs) {
    A.$("#builder").classList.add("hide");
    var S = A.$("#session"); S.classList.remove("hide"); S.innerHTML = "";
    var i = 0, answers = new Array(qs.length), t0 = Date.now();
    var top = h("div", { class: "row between mb" });
    var bar = h("div", { class: "bar mb" }, h("i", { style: "width:0" }));
    var box = h("div", { class: "card pad-lg" });
    var nav = h("div", { class: "row mt" });
    S.appendChild(top); S.appendChild(bar); S.appendChild(box); S.appendChild(nav);
    var prev = h("button", { class: "btn", text: "← Back" }), next = h("button", { class: "btn primary", style: "margin-left:auto" });
    var quit = h("button", { class: "btn ghost", text: "End session" });
    nav.appendChild(prev); nav.appendChild(quit); nav.appendChild(next);

    function show() {
      var q = qs[i];
      top.innerHTML = "";
      top.appendChild(h("span", { class: "chip", text: "Question " + (i + 1) + " of " + qs.length }));
      top.appendChild(h("span", { class: "chip ok", text: answers.filter(function (a, k) { return a != null && a === qs[k].answer; }).length + " correct" }));
      bar.firstChild.style.width = (100 * i / qs.length) + "%";
      var done = answers[i] != null;
      A.renderQuestion(q, box, {
        tutor: mode === "tutor", selected: answers[i], reveal: mode === "tutor" && done,
        onAnswer: function (c, ok) {
          var first = answers[i] == null; answers[i] = c;
          if (first || mode === "test") { if (first) A.Store.answer(q.src.generated ? { id: "gen:" + q.src.gen, domain: q.domain } : q.src, ok, "practice"); }
          if (mode === "tutor") next.focus();
          paint();
        }
      });
      paint();
    }
    function paint() {
      prev.disabled = i === 0;
      next.textContent = i + 1 < qs.length ? "Next →" : "Finish";
    }
    prev.onclick = function () { if (i > 0) { i--; show(); } };
    next.onclick = function () { if (i + 1 < qs.length) { i++; show(); window.scrollTo({ top: 0, behavior: "smooth" }); } else finish(); };
    quit.onclick = finish;
    document.onkeydown = function (e) {
      if (e.key === "ArrowRight" || (e.key === "Enter" && answers[i] != null)) { e.preventDefault(); next.click(); }
      else if (e.key === "ArrowLeft") prev.click();
      else if (box._key) box._key(e);
    };
    function finish() {
      document.onkeydown = null;
      var n = answers.filter(function (a) { return a != null; }).length, c = answers.filter(function (a, k) { return a != null && a === qs[k].answer; }).length;
      var mins = Math.round((Date.now() - t0) / 60000);
      S.innerHTML = "";
      var byDom = {};
      qs.forEach(function (q, k) { if (answers[k] == null) return; var d = byDom[q.domain] || (byDom[q.domain] = [0, 0]); d[0]++; if (answers[k] === q.answer) d[1]++; });
      S.appendChild(h("div", { class: "card pad-lg center mb" }, [
        h("div", { class: "eyebrow", text: "Session complete" }),
        h("h1", { text: c + " / " + n }),
        h("p", { class: "muted", text: A.pct(c, n) + "% correct · " + mins + " min · missed questions are scheduled for review" }),
        h("div", { class: "row", style: "justify-content:center" }, [
          h("button", { class: "btn primary", text: "New session", onclick: function () { S.classList.add("hide"); A.$("#builder").classList.remove("hide"); info(); } }),
          answers.some(function (a, k) { return a != null && a !== qs[k].answer; }) ? h("button", { class: "btn", text: "Retry the ones I missed", onclick: function () {
            run(qs.filter(function (q, k) { return answers[k] != null && answers[k] !== q.answer; }).map(function (q) { return A.prepQuestion(q.src); }));
          } }) : null
        ])
      ]));
      var g = h("div", { class: "grid g4 mb" });
      O.domains.forEach(function (d) { var x = byDom[d.id]; if (!x) return; g.appendChild(h("div", { class: "card stat" }, [h("div", { class: "num", text: A.pct(x[1], x[0]) + "%" }), h("div", { class: "lbl", text: d.name + " · " + x[1] + "/" + x[0] })])); });
      S.appendChild(g);
      /* review list */
      S.appendChild(h("h2", { text: "Review" }));
      qs.forEach(function (q, k) {
        if (answers[k] == null) return;
        var ok = answers[k] === q.answer;
        var d = h("details", { class: "acc" }, [h("summary", {}, [h("span", { class: "chip " + (ok ? "ok" : "bad"), text: ok ? "✓" : "✗" }), h("span", { class: "small", text: (k + 1) + ". " + q.stem.slice(0, 110) + (q.stem.length > 110 ? "…" : "") })])]);
        var body = h("div", { class: "body" }); d.appendChild(body);
        d.addEventListener("toggle", function () { if (d.open && !body.firstChild) A.renderQuestion(q, body, { selected: answers[k], reveal: true }); });
        S.appendChild(d);
      });
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    show();
  }

  /* deep links: practice.html?item=2.2 or ?set=weak or ?set=due */
  var qp = new URLSearchParams(location.search);
  if (qp.get("item")) { var it = qp.get("item"); var d0 = O.domains.filter(function (d) { return d.items.some(function (x) { return x.id === it; }); })[0]; if (d0) { dom.value = d0.id; fillItems(); item.value = it; } }
  if (qp.get("set")) { var b = A.$('#setSeg button[data-s="' + qp.get("set") + '"]'); if (b) b.click(); }
  if (qp.get("dom")) { dom.value = qp.get("dom"); fillItems(); }
  info();
  if (qp.get("go")) A.$("#start").click();
})();
