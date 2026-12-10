/* Original study guides for every PTCE 2026 outline item. Written for this site.
   Each guide: { id, key: [bullets], tables: [{title, head:[], rows:[[]]}], traps: [bullets], src: [sourceKeys] } */
window.GUIDES = {
"1.1": {
  intro: "About a third of the exam is Medications, and names and classes come up everywhere. Learn the stems (suffixes); they unlock whole classes at once.",
  tables: [{ title: "High-yield stems", head: ["Stem", "Class", "Examples (Top 240)"], rows: [
    ["-pril", "ACE inhibitor", "lisinopril, enalapril, benazepril, ramipril, quinapril"],
    ["-sartan", "ARB", "losartan, valsartan, olmesartan, irbesartan, telmisartan"],
    ["-olol / -alol / -ilol", "Beta blocker", "metoprolol, atenolol, propranolol, labetalol, carvedilol"],
    ["-dipine", "Calcium channel blocker (dihydropyridine)", "amlodipine, nifedipine, felodipine"],
    ["-statin", "HMG-CoA reductase inhibitor", "atorvastatin, rosuvastatin, simvastatin, pravastatin"],
    ["-prazole", "Proton pump inhibitor", "omeprazole, pantoprazole, esomeprazole, lansoprazole"],
    ["-tidine", "H2 blocker", "famotidine"],
    ["-gliptin", "DPP-4 inhibitor", "sitagliptin, saxagliptin"],
    ["-gliflozin", "SGLT2 inhibitor", "empagliflozin"],
    ["-glutide", "GLP-1 receptor agonist", "liraglutide, dulaglutide"],
    ["-azepam / -azolam", "Benzodiazepine", "lorazepam, diazepam, clonazepam, alprazolam"],
    ["-floxacin", "Fluoroquinolone", "ciprofloxacin, levofloxacin, moxifloxacin"],
    ["-cycline", "Tetracycline", "doxycycline, minocycline"],
    ["-mycin / -thromycin", "Macrolide (azithro-, clarithro-)", "azithromycin, clarithromycin"],
    ["cef- / ceph-", "Cephalosporin", "cephalexin, cefdinir"],
    ["-dronate", "Bisphosphonate", "alendronate, risedronate, ibandronate"],
    ["-triptan", "Triptan (migraine)", "sumatriptan, rizatriptan"],
    ["-osin", "Alpha-1 blocker", "tamsulosin, doxazosin, terazosin, prazosin, alfuzosin"],
    ["-asteride", "5-alpha reductase inhibitor", "finasteride, dutasteride"],
    ["-afil", "PDE-5 inhibitor", "sildenafil, tadalafil, vardenafil"],
    ["-xaban", "Factor Xa inhibitor", "apixaban, rivaroxaban, edoxaban"],
    ["-lukast", "Leukotriene receptor antagonist", "montelukast"]
  ]}],
  key: [
    "Brand → generic for the professor's Top 240 is drilled on the Drugs page. Aim for automatic recall in both directions.",
    "Salt and release form matter: metoprolol tartrate (Lopressor, IR) vs metoprolol succinate (Toprol XL, ER).",
    "Combination brands to know: Hyzaar (losartan/HCTZ), Zestoretic (lisinopril/HCTZ), Avalide (irbesartan/HCTZ), Janumet (sitagliptin/metformin), Advair (fluticasone/salmeterol), Combivent (albuterol/ipratropium), Augmentin (amoxicillin/clavulanate), Suboxone (buprenorphine/naloxone), Percocet (oxycodone/APAP), Norco/Vicodin (hydrocodone/APAP).",
    "Antiplatelets (clopidogrel, prasugrel, ticagrelor) are not anticoagulants (warfarin, apixaban, rivaroxaban, dabigatran, edoxaban, enoxaparin)."
  ],
  traps: ["Celexa (citalopram) vs Celebrex (celecoxib)", "Lexapro is escitalopram, not citalopram", "Humalog = lispro, NovoLog = aspart", "Tamsulosin is BPH-only (no BP indication); doxazosin and terazosin treat both"],
  src: ["dailymed"]
},
"1.2": {
  intro: "A therapeutic duplication is two drugs that do the same job: the same drug under two names, or two drugs from the same class. Spotting them is a technician skill. Resolving them is the pharmacist's job.",
  key: [
    "Same drug, two names: Prinivil + Zestril (both lisinopril), Wellbutrin + Zyban (both bupropion), Zyloprim + allopurinol.",
    "Same class: two SSRIs, two statins, two PPIs, two ACE inhibitors, two beta blockers, two benzodiazepines, two sulfonylureas.",
    "Same mechanism across classes: ACE inhibitor + ARB (dual RAS blockade, which raises the risk of high potassium and kidney injury).",
    "Hidden duplicates: acetaminophen in Percocet, Norco, Tylenol #3 and many OTC 'PM' or cold products. Track the total daily APAP.",
    "Intentional combinations are NOT duplications: ACE inhibitor + thiazide, metformin + DPP-4 inhibitor, statin + ezetimibe, ICS + LABA.",
    "Two prescribers for the same class is a red flag (also for misuse with controlled substances)."
  ],
  traps: ["Two different names don't mean two different drugs", "A duplication alert goes to the pharmacist. Never override it yourself."],
  src: ["dailymed"]
},
"1.3": {
  intro: "The outline names drug–drug, drug–supplement, drug–lab, drug–nutrient and drug–disease interactions. Learn the classic pairs.",
  tables: [{ title: "Classic interactions", head: ["Combination", "Result"], rows: [
    ["PDE-5 inhibitor + nitrate", "Severe hypotension (contraindicated)"],
    ["Warfarin + SMX/TMP, fluconazole, metronidazole, amiodarone", "INR rises, so bleeding risk rises"],
    ["Warfarin + NSAIDs or aspirin", "Bleeding"],
    ["Warfarin + swings in vitamin K intake", "INR swings. Keep intake consistent."],
    ["Metronidazole + alcohol", "Disulfiram-like reaction"],
    ["Tetracyclines / fluoroquinolones + Ca, Mg, Al, Fe", "Chelation, so less antibiotic is absorbed"],
    ["Levothyroxine + calcium or iron", "Lower absorption. Separate by about 4 hours."],
    ["Simvastatin/lovastatin + clarithromycin, azoles, grapefruit", "Statin levels rise, so myopathy/rhabdo risk rises"],
    ["Tizanidine + ciprofloxacin", "Contraindicated (CYP1A2), causing severe hypotension and sedation"],
    ["Clopidogrel + omeprazole/esomeprazole", "Less antiplatelet effect (avoid)"],
    ["ACE inhibitor/ARB + spironolactone, K supplements, salt substitutes", "Hyperkalemia"],
    ["SSRI/SNRI + tramadol, triptans, MAOIs, St. John's wort", "Serotonin syndrome"],
    ["Opioid + benzodiazepine", "Boxed warning: respiratory depression, death"],
    ["Digoxin + amiodarone", "Digoxin levels rise"],
    ["Lithium + NSAIDs", "Lithium levels rise"],
    ["MAOI + tyramine foods", "Hypertensive crisis"],
    ["St. John's wort + oral contraceptives", "Contraceptive failure (enzyme induction)"],
    ["Biotin + immunoassays", "False lab results (drug–lab)"]
  ]}, { title: "Drug–disease cautions", head: ["Drug", "Avoid / caution in"], rows: [
    ["Nonselective beta blockers (propranolol)", "Asthma"], ["Decongestants", "Uncontrolled hypertension"], ["Bupropion", "Seizure disorders, eating disorders"],
    ["Anticholinergics (oxybutynin)", "Narrow-angle glaucoma, urinary retention"], ["ACE inhibitors / ARBs", "Pregnancy; ACE-inhibitor angioedema history"],
    ["Pioglitazone", "Heart failure (boxed)"], ["Metformin", "Severe kidney impairment; iodinated contrast"], ["Fluoroquinolones", "Myasthenia gravis"],
    ["Combined oral contraceptives", "Smokers over 35"], ["NSAIDs", "GI ulcers/bleeding, kidney disease, heart failure"]
  ]}],
  key: ["The technician's job is to notice the alert and route it to the pharmacist."],
  traps: ["Patients on warfarin can eat greens. The key is keeping intake consistent.", "Don't confuse chelation (separate the doses) with a contraindication (never combine)."],
  src: ["dailymed"]
},
"1.4": {
  intro: "Covers strengths, dosage forms, routes, special handling, special administration and duration of therapy. Several items here involve calculations (marked * on the outline).",
  tables: [{ title: "Release forms: swallow whole", head: ["Label", "Meaning"], rows: [
    ["XL, XR, ER, SR, CR, LA, 24", "Extended or controlled release. Do not crush or chew."], ["EC / DR", "Enteric-coated / delayed release. Do not crush."],
    ["ODT", "Dissolves on the tongue"], ["SL", "Under the tongue (nitroglycerin)"], ["Buccal", "Between cheek and gum"]
  ]}, { title: "Special administration", head: ["Drug", "How"], rows: [
    ["Alendronate / risedronate", "AM, empty stomach, 6–8 oz plain water, upright 30 min, nothing else for 30 min"],
    ["Levothyroxine", "Empty stomach, 30–60 min before breakfast, same time daily"],
    ["PPIs", "30–60 min before a meal"],
    ["Nitroglycerin SL", "1 tab at onset; may repeat q5min, up to 3 tabs in 15 min; call 911 if no better 5 min after the first dose"],
    ["Fentanyl patch (Duragesic)", "Change q72h; opioid-tolerant only; avoid heat; never cut"],
    ["Lidocaine 5% patch", "Up to 3 patches, 12 h on / 12 h off"],
    ["Methotrexate (RA)", "Once WEEKLY, never daily"],
    ["Inhaled corticosteroids", "Rinse and spit after use"],
    ["Spiriva HandiHaler", "Capsule goes in the device and is never swallowed"],
    ["Benzonatate", "Swallow whole; chewing numbs the mouth (choking risk)"],
    ["Concerta", "Swallow whole; the empty shell may appear in stool"],
    ["Azithromycin Z-Pak", "500 mg day 1, then 250 mg days 2–5 (6 tablets)"],
    ["Medrol Dosepak", "6-day taper, 21 × 4 mg tablets"]
  ]}],
  key: ["Routes: PO, SL, buccal, topical, transdermal, ophthalmic (eye), otic (ear), nasal, inhaled, rectal, vaginal, subcut, IM, IV, intradermal.",
        "Ophthalmic products are sterile and may be used in the ear if prescribed. Otic products must never go in the eye.",
        "Weight-based dosing: lb ÷ 2.2 = kg, then × mg/kg. Practice it on the Math page."],
  traps: ["Toprol XL ≠ Lopressor", "Crushing an ER opioid can be fatal", "'Weekly' vs 'daily' mix-ups (methotrexate, alendronate)"],
  src: ["dailymed", "ismpAbbr"]
},
"1.5": {
  intro: "Know the signature side effect or boxed warning for each major class. Exam questions often describe a symptom and ask which drug caused it.",
  tables: [{ title: "Signature effects", head: ["Drug / class", "Effect to know"], rows: [
    ["ACE inhibitors", "Dry cough, angioedema, hyperkalemia"], ["Dihydropyridine CCBs (amlodipine)", "Ankle edema"], ["Statins", "Myalgia, rarely rhabdomyolysis"],
    ["Fluoroquinolones", "BOXED: tendon rupture, neuropathy, CNS effects; worsens myasthenia gravis"], ["Amiodarone", "Lung, liver and thyroid toxicity; photosensitivity; blue-gray skin"],
    ["Digoxin toxicity", "Nausea, confusion, yellow-green halos"], ["Lamotrigine", "BOXED: serious rash/SJS"], ["Carbamazepine", "BOXED: SJS/TEN (HLA-B*1502), blood disorders"],
    ["Phenytoin", "Gingival hyperplasia"], ["Metformin", "GI upset; BOXED: lactic acidosis"], ["Sulfonylureas", "Hypoglycemia"], ["SGLT2 inhibitors", "Genital yeast infections, UTIs"],
    ["GLP-1 agonists", "Nausea; BOXED: thyroid C-cell tumors"], ["Pioglitazone", "BOXED: heart failure; edema"], ["Antidepressants", "BOXED: suicidality in patients < 25; Med Guide"],
    ["Bupropion", "Seizures"], ["Trazodone", "Priapism"], ["Metoclopramide", "BOXED: tardive dyskinesia"], ["Zolpidem / eszopiclone", "BOXED: complex sleep behaviors"],
    ["Montelukast", "BOXED: neuropsychiatric events"], ["Promethazine", "BOXED: kids < 2 (respiratory depression); tissue injury (injection)"],
    ["Loop/thiazide diuretics", "Hypokalemia; HCTZ also hyperuricemia"], ["Spironolactone", "Hyperkalemia, gynecomastia"], ["Beta blockers", "Bradycardia, fatigue; mask hypoglycemia"],
    ["Clonidine", "Rebound hypertension if stopped abruptly"], ["Doxycycline, SMX/TMP, HCTZ, amiodarone", "Photosensitivity"],
    ["Phenazopyridine", "Orange-red urine (stains contact lenses)"], ["Nitrofurantoin", "Brown urine"], ["Fentanyl patch", "Heat raises absorption; contraindicated if opioid-naive"],
    ["Opioids", "Constipation, sedation, respiratory depression"], ["Bisphosphonates", "Esophageal irritation"]
  ]}],
  key: ["Side effect = predictable and not immune-mediated (drowsiness, dry mouth). Allergy = immune-mediated (hives, swelling, anaphylaxis).",
        "Allergy cross-checks: penicillin allergy → amoxicillin and Augmentin. Sulfa antibiotic allergy → SMX/TMP."],
  traps: ["ARBs rarely cause cough, which is why they replace ACE inhibitors", "Spironolactone and triamterene RAISE potassium; furosemide and HCTZ LOWER it"],
  src: ["dailymed", "medguide"]
},
"1.6": {
  intro: "Match each drug to what it treats. Watch for drugs with two indications and for 'prevent vs treat' wording.",
  tables: [{ title: "Indication pairs worth memorizing", head: ["Drug", "Indication"], rows: [
    ["Tadalafil", "ED and BPH"], ["Sildenafil", "ED (Viagra) and PAH (Revatio)"], ["Topiramate, propranolol", "Migraine PREVENTION"], ["Sumatriptan, rizatriptan", "Migraine attack (abortive)"],
    ["Isosorbide mononitrate", "Angina PREVENTION"], ["Nitroglycerin SL", "Acute angina"], ["Allopurinol, febuxostat", "Gout prevention (lower uric acid)"], ["Colchicine", "Gout flares/prophylaxis"],
    ["Lamotrigine, divalproex", "Seizures and bipolar"], ["Gabapentin", "Seizures, post-herpetic neuralgia"], ["Pregabalin", "Neuropathic pain, fibromyalgia, seizures (C-V)"],
    ["Buprenorphine/naloxone", "Opioid use disorder"], ["Varenicline", "Smoking cessation"], ["Hydroxychloroquine", "Lupus, RA (antimalarial)"], ["Methotrexate (low dose)", "RA, psoriasis — WEEKLY"],
    ["Benztropine", "Parkinson's and drug-induced EPS"], ["Ropinirole, pramipexole", "Parkinson's and restless legs"], ["Donepezil, rivastigmine, memantine", "Alzheimer's"],
    ["Montelukast", "Asthma, allergic rhinitis"], ["Roflumilast", "COPD exacerbation prevention"], ["Tiotropium", "COPD (maintenance)"], ["Albuterol", "Rescue bronchodilator"],
    ["Latanoprost, travoprost", "Glaucoma"], ["Olopatadine", "Allergic conjunctivitis"], ["Ondansetron, promethazine", "Nausea/vomiting"], ["Meclizine", "Vertigo"],
    ["Oseltamivir", "Influenza (start ≤ 48 h)"], ["Valacyclovir, acyclovir", "Herpes, shingles"], ["Mirabegron, oxybutynin, solifenacin, tolterodine", "Overactive bladder"],
    ["Finasteride, dutasteride, tamsulosin", "BPH"], ["Raloxifene, bisphosphonates", "Osteoporosis"], ["Dicyclomine", "IBS cramping"], ["Prazosin", "HTN; off-label PTSD nightmares"],
    ["Guanfacine ER, atomoxetine, stimulants", "ADHD"], ["DOACs", "AFib stroke prevention, DVT/PE"], ["Clopidogrel, ticagrelor, prasugrel", "Prevent clots after ACS/stents"]
  ]}],
  key: [], traps: ["'Prevents' vs 'treats an attack' is a favorite trap"], src: ["dailymed"]
},
"1.7": {
  intro: "Stability is how long a product stays potent and safe after mixing, opening or leaving the fridge. Several items here involve calculations, such as counting forward to a discard date.",
  tables: [{ title: "Reconstituted oral antibiotics (per labeling)", head: ["Product", "After mixing"], rows: [
    ["Amoxicillin suspension", "14 days (refrigeration preferred, not required)"], ["Amoxicillin/clavulanate (Augmentin)", "10 days, refrigerated"],
    ["Cefdinir", "10 days, room temperature"], ["Azithromycin", "10 days, room temperature"]
  ]}, { title: "In-use insulin & injectables", head: ["Product", "Once opened / out of the fridge"], rows: [
    ["Most insulins (Lantus, Humalog, NovoLog vials)", "28 days"], ["Levemir (detemir)", "42 days"], ["Tresiba (degludec)", "56 days"],
    ["Victoza pen", "30 days after first use"], ["Humira", "Up to 14 days at room temperature (≤ 77 °F), protected from light; never put back in the fridge"],
    ["Multiple-dose vial (USP <797>)", "28 days after first puncture unless the manufacturer says otherwise"]
  ]}, { title: "Other stability facts", head: ["Product", "Fact"], rows: [
    ["Nitroglycerin SL", "Original glass bottle, tightly capped"], ["Dabigatran (Pradaxa)", "Original bottle; use within 4 months of opening; never open the capsules"],
    ["Latanoprost", "Refrigerate unopened; 6 weeks at room temperature once opened"], ["Vaccines", "Follow the cold chain. Excursions are documented and evaluated."]
  ]}],
  key: ["Beyond-use date (BUD) counts from mixing or opening. Expiration date is set by the manufacturer for the unopened product.", "Heat, light, moisture and air speed up degradation."],
  traps: ["Augmentin goes in the fridge; cefdinir does not", "Count calendar days carefully when adding 28 days"],
  src: ["dailymed", "usp", "cdcVax"]
},
"1.8": {
  intro: "Storage covers temperature ranges, light sensitivity and restricted access.",
  tables: [{ title: "USP storage temperatures", head: ["Term", "Range"], rows: [
    ["Freezer", "−25 °C to −10 °C (−13 °F to 14 °F)"], ["Refrigerator", "2 °C to 8 °C (36 °F to 46 °F)"], ["Cool", "8 °C to 15 °C (46 °F to 59 °F)"],
    ["Controlled room temperature", "20 °C to 25 °C (68 °F to 77 °F); excursions 15–30 °C allowed"], ["Warm", "30 °C to 40 °C"], ["Excessive heat", "Above 40 °C"]
  ]}, { title: "Cold-chain examples", head: ["Refrigerate", "Freeze"], rows: [
    ["Insulin (unopened), most vaccines, etanercept, adalimumab, latanoprost (unopened), Augmentin suspension", "Varicella (Varivax), MMRV (ProQuad); MMR may be frozen or refrigerated"]
  ]}],
  key: ["°F = °C × 1.8 + 32; °C = (°F − 32) ÷ 1.8.",
        "CDC: use purpose-built or stand-alone vaccine units with a digital data logger. No dorm-style fridges. Keep vaccines in the middle of the unit, not the door.",
        "Light-sensitive products go in amber or opaque containers.",
        "Restricted access: C-II drugs are locked or dispersed through stock (21 CFR 1301.75). Pseudoephedrine stays behind the counter."],
  traps: ["10 °C is out of range for the fridge. Quarantine, notify and document; don't just toss everything.", "Epinephrine auto-injectors are stored at room temperature, not refrigerated."],
  src: ["usp", "cdcVax", "cfr1301"]
},
"2.1": {
  intro: "Federal waste rules come from EPA (RCRA hazardous waste, Subpart P for healthcare). Safe handling of hazardous drugs comes from USP <800> and the NIOSH list.",
  key: [
    "EPA Subpart P (2019): healthcare facilities may NOT sewer (flush or pour) hazardous waste pharmaceuticals. Accumulation is allowed for up to 1 year.",
    "P-listed = acutely hazardous (e.g., warfarin > 0.3% — P001; arsenic trioxide — P012). U-listed = toxic. EPA amended the nicotine listing (P075) so FDA-approved OTC nicotine replacement products are excluded.",
    "Hazardous-waste controlled substances: conditionally exempt from RCRA when destroyed by a DEA-compliant method and combusted at a permitted facility.",
    "USP <800>: hazardous drugs are unpacked in neutral/normal or negative pressure (never positive). Use ASTM D6978 chemotherapy gloves (two pairs to compound), hazardous-drug gowns and spill kits.",
    "NIOSH maintains the list of hazardous drugs in healthcare settings.",
    "Sharps go in FDA-cleared sharps containers.",
    "Clean or dedicate counting trays used for hazardous drugs (e.g., methotrexate).",
    "Women who are or may become pregnant should not handle crushed or broken finasteride or dutasteride."
  ], traps: ["'Flush it' is never the answer for hazardous waste pharmaceuticals in a facility"], src: ["epa", "usp", "niosh"]
},
"2.2": {
  intro: "Federal controlled-substance prescription rules (21 CFR 1306) and the DEA schedules (21 CFR 1308).",
  tables: [{ title: "Schedules", head: ["Schedule", "Abuse potential / use", "Examples"], rows: [
    ["C-I", "High; no accepted U.S. medical use", "Heroin, LSD (marijuana federally, pending rescheduling)"],
    ["C-II", "High; accepted use; severe dependence", "Oxycodone, hydrocodone combos (since 2014), fentanyl, morphine, methylphenidate, amphetamines, lisdexamfetamine"],
    ["C-III", "Moderate", "Buprenorphine, Tylenol w/ codeine, testosterone/anabolic steroids, ketamine"],
    ["C-IV", "Lower", "Benzodiazepines, zolpidem, eszopiclone, tramadol, carisoprodol, phentermine"],
    ["C-V", "Lowest", "Pregabalin, lacosamide, low-dose codeine cough syrups"]
  ]}, { title: "Prescription rules", head: ["Rule", "C-II", "C-III–IV", "C-V"], rows: [
    ["Refills", "None", "Up to 5 within 6 months of issue", "As authorized"],
    ["Transmission", "Written or EPCS (emergency oral with 7-day follow-up)", "Written, oral, fax, EPCS", "Written, oral, fax, EPCS"],
    ["Fax as original", "Hospice, LTCF, home infusion/IV narcotics only", "Yes", "Yes"],
    ["Transfers", "Unfilled EPCS: one time, electronic (2023 rule)", "Once (unless shared real-time database)", "Once (same)"],
    ["Records (federal)", "2 years, kept separate", "2 years, readily retrievable", "2 years"]
  ]}, { title: "C-II partial fills", head: ["Situation", "Time limit"], rows: [
    ["Pharmacy can't supply the full quantity", "Remainder within 72 hours, or it's void"], ["Patient or prescriber requests (CARA)", "Remainder within 30 days of issue"],
    ["LTCF resident or terminally ill", "Up to 60 days from issue"]
  ]}],
  key: ["Required on a controlled-substance Rx: patient full name and address; prescriber name, address and DEA number; drug, strength, dosage form, quantity; directions; date issued; signature.",
        "Multiple C-II Rxs may cover up to a 90-day supply, each with an earliest-fill date.",
        "DEA number check: (1st + 3rd + 5th) + 2 × (2nd + 4th + 6th). The last digit of that sum must equal the 7th digit. The 2nd letter matches the prescriber's last name. The 1st letter shows registrant type (A/B/F/G practitioners and businesses; M mid-level).",
        "C-II–IV labels must carry the federal 'Caution: Federal law prohibits the transfer…' warning.",
        "OTC C-V sale (where states allow): pharmacist handles it, buyer 18+ with ID, limited amounts (e.g., ≤ 240 mL opium-containing per 48 h), bound log."],
  traps: ["Refill limits run out at 6 months from the DATE WRITTEN, even with refills left", "Gabapentin isn't federally controlled; pregabalin is C-V", "Hydrocodone combinations are C-II, not C-III"],
  src: ["cfr1306", "cfr1308", "dea"]
},
"2.3": {
  intro: "The life of a controlled substance in the pharmacy: ordering, receiving, storing, inventory, labeling, dispensing, returns, take-back, loss/theft and destruction.",
  tables: [{ title: "DEA forms", head: ["Form", "Use"], rows: [
    ["222 (or CSOS)", "Order or transfer C-I/II. The RECEIVER issues it. Valid 60 days after execution."],
    ["224", "Pharmacy registration (renew every 3 years)"], ["106", "Theft or significant loss: notify DEA in writing within 1 business day; file within 45 days"],
    ["41", "Destruction of controlled substances"], ["CSOS", "Electronic ordering with digital certificates"]
  ]}],
  key: ["Inventory: initial, then at least every 2 years. C-II = exact count. C-III–V = estimate unless an opened container holds more than 1,000 units.",
        "Receiving C-II: record the quantity and date received on the 222 or CSOS record.",
        "Expired or unwanted controls go to a DEA-registered reverse distributor. For C-II, the reverse distributor issues the 222.",
        "Take-back (21 CFR 1317): authorized collectors (e.g., registered retail pharmacies) may host receptacles. Staff must not count or sort the contents. DEA Take Back Days are in April and October.",
        "Breakage or spillage is documented but isn't a 'loss' for Form 106.",
        "Change of address requires a registration modification BEFORE moving the controlled substances."],
  traps: ["Form 106 is theft/loss; Form 41 is destruction. Don't swap them.", "Who issues the 222 when returning C-II? The reverse distributor."],
  src: ["cfr1301", "cfr1304", "cfr1305", "cfr1317"]
},
"2.4": {
  intro: "Restricted drug programs include pseudoephedrine sales limits (CMEA) and FDA REMS. Some of these questions involve calculations.",
  tables: [{ title: "Pseudoephedrine (CMEA) limits — base", head: ["Limit", "Amount"], rows: [
    ["Per day (retail)", "3.6 g"], ["Per 30 days (retail)", "9 g"], ["Per 30 days (mail order)", "7.5 g"]
  ]}, { title: "REMS examples", head: ["Drug", "Program / why"], rows: [
    ["Isotretinoin", "iPLEDGE — birth defects; patient, prescriber and pharmacy registered; pregnancy tests"],
    ["Transmucosal fentanyl (TIRF)", "Opioid-tolerant patients only; enrolled pharmacies"],
    ["Lomitapide (Juxtapid)", "Liver toxicity; certified prescribers and pharmacies"],
    ["Many drugs", "Medication Guide only — the most common REMS element"]
  ]}],
  key: ["CMEA: behind the counter or locked; photo ID; logbook (name, address, date/time, product, quantity, signature) kept at least 2 years; staff training self-certification.",
        "REMS elements: Medication Guide, communication plan, Elements to Assure Safe Use (ETASU: certification, enrollment, lab monitoring, restricted distribution).",
        "Medication Guides must be given with each fill and refill when required, and on request."],
  traps: ["3.6 g is per DAY; 9 g is per 30 days", "Limits are in grams of pseudoephedrine BASE"],
  src: ["cfr1314", "rems", "medguide"]
},
"2.5": {
  intro: "FDA classifies recalls by how much harm the product could cause.",
  tables: [{ title: "Recall classes", head: ["Class", "Risk", "Example"], rows: [
    ["I", "Reasonable probability of serious harm or death", "Wrong drug in the bottle; contaminated injectable"],
    ["II", "Temporary or medically reversible harm; serious harm remote", "Sub-potent non-critical drug"],
    ["III", "Not likely to cause harm", "Minor label or packaging error"],
    ["Market withdrawal", "Minor or no violation", "Company removes a product for business reasons"]
  ]}],
  key: ["Most recalls are voluntary (firm-initiated, often at FDA's request). FDA classifies and oversees them.",
        "Find affected stock by NDC + LOT (+ expiration). Quarantine and label it, then return or destroy per the notice.",
        "Recall depth (wholesale, retail, consumer) tells you whether to contact patients, using dispensing records."],
  traps: ["Class I is the MOST serious (the reverse of the DEA schedule logic most people expect)"], src: ["recalls"]
},
"2.6": {
  intro: "The Drug Supply Chain Security Act (DSCSA, 2013) is new to the 2026 PTCE outline. It builds an electronic, interoperable system to identify and trace prescription drugs at the package level.",
  key: ["Product identifier = NDC + serial number + lot + expiration date, in human-readable form and a 2D data matrix barcode.",
        "Buy only from authorized trading partners (licensed or registered).",
        "Each change of ownership passes transaction information (TI) and a transaction statement (TS). Keep DSCSA records 6 years.",
        "Suspect product (possibly counterfeit, diverted, stolen, adulterated, fraudulent): quarantine and investigate.",
        "Illegitimate product: quarantine, then notify FDA (Form 3911) and trading partners within 24 hours. Dispose properly and keep samples if requested.",
        "Respond to verification requests for product identifiers promptly.",
        "Enforced by FDA under the FD&C Act. FDA has phased in enhanced-security compliance dates, with small dispensers given the most time."],
  traps: ["6 years (DSCSA) vs 2 years (DEA federal records)", "Form 3911 (DSCSA) vs Form 3500 (MedWatch) vs Form 106 (DEA)"],
  src: ["dscsa"]
},
"3.1": {
  intro: "High-alert drugs aren't necessarily the most error-prone. When they are involved in an error, the harm is severe.",
  tables: [{ title: "Tall Man pairs (from the Top 240)", head: ["Pair", "Why it matters"], rows: [
    ["hydrOXYzine / hydrALAZINE", "Antihistamine vs BP drug"], ["clonazePAM / cloNIDine", "Benzodiazepine vs alpha-2 agonist"], ["traMADol / traZODone", "Opioid vs antidepressant"],
    ["risperiDONE / rOPINIRole", "Antipsychotic vs dopamine agonist"], ["glipiZIDE / glyBURIDE", "Different sulfonylurea doses"], ["predniSONE / prednisoLONE", "Different drugs and liquids"],
    ["buPROPion / busPIRone", "Antidepressant vs anxiolytic"], ["OXcarbazepine / carBAMazepine", "Different anticonvulsants"]
  ]}, { title: "Brand LASA pairs", head: ["Pair", ""], rows: [
    ["Celebrex / Celexa (/ Cerebyx)", "NSAID vs SSRI"], ["Zyprexa / Zyrtec", "Antipsychotic vs antihistamine"], ["Lantus / Latuda", "Insulin vs antipsychotic"],
    ["Humalog / NovoLog", "Two rapid insulins"], ["Adderall / Inderal", "Stimulant vs beta blocker"], ["Paxil / Plavix", "SSRI vs antiplatelet"], ["Lamictal / Lamisil", "Anticonvulsant vs antifungal"],
    ["metFORMIN / metroNIDAZOLE", "Diabetes vs antimicrobial"]
  ]}],
  key: ["ISMP high-alert examples: insulin, opioids, anticoagulants (warfarin, DOACs, LMWH), oral methotrexate (non-oncology), concentrated potassium chloride injection, chemotherapy, neuromuscular blockers, pediatric liquids that need measuring.",
        "Safeguards: independent double-checks, barcode scanning, separate storage, shelf alerts, Tall Man letters, indication on the order, and standard concentrations."],
  traps: ["Tall Man capitalizes the letters that DIFFER"], src: ["ismpHigh", "ismpLasa", "tallman"]
},
"3.2": {
  intro: "Error-prevention strategies named in the outline: verifying the right patient, Tall Man lettering, separating inventory, leading and trailing zeros, bar code use, and limiting error-prone abbreviations.",
  tables: [{ title: "The Joint Commission's Do Not Use list", head: ["Don't write", "Write instead"], rows: [
    ["U, u", "unit"], ["IU", "international unit"], ["Q.D., Q.O.D.", "daily / every other day"], ["Trailing zero (5.0 mg)", "5 mg"], ["Missing leading zero (.5 mg)", "0.5 mg"],
    ["MS, MSO4, MgSO4", "morphine sulfate / magnesium sulfate"]
  ]}, { title: "More ISMP error-prone abbreviations", head: ["Avoid", "Problem"], rows: [
    ["µg", "Read as mg — write mcg"], ["SC, SQ, sub q", "Read as SL or '5 every' — write subcut"], ["HS", "Half-strength or bedtime"], ["D/C", "Discharge or discontinue"],
    ["AD, AS, AU / OD, OS, OU", "Ear/eye confusion — write it out"], ["cc", "Read as 'u' — write mL"], ["> <", "Reversed — write 'greater than' / 'less than'"], ["ss", "Read as 55 — write one-half"]
  ]}],
  key: ["Two patient identifiers (full name + DOB), stated by the patient, at every step.",
        "ISMP hierarchy, strongest to weakest: forcing functions and constraints, then automation and standardization, then checklists and double-checks, then rules, policies and education.",
        "Oral syringes that can't connect to IV lines are a forcing function."],
  traps: ["Leading zero: YES. Trailing zero: NO."], src: ["tjc", "ismpAbbr"]
},
"3.3": {
  intro: "The technician's job is to recognize these issues and bring in the pharmacist. Some involve calculations, like checking a pediatric dose range.",
  key: ["Escalate: DUR alerts (interactions, duplications, dose range, allergy), adverse drug events, OTC recommendation requests, therapeutic substitution, misuse or early-refill patterns, non-adherence (late refills), post-immunization questions or reactions, allergies, interactions, and 'this looks different'.",
        "Technicians CAN handle: whether an Rx is ready, pricing and insurance logistics, store information, and refill requests.",
        "Therapeutic substitution = a different drug in the same class (needs prescriber authorization). Generic substitution = an AB-rated equivalent of the same drug.",
        "Prescription Drug Monitoring Programs (PDMPs) help pharmacists spot doctor shopping."],
  traps: ["Never override a DUR or allergy alert yourself", "'Which OTC should I take?' always goes to the pharmacist"], src: ["ptcb", "orange"]
},
"3.4": {
  intro: "Event reporting covers medication errors, adverse effects, product integrity, MedWatch, VAERS, near misses, root-cause analysis (RCA) and continuous quality improvement (CQI).",
  tables: [{ title: "Where to report", head: ["What", "Where"], rows: [
    ["Serious adverse drug reaction or product quality problem", "FDA MedWatch (Form 3500 voluntary; 3500A mandatory for manufacturers)"],
    ["Vaccine adverse event", "VAERS (CDC + FDA); anyone may report"], ["Medication error or near miss (national learning)", "ISMP MERP (voluntary, confidential)"],
    ["Controlled-substance theft or loss", "DEA (Form 106)"], ["Illegitimate product", "FDA Form 3911 (DSCSA)"]
  ]}],
  key: ["Near miss: caught before reaching the patient. Still report it.", "Sentinel event: death, permanent harm or severe temporary harm. Triggers an RCA.",
        "RCA looks back at why an event happened (systems, not blame). FMEA looks forward at how a process could fail.",
        "CQI is an ongoing loop: measure, analyze, improve, repeat.",
        "Just culture: console human error, coach at-risk behavior, discipline reckless behavior.",
        "When an error reaches a patient: patient safety first (pharmacist contacts the patient and prescriber), then document and report."],
  traps: ["Vaccine reaction → VAERS, not MedWatch"], src: ["medwatch", "vaers", "ismpHigh", "tjc"]
},
"3.5": {
  intro: "Types of prescription errors named in the outline: incorrect dose, quantity, patient, drug and route of administration. Some involve calculations.",
  key: ["Wrong drug: LASA mix-ups (Lamictal/Lamisil), wrong salt or release form (tartrate vs succinate).", "Wrong dose or strength: decimal errors (10-fold), misread 'U', daily vs weekly.",
        "Wrong quantity: math errors. Recalculate: dose × frequency × days.", "Wrong patient: same or similar names. Use two identifiers.",
        "Wrong route or dosage form: otic vs ophthalmic, SL vs PO, ER vs IR.", "Others: omission (missing item), wrong time, expired product, wrong directions on the label."],
  traps: ["Check that the label's directions match the original sig word for word"], src: ["tjc", "ismpLasa"]
},
"3.6": {
  intro: "Infection prevention and cleaning: handwashing, PPE, and cleaning counting trays, countertops and equipment.",
  key: ["CDC: wash with soap and water for at least 20 seconds. Alcohol rub with 60–95% alcohol is preferred unless hands are visibly soiled or after C. diff or norovirus exposure.",
        "Clean counting trays and spatulas with 70% isopropyl alcohol, especially after sulfa drugs, penicillins and hazardous drugs.",
        "USP <797> garbing goes dirtiest to cleanest: shoe covers, head/hair covers, mask, then hand hygiene (at least 30 s), then gown, then sterile gloves (in the buffer area). Sanitize gloves with sterile 70% IPA.",
        "Clean first, then disinfect (and apply sterile alcohol where required). PEC surfaces are cleaned at the start and end of each shift, after spills and when contaminated.",
        "Hoods: work at least 6 inches inside; never block first air.",
        "USP <800> PPE for hazardous drugs: two pairs of chemotherapy gloves, an impermeable gown that closes in back, plus head, hair and shoe covers."],
  traps: ["Soap and water beats alcohol for C. diff spores"], src: ["cdcHands", "usp"]
},
"4.1": {
  intro: "The calculation-heavy core of Order Entry: formulas, ratios, proportions, conversions, sig codes, abbreviations, medical terminology and symbols. Practice unlimited problems on the Math page.",
  tables: [{ title: "Conversions", head: ["From", "To"], rows: [
    ["1 kg", "2.2 lb"], ["1 g", "1,000 mg"], ["1 mg", "1,000 mcg"], ["1 L", "1,000 mL"], ["1 tsp", "5 mL"], ["1 tbsp", "15 mL (3 tsp)"], ["1 fl oz", "30 mL (29.57)"],
    ["1 pint", "473 mL (≈ 480)"], ["1 gallon", "3,785 mL"], ["1 grain", "≈ 65 mg"], ["°F", "°C × 1.8 + 32"]
  ]}, { title: "Formulas", head: ["Problem", "Setup"], rows: [
    ["Days' supply", "Quantity ÷ (units per dose × doses per day)"], ["Quantity to dispense", "Units per dose × doses per day × days"],
    ["Dose → volume", "Dose ÷ concentration (e.g., 250 mg ÷ (125 mg/5 mL) = 10 mL)"], ["Weight-based", "kg × mg/kg"],
    ["% w/v", "grams per 100 mL"], ["Ratio 1:1,000", "1 g per 1,000 mL = 1 mg/mL"], ["Dilution", "C1 × V1 = C2 × V2"],
    ["IV rate", "mL ÷ hours = mL/hr"], ["Drip rate", "(mL × gtt/mL) ÷ minutes = gtt/min"], ["Infusion time", "Volume ÷ rate"]
  ]}, { title: "Sig codes", head: ["Code", "Meaning"], rows: [
    ["PO", "by mouth"], ["SL", "under the tongue"], ["PR", "rectally"], ["subcut", "subcutaneous"], ["IM / IV", "intramuscular / intravenous"], ["gtt", "drop"], ["ung", "ointment"],
    ["q", "every"], ["qh / q4h", "every hour / every 4 hours"], ["bid / tid / qid", "2 / 3 / 4 times daily"], ["ac / pc", "before / after meals"], ["prn", "as needed"], ["stat", "immediately"],
    ["NPO", "nothing by mouth"], ["NTE", "not to exceed"], ["ud", "as directed"], ["c̄ / s̄", "with / without"], ["DAW", "dispense as written"]
  ]}, { title: "Medical terminology", head: ["Part", "Meaning"], rows: [
    ["brady- / tachy-", "slow / fast"], ["hyper- / hypo-", "above / below"], ["-emia", "blood"], ["-itis", "inflammation"], ["-algia", "pain"], ["-ectomy", "removal"],
    ["cardi-", "heart"], ["hepat-", "liver"], ["nephr- / ren-", "kidney"], ["gastr-", "stomach"], ["derm-", "skin"], ["pulm- / pneum-", "lung"], ["neur-", "nerve"],
    ["glyc-", "sugar"], ["kal-", "potassium"], ["natr-", "sodium"], ["dys-", "difficult/abnormal"], ["-pnea", "breathing"], ["-phagia", "swallowing"], ["-uria", "urine"]
  ]}],
  key: ["Roman numerals: I 1, V 5, X 10, L 50, C 100. A smaller numeral before a larger one subtracts (IV = 4, IX = 9, XC = 90).",
        "Drops: use 20 gtt/mL unless the problem gives another value. Count both eyes for OU.",
        "Round days' supply carefully. Use whole days and follow the problem's instructions.",
        "Alligation was REMOVED from the 2026 outline."],
  traps: ["Convert lb → kg before mg/kg", "Insulin is U-100 = 100 units/mL", "OU = both eyes (double the drops)"], src: ["calc", "ismpAbbr"]
},
"4.2": {
  intro: "Equipment and supplies for drug administration, as named in the outline: diabetic supplies, spacers, oral and injectable syringes, filters, dilution solutions, immunization supplies and nebulizers.",
  tables: [{ title: "Syringes & needles", head: ["Item", "Know"], rows: [
    ["Gauge", "Higher number = thinner needle (30 G < 18 G in diameter)"], ["Insulin syringes", "Marked in units for U-100: 0.3 mL = 30 units, 0.5 mL = 50, 1 mL = 100"],
    ["Tuberculin (TB) syringe", "1 mL, marked in 0.01 mL"], ["Oral syringe", "Can't connect to IV lines (forcing function); 'oral use only'"],
    ["Filter needle (5 µm)", "Withdrawing from glass ampules; change needles before giving the dose"], ["0.22 µm filter", "Sterilizing filtration"],
    ["Adult deltoid IM (130–152 lb)", "1 inch needle (CDC)"], ["Subcut vaccine", "5/8 inch, 23–25 G"]
  ]}],
  key: ["Diabetic supplies: meter, matching test strips, lancets, lancing device, pen needles, syringes, sharps container.",
        "MDI + spacer improves lung delivery. Nebulizers turn liquid (e.g., albuterol 2.5 mg/3 mL) into a mist.",
        "Diluents: follow the product label (sterile water for injection vs 0.9% sodium chloride). Bacteriostatic diluents contain benzyl alcohol, which must be avoided in neonates.",
        "Immunization supplies include emergency anaphylaxis treatment (epinephrine)."],
  traps: ["A bigger gauge number means a SMALLER needle"], src: ["cdcAdmin", "usp", "dailymed"]
},
"4.3": {
  intro: "Lot numbers, expiration dates and NDC numbers, some with calculations (NDC formatting, expiration math).",
  key: ["NDC = 10 digits in 3 segments: labeler (assigned by FDA) – product (strength, form, formulation) – package (size and type). Formats: 4-4-2, 5-3-2, 5-4-1.",
        "Billing uses the 11-digit 5-4-2 format. Add ONE leading zero to the short segment: 4-4-2 → 0xxxx-xxxx-xx; 5-3-2 → xxxxx-0xxx-xx; 5-4-1 → xxxxx-xxxx-0x.",
        "Different package size = different package code. Different strength = different product code.",
        "Lot numbers trace a manufacturing batch, which is essential for recalls.",
        "Expiration 'MM/YYYY' = the last day of that month. A beyond-use date on a dispensed vial is often shorter (state rules vary; many use 1 year or the manufacturer's expiration, whichever is earlier).",
        "The DSCSA 2D barcode encodes NDC (as GTIN), serial number, lot and expiration — never patient data."],
  traps: ["The zero goes at the FRONT of the short segment"], src: ["ndc", "dscsa", "usp"]
},
"4.4": {
  intro: "Procedures for identifying and returning dispensable, non-dispensable and expired medications and supplies: credit return, return to stock and reverse distribution.",
  key: ["Return to stock: will-call Rxs never picked up go back per policy. Reverse the claim and keep drug, strength, NDC/manufacturer, lot and expiration traceable. Remove patient information.",
        "Once a medication leaves the pharmacy with the patient, it generally can't be re-dispensed (integrity can't be assured).",
        "Credit return: eligible overstock, damaged or short-dated items go back to the wholesaler or manufacturer.",
        "Reverse distributor: handles expired, unwanted and recalled products for credit or destruction. Must be DEA-registered for controls. The reverse distributor issues the 222 for C-II; C-III–V use an invoice.",
        "Non-dispensable items (expired, damaged, recalled) are segregated, labeled and quarantined. Check outdates regularly."],
  traps: ["Form 222 is only for C-I/II, not C-III–V returns"], src: ["cfr1317", "cfr1305", "ptcb"]
}
};
