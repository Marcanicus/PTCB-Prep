/* ==========================================================================
   Calculation generators — unlimited practice for the calculation-based
   outline items (1.4, 1.7, 2.2, 3.3, 3.5, 4.1, 4.2, 4.3).
   Every generator picks numbers that divide cleanly, computes the answer,
   and builds distractors from the mistakes people actually make.
   Each returns a question in the bank schema (options[4], answer, whyWrong).
   Alligation is intentionally excluded — removed from the 2026 outline.
   ========================================================================== */
(function () {
  "use strict";
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function r1(x) { return Math.round(x * 10) / 10; }
  function r2(x) { return Math.round(x * 100) / 100; }
  function fmt(x) { var a = Math.abs(x); var v = a >= 1 || a === 0 ? Math.round(x * 100) / 100 : Number(x.toPrecision(3)); return String(v); }
  var SIG = { 1: ["daily", "once daily (q.d.)"], 2: ["b.i.d.", "twice daily"], 3: ["t.i.d.", "three times daily"], 4: ["q.i.d.", "four times daily"] };

  /* Build a question from a correct value + labelled distractors.
     wrongs: [[value, "why this is wrong"], ...] — duplicates and the correct value are dropped,
     then padded with near-misses so there are always exactly 4 unique options. */
  function build(id, outline, stem, correct, unit, rationale, wrongs, rx, difficulty) {
    var u = unit ? " " + unit : "";
    var opts = [{ v: correct, w: "" }], seen = {}; seen[fmt(correct)] = 1;
    var neg = correct < 0;
    wrongs.forEach(function (w) { var k = fmt(w[0]); if ((neg || w[0] > 0) && isFinite(w[0]) && !seen[k]) { seen[k] = 1; opts.push({ v: w[0], w: w[1] }); } });
    var pads = [1.5, 0.5, 2, 1.25, 0.75, 3, 0.25, 4], i = 0, step = Number.isInteger(correct) ? 1 : 0.1;
    while (opts.length < 4) {
      var v = i < pads.length ? correct * pads[i] : correct + step * (i - pads.length + 1);
      i++;
      if (Number.isInteger(correct)) v = Math.round(v);
      var k2 = fmt(v);
      if ((neg || v > 0) && !seen[k2]) { seen[k2] = 1; opts.push({ v: v, w: "Arithmetic slip — recheck each step of the setup." }); }
    }
    opts = opts.slice(0, 4);
    for (var j = opts.length - 1; j > 0; j--) { var s = Math.floor(Math.random() * (j + 1)); var t = opts[j]; opts[j] = opts[s]; opts[s] = t; }
    return {
      id: id, domain: outline.charAt(0) === "1" ? "meds" : outline.charAt(0) === "2" ? "federal" : outline.charAt(0) === "3" ? "safety" : "order",
      outline: outline, type: "calc", difficulty: difficulty || 2, generated: true, stem: stem, rx: rx || null,
      options: opts.map(function (o) { return fmt(o.v) + u; }),
      answer: opts.findIndex(function (o) { return o.w === ""; }),
      rationale: rationale, whyWrong: opts.map(function (o) { return o.w; }),
      value: correct, source: { name: "Standard pharmacy calculation" }
    };
  }
  function buildText(id, outline, stem, correct, wrongs, rationale, rx, difficulty) {
    var seen = {}; seen[correct] = 1; var opts = [{ v: correct, w: "" }];
    wrongs.forEach(function (w) { if (opts.length < 4 && !seen[w[0]]) { seen[w[0]] = 1; opts.push({ v: w[0], w: w[1] }); } });
    if (opts.length < 4) throw new Error("buildText: not enough unique distractors for " + id);
    for (var j = opts.length - 1; j > 0; j--) { var s = Math.floor(Math.random() * (j + 1)); var t = opts[j]; opts[j] = opts[s]; opts[s] = t; }
    return { id: id, domain: outline.charAt(0) === "2" ? "federal" : "order", outline: outline, type: "calc", difficulty: difficulty || 2, generated: true,
      stem: stem, rx: rx || null, options: opts.map(function (o) { return o.v; }), answer: opts.findIndex(function (o) { return o.w === ""; }),
      rationale: rationale, whyWrong: opts.map(function (o) { return o.w; }), value: correct, source: { name: "Standard pharmacy calculation" } };
  }

  var G = {};

  /* ---- days' supply: tablets ---- */
  G.daysTabs = { label: "Days' supply — tablets/capsules", outline: "4.1", make: function () {
    var per = pick([1, 1, 1, 2]), freq = pick([1, 2, 3, 4]), days = pick([5, 7, 10, 14, 15, 20, 21, 28, 30, 45, 60, 90]);
    var qty = per * freq * days;
    var drug = pick(["lisinopril 10 mg", "metformin 500 mg", "amoxicillin 500 mg", "gabapentin 300 mg", "cephalexin 500 mg", "metoprolol tartrate 25 mg", "sertraline 50 mg"]);
    return build("calc-days-tab", "4.1", "How many days will this prescription last?", days, "days",
      "Tablets per day = " + per + " × " + freq + " = " + (per * freq) + ". Days' supply = " + qty + " ÷ " + (per * freq) + " = " + days + " days.",
      [[qty / freq, "Ignores that " + per + " tablet(s) are taken per dose."], [qty / per, "Ignores the dosing frequency (" + SIG[freq][1] + ")."], [qty * per * freq / 10, "Multiplied instead of dividing."], [days * 2, "Doubled the daily use instead of the dose."]],
      drug + " tablets\nSig: " + (per === 1 ? "i" : "ii") + " tab PO " + SIG[freq][0] + "\nDisp: #" + qty);
  }};

  /* ---- days' supply: liquid ---- */
  G.daysLiquid = { label: "Days' supply — liquids (tsp/mL)", outline: "4.1", make: function () {
    var unit = pick(["tsp", "mL", "tbsp"]), n = unit === "mL" ? pick([2.5, 5, 7.5, 10]) : pick([0.5, 1, 1, 2]);
    var ml = unit === "tsp" ? n * 5 : unit === "tbsp" ? n * 15 : n, freq = pick([2, 3, 4]);
    var days = pick([5, 7, 10, 14, 20, 30]), total = ml * freq * days;
    if (total > 480 || total !== Math.round(total)) return G.daysLiquid.make();
    return build("calc-days-liq", "4.1", "How many days will this bottle last? (1 tsp = 5 mL, 1 tbsp = 15 mL)", days, "days",
      "Dose = " + n + " " + unit + " = " + ml + " mL. Daily = " + ml + " × " + freq + " = " + (ml * freq) + " mL/day. " + total + " mL ÷ " + (ml * freq) + " = " + days + " days.",
      [[total / (n * freq), "Forgot to convert " + unit + " to mL."], [total / ml, "Forgot the dosing frequency."], [unit === "tsp" ? total / (15 * n * freq) : total / (5 * n * freq), "Used the wrong household conversion (tsp vs tbsp)."]],
      "Disp: " + total + " mL\nSig: " + n + " " + unit + " PO " + SIG[freq][0]);
  }};

  /* ---- quantity to dispense ---- */
  G.qty = { label: "Quantity to dispense", outline: "4.1", make: function () {
    var per = pick([1, 2]), freq = pick([1, 2, 3, 4]), days = pick([7, 10, 14, 30, 90]);
    var ans = per * freq * days;
    return build("calc-qty", "4.1", "How many tablets should be dispensed for a " + days + "-day supply?", ans, "tablets",
      per + " tab × " + freq + "/day = " + (per * freq) + " tabs/day × " + days + " days = " + ans + " tablets.",
      [[freq * days, "Left out the " + per + "-tablet dose."], [per * days, "Left out the frequency."], [ans + per * freq, "Added an extra day."], [ans / 2, "Halved the total."]],
      "Sig: " + (per === 1 ? "i" : "ii") + " tab PO " + SIG[freq][0] + " x " + days + " days");
  }};

  /* ---- weight-based dosing ---- */
  G.weight = { label: "Weight-based dose (lb → kg)", outline: "1.4", make: function () {
    var kg = pick([10, 11, 15, 20, 22, 25, 30, 33, 40]), lb = r1(kg * 2.2), mgkg = pick([5, 10, 12.5, 15, 20, 25, 40]);
    var dose = kg * mgkg;
    return build("calc-wt", "1.4", "A child weighs " + fmt(lb) + " lb. The ordered dose is " + mgkg + " mg/kg. What dose (mg) should the child receive? (1 kg = 2.2 lb)", dose, "mg",
      fmt(lb) + " lb ÷ 2.2 = " + kg + " kg. " + kg + " kg × " + mgkg + " mg/kg = " + fmt(dose) + " mg.",
      [[lb * mgkg, "Used pounds instead of kilograms."], [kg * mgkg / 2.2, "Converted twice (divided by 2.2 again)."], [lb / mgkg, "Divided instead of multiplying."], [dose * 2, "Doubled the dose."]], null, 2);
  }};

  /* ---- weight dose → volume ---- */
  G.weightVol = { label: "Weight-based dose → mL to give", outline: "1.4", make: function () {
    var kg = pick([10, 12, 15, 18, 20, 25]), mgkg = pick([10, 15, 20]), dose = kg * mgkg;
    var conc = pick([[100, 5], [125, 5], [250, 5], [200, 5], [160, 5], [40, 1]]);
    var ml = dose * conc[1] / conc[0];
    if (Math.abs(ml * 10 - Math.round(ml * 10)) > 1e-9) return G.weightVol.make();
    return build("calc-wtvol", "1.4", "Ordered: " + mgkg + " mg/kg per dose for a " + kg + " kg patient. Available: " + conc[0] + " mg/" + conc[1] + " mL. How many mL per dose?", ml, "mL",
      "Dose = " + kg + " × " + mgkg + " = " + dose + " mg. Volume = " + dose + " mg × (" + conc[1] + " mL / " + conc[0] + " mg) = " + fmt(ml) + " mL.",
      [[dose / conc[0], "Forgot that the concentration is per " + conc[1] + " mL."], [conc[0] * conc[1] / dose, "Inverted the ratio."], [ml * 2.2, "Converted kg to lb unnecessarily."]], null, 3);
  }};

  /* ---- concentration / volume ---- */
  G.conc = { label: "Dose → volume from concentration", outline: "4.1", make: function () {
    var c = pick([[250, 5], [125, 5], [400, 5], [10, 1], [40, 1], [50, 1], [2, 1], [100, 1]]), mult = pick([0.5, 1, 1.5, 2, 2.5, 3, 4]);
    var dose = c[0] * mult, ml = c[1] * mult;
    return build("calc-conc", "4.1", "A medication is available as " + c[0] + " mg/" + c[1] + " mL. How many mL contain " + fmt(dose) + " mg?", ml, "mL",
      fmt(dose) + " mg × (" + c[1] + " mL ÷ " + c[0] + " mg) = " + fmt(ml) + " mL.",
      [[dose / c[0], c[1] === 1 ? "Arithmetic slip." : "Ignored that the strength is per " + c[1] + " mL."], [c[0] / dose * c[1], "Inverted the proportion."], [dose * c[1] / 10, "Misplaced the decimal."]]);
  }};

  /* ---- metric conversions ---- */
  G.metric = { label: "Metric conversions (g · mg · mcg · L · mL)", outline: "4.1", make: function () {
    var t = pick([
      function () { var g = pick([0.025, 0.05, 0.125, 0.25, 0.5, 1.5, 2]); return ["How many mg are in " + g + " g?", g * 1000, "mg", "1 g = 1,000 mg → " + g + " × 1,000 = " + fmt(g * 1000) + " mg.", [[g * 100, "Used 100 instead of 1,000."], [g * 1e6, "Converted to mcg instead of mg."], [g / 1000, "Divided instead of multiplied."]]]; },
      function () { var mg = pick([0.025, 0.05, 0.088, 0.125, 0.2, 0.5]); return ["Convert " + mg + " mg to micrograms (mcg).", r2(mg * 1000), "mcg", "1 mg = 1,000 mcg → " + mg + " × 1,000 = " + fmt(mg * 1000) + " mcg.", [[r2(mg * 100), "Used 100 instead of 1,000."], [mg / 1000, "Divided instead of multiplied."], [r2(mg * 10000), "Moved the decimal four places."]]]; },
      function () { var mcg = pick([250, 500, 750, 1500, 2500]); return ["Convert " + mcg + " mcg to mg.", mcg / 1000, "mg", "1,000 mcg = 1 mg → " + mcg + " ÷ 1,000 = " + fmt(mcg / 1000) + " mg.", [[mcg / 100, "Divided by 100."], [mcg * 1000, "Multiplied instead of divided."], [mcg / 10000, "Moved the decimal too far."]]]; },
      function () { var L = pick([0.25, 0.5, 1.5, 2.5, 3]); return ["How many mL are in " + L + " L?", L * 1000, "mL", "1 L = 1,000 mL → " + fmt(L * 1000) + " mL.", [[L * 100, "Used 100 mL per L."], [L * 10, "Moved the decimal one place."], [L / 1000, "Divided instead of multiplied."]]]; },
      function () { var kg = pick([0.5, 1.2, 2.5, 3.4]); return ["How many grams are in " + kg + " kg?", kg * 1000, "g", "1 kg = 1,000 g → " + fmt(kg * 1000) + " g.", [[kg * 100, "Used 100 g per kg."], [kg * 2.2, "Converted to pounds instead."], [kg * 1e6, "Converted to mg."]]]; }
    ])();
    return build("calc-metric", "4.1", t[0], t[1], t[2], t[3], t[4], null, 1);
  }};

  /* ---- household ↔ metric ---- */
  G.household = { label: "Household ↔ metric (tsp, tbsp, fl oz, lb)", outline: "4.1", make: function () {
    var t = pick([
      function () { var oz = pick([2, 4, 6, 8, 16]); return ["How many mL are in " + oz + " fl oz? (use 1 fl oz = 30 mL)", oz * 30, "mL", oz + " × 30 = " + oz * 30 + " mL.", [[oz * 5, "Used the teaspoon conversion."], [oz * 15, "Used the tablespoon conversion."], [oz * 28.35, "Used the weight ounce (28.35 g), not fluid ounce."]]]; },
      function () { var tsp = pick([1.5, 2, 3, 4]); return ["How many mL are in " + tsp + " teaspoons?", tsp * 5, "mL", "1 tsp = 5 mL → " + fmt(tsp * 5) + " mL.", [[tsp * 15, "Used tablespoon (15 mL)."], [tsp * 30, "Used fluid ounce (30 mL)."], [tsp * 2.5, "Used half a teaspoon."]]]; },
      function () { var tb = pick([1, 2, 3]); return ["How many teaspoons equal " + tb + " tablespoon" + (tb > 1 ? "s" : "") + "?", tb * 3, "tsp", "1 tbsp = 3 tsp (15 mL ÷ 5 mL).", [[tb * 2, "There are 3, not 2, tsp per tbsp."], [tb * 5, "Confused mL with tsp."], [tb * 15, "Gave mL instead of tsp."]]]; },
      function () { var lb = pick([11, 22, 33, 44, 55, 66, 88, 110, 154, 176, 198]); return ["A patient weighs " + lb + " lb. What is the weight in kg? (1 kg = 2.2 lb)", lb / 2.2, "kg", lb + " ÷ 2.2 = " + fmt(lb / 2.2) + " kg.", [[lb * 2.2, "Multiplied instead of divided."], [lb / 2, "Rounded 2.2 to 2."], [lb / 22, "Misplaced the decimal."]]]; },
      function () { var ml = pick([15, 30, 45, 60]); return ["How many tablespoons are in " + ml + " mL?", ml / 15, "tbsp", ml + " ÷ 15 = " + fmt(ml / 15) + " tbsp.", [[ml / 5, "Gave teaspoons."], [ml / 30, "Used fluid ounces."], [ml / 10, "Used 10 mL per tbsp."]]]; }
    ])();
    return build("calc-house", "4.1", t[0], t[1], t[2], t[3], t[4], null, 1);
  }};

  /* ---- IV flow rate mL/hr ---- */
  G.ivRate = { label: "IV rate (mL/hr)", outline: "4.1", make: function () {
    var vol = pick([250, 500, 1000, 100, 50]), hrs = pick([0.5, 1, 2, 4, 5, 8, 10, 12]); var rate = vol / hrs;
    if (rate !== Math.round(rate)) return G.ivRate.make();
    var mins = hrs * 60;
    return build("calc-iv", "4.1", "Infuse " + vol + " mL over " + (hrs < 1 ? mins + " minutes" : hrs + " hour" + (hrs > 1 ? "s" : "")) + ". What is the rate in mL/hr?", rate, "mL/hr",
      "Rate = volume ÷ time = " + vol + " mL ÷ " + hrs + " hr = " + rate + " mL/hr.",
      [[vol / mins, "Gave mL/min instead of mL/hr."], [vol * hrs, "Multiplied volume by time."], [rate / 2, "Halved the rate."]]);
  }};

  /* ---- IV drip rate gtt/min ---- */
  G.ivDrip = { label: "IV drip rate (gtt/min)", outline: "4.1", make: function () {
    var df = pick([10, 15, 20, 60]), vol = pick([500, 1000, 250, 100]), hrs = pick([1, 2, 4, 5, 8, 10, 12]);
    var gtt = vol * df / (hrs * 60);
    if (Math.abs(gtt - Math.round(gtt)) > 1e-9) return G.ivDrip.make();
    return build("calc-drip", "4.1", "Infuse " + vol + " mL over " + hrs + " hr using tubing with a drop factor of " + df + " gtt/mL. What is the drip rate in gtt/min?", gtt, "gtt/min",
      "(" + vol + " mL × " + df + " gtt/mL) ÷ (" + hrs + " hr × 60 min) = " + gtt + " gtt/min.",
      [[vol * df / hrs, "Left the time in hours, not minutes."], [vol / (hrs * 60), "Forgot the drop factor."], [vol * df / (hrs * 60) * 2, "Doubled the rate."]], null, 2);
  }};

  /* ---- infusion duration ---- */
  G.ivTime = { label: "Infusion duration", outline: "4.1", make: function () {
    var rate = pick([25, 50, 75, 100, 125, 150, 200, 250]), hrs = pick([2, 4, 5, 6, 8, 10, 12]), vol = rate * hrs;
    if (vol > 1000) return G.ivTime.make();
    return build("calc-ivtime", "4.1", "A " + vol + " mL bag runs at " + rate + " mL/hr. How many hours will it last?", hrs, "hours",
      vol + " mL ÷ " + rate + " mL/hr = " + hrs + " hr.",
      [[vol * rate / 1000, "Multiplied instead of divided."], [vol / rate * 60, "Converted to minutes."], [hrs + 1, "Added an extra hour."]]);
  }};

  /* ---- percent strength (w/v) ---- */
  G.percent = { label: "Percentage strength (w/v)", outline: "4.1", make: function () {
    var p = pick([0.9, 5, 10, 2, 1, 0.45, 20, 25, 50]), ml = pick([100, 250, 500, 1000, 50]); var g = p * ml / 100;
    return build("calc-pct", "4.1", "How many grams of solute are in " + ml + " mL of a " + p + "% (w/v) solution?", g, "g",
      p + "% w/v = " + p + " g per 100 mL. " + p + " × " + ml + "/100 = " + fmt(g) + " g.",
      [[p * ml / 10, "Used 10 mL instead of 100 mL as the base."], [p * ml / 1000, "Used 1,000 mL as the base."], [p * ml, "Forgot to divide by 100."]], null, 2);
  }};

  /* ---- ratio strength ---- */
  G.ratio = { label: "Ratio strength (1:1,000 → mg/mL)", outline: "4.1", make: function () {
    var r = pick([1000, 10000, 100]), ml = pick([1, 2, 5, 10]); var mg = ml * 1000 / r;
    return build("calc-ratio", "4.1", "How many mg of drug are in " + ml + " mL of a 1:" + r.toLocaleString() + " solution? (1:" + r.toLocaleString() + " = 1 g in " + r.toLocaleString() + " mL)", mg, "mg",
      "1:" + r + " = 1 g (1,000 mg) per " + r + " mL = " + fmt(1000 / r) + " mg/mL. × " + ml + " mL = " + fmt(mg) + " mg.",
      [[ml / r, "Left the answer in grams."], [mg * 10, "Misplaced the decimal."], [ml * r / 1000, "Inverted the ratio."]], null, 3);
  }};

  /* ---- dilution C1V1 = C2V2 ---- */
  G.dilution = { label: "Dilutions (C1V1 = C2V2)", outline: "4.1", make: function () {
    var c1 = pick([10, 20, 25, 50, 70, 95]), c2 = pick([1, 2, 5, 10, 25]), v2 = pick([100, 200, 250, 500, 1000]);
    if (c2 >= c1) return G.dilution.make();
    var v1 = c2 * v2 / c1; if (Math.abs(v1 * 10 - Math.round(v1 * 10)) > 1e-9) return G.dilution.make();
    return build("calc-dil", "4.1", "How many mL of a " + c1 + "% stock solution are needed to make " + v2 + " mL of a " + c2 + "% solution?", v1, "mL",
      "C1V1 = C2V2 → V1 = (" + c2 + "% × " + v2 + " mL) ÷ " + c1 + "% = " + fmt(v1) + " mL of stock (dilute to " + v2 + " mL).",
      [[c1 * v2 / c2, "Swapped the two concentrations."], [v2 - v1, "Gave the diluent volume, not the stock volume."], [c2 * v2 / 100, "Treated the stock as 100%."]], null, 3);
  }};

  /* ---- insulin ---- */
  G.insulin = { label: "Insulin units & days' supply", outline: "1.4", make: function () {
    var t = pick([
      function () { var u = pick([10, 15, 20, 24, 25, 30, 40, 50]); return ["How many mL of U-100 insulin contain " + u + " units?", u / 100, "mL", "U-100 = 100 units/mL → " + u + " ÷ 100 = " + fmt(u / 100) + " mL.", [[u / 10, "Treated it as 10 units/mL."], [u / 1000, "Treated it as 1,000 units/mL."], [u * 100, "Multiplied instead of divided."]]]; },
      function () { var day = pick([20, 25, 40, 50]); return ["A patient injects " + day + " units of U-100 insulin per day. How many days will one 10 mL vial last? (ignore the beyond-use date)", 1000 / day, "days", "10 mL × 100 units/mL = 1,000 units ÷ " + day + " = " + fmt(1000 / day) + " days.", [[100 / day, "Used 100 units for the whole vial."], [10000 / day, "Used 10,000 units."], [1000 / day / 2, "Halved the vial."]]]; },
      function () { var day = pick([20, 25, 30, 50, 60]), pens = 5, tot = pens * 300; return ["A box has 5 × 3 mL U-100 pens. The patient uses " + day + " units daily. Days' supply? (ignore priming and beyond-use date)", tot / day, "days", "5 pens × 3 mL × 100 units/mL = 1,500 units ÷ " + day + " = " + fmt(tot / day) + " days.", [[300 / day, "Counted only one pen."], [1000 / day, "Treated the box as one 10 mL vial."], [1500 / day * 2, "Doubled the supply."]]]; }
    ])();
    if (t[1] !== Math.round(t[1] * 100) / 100) return G.insulin.make();
    return build("calc-ins", "1.4", t[0], t[1], t[2], t[3], t[4], null, 2);
  }};

  /* ---- temperature ---- */
  G.temp = { label: "Temperature (°F ↔ °C)", outline: "1.8", make: function () {
    var c = pick([2, 8, 15, 20, 25, 30, 40, -20, -25, -10, 37]);
    var f = c * 9 / 5 + 32;
    if (Math.random() < 0.5) return build("calc-temp", "1.8", "Convert " + c + " °C to °F.", f, "°F", "°F = (°C × 9/5) + 32 = (" + c + " × 1.8) + 32 = " + fmt(f) + " °F.",
      [[c * 9 / 5, "Forgot to add 32."], [(c + 32) * 5 / 9, "Used the °F→°C formula."], [c * 5 / 9 + 32, "Used 5/9 instead of 9/5."]], null, 1);
    return build("calc-temp", "1.8", "Convert " + fmt(f) + " °F to °C.", c, "°C", "°C = (°F − 32) × 5/9 = (" + fmt(f) + " − 32) × 5/9 = " + c + " °C.",
      [[(f - 32) * 9 / 5, "Used 9/5 instead of 5/9."], [f * 5 / 9 - 32, "Subtracted 32 after multiplying."], [f - 32, "Forgot to multiply by 5/9."]].map(function (x) { return [r1(x[0]), x[1]]; }), null, 1);
  }};

  /* ---- Roman numerals ---- */
  var ROM = [[100, "C"], [90, "XC"], [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
  function toRoman(n) { var s = ""; ROM.forEach(function (p) { while (n >= p[0]) { s += p[1]; n -= p[0]; } }); return s; }
  G.roman = { label: "Roman numerals", outline: "4.1", make: function () {
    var n = pick([4, 9, 14, 19, 24, 28, 30, 40, 45, 49, 60, 90, 99, 120, 140]); var r = toRoman(n);
    return build("calc-roman", "4.1", "Dispense #" + r + ". How many tablets is that?", n, "tablets", r + " = " + n + ".",
      [[n + 2, "Added a subtractive pair instead of subtracting (e.g., read IV as 6)."], [n - 10 > 0 ? n - 10 : n + 10, "Misread an X."], [n + 10, "Misread the order of numerals."]], null, 1);
  }};

  /* ---- NDC 10 → 11 digit ---- */
  G.ndc = { label: "NDC: 10-digit → 11-digit (5-4-2)", outline: "4.3", make: function () {
    function d(n) { var s = ""; for (var i = 0; i < n; i++) s += ri(0, 9); return s; }
    var fmtType = pick(["4-4-2", "5-3-2", "5-4-1"]), a, b, c, out;
    if (fmtType === "4-4-2") { a = d(4); b = d(4); c = d(2); out = "0" + a + "-" + b + "-" + c; }
    if (fmtType === "5-3-2") { a = d(5); b = d(3); c = d(2); out = a + "-0" + b + "-" + c; }
    if (fmtType === "5-4-1") { a = d(5); b = d(4); c = d(1); out = a + "-" + b + "-0" + c; }
    var orig = a + "-" + b + "-" + c;
    var w = [];
    if (fmtType !== "4-4-2") w.push([("0" + a + "-" + b + "-" + c), "Added the leading zero to the labeler segment, which already has 5 digits."]);
    if (fmtType !== "5-4-1") w.push([a + "-" + b + "-" + c + "0", "Added a trailing zero — zeros are always added to the front of the short segment."]);
    if (fmtType !== "5-3-2") w.push([a + "-" + b + "0-" + c, "Put the zero at the end of the product segment."]);
    w.push([a + "0-" + b + "-" + c, "Put the zero after the labeler code."]);
    w.push([orig.replace(/-/g, "") + "0", "Simply appended a zero to the whole number."]);
    return buildText("calc-ndc", "4.3", "Convert the 10-digit NDC " + orig + " (" + fmtType + " format) to the 11-digit 5-4-2 billing format.", out,
      w.filter(function (x) { return x[0] !== out; }).slice(0, 3),
      "The 11-digit HIPAA billing format is 5-4-2. Add one leading zero to whichever segment is short: " + fmtType + " → " + out + ". The first segment is the labeler, the second the product, the third the package.", null, 2);
  }};

  /* ---- DEA number check ---- */
  G.dea = { label: "Verify a DEA number", outline: "2.2", make: function () {
    var last = pick(["Smith", "Nguyen", "Patel", "Garcia", "Okafor", "Lee", "Brown", "Kowalski", "Ramirez", "Tanaka"]);
    var first = pick(["A", "B", "F", "G"]);
    var d = []; for (var i = 0; i < 6; i++) d.push(ri(0, 9));
    var sum = d[0] + d[2] + d[4] + 2 * (d[1] + d[3] + d[5]); var chk = sum % 10;
    var good = first + last[0] + d.join("") + chk;
    var badChk = first + last[0] + d.join("") + ((chk + pick([1, 2, 3, 7])) % 10);
    var otherLetter = pick("CDHJKMNPRTVW".split("").filter(function (x) { return x !== last[0]; }));
    var badLetter = first + otherLetter + d.join("") + chk;
    var sw = d.slice(); var t = sw[0]; sw[0] = sw[1]; sw[1] = t;
    var swSum = sw[0] + sw[2] + sw[4] + 2 * (sw[1] + sw[3] + sw[5]);
    var badSwap = first + last[0] + sw.join("") + chk;
    var opts = [[badChk, "Check digit fails: (1st+3rd+5th) + 2×(2nd+4th+6th) must end in the 7th digit."], [badLetter, "Second letter must match the first letter of the prescriber's last name (" + last[0] + ")."]];
    if (swSum % 10 !== chk) opts.push([badSwap, "Digits are transposed, so the checksum no longer ends in " + chk + "."]);
    else opts.push([first + last[0] + d.slice(0, 5).join("") + ((d[5] + 1) % 10) + chk, "Changing the 6th digit breaks the checksum."]);
    return buildText("calc-dea", "2.2", "Dr. " + ["Jordan", "Alex", "Sam", "Taylor", "Casey"][ri(0, 4)] + " " + last + " writes a C-II prescription. Which DEA number is VALID for this prescriber?", good, opts,
      "Check: (" + d[0] + "+" + d[2] + "+" + d[4] + ") + 2×(" + d[1] + "+" + d[3] + "+" + d[5] + ") = " + (d[0] + d[2] + d[4]) + " + " + 2 * (d[1] + d[3] + d[5]) + " = " + sum + " → last digit " + chk + " matches the 7th digit. The second letter (" + last[0] + ") matches the prescriber's last name.", null, 2);
  }};

  /* ---- expiration date ---- */
  G.exp = { label: "Expiration dates (month/year)", outline: "4.3", make: function () {
    var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    var m = ri(0, 11), y = 2027 + ri(0, 2); var lastDay = new Date(y, m + 1, 0).getDate();
    var good = MONTHS[m] + " " + lastDay + ", " + y;
    return buildText("calc-exp", "4.3", "A stock bottle is labeled \"EXP " + String(m + 1).padStart(2, "0") + "/" + y + ".\" Through what date may it be used (unopened, stored correctly)?", good,
      [[MONTHS[m] + " 1, " + y, "When only month/year is listed, the product is good through the LAST day of that month."],
       [MONTHS[(m + 11) % 12] + " " + new Date(m === 0 ? y - 1 : y, m, 0).getDate() + ", " + (m === 0 ? y - 1 : y), "That is the end of the previous month."],
       [MONTHS[m] + " 15, " + y, "There is no mid-month rule for manufacturer expiration dates."]],
      "Manufacturer expiration dates written as month/year mean the last day of that month (" + good + ").", null, 1);
  }};

  /* ---- BUD for multi-dose vials (USP <797>: 28 days after opening unless labeled otherwise) ---- */
  G.mdv = { label: "Multiple-dose vial beyond-use date", outline: "1.7", make: function () {
    var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    var m = ri(0, 11), dd = ri(1, 28), y = 2027;
    var d0 = new Date(y, m, dd), d1 = new Date(y, m, dd + 28);
    function s(d) { return MONTHS[d.getMonth()] + " " + d.getDate() + ", " + d.getFullYear(); }
    return buildText("calc-mdv", "1.7", "A preserved multiple-dose vial is first punctured on " + s(d0) + ". The manufacturer's labeling gives no other in-use time. Under USP <797>, what is its beyond-use date?", s(d1),
      [[s(new Date(y, m, dd + 30)), "That's 30 days; USP <797> uses 28 days."], [s(new Date(y, m, dd + 14)), "14 days is not the multiple-dose vial default."], [s(new Date(y, m + 1, 0)), "The beyond-use date counts from first puncture, not to the end of the month."], [s(new Date(y, m, dd + 21)), "21 days is not the multiple-dose vial default."], [s(new Date(y, m, dd + 27)), "Off by one — count 28 days from the puncture date."]],
      "USP <797>: once opened or needle-punctured, a multiple-dose container may be used for up to 28 days unless the manufacturer specifies otherwise. " + s(d0) + " + 28 days = " + s(d1) + ".", null, 2);
  }};

  window.MATHGEN = G;
  window.mathQuestion = function (keys) {
    keys = keys || Object.keys(G); var k = pick(keys); var q = G[k].make(); q.gen = k; q.id = q.id + "-" + Date.now().toString(36) + ri(0, 999); return q;
  };
})();
