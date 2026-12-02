# PTCB Prep

A static study site for the Pharmacy Technician (PTCB/PTCE) exam prep.

**Live site:** https://marcanicus.github.io/PTCB-Prep/

## Pages
- **Home** (`index.html`) — overview and quick links
- **Brand ↔ Generic** (`drugs.html`) — drug name matching reference
- **Calculations** (`calculations.html`) — dosage / unit-conversion practice
- **Mock Exam** (`exam.html`) — timed multiple-choice practice set

## How it's built
Pure static HTML/CSS/JS. The shared header and footer live in `partials/`
and are inlined into each page by `node build.js` (run it after editing a
partial, then push `main` and `gh-pages`).

The site is served via GitHub Pages from the `gh-pages` branch.

> Study aid only — not a substitute for the official PTCB exam or a pharmacy
> technician's clinical judgment.
