/* Study guides: one accordion per outline item, grouped by domain, with search and practice links. */
(function () {
  "use strict";
  var A = window.App, h = A.h, O = A.outline(), G = window.GUIDES, SRC = window.SRC;
  A.shell("learn");
  var root = A.$("#root"), st = A.stats();
  root.appendChild(h("div", { class: "eyebrow", text: "PTCE Content Outline v1.4 · effective Jan 6, 2026" }));
  root.appendChild(h("h1", { text: "Study Guides" }));
  root.appendChild(h("p", { class: "muted", text: "One guide for every knowledge area on the exam, written for this site and checked against primary sources (FDA, DEA/eCFR, EPA, CDC, USP, ISMP, The Joint Commission). Each guide links to practice questions for that item." }));

  var search = h("input", { class: "input mb", placeholder: "Search the guides (e.g., Form 222, insulin, Tall Man)…", "aria-label": "Search guides" });
  root.appendChild(search);
  var jump = h("div", { class: "row mb" }, O.domains.map(function (d) { return h("a", { class: "btn sm", href: "#" + d.id, text: d.n + ". " + d.name }); }));
  root.appendChild(jump);

  var counts = {}; A.bank().forEach(function (q) { counts[q.outline] = (counts[q.outline] || 0) + 1; });
  var all = [];

  O.domains.forEach(function (d) {
    var sec = h("section", { id: d.id, class: "mt2" });
    sec.appendChild(h("div", { class: "row between mb" }, [h("h2", { style: "margin:0", text: d.n + ". " + d.name }), h("span", { class: "chip red", text: d.weight + "% of the exam" })]));
    d.items.forEach(function (it) {
      var g = G[it.id] || { key: [] };
      var x = st.item[it.id], acc = x && x.n ? A.pct(x.c, x.n) + "%" : "new";
      var det = h("details", { class: "acc", id: "i" + it.id.replace(".", "-") }, [
        h("summary", {}, [h("span", { class: "chip", text: it.id }), h("span", { text: it.label }), it.calc ? h("span", { class: "chip gold", title: "Includes calculation-based knowledge", text: "calc" }) : null, h("span", { class: "tiny faint", style: "margin-left:auto;margin-right:8px", text: acc })])
      ]);
      var body = h("div", { class: "body guide" });
      if (g.intro) body.appendChild(h("p", { class: "muted", text: g.intro }));
      if (g.key && g.key.length) { body.appendChild(h("h3", { text: "Key points" })); body.appendChild(h("ul", {}, g.key.map(function (k) { return h("li", { text: k }); }))); }
      (g.tables || []).forEach(function (t) {
        body.appendChild(h("h3", { text: t.title }));
        body.appendChild(h("div", { class: "tablewrap" }, h("table", { class: "t" }, [
          h("thead", {}, h("tr", {}, t.head.map(function (c) { return h("th", { text: c }); }))),
          h("tbody", {}, t.rows.map(function (r) { return h("tr", {}, r.map(function (c) { return h("td", { text: c }); })); }))
        ])));
      });
      if (g.traps && g.traps.length) body.appendChild(h("div", { class: "callout gold" }, [h("b", { text: "Exam traps: " }), g.traps.join(" · ")]));
      if (g.src && g.src.length) body.appendChild(h("div", { class: "src", html: "Sources: " + g.src.map(function (k) { var s = SRC[k]; return s && s.url ? '<a target="_blank" rel="noopener" href="' + A.esc(s.url) + '">' + A.esc(s.name) + "</a>" : A.esc(s ? s.name : k); }).join(" · ") }));
      body.appendChild(h("div", { class: "row mt" }, [
        h("a", { class: "btn primary sm", href: "practice.html?item=" + it.id + "&go=1", text: "Practice " + it.id + " (" + (counts[it.id] || 0) + " questions)" }),
        it.calc ? h("a", { class: "btn sm", href: "math.html", text: "Math drills" }) : null,
        it.id === "1.1" ? h("a", { class: "btn sm", href: "drugs.html", text: "Top 240 flashcards" }) : null
      ]));
      det.appendChild(body);
      sec.appendChild(det);
      all.push({ el: det, text: (it.id + " " + it.label + " " + body.textContent).toLowerCase() });
    });
    root.appendChild(sec);
  });

  search.addEventListener("input", function () {
    var s = search.value.toLowerCase().trim();
    all.forEach(function (x) { var hit = !s || x.text.indexOf(s) >= 0; x.el.classList.toggle("hide", !hit); if (s && hit) x.el.open = true; });
  });
  if (location.hash && /^#i\d-\d$/.test(location.hash)) { var t = A.$(location.hash); if (t) { t.open = true; t.scrollIntoView(); } }
})();
