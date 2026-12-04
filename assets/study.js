// ===== PTCE Prep — shared study store (localStorage-backed) =====
// Used by flashcards.html and exam.html so the "hard / missed" drug queue
// persists across pages and survives reloads.
//
// Keyed by drug `generic` name (lowercased). Each entry records when it was
// missed and how many times, so the flashcard page can resurface them and the
// exam page can report how many of your exam misses it captured.
//
// The store also keeps a SM-2 spaced-repetition schedule per drug (Anki-style):
// {ease, reps, interval} so "review" mode resurfaces cards on a growing
// interval instead of shuffling the missed set.

window.STUDY = (function () {
  var KEY = "ptce_prep_hard_v1";
  var HKEY = "ptce_prep_history_v1";   // score + outcome history
  var SKEY = "ptce_prep_srs_v1";       // SM-2 schedule per generic
  var RKEY = "ptce_prep_recent_v1";    // recently-read pages (textbook, per book)

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function save(store) {
    try {
      localStorage.setItem(KEY, JSON.stringify(store));
    } catch (e) {
      // storage full / private mode — fail soft
    }
  }

  // ---- history (browser-local, no account) ----
  // Shape: { exam: [ {ts, correct, total, pct, domain?} ], flash: { generic: {got, missed, ts} } }
  // `domain` is an optional per-domain tally { medications:{c,t}, federal:{c,t},
  // safety:{c,t}, order:{c,t} } recorded on exam runs that carry domain data.
  function loadHistory() {
    try {
      var raw = localStorage.getItem(HKEY);
      var h = raw ? JSON.parse(raw) : { exam: [], flash: {} };
      if (!h || typeof h !== "object") h = { exam: [], flash: {} };
      if (!h.exam) h.exam = [];
      if (!h.flash) h.flash = {};
      return h;
    } catch (e) {
      return { exam: [], flash: {} };
    }
  }
  function saveHistory(h) {
    try { localStorage.setItem(HKEY, JSON.stringify(h)); } catch (e) {}
  }

  // ---- SM-2 spaced repetition (per generic) ----
  // schedule: { ease, reps, interval } — interval in days, due = last + interval*86400000
  function loadSchedule() {
    try {
      var raw = localStorage.getItem(SKEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) { return {}; }
  }
  function saveSchedule(s) {
    try { localStorage.setItem(SKEY, JSON.stringify(s)); } catch (e) {}
  }
  function newSchedule() { return { ease: 2.5, reps: 0, interval: 0, last: 0 }; }

  // Advance one card's SM-2 schedule. q is 0 (miss) or 5 (got it).
  function gradeSchedule(generic, q) {
    var s = loadSchedule();
    var sc = s[generic] || newSchedule();
    var ease = sc.ease, reps = sc.reps, interval = sc.interval;
    if (q < 3) {
      // Missed: reset the card — it comes back immediately (short interval).
      reps = 0; interval = 1;
      ease = Math.max(1.3, ease - 0.2);
    } else {
      if (reps === 0) interval = 1;
      else if (reps === 1) interval = 6;
      else interval = Math.round(interval * ease);
      reps += 1;
      ease += 0.1 - (5 - q) * (0.08 + (5 - q) * 0.02);
      if (ease < 1.3) ease = 1.3;
    }
    var next = { ease: ease, reps: reps, interval: interval, last: Date.now() };
    s[generic] = next;
    saveSchedule(s);
    return next;
  }
  function getSchedule(generic) {
    return loadSchedule()[generic] || null;
  }
  function getScheduleAll() { return loadSchedule(); }
  function clearSchedule() { saveSchedule({}); }

  // Record a completed mock-exam run: {ts, correct, total, pct, domain?}.
  // Kept as a short rolling list (last 20) so the page stays light. Pass an
  // optional domainStats (per-domain {c,t} tallies) to persist per-domain
  // accuracy — the Progress page reads these.
  function recordExam(correct, total, domainStats) {
    var h = loadHistory();
    var run = { ts: Date.now(), correct: correct, total: total,
      pct: total ? Math.round((correct / total) * 100) : 0 };
    if (domainStats) run.domain = domainStats;
    h.exam.push(run);
    if (h.exam.length > 20) h.exam = h.exam.slice(-20);
    saveHistory(h);
    return h.exam;
  }

  // Record a flashcard grade: per-generic tally of got/missed, persisted over
  // time so the page can show a running record of right vs wrong.
  function recordFlash(generic, got) {
    var h = loadHistory();
    if (!h.flash[generic]) h.flash[generic] = { got: 0, missed: 0, ts: 0 };
    h.flash[generic][got ? "got" : "missed"] += 1;
    h.flash[generic].ts = Date.now();
    saveHistory(h);
    return h.flash[generic];
  }

  // ---- recently-read pages (textbook) ----
  // Shape: { "060": [ {n, title, section, ts} ], "062": [ ... ] } — newest
  // first, capped at 8 entries per book. Record the page you're currently
  // reading (deduped by page number, moved to the front).
  function loadRecent() {
    try {
      var raw = localStorage.getItem(RKEY);
      var r = raw ? JSON.parse(raw) : {};
      if (!r || typeof r !== "object") r = {};
      return r;
    } catch (e) { return {}; }
  }
  function saveRecent(r) {
    try { localStorage.setItem(RKEY, JSON.stringify(r)); } catch (e) {}
  }
  function recordPageRead(bookKey, page) {
    if (!bookKey || !page || !page.n) return loadRecent();
    var r = loadRecent();
    var list = r[bookKey] || [];
    // Drop any existing entry for the same page number, then push to front.
    list = list.filter(function (e) { return e && e.n !== page.n; });
    list.unshift({ n: page.n, title: page.title || "", section: page.section || "", ts: Date.now() });
    if (list.length > 8) list = list.slice(0, 8);
    r[bookKey] = list;
    saveRecent(r);
    return list;
  }
  function getRecent(bookKey) {
    var r = loadRecent();
    return (r && r[bookKey]) || [];
  }

  function getHistory() { return loadHistory(); }

  // Normalize a drug name for matching: lowercase, trim, drop non-alphanumeric.
  function norm(s) {
    return String(s || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  }

  // ---- aggregation helpers (used by the Progress page + home "review now") ----
  // Count cards due for review now (SM-2: last + interval*day <= now).
  function dueCount() {
    var s = loadSchedule();
    var now = Date.now();
    var n = 0;
    Object.keys(s).forEach(function (g) {
      var sc = s[g];
      if (!sc) return;
      var due = sc.last + (sc.interval || 0) * 86400000;
      if (due <= now) n++;
    });
    return n;
  }

  // Total cards that have a schedule (i.e. reviewed at least once).
  function totalScheduled() {
    return Object.keys(loadSchedule()).length;
  }

  // Days studied within the last 7 calendar days (from flash + exam history
  // timestamps). Returns { days: [bool x7], streak: n } where days[0] = today.
  function studyStreak() {
    var h = loadHistory();
    var now = new Date();
    var todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    var days = [false, false, false, false, false, false, false];
    // 7-day windows keyed by local day offset (0 = today ... 6 = 6 days ago)
    function dayStart(ts) {
      var d = new Date(ts);
      return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
    }
    function mark(ts) {
      var diff = Math.round((todayStart - dayStart(ts)) / 86400000);
      if (diff >= 0 && diff <= 6) days[diff] = true;
    }
    (h.exam || []).forEach(function (r) { if (r && r.ts) mark(r.ts); });
    // h.flash may be an object {generic: entry} or (legacy) an array of entries.
    var flash = h.flash || {};
    if (Array.isArray(flash)) {
      flash.forEach(function (e) { if (e && e.ts) mark(e.ts); });
    } else {
      Object.keys(flash).forEach(function (g) {
        var e = flash[g];
        if (e && e.ts) mark(e.ts);
      });
    }
    // Streak: consecutive study days ending today (or yesterday if not today yet).
    var streak = 0;
    var i = 0;
    if (!days[0]) i = 1; // allow a streak that breaks today (not studied yet)
    for (; i < 7; i++) {
      if (days[i]) streak++;
      else break;
    }
    return { days: days, streak: streak };
  }

  // Per-domain accuracy across all exam runs that carry domain data.
  // Returns { medications:{c,t}, federal:{c,t}, safety:{c,t}, order:{c,t} }.
  function domainAccuracy() {
    var h = loadHistory();
    var out = { medications: {c:0,t:0}, federal: {c:0,t:0}, safety: {c:0,t:0}, order: {c:0,t:0} };
    (h.exam || []).forEach(function (r) {
      if (!r || !r.domain) return;
      ["medications","federal","safety","order"].forEach(function (d) {
        var s = r.domain[d];
        if (s && typeof s.c === "number" && typeof s.t === "number") {
          out[d].c += s.c;
          out[d].t += s.t;
        }
      });
    });
    return out;
  }

  // Build a lookup: normalized name -> { generic, brand, num, category }
  // from window.DRUGS. Includes both generic and brand so exam text that
  // references either form resolves to the same card.
  function buildIndex() {
    var idx = {};
    (window.DRUGS || []).forEach(function (d) {
      var g = norm(d.generic);
      var b = norm(d.brand);
      var rec = { generic: d.generic, brand: d.brand, num: d.num, category: d.category };
      if (g && !(g in idx)) idx[g] = rec;
      if (b && !(b in idx)) idx[b] = rec;
    });
    return idx;
  }

  // Given a blob of text (question + options), return the set of drug
  // generics in the text (matched against the DRUGS index).
  function drugsInText(text) {
    var idx = buildIndex();
    var found = {};
    // Scan for each known drug name (generic or brand) as a word in the text.
    Object.keys(idx).forEach(function (name) {
      if (name.length < 4) return; // skip very short names to avoid false hits
      var re = new RegExp("\\b" + name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "i");
      if (re.test(text)) {
        var rec = idx[name];
        found[rec.generic] = rec;
      }
    });
    return found;
  }

  return {
    getHard: load,
    isHard: function (generic) { return !!load()[generic]; },
    addHard: function (generic) {
      var s = load();
      if (!s[generic]) { s[generic] = { added: Date.now(), misses: 0 }; }
      else { s[generic].misses += 1; }
      save(s);
      return s[generic];
    },
    clearHard: function () { save({}); },
    removeHard: function (generic) {
      var s = load();
      if (s[generic]) { delete s[generic]; save(s); }
    },
    drugsInText: drugsInText,
    norm: norm,
    // history API
    recordExam: recordExam,
    recordFlash: recordFlash,
    getHistory: getHistory,
    // SM-2 spaced repetition API
    gradeSchedule: gradeSchedule,
    getSchedule: getSchedule,
    getScheduleAll: loadSchedule,
    clearSchedule: function () { saveSchedule({}); },
    // aggregation API (Progress page + home "review now")
    dueCount: dueCount,
    totalScheduled: totalScheduled,
    studyStreak: studyStreak,
    domainAccuracy: domainAccuracy,
    // recent-reading API (Textbook page + Progress)
    recordPageRead: recordPageRead,
    getRecent: getRecent
  };
})();
