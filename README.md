<div align="center">

<img src="assets/logo.svg" width="88" alt="PTCB Prep logo">

# PTCB Prep

**A mobile-first study app for the Pharmacy Technician Certification Exam (PTCE), aligned to PTCB's 2026 content outline (v1.4, effective Jan 6, 2026).**

[Live site](https://marcanicus.github.io/PTCB-Prep/) · Static HTML/CSS/JS · Works offline · MIT

</div>

## What's inside

| Page | What it does |
|---|---|
| **Home** | Test-date countdown, readiness score, daily goal, streak, and a generated "today's plan" |
| **Learn** | Original study guides for all 24 outline items, each with key points, tables, exam traps and links to primary sources |
| **Practice** | Quiz builder: by domain, outline item, difficulty, unseen, missed, due (spaced repetition) or weak spots. Tutor or test mode. |
| **Exam** | Full 90-question, 1 h 50 min simulation weighted to the 2026 domain split. Flag/review, resumes after reload, report by domain and item. |
| **Drugs** | The Top 240 list: Pill Rush (a 60-second game with a 240-square board you fill by earning 3 stars per drug), flashcards (spaced repetition), multiple-choice quiz, type-the-answer, match game, browse. Adds class, DEA schedule, look-alike pairs and correction notes. |
| **Math** | 21 generators of unlimited calculation problems (days' supply, IV rates, dosing, dilutions, NDC, DEA checks…) with worked solutions |
| **Progress** | Per-item heatmap, 30-day activity, exam trend, daily goal, and export/import backups |

Several people can share one device. Each gets a profile, and progress stays in that browser's `localStorage`. No accounts and no server.

## Content & accuracy

- All questions and guides are **original**, written for this project and tagged to an outline item. They are **not** copied from real PTCE exams (which are confidential) or from commercial question banks.
- Each question cites a primary public source: FDA labeling (DailyMed), eCFR Title 21 (DEA), EPA Subpart P, FDA DSCSA and recalls, CDC, USP, ISMP and The Joint Commission.
- `tools/validate.mjs` lints the bank on every build: schema, 4 unique options, rationale and explanations for every wrong option, outline coverage, domain mix, and a stress test of every calculation generator.
- Your professor's drug list is kept exactly as given. Added fields (class, schedule, look-alike pairs) and correction notes come from `tools/build_drugs.py`.

*Study aid only. Not affiliated with or endorsed by PTCB.*

## Develop

```bash
node build.js                 # bundle questions → data/bank.js, validate, bump offline cache
python3 -m http.server 8080   # open http://localhost:8080
```

Add questions in `data/questions/*.js` with the `Q(...)` helper documented in `data/questions/_base.js`, then run `node build.js`.

```
index.html learn.html practice.html exam.html drugs.html math.html progress.html
assets/css/theme.css      design system (dark red)
assets/js/core.js         profiles, storage, spaced repetition, shell, question renderer
assets/js/*.js            one module per page; mathgen.js = calculation generators
data/outline.js           official outline (items + weights)
data/questions/*.js       question bank source → data/bank.js
data/guides.js            study guides
data/drugs.js             Top 240 (generated)
sw.js, manifest.webmanifest   offline PWA
```

## License

MIT. See [LICENSE](LICENSE). © 2026 Marc Anthony Ilagan
