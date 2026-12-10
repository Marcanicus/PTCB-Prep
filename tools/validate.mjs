#!/usr/bin/env node
/* Bank linter. Run: node tools/validate.mjs
   Checks: schema, 4 unique options, answer index, whyWrong alignment, no "all/none of the
   above", unique ids, no duplicate stems, every outline item covered, domain mix vs weights,
   and stress-tests every calculation generator. Exits non-zero on any error. */
import { readFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const ctx = { window: {}, console };
ctx.window.window = ctx.window;
vm.createContext(ctx);
const run = (f) => vm.runInContext(readFileSync(join(root, f), "utf8").replace(/^window\./gm, "window."), ctx, { filename: f });
// expose window.* as globals inside the sandbox
vm.runInContext("var window = this.window;", ctx);
run("data/outline.js");
run("data/questions/_base.js");
const qfiles = readdirSync(join(root, "data/questions")).filter((f) => f.endsWith(".js") && f !== "_base.js").sort();
for (const f of qfiles) { vm.runInContext("var Q = window.Q;", ctx); run("data/questions/" + f); }
run("assets/js/mathgen.js");

const W = ctx.window, O = W.OUTLINE, B = W.QBANK;
const errors = [], warns = [];
const items = new Set(); O.domains.forEach((d) => d.items.forEach((i) => items.add(i.id)));
const ids = new Set(), stems = new Map();
const banned = /\b(all|none|both) of the (above|following)\b/i;

for (const q of B) {
  const where = q.id || "(no id)";
  if (!q.id) errors.push(where + ": missing id");
  if (ids.has(q.id)) errors.push(where + ": duplicate id"); ids.add(q.id);
  if (!items.has(q.outline)) errors.push(where + ": unknown outline " + q.outline);
  if (![1, 2, 3].includes(q.difficulty)) errors.push(where + ": bad difficulty");
  if (!["recall", "application", "scenario", "calc"].includes(q.type)) errors.push(where + ": bad type " + q.type);
  if (!q.stem || q.stem.length < 8) errors.push(where + ": stem too short");
  if (!Array.isArray(q.options) || q.options.length !== 4) errors.push(where + ": needs exactly 4 options");
  else {
    const exact = q.options.map((o) => String(o).trim());
    if (new Set(exact).size !== 4) errors.push(where + ": duplicate options");
    else if (new Set(exact.map((o) => o.toLowerCase())).size !== 4 && !/tall man/i.test(q.stem + q.rationale)) warns.push(where + ": options differ only by case");
    if (q.options.some((o) => !String(o).trim())) errors.push(where + ": empty option");
    if (q.options.some((o) => banned.test(o))) errors.push(where + ": uses all/none/both of the above (options are shuffled)");
  }
  if (!(q.answer >= 0 && q.answer < 4)) errors.push(where + ": answer index out of range");
  if (!q.rationale || q.rationale.length < 10) errors.push(where + ": missing rationale");
  if (!Array.isArray(q.whyWrong) || q.whyWrong.length !== 4) errors.push(where + ": whyWrong must have 4 entries");
  else q.whyWrong.forEach((w, i) => { if (i !== q.answer && !String(w).trim()) errors.push(where + ": whyWrong[" + i + "] empty for a wrong option"); });
  if (!q.source || !q.source.name) errors.push(where + ": missing source");
  const s = q.stem.trim().toLowerCase();
  if (stems.has(s)) warns.push(where + ": same stem as " + stems.get(s)); else stems.set(s, q.id);
}

// coverage + mix
const per = {}, perDom = {};
B.forEach((q) => { per[q.outline] = (per[q.outline] || 0) + 1; perDom[q.domain] = (perDom[q.domain] || 0) + 1; });
items.forEach((i) => { if (!per[i]) errors.push("outline " + i + " has NO questions"); else if (per[i] < 8) warns.push("outline " + i + " has only " + per[i] + " questions"); });
const total = B.length;
console.log("\nQuestion bank: " + total + " written questions in " + qfiles.length + " files\n");
O.domains.forEach((d) => {
  const n = perDom[d.id] || 0, pct = (100 * n / total).toFixed(1);
  console.log("  " + d.name.padEnd(36) + String(n).padStart(4) + "  (" + pct + "% of bank · exam weight " + d.weight + "%)");
  console.log("     " + d.items.map((i) => i.id + ":" + (per[i.id] || 0)).join("  "));
});
const types = {}; B.forEach((q) => (types[q.type] = (types[q.type] || 0) + 1));
const appl = (types.application || 0) + (types.scenario || 0) + (types.calc || 0);
console.log("\n  Types: " + JSON.stringify(types) + " → application/scenario/calc = " + (100 * appl / total).toFixed(0) + "%");

// generators
const G = W.MATHGEN; let gbad = 0;
for (const k of Object.keys(G)) {
  for (let i = 0; i < 1500; i++) {
    let q; try { q = G[k].make(); } catch (e) { gbad++; errors.push("generator " + k + " threw: " + e.message); break; }
    const u = new Set(q.options);
    if (q.options.length !== 4 || u.size !== 4 || !(q.answer >= 0 && q.answer < 4) || q.options.some((o) => /NaN|Infinity|undefined/.test(o))) { gbad++; if (gbad < 5) errors.push("generator " + k + " bad output: " + JSON.stringify(q.options)); }
    if (!items.has(q.outline)) { errors.push("generator " + k + " bad outline"); break; }
  }
}
console.log("  Generators: " + Object.keys(G).length + " × 1500 runs, " + gbad + " bad\n");

warns.forEach((w) => console.log("  warn  " + w));
errors.forEach((e) => console.log("  ERROR " + e));
console.log(errors.length ? "\n✗ " + errors.length + " error(s)" : "\n✓ bank valid");
process.exit(errors.length ? 1 : 0);
