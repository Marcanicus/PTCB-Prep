#!/usr/bin/env node
/* Syncs the shared header/footer partials into every page so the markup is
   inline in the served HTML (works via file:// and over any server, no runtime
   fetch). Idempotent: re-run after editing partials/header.html or
   partials/footer.html.
     node build.js
   Markers used in each page:
     <!--PTCE_HEADER-->   replaces with the full <header> block
     <!--PTCE_FOOTER-->   replaces with the full <footer> block
   The partial source files (partials/*.html) are the single source of truth. */
const fs = require("fs");
const path = require("path");

const root = __dirname;
const headerHtml = fs.readFileSync(path.join(root, "partials/header.html"), "utf8");
const footerHtml = fs.readFileSync(path.join(root, "partials/footer.html"), "utf8");
const HEADER = "<!--PTCE_HEADER-->";
const FOOTER = "<!--PTCE_FOOTER-->";

function stripComment(s) {
  // Partial files hold the raw block; ensure we don't double-wrap.
  return s.trim();
}

const pages = ["index.html", "drugs.html", "flashcards.html", "calculations.html", "exam.html", "textbook.html", "pht060.html", "pht062.html", "review.html", "progress.html"];

for (const page of pages) {
  const file = path.join(root, page);
  let html = fs.readFileSync(file, "utf8");
  const before = html;

  // Deduplicate: if a header/footer block already exists before the marker,
  // remove the older one so the marker replacement is the single source.
  const hdrRe = /<!-- ===== Top bar ===== -->\s*<header[\s\S]*?<\/header>/g;
  const ftrRe = /<!-- ===== Footer ===== -->\s*<footer[\s\S]*?<\/footer>/g;
  let hdrMatches = html.match(hdrRe);
  if (hdrMatches && hdrMatches.length > 1) {
    // Keep the one immediately before the marker; remove earlier ones.
    const markerIdx = html.indexOf(HEADER);
    if (markerIdx !== -1) {
      const beforeMarker = html.slice(0, markerIdx);
      const afterMarker = html.slice(markerIdx);
      // Remove all header blocks in beforeMarker
      html = beforeMarker.replace(hdrRe, "") + "\n" + afterMarker;
    }
  }
  let ftrMatches = html.match(ftrRe);
  if (ftrMatches && ftrMatches.length > 1) {
    const markerIdx = html.indexOf(FOOTER);
    if (markerIdx !== -1) {
      const beforeMarker = html.slice(0, markerIdx);
      const afterMarker = html.slice(markerIdx);
      html = beforeMarker.replace(ftrRe, "") + "\n" + afterMarker;
    }
  }

  if (html.includes(HEADER)) {
    // If the marker is immediately followed by an existing header block, swap it;
    // otherwise (fresh page) just insert the header after the marker.
    const hasBlock = new RegExp(HEADER + "[\\s\\S]*?</header>").test(html);
    html = hasBlock
      ? html.replace(new RegExp(HEADER + "[\\s\\S]*?</header>"), HEADER + "\n" + stripComment(headerHtml))
      : html.replace(HEADER, HEADER + "\n" + stripComment(headerHtml));
  } else {
    const mainRe = /<main[^>]*>/;
    if (mainRe.test(html)) {
      html = html.replace(mainRe, HEADER + "\n" + stripComment(headerHtml) + "\n\n  <main");
    } else {
      html = html.replace("</body>", HEADER + "\n" + stripComment(headerHtml) + "\n</body>");
    }
  }

  if (html.includes(FOOTER)) {
    const hasBlock = new RegExp(FOOTER + "[\\s\\S]*?</footer>").test(html);
    html = hasBlock
      ? html.replace(new RegExp(FOOTER + "[\\s\\S]*?</footer>"), FOOTER + "\n" + stripComment(footerHtml))
      : html.replace(FOOTER, FOOTER + "\n" + stripComment(footerHtml));
  } else {
    html = html.replace("</body>", FOOTER + "\n" + stripComment(footerHtml) + "\n</body>");
  }

  if (html !== before) {
    fs.writeFileSync(file, html);
    console.log("updated", page);
  }
}
console.log("Done. Partial header/footer are now inline in each page.");
