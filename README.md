<div align="center">

<img src="assets/logo.svg" width="96" alt="PTCB Prep logo">

# PTCB Prep

**A free, mobile-first study app for the Pharmacy Technician Certification Exam (PTCE),<br>aligned to PTCB's 2026 content outline (v1.4, effective Jan 6, 2026).**

[![Open the live site](https://img.shields.io/badge/▶_Open_the_live_site-c0392b?style=for-the-badge)](https://marcanicus.github.io/PTCB-Prep/)

![Questions](https://img.shields.io/badge/practice_questions-1,027-8b1e2d?style=flat-square)
![Drugs](https://img.shields.io/badge/Top_240_drugs-uses_+_side_effects-8b1e2d?style=flat-square)
![Offline](https://img.shields.io/badge/works-offline-4fbf8a?style=flat-square)
![No accounts](https://img.shields.io/badge/no_accounts-no_server-e8b866?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-b9a7a3?style=flat-square)

<img src="docs/screenshots/home.png" width="860" alt="Home screen: test-date countdown, readiness ring, daily goal, streak and today's plan">

</div>

## Highlights

<table>
<tr>
<td width="50%" valign="top">

### 💊 Every drug card teaches the drug
Flip a card to see the brand, generic, class, **what it's used for, common side effects and serious or boxed warnings**, plus DEA schedule and look-alike/sound-alike pairs.

</td>
<td width="50%" valign="top">

### 🎮 Pill Rush
A 60-second game. Right answers add time and build a combo. Miss one and it comes back later in the round. Earn 3 stars per drug to capture it, and fill the 240-square board.

</td>
</tr>
<tr>
<td><img src="docs/screenshots/drug-card.png" alt="Flashcard back for hydroxychloroquine showing uses, side effects and serious effects"></td>
<td><img src="docs/screenshots/pill-rush.png" alt="Pill Rush start screen with the 240-square board"></td>
</tr>
</table>

<p align="center"><img src="docs/screenshots/pill-rush-play.png" width="720" alt="A Pill Rush question: Imdur, with four generic-name choices"></p>

## What's inside

| | Page | What it does |
|---|---|---|
| 🏠 | **Home** | Test-date countdown, readiness score, daily goal, streak and a generated "today's plan" |
| 📖 | **Learn** | Original study guides for all 24 outline items: key points, tables, exam traps and links to primary sources |
| ✏️ | **Practice** | Quiz builder by domain, outline item, difficulty, unseen, missed, due (spaced repetition) or weak spots. Tutor or test mode |
| ⏱️ | **Exam** | Full 90-question, 1 h 50 min simulation weighted to the 2026 domain split. Flag and review, resumes after reload, report by domain and item |
| 💊 | **Drugs** | The Top 240: Pill Rush, flashcards (spaced repetition), multiple-choice quiz, type-the-answer, match game and a searchable list (search by use, e.g. "gout") |
| 🧮 | **Math** | 21 generators of unlimited calculation problems (days' supply, IV rates, dosing, dilutions, NDC, DEA checks…) with worked solutions |
| 📈 | **Progress** | Per-item heatmap, 30-day activity, exam trend, daily goal, and export/import backups |

Several people can share one device. Each gets a profile, and progress stays in that browser's `localStorage`. No accounts and no server. Add it to your home screen to use it like an app, even offline.

## Content & accuracy

- All questions and guides are **original**, written for this project and tagged to an outline item. They are **not** copied from real PTCE exams (which are confidential) or from commercial question banks.
- Each question cites a primary public source: FDA labeling (DailyMed), eCFR Title 21 (DEA), EPA Subpart P, FDA DSCSA and recalls, CDC, USP, ISMP and The Joint Commission.
- `tools/validate.mjs` lints the bank on every build: schema, 4 unique options, rationale and explanations for every wrong option, outline coverage, domain mix, and a stress test of every calculation generator.
- Your professor's drug list is kept exactly as given. Added fields (class, schedule, look-alike pairs, correction notes) come from `tools/build_drugs.py`. Uses and side effects come from `tools/drug_clinical.py`, summarized from FDA labeling, with boxed warnings marked "Boxed:".

> [!NOTE]
> Study aid only. Not medical advice, and not affiliated with or endorsed by PTCB.

## Develop

```bash
node build.js                    # bundle questions → data/bank.js, validate, bump offline cache
python3 -I tools/build_drugs.py  # regenerate data/drugs.js after editing drug data
python3 -m http.server 8080      # open http://localhost:8080
```

Add questions in `data/questions/*.js` with the `Q(...)` helper documented in `data/questions/_base.js`, then run `node build.js`. Pushing to `main` publishes the site on GitHub Pages.

<details>
<summary>Project layout</summary>

```
index.html learn.html practice.html exam.html drugs.html math.html progress.html
assets/css/theme.css      design system (dark red)
assets/js/core.js         profiles, storage, spaced repetition, shell, question renderer
assets/js/*.js            one module per page; mathgen.js = calculation generators
data/outline.js           official outline (items + weights)
data/questions/*.js       question bank source → data/bank.js
data/guides.js            study guides
data/drugs.js             Top 240 (generated by tools/build_drugs.py)
tools/drug_clinical.py    uses and side effects for the Top 240
docs/screenshots/         images for this README
sw.js, manifest.webmanifest   offline PWA
```

</details>

## License

MIT. See [LICENSE](LICENSE). © 2026 Marc Anthony Ilagan
