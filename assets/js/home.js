/* Home dashboard: hero, countdown, readiness, today's plan, domain bars, quick links. */
(function () {
  "use strict";
  var A = window.App, h = A.h, O = A.outline();
  A.shell("home");
  var root = A.$("#root"), p = A.Store.profile();

  var days = A.countdown(p), ready = p ? A.readiness(p) : 0, st = A.stats(p), streak = A.streak(p);
  var todayLog = p && p.log[A.dayKey()] || { n: 0, c: 0 };
  var goal = (p && p.settings.dailyGoal) || 40;

  /* ---------- hero ---------- */
  var hero = h("section", { class: "card hero pad-lg mb" }, [
    h("div", { class: "row", style: "align-items:flex-start;gap:22px" }, [
      h("div", { style: "flex:1;min-width:240px" }, [
        h("div", { class: "eyebrow", text: "PTCE · 2026 content outline" }),
        h("h1", { html: (p ? "Let's go, " + A.esc(p.name) + "." : "Pass the PTCE.") + "<br><span class='grad-text'>Aim for 1600.</span>" }),
        h("p", { class: "muted", style: "max-width:560px", text: st.bankSize + " original questions, full timed exams, your professor's Top 240 drugs, and unlimited math drills. Everything is tagged to PTCB's official outline." }),
        h("div", { class: "row" }, [
          h("a", { class: "btn primary", href: "practice.html?set=" + (dueCount() ? "due" : "all") + "&go=1", text: dueCount() ? "Review " + dueCount() + " due questions" : "Start practicing" }),
          h("a", { class: "btn", href: "exam.html", text: "Take a full exam" })
        ])
      ]),
      h("div", { class: "center", style: "margin:auto" }, [
        h("div", { class: "ring", style: "--p:" + ready + ";margin:0 auto" }, h("span", { text: ready + "%" })),
        h("div", { class: "small muted mt", text: "Readiness" }),
        h("div", { class: "tiny faint", text: "accuracy × coverage, weighted" })
      ])
    ])
  ]);
  root.appendChild(hero);

  function dueCount() {
    if (!p) return 0; var n = 0, ids = {}; A.bank().forEach(function (q) { ids[q.id] = 1; });
    Object.keys(p.q).forEach(function (id) { if (ids[id] && A.SRS.isDue(p.q[id])) n++; }); return n;
  }
  function cardsDue() { if (!p) return 0; var n = 0; Object.keys(p.cards).forEach(function (k) { if (A.SRS.isDue(p.cards[k])) n++; }); return n; }

  /* ---------- stat tiles ---------- */
  var dateInput = h("input", { class: "input", type: "date", value: (p && p.testDate) || "", "aria-label": "Test date", style: "min-height:38px;padding:6px 10px" });
  dateInput.onchange = function () { if (p) { A.Store.setTestDate(dateInput.value); location.reload(); } };
  var tiles = h("section", { class: "grid g4 mb anim" }, [
    h("div", { class: "card stat" }, [
      h("div", { class: "num", text: days == null ? "—" : days >= 0 ? String(days) : "Done" }),
      h("div", { class: "lbl", text: days == null ? "Set your test date" : days === 1 ? "day until test" : "days until test" }),
      h("div", { class: "mt" }, dateInput)
    ]),
    h("div", { class: "card stat" }, [h("div", { class: "num", text: todayLog.n + "/" + goal }), h("div", { class: "lbl", text: "answered today" }),
      h("div", { class: "bar mt" + (todayLog.n >= goal ? " ok" : "") }, h("i", { style: "width:" + Math.min(100, A.pct(todayLog.n, goal)) + "%" }))]),
    h("div", { class: "card stat" }, [h("div", { class: "num", text: "🔥 " + streak }), h("div", { class: "lbl", text: "day streak" })]),
    h("div", { class: "card stat" }, [h("div", { class: "num", text: st.tot.seen + "/" + st.bankSize }), h("div", { class: "lbl", text: "questions seen · " + st.tot.mastered + " mastered" })])
  ]);
  root.appendChild(tiles);

  /* ---------- today's plan ---------- */
  function plan() {
    var steps = [], due = dueCount(), cdue = cardsDue(), exams = (p && p.exams) || [];
    var lastExam = exams.length ? exams[exams.length - 1].at : 0, sinceExam = (Date.now() - lastExam) / A.DAY;
    var final2 = days != null && days <= 14 && days >= 0;
    if (due) steps.push(["Review " + due + " due question" + (due === 1 ? "" : "s"), "Spaced repetition: these are scheduled for today.", "practice.html?set=due&go=1"]);
    if (cdue) steps.push(["Flip " + cdue + " due drug card" + (cdue === 1 ? "" : "s"), "Keep the Top 240 fresh.", "drugs.html"]);
    else steps.push(["Learn 20 new drugs", "Top 240 flashcards — start with the next range.", "drugs.html"]);
    steps.push(["25-question weak-spot set", "Targets your lowest-accuracy outline items.", "practice.html?set=weak&go=1"]);
    steps.push(["10 math problems", "Days' supply, IV rates, conversions, dosing.", "math.html"]);
    if (!lastExam || sinceExam >= (final2 ? 7 : 10)) steps.push([exams.length ? "Full practice exam" : "Take a baseline exam", final2 ? "Final stretch: one timed exam a week." : "Every 1–2 weeks to track progress.", "exam.html"]);
    return steps;
  }
  root.appendChild(h("h2", { text: "Today's plan" }));
  root.appendChild(h("section", { class: "grid g2 mb anim" }, plan().map(function (s, i) {
    return h("a", { class: "card hover", href: s[2] }, [h("div", { class: "row" }, [h("span", { class: "chip red", text: "Step " + (i + 1) }), h("b", { text: s[0] })]), h("p", { class: "small muted", style: "margin:8px 0 0", text: s[1] })]);
  })));

  /* ---------- domains ---------- */
  root.appendChild(h("h2", { text: "Your domains" }));
  root.appendChild(h("section", { class: "grid g2 mb" }, O.domains.map(function (d) {
    var x = st.dom[d.id] || { n: 0, c: 0, seen: 0 }, acc = A.pct(x.c, x.n), total = A.bank().filter(function (q) { return q.domain === d.id; }).length;
    return h("div", { class: "card" }, [
      h("div", { class: "row between" }, [h("h3", { style: "margin:0", text: d.n + ". " + d.name }), h("span", { class: "chip", text: d.weight + "% of exam" })]),
      h("div", { class: "row between small muted mt" }, [h("span", { text: x.n ? "Accuracy " + acc + "%" : "Not started" }), h("span", { text: x.seen + "/" + total + " seen" })]),
      h("div", { class: "bar" + (acc >= 80 ? " ok" : "") }, h("i", { style: "width:" + (x.n ? acc : 0) + "%" })),
      h("div", { class: "row mt" }, [h("a", { class: "btn sm", href: "learn.html#" + d.id, text: "Study guide" }), h("a", { class: "btn sm primary", href: "practice.html?dom=" + d.id + "&go=1", text: "Practice" })])
    ]);
  })));

  /* ---------- tools ---------- */
  var tools = [
    ["learn", "learn.html", "Study guides", "Original guides for every 2026 outline item, with sources."],
    ["drugs", "drugs.html", "Top 240 drugs", "Flashcards, quizzes, typing drills and a match game."],
    ["math", "math.html", "Math drills", "Unlimited generated problems with worked solutions."],
    ["exam", "exam.html", "Full exam", "90 questions · 1:50 · scored report."],
    ["progress", "progress.html", "Progress", "Per-item accuracy, history and backups."]
  ];
  root.appendChild(h("h2", { text: "Tools" }));
  root.appendChild(h("section", { class: "grid g3 anim" }, tools.map(function (t) {
    return h("a", { class: "card hover", href: t[1] }, [h("div", { class: "icon", html: A.icon(t[0]) }), h("h3", { text: t[2] }), h("p", { class: "small muted", style: "margin:0", text: t[3] })]);
  })));
})();
