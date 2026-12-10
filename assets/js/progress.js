/* Progress: per-item heatmap, 30-day activity chart, exam history, backup/restore, settings. */
(function () {
  "use strict";
  var A = window.App, h = A.h, O = A.outline();
  A.shell("progress");
  var root = A.$("#root"), p = A.Store.profile();
  root.appendChild(h("div", { class: "eyebrow", text: p ? p.name + "'s progress" : "Progress" }));
  root.appendChild(h("h1", { text: "Progress" }));
  if (!p) { root.appendChild(h("p", { class: "muted", text: "Pick a profile to see progress." })); return; }
  var st = A.stats(p);

  /* ---------- summary ---------- */
  var totalAns = 0, totalOk = 0; Object.keys(p.log).forEach(function (k) { totalAns += p.log[k].n; totalOk += p.log[k].c; });
  root.appendChild(h("section", { class: "grid g4 mb" }, [
    tile(A.readiness(p) + "%", "readiness (unofficial)"), tile(totalAns, "answers all-time"), tile(A.pct(totalOk, totalAns) + "%", "overall accuracy"), tile(p.exams.length, "full exams taken")
  ]));
  function tile(n, l) { return h("div", { class: "card stat" }, [h("div", { class: "num", text: String(n) }), h("div", { class: "lbl", text: l })]); }

  /* ---------- 30-day chart (SVG) ---------- */
  var days = [], max = 1;
  for (var i = 29; i >= 0; i--) { var k = A.dayKey(A.today() - i * A.DAY), L = p.log[k] || { n: 0, c: 0 }; days.push({ k: k, n: L.n, c: L.c }); max = Math.max(max, L.n); }
  var W = 600, H = 160, bw = W / 30;
  var svg = '<svg viewBox="0 0 ' + W + " " + (H + 22) + '" width="100%" role="img" aria-label="Questions answered per day, last 30 days">';
  svg += '<line x1="0" y1="' + H + '" x2="' + W + '" y2="' + H + '" stroke="rgba(255,255,255,.12)"/>';
  days.forEach(function (d, j) {
    var hh = Math.round((d.n / max) * (H - 10)), hc = Math.round((d.c / max) * (H - 10)), x = j * bw + 3, w = bw - 6;
    svg += '<rect x="' + x + '" y="' + (H - hh) + '" width="' + w + '" height="' + hh + '" rx="3" fill="rgba(224,82,95,.28)"><title>' + d.k + ": " + d.c + "/" + d.n + " correct</title></rect>";
    svg += '<rect x="' + x + '" y="' + (H - hc) + '" width="' + w + '" height="' + hc + '" rx="3" fill="#e0525f"/>';
    if (j % 7 === 0) svg += '<text x="' + (x + w / 2) + '" y="' + (H + 16) + '" fill="#7d6b68" font-size="11" text-anchor="middle">' + d.k.slice(5) + "</text>";
  });
  svg += "</svg>";
  root.appendChild(h("div", { class: "card mb" }, [h("div", { class: "row between" }, [h("h3", { style: "margin:0", text: "Last 30 days" }), h("span", { class: "small muted", html: '<span style="color:#e0525f">■</span> correct &nbsp; <span style="color:rgba(224,82,95,.5)">■</span> answered' })]), h("div", { class: "mt", html: svg })]));

  /* ---------- outline heatmap ---------- */
  root.appendChild(h("h2", { text: "By outline item" }));
  root.appendChild(h("p", { class: "small muted", text: "Tap an item to practice it. Colors: red < 60%, gold 60–79%, green ≥ 80% (needs at least 3 answers)." }));
  var counts = {}; A.bank().forEach(function (q) { counts[q.outline] = (counts[q.outline] || 0) + 1; });
  O.domains.forEach(function (d) {
    var rows = d.items.map(function (it) {
      var x = st.item[it.id], acc = x && x.n ? A.pct(x.c, x.n) : null;
      var col = acc == null || x.n < 3 ? "" : acc >= 80 ? "ok" : acc >= 60 ? "gold" : "bad";
      return h("a", { href: "practice.html?item=" + it.id + "&go=1", class: "row between", style: "padding:10px 4px;border-bottom:1px solid var(--border);color:var(--text)" }, [
        h("span", { class: "small" }, [h("b", { text: it.id + " " }), it.label]),
        h("span", { class: "row", style: "gap:8px" }, [h("span", { class: "tiny faint", text: (x ? x.seen : 0) + "/" + (counts[it.id] || 0) }), h("span", { class: "chip " + col, text: acc == null ? "new" : acc + "%" })])
      ]);
    });
    root.appendChild(h("div", { class: "card mb" }, [h("h3", { text: d.n + ". " + d.name + " — " + d.weight + "%" })].concat(rows)));
  });

  /* ---------- exams ---------- */
  if (p.exams.length) {
    root.appendChild(h("h2", { text: "Exam history" }));
    var ex = p.exams.slice(-12), ew = 600, eh = 140;
    var s2 = '<svg viewBox="0 0 ' + ew + " " + (eh + 20) + '" width="100%" role="img" aria-label="Exam scores over time">';
    var y70 = eh - 0.7 * eh; s2 += '<line x1="0" x2="' + ew + '" y1="' + y70 + '" y2="' + y70 + '" stroke="#e8b866" stroke-dasharray="4 4" opacity=".6"/><text x="4" y="' + (y70 - 4) + '" fill="#e8b866" font-size="11">~pass line (70% raw, unofficial)</text>';
    var pts = ex.map(function (e, j) { return [ex.length === 1 ? ew / 2 : 20 + j * (ew - 40) / (ex.length - 1), eh - (e.c / e.n) * eh]; });
    s2 += '<polyline fill="none" stroke="#e0525f" stroke-width="2.5" points="' + pts.map(function (q) { return q.join(","); }).join(" ") + '"/>';
    pts.forEach(function (q, j) { s2 += '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="5" fill="#f6e7d8"><title>' + new Date(ex[j].at).toLocaleDateString() + ": " + A.pct(ex[j].c, ex[j].n) + "%</title></circle>"; });
    s2 += "</svg>";
    root.appendChild(h("div", { class: "card mb", html: s2 }));
  }

  /* ---------- settings & backup ---------- */
  root.appendChild(h("h2", { text: "Settings & backup" }));
  var goal = h("input", { class: "input", type: "number", min: "10", max: "300", step: "5", value: p.settings.dailyGoal || 40 });
  goal.onchange = function () { p.settings.dailyGoal = Math.max(10, +goal.value || 40); A.Store.save(); A.toast("Daily goal saved"); };
  var file = h("input", { type: "file", accept: "application/json,.json", class: "hide" });
  file.onchange = function () {
    var f = file.files[0]; if (!f) return; var r = new FileReader();
    r.onload = function () { try { var n = A.Store.import(r.result); A.toast("Restored " + n); setTimeout(function () { location.reload(); }, 600); } catch (e) { A.toast(e.message); } };
    r.readAsText(f);
  };
  root.appendChild(h("div", { class: "grid g2" }, [
    h("div", { class: "card" }, [h("label", { class: "field", text: "Daily question goal" }), goal]),
    h("div", { class: "card" }, [
      h("p", { class: "small muted", text: "Progress is saved only in this browser. Export a backup to move it to another device." }),
      h("div", { class: "row" }, [
        h("button", { class: "btn primary", text: "Export backup", onclick: function () {
          var blob = new Blob([A.Store.export()], { type: "application/json" }), a = document.createElement("a");
          a.href = URL.createObjectURL(blob); a.download = "ptcb-prep-" + p.name.toLowerCase().replace(/\W+/g, "-") + "-" + A.dayKey() + ".json"; a.click();
        } }),
        h("button", { class: "btn", text: "Import backup", onclick: function () { file.click(); } }), file
      ])
    ])
  ]));
})();
