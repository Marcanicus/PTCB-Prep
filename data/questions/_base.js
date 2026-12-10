/* ==========================================================================
   Question bank base. All questions are ORIGINAL, written for this site and
   checked against public primary sources (listed in SRC). They are NOT copied
   from real PTCE exams (confidential) or commercial question banks.

   Q(id, outline, difficulty 1-3, type, stem, options[4], answerIndex,
     rationale, whyWrong[4] (the correct slot may be ""), sourceKey, rx?)
   type: "recall" | "application" | "scenario" | "calc"
   Options are shuffled at display time, so never write "all of the above".
   ========================================================================== */
window.QBANK = window.QBANK || [];
window.SRC = {
  dailymed:  { name: "FDA drug labeling (DailyMed)", url: "https://dailymed.nlm.nih.gov/dailymed/" },
  cfr1301:   { name: "21 CFR Part 1301 — DEA registration & security", url: "https://www.ecfr.gov/current/title-21/chapter-II/part-1301" },
  cfr1304:   { name: "21 CFR Part 1304 — DEA records & inventories", url: "https://www.ecfr.gov/current/title-21/chapter-II/part-1304" },
  cfr1305:   { name: "21 CFR Part 1305 — DEA Form 222 & CSOS orders", url: "https://www.ecfr.gov/current/title-21/chapter-II/part-1305" },
  cfr1306:   { name: "21 CFR Part 1306 — controlled substance prescriptions", url: "https://www.ecfr.gov/current/title-21/chapter-II/part-1306" },
  cfr1308:   { name: "21 CFR Part 1308 — schedules of controlled substances", url: "https://www.ecfr.gov/current/title-21/chapter-II/part-1308" },
  cfr1314:   { name: "21 CFR Part 1314 — retail sale of scheduled listed chemicals (CMEA)", url: "https://www.ecfr.gov/current/title-21/chapter-II/part-1314" },
  cfr1317:   { name: "21 CFR Part 1317 — disposal of controlled substances", url: "https://www.ecfr.gov/current/title-21/chapter-II/part-1317" },
  dea:       { name: "DEA Diversion Control Division", url: "https://www.deadiversion.usdoj.gov/" },
  recalls:   { name: "FDA — Recalls background and definitions", url: "https://www.fda.gov/safety/industry-guidance-recalls/recalls-background-and-definitions" },
  dscsa:     { name: "FDA — Drug Supply Chain Security Act (DSCSA)", url: "https://www.fda.gov/drugs/drug-supply-chain-integrity/drug-supply-chain-security-act-dscsa" },
  rems:      { name: "FDA — Risk Evaluation and Mitigation Strategies (REMS)", url: "https://www.fda.gov/drugs/drug-safety-and-availability/risk-evaluation-and-mitigation-strategies-rems" },
  epa:       { name: "EPA — Management Standards for Hazardous Waste Pharmaceuticals (Subpart P)", url: "https://www.epa.gov/hwgenerators/management-standards-hazardous-waste-pharmaceuticals-and-amendment-p075-listing-nicotine" },
  pppa:      { name: "CPSC — Poison Prevention Packaging Act", url: "https://www.cpsc.gov/Business--Manufacturing/Business-Education/Poison-Prevention-Packaging" },
  hipaa:     { name: "HHS — HIPAA Privacy Rule", url: "https://www.hhs.gov/hipaa/for-professionals/privacy/index.html" },
  ndc:       { name: "FDA — National Drug Code Directory", url: "https://www.fda.gov/drugs/drug-approvals-and-databases/national-drug-code-directory" },
  orange:    { name: "FDA — Orange Book (therapeutic equivalence)", url: "https://www.fda.gov/drugs/drug-approvals-and-databases/approved-drug-products-therapeutic-equivalence-evaluations-orange-book" },
  medguide:  { name: "FDA — Medication Guides", url: "https://www.fda.gov/drugs/drug-safety-and-availability/medication-guides" },
  medwatch:  { name: "FDA — MedWatch", url: "https://www.fda.gov/safety/medwatch-fda-safety-information-and-adverse-event-reporting-program" },
  vaers:     { name: "HHS — Vaccine Adverse Event Reporting System (VAERS)", url: "https://vaers.hhs.gov/" },
  ismpHigh:  { name: "ISMP — High-Alert Medications lists", url: "https://www.ismp.org/recommendations/high-alert-medications-community-ambulatory-list" },
  ismpLasa:  { name: "ISMP — List of Confused Drug Names", url: "https://www.ismp.org/recommendations/confused-drug-names-list" },
  ismpAbbr:  { name: "ISMP — List of Error-Prone Abbreviations", url: "https://www.ismp.org/recommendations/error-prone-abbreviations-list" },
  tallman:   { name: "ISMP — Look-alike drug names with Tall Man letters", url: "https://www.ismp.org/recommendations/tall-man-letters-list" },
  tjc:       { name: "The Joint Commission — Do Not Use list", url: "https://www.jointcommission.org/resources/news-and-multimedia/fact-sheets/facts-about-do-not-use-list/" },
  cdcHands:  { name: "CDC — Hand hygiene in healthcare settings", url: "https://www.cdc.gov/clean-hands/hcp/clinical-safety/index.html" },
  cdcVax:    { name: "CDC — Vaccine Storage and Handling Toolkit", url: "https://www.cdc.gov/vaccines/hcp/storage-handling/index.html" },
  cdcAdmin:  { name: "CDC — Vaccine administration", url: "https://www.cdc.gov/vaccines/hcp/administration/index.html" },
  usp:       { name: "USP — Compounding standards <795>/<797>/<800>", url: "https://www.usp.org/compounding" },
  niosh:     { name: "NIOSH — Hazardous drugs in healthcare settings", url: "https://www.cdc.gov/niosh/healthcare/hazardous-drugs/index.html" },
  ptcb:      { name: "PTCB — PTCE Content Outline v1.4", url: "https://www.ptcb.org/lib24watch/files/pdf/168" },
  calc:      { name: "Standard pharmacy calculation" }
};
window.Q = function (id, outline, difficulty, type, stem, options, answer, rationale, whyWrong, src, rx) {
  var d = outline.charAt(0);
  window.QBANK.push({
    id: id, outline: outline, domain: d === "1" ? "meds" : d === "2" ? "federal" : d === "3" ? "safety" : "order",
    difficulty: difficulty, type: type, stem: stem, options: options, answer: answer,
    rationale: rationale, whyWrong: whyWrong, source: window.SRC[src] || { name: src }, rx: rx || null
  });
};
