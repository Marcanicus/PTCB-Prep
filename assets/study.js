// ===== PTCE Prep — shared study store (localStorage-backed) =====
// Used by flashcards.html and exam.html so the "hard / missed" drug queue
// persists across pages and survives reloads.
//
// Keyed by drug `generic` name (lowercased). Each entry records when it was
// missed and how many times, so the flashcard page can resurface them and the
// exam page can report how many of your exam misses it captured.

window.STUDY = (function () {
  var KEY = "ptce_prep_hard_v1";
  var HKEY = "ptce_prep_history_v1";   // score + outcome history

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
  function loadHistory() {
    try {
      var raw = localStorage.getItem(HKEY);
      return raw ? JSON.parse(raw) : { exam: [], flash: {} };
    } catch (e) {
      return { exam: [], flash: {} };
    }
  }
  function saveHistory(h) {
    try { localStorage.setItem(HKEY, JSON.stringify(h)); } catch (e) {}
  }

  // Record a completed mock-exam run: {ts, correct, total, pct}.
  // Kept as a short rolling list (last 20) so the page stays light.
  function recordExam(correct, total) {
    var h = loadHistory();
    h.exam.push({ ts: Date.now(), correct: correct, total: total,
      pct: total ? Math.round((correct / total) * 100) : 0 });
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

  function getHistory() { return loadHistory(); }

  // Normalize a drug name for matching: lowercase, trim, drop non-alphanumeric.
  function norm(s) {
    return String(s || "").toLowerCase().replace(/[^a-z0-9]/g, "");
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
    getHistory: getHistory
  };
})();
