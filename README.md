<div align="center">

# 📋 PTCB Prep

> A static study site for the **Pharmacy Technician Certification Examination** (PTCE / PTCB)

[![Live Site](https://img.shields.io/badge/Live%20Site-PTCB--Prep-2d7ff9?style=for-the-badge)](https://marcanicus.github.io/PTCB-Prep/)
[![HTML](https://img.shields.io/badge/HTML-5-E34F26?style=for-the-badge)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS](https://img.shields.io/badge/CSS-3-264DE4?style=for-the-badge)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-ECMA-323330?style=for-the-badge)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Hosted](https://img.shields.io/badge/GitHub%20-Pages-24292E?style=for-the-badge)](https://pages.github.com/)
[![License](https://img.shields.io/badge/License-MIT-2ea44f?style=for-the-badge)](LICENSE)

**Built by [Marc Anthony Ilagan](https://github.com/Marcanicus) · Future Pharmacy Technician**

</div>

<br>

<div align="center">
  <img src="assets/screenshot-home.png" alt="PTCB Prep home page" width="100%" style="border-radius: 16px; border: 1px solid rgba(255,255,255,0.08); box-shadow: 0 10px 40px rgba(0,0,0,0.55); display: block;" />
</div>

<br>

---

## ✨ What it is

PTCB Prep is a lightweight, dependency-free study site that helps pharmacy
technicians-in-training prep for the PTCB certification exam. No frameworks,
no build pipeline beyond a single `node build.js` step, no runtime
dependencies. Open the pages, study, pass.

The site covers the four areas that show up on the exam:

| Area | Page | What it does |
|---|---|---|
| **Drug knowledge** | [`drugs.html`](drugs.html) | Brand ↔ Generic name matching reference |
| **Math / dosage** | [`calculations.html`](calculations.html) | Unit-conversion and dosage calc practice |
| **Exam practice** | [`exam.html`](exam.html) | Timed multiple-choice mock exam |
| **Course reference** | [`pht060.html`](pht060.html) · [`pht062.html`](pht062.html) | PHT 060 / PHT 062 content extracted from course PDFs |

---

## 🚀 Live site

> **https://marcanicus.github.io/PTCB-Prep/**

Served via **GitHub Pages** from the `gh-pages` branch. Every push to `main`
triggers `build.js`, which inlines the shared header/footer partials into
each page and redeploys.

---

## 📁 Structure

```
PTCB-Prep/
├── index.html            # Home page — hero + quick links
├── drugs.html            # Brand ↔ Generic reference
├── calculations.html     # Dosage / unit-conversion practice
├── exam.html             # Timed mock exam
├── pht060.html           # PHT 060 course content
├── pht062.html           # PHT 062 course content
├── build.js              # Inlines partials/ into each page
├── partials/
│   ├── header.html       # Shared site header
│   └── footer.html       # Shared site footer
└── assets/
    ├── theme.css         # Shared design tokens
    └── theme.js          # Shared interactions
```

Pure **static HTML / CSS / JS**. No server, no database, no runtime
dependencies. The only Node dependency is `build.js`, which runs locally and
produces the final page output.

---

## 🛠️ Development

```bash
# install nothing, clone and build
git clone https://github.com/Marcanicus/PTCB-Prep.git
cd PTCB-Prep
node build.js
```

`build.js` reads each page, replaces the `<!--PTCE_HEADER-->` and
`<!--PTCE_FOOTER-->` markers with the matching partial, and writes the
final HTML. Edit a partial, re-run the build, push `main` and the site
redeploys from `gh-pages`.

To run locally without pushing:

```bash
node build.js
python3 -m http.server 8080
# open http://localhost:8080
```

---

## 📐 Design

The site follows a **dark, clinical palette** with a single accent color, a
sticky top bar, and a terminal-styled hero on the home page. Design tokens
live in `assets/theme.css` so pages share one look without duplication.

> *Study aid only — not a substitute for the official PTCB exam or a
> pharmacy technician's clinical judgment.*

---

<div align="center">

## 📄 License

MIT — see [LICENSE](LICENSE)

**© 2026 Marc Anthony Ilagan** · [GitHub](https://github.com/Marcanicus) · [Site](https://marcanicus.github.io/PTCB-Prep/)

</div>
