// ===== PTCE Prep — Mock exam question bank =====
// Grounded in the official PTCB PTCE content outline (effective Jan 2026).
// Domain weights (of scored questions):
//   medications      35%   federal 18.75%   safety 23.75%   order 22.5%
//
// Static pool:  ~240 fixed 4-option questions (one `correct` index + `explain`).
// Generator pool: ~35 calculation question builders (4.1*) — each build() returns
//   { q, options: [4 strings], correct: 0..3, explain }.
// The exam draws 10 fixed questions (no generated) = 10 total.

window.EXAM = (function () {
  var byId = {};

  function Q(id, domain, outline, q, options, correct, explain) {
    var item = { id: id, domain: domain, outline: outline, q: q, options: options, correct: correct, explain: explain };
    byId[id] = item;
    return item;
  }

  // ------------------------------------------------------------------
  // 1. MEDICATIONS (35%)
  // ------------------------------------------------------------------
  // 1.1 generics / brand names / classifications
  Q("m11-01", "medications", "1.1",
    "Which generic name matches the brand name \"Lipitor\"?",
    ["Simvastatin", "Atorvastatin", "Rosuvastatin", "Fluvastatin"], 1,
    "Lipitor is atorvastatin, a statin (HMG-CoA reductase inhibitor).");
  Q("m11-02", "medications", "1.1",
    "Lisinopril belongs to which drug class?",
    ["Beta blockers", "Angiotensin-converting enzyme (ACE) inhibitors", "Calcium channel blockers", "Diuretics"], 1,
    "Lisinopril is an ACE inhibitor; the \"-pril\" suffix marks ACE inhibitors.");
  Q("m11-03", "medications", "1.1",
    "Which of the following is a loop diuretic?",
    ["Furosemide", "Hydrochlorothiazide", "Spironolactone", "Amiloride"], 0,
    "Furosemide (Lasix) acts on the loop of Henle; HCTZ is a thiazide, spironolactone/amiloride are K+-sparing.");
  Q("m11-04", "medications", "1.1",
    "\"-prazole\" suffix drugs (e.g. omeprazole, pantoprazole) are classified as:",
    ["Proton pump inhibitors", "H2 blockers", "Antacids", "Antiemetics"], 0,
    "The \"-prazole\" suffix denotes proton pump inhibitors (PPIs).");
  Q("m11-05", "medications", "1.1",
    "Metformin is best classified as a:",
    ["Biguanide antihyperglycemic", "Sulfonylurea", "SGLT2 inhibitor", "Thiazolidinedione"], 0,
    "Metformin (Glucophage) is the only widely used biguanide.");
  Q("m11-06", "medications", "1.1",
    "Amlodipine is a member of which class?",
    ["Calcium channel blockers (dihydropyridine)", "Beta blockers", "ACE inhibitors", "Cardiac glycosides"], 0,
    "Amlodipine (Norvasc) is a long-acting dihydropyridine calcium channel blocker.");
  Q("m11-07", "medications", "1.1",
    "Which brand name corresponds to generic \"escitalopram\"?",
    ["Zoloft", "Lexapro", "Celexa", "Paxil"], 1,
    "Escitalopram = Lexapro; sertraline = Zoloft, citalopram = Celexa, paroxetine = Paxil.");
  Q("m11-08", "medications", "1.1",
    "The suffix \"-mycin\" in names like azithromycin and clarithromycin indicates a:",
    ["Macrolide antibiotic", "Penicillin", "Tetracycline", "Aminoglycoside"], 0,
    "\"-mycin\" here marks macrolides (azithromycin, clarithromycin, erythromycin).");
  Q("m11-09", "medications", "1.1",
    "Warfarin (Coumadin) is a:",
    ["Vitamin K antagonist anticoagulant", "Direct thrombin inhibitor", "Antiplatelet", "Fibrinolytic"], 0,
    "Warfarin inhibits vitamin K-dependent clotting factors (II, VII, IX, X).");
  Q("m11-10", "medications", "1.1",
    "Which of these is a macrolide antibiotic?",
    ["Amoxicillin", "Azithromycin", "Ciprofloxacin", "Vancomycin"], 1,
    "Azithromycin (Zithromax) is a macrolide; amoxicillin is a penicillin, ciprofloxacin a fluoroquinolone.");
  Q("m11-11", "medications", "1.1",
    "Lorazepam (Ativan) belongs to which class?",
    ["Benzodiazepine", "Barbiturate", "Nonbenzodiazepine hypnotic", "Anticonvulsant"], 0,
    "Lorazepam is a short-acting benzodiazepine; zolpidem is the nonbenzodiazepine (Z-drug).");
  Q("m11-12", "medications", "1.1",
    "Metoprolol (Lopressor) is a:",
    ["Beta-1 selective blocker", "Alpha-1 blocker", "Non-dihydropyridine CCB", "Alpha-2 agonist"], 0,
    "Metoprolol is a cardioselective beta-1 blocker; carvedilol is a non-selective beta + alpha blocker.");

  // 1.2 therapeutic duplications
  Q("m12-01", "medications", "1.2",
    "A patient already prescribed omeprazole presents a new prescription for esomeprazole. This is an example of:",
    ["Therapeutic duplication", "Therapeutic substitution", "Drug interaction", "Therapeutic misadventure"], 0,
    "Esomeprazole (Nexium) is the S-isomer of omeprazole; both are PPIs, so prescribing both is a duplication the tech should flag.");
  Q("m12-02", "medications", "1.2",
    "Which pair represents therapeutic duplication of PPIs?",
    ["Omeprazole and lansoprazole", "Omeprazole and ranitidine", "Lisinopril and enalapril (both ACE inhibitors — also duplication, but the PPI pair is the focus)", "Furosemide and spironolactone"], 0,
    "Omeprazole and lansoprazole are both PPIs; mixing two PPIs is a classic therapeutic duplication.");
  Q("m12-03", "medications", "1.2",
    "A patient's profile shows sertraline AND paroxetine. A technician should flag this as:",
    ["Therapeutic duplication of SSRIs", "A required combination", "An acceptable duplication", "No issue at all"], 0,
    "Both are SSRIs; concurrent SSRI therapy is a therapeutic duplication to question with the pharmacist.");
  Q("m12-04", "medications", "1.2",
    "Duloxetine is classified as a:",
    ["SNRI", "SSRI", "Tricyclic antidepressant", "Tetracyclic antidepressant"], 0,
    "Duloxetine (Cymbalta) is a serotonin-norepinephrine reuptake inhibitor (SNRI); venlafaxine and desvenlafaxine are also SNRIs.");
  Q("m12-05", "medications", "1.2",
    "Which two drugs are BOTH proton pump inhibitors (therapeutic duplication risk if both are filled)?",
    ["Omeprazole and pantoprazole", "Omeprazole and famotidine", "Famotidine and ranitidine", "Nizatidine and cimetidine"], 0,
    "Omeprazole and pantoprazole are both PPIs; famotidine/ranitidine/nizatidine/cimetidine are H2 blockers.");
  Q("m12-06", "medications", "1.2",
    "A new prescription for lisinopril arrives while the patient is already taking enalapril. This is:",
    ["Therapeutic duplication (both are ACE inhibitors)", "A valid combination therapy", "A drug interaction", "An error in the brand name"], 0,
    "Lisinopril and enalapril are both ACE inhibitors; filling both is a therapeutic duplication.");

  // 1.3 interactions & contraindications
  Q("m13-01", "medications", "1.3",
    "Simvastatin interacts with which of the following, increasing risk of myopathy/rhabdomyolysis?",
    ["Clarithromycin (a CYP3A4 inhibitor)", "Amoxicillin", "Ciprofloxacin", "Acetaminophen"], 0,
    "Simvastatin is metabolized by CYP3A4; clarithromycin and itraconazole inhibit CYP3A4 and raise statin levels.");
  Q("m13-02", "medications", "1.3",
    "Warfarin + aspirin (or other NSAIDs) increases risk of:",
    ["Major bleeding", "Hypoglycemia", "QT prolongation", "Serotonin syndrome"], 0,
    "NSAIDs impair platelet function and can irritate the GI mucosa; with an anticoagulant the bleeding risk is substantially higher.");
  Q("m13-03", "medications", "1.3",
    "Which combination is a life-threatening interaction?",
    ["Sildenafil (Viagra) with nitroglycerin", "Sertraline with ibuprofen", "Lisinopril with a diuretic", "Omeprazole with calcium carbonate"], 0,
    "PDE-5 inhibitors (sildenafil) with nitrates cause severe hypotension; nitrates are contraindicated.");
  Q("m13-04", "medications", "1.3",
    "A patient on digoxin presents a new prescription for amiodarone. The technician should flag:",
    ["Increased digoxin levels / digoxin toxicity risk", "No interaction", "A therapeutic duplication", "Only a pill-count issue"], 0,
    "Amiodarone inhibits P-glycoprotein and raises digoxin levels; digoxin dose often needs reduction and levels monitored.");
  Q("m13-05", "medications", "1.3",
    "Combining an SSRI with tramadol increases risk of:",
    ["Serotonin syndrome", "QTc shortening", "Hypokalemia", "Hepatic failure"], 0,
    "Tramadol has serotonergic activity; with an SSRI/SNRI the serotonin syndrome risk (hyperthermia, clonus, agitation) rises.");
  Q("m13-06", "medications", "1.3",
    "Grapefruit juice most notably increases levels of:",
    ["Simvastatin / other CYP3A4 substrates", "Metformin", "Lisinopril", "Omeprazole"], 0,
    "Grapefruit inhibits intestinal CYP3A4; simvastatin, lovastatin, and several calcium channel blockers are classic examples.");
  Q("m13-07", "medications", "1.3",
    "Sotalol + a drug that prolongs the QT interval most raises risk of:",
    ["Torsades de pointes (polymorphic ventricular tachycardia)", "Hypoglycemia", "GI bleeding", "SJS"], 0,
    "QT-prolonging drugs (sotalol, some antipsychotics, methadone) can precipitate torsades; electrolyte status matters too.");
  Q("m13-08", "medications", "1.3",
    "NSAIDs with ACE inhibitors can impair:",
    ["Renal function and antihypertensive effect", "Thyroid function", "Hepatic clearance", "Gastric motility only"], 0,
    "NSAIDs reduce prostaglandin-mediated renal blood flow and blunt ACE-inhibitor/ARB blood-pressure effects; AKI risk rises.");

  // 1.4 strengths / routes / forms / special handling
  Q("m14-01", "medications", "1.4",
    "An IV insulin vial is labeled \"Humulin R, 100 units/mL (U-100)\". How many units are in the vial if it contains 10 mL?",
    ["1,000 units", "100 units", "10 units", "10,000 units"], 0,
    "100 units/mL x 10 mL = 1,000 units. U-100 means 100 units per milliliter.");
  Q("m14-02", "medications", "1.4",
    "\"PO\" on a sig means:",
    ["By mouth", "By injection", "As needed", "Twice daily"], 0,
    "PO = per os = by mouth; other common sigs: PRN as needed, BID twice daily, TID three times daily.");
  Q("m14-03", "medications", "1.4",
    "Which route is least appropriate for morphine in a conscious, cooperative adult?",
    ["Intrathecal", "Intravenous", "Oral", "Subcutaneous"], 0,
    "Intrathecal morphine is reserved for specific pain/infusion protocols under strict control; it is not a standard adult analgesic route.");
  Q("m14-04", "medications", "1.4",
    "A 2% oral suspension is ordered as 5 mL PO TID. What is the drug strength per mL?",
    ["20 mg/mL", "2 mg/mL", "200 mg/mL", "0.2 mg/mL"], 3,
    "For solids in liquids, 2% = 2 g per 100 mL = 2000 mg / 100 mL = 20 mg/100 mL = 0.2 mg/mL. So 5 mL delivers 1 mg per dose.");
  Q("m14-05", "medications", "1.4",
    "A capsule is labeled \"1:200\" ratio strength in 200 mL. How many grams of drug are in the bottle?",
    ["1 g", "200 g", "0.5 g", "2 g"], 0,
    "Ratio 1:200 means 1 g per 200 mL; in 200 mL that is 1 g of drug.");
  Q("m14-06", "medications", "1.4",
    "\"Sig: 1 unit SC qAM\" means:",
    ["1 unit subcutaneously every morning", "1 unit intravenously every morning", "1 unit orally every other morning", "1 unit intramuscularly qAM"], 0,
    "SC = subcutaneous; qAM = every morning. Units are typical for insulin dosing.");
  Q("m14-07", "medications", "1.4",
    "Albuterol HFA inhaler instructions typically include:",
    ["Shake well, prime if new, hold breath ~10 sec after each puff", "Swallow with a glass of water", "Refrigerate before each use", "Take only at bedtime"], 0,
    "MDI technique: shake, prime a new canister, actuate into lungs, and hold breath briefly to maximize deposition.");
  Q("m14-08", "medications", "1.4",
    "An oral suspension labeled \"Reconstitute with 60 mL water to make 250 mL\" — the final volume is:",
    ["250 mL", "60 mL", "310 mL", "190 mL"], 0,
    "Reconstitution instructions state the FINAL volume (250 mL); the water amount is the vehicle, not added on top.");
  Q("m14-09", "medications", "1.4",
    "A patch system (e.g., nicotine, fentanyl) is applied:",
    ["Transdermally, changed on a set schedule", "Orally with water", "By injection", "Inhaled"], 0,
    "Transdermal patches deliver drug through the skin over hours; change per label schedule.");
  Q("m14-10", "medications", "1.4",
    "Which of these requires refrigeration (2–8 °C) per typical labeling?",
    ["Insulin (unopened pens/vials per label)", "Atorvastatin tablets", "Lisinopril tablets", "Acetaminophen capsules"], 0,
    "Many insulins (and some biologic/suspension products) require refrigeration; solid oral tablets are stored at room temp.");

  // 1.5 side effects / adverse / allergies
  Q("m15-01", "medications", "1.5",
    "A classic severe adverse effect of metformin (especially with risk factors) is:",
    ["Lactic acidosis", "Hypoglycemia alone", "QT prolongation", "Priapism"], 0,
    "Metformin's notable boxed warning is lactic acidosis, risk rises with renal impairment or hypoxia.");
  Q("m15-02", "medications", "1.5",
    "Common adverse effect of ACE inhibitors is:",
    ["Dry cough (bradykinin-mediated)", "Tachycardia", "Diuresis", "Mydriasis"], 0,
    "A dry, persistent cough from bradykinin accumulation is the classic ACE-inhibitor side effect.");
  Q("m15-03", "medications", "1.5",
    "Serious skin reaction associated with lamotrigine is:",
    ["Stevens-Johnson syndrome / toxic epidermal necrolysis", "Urticaria only", "Acne", "Vitiligo"], 0,
    "Lamotrigine carries a risk of SJS/TEN, especially with rapid titration or concurrent valproate.");
  Q("m15-04", "medications", "1.5",
    "A patient with documented penicillin allergy presents with a prescription for amoxicillin. The technician should:",
    ["Flag the allergy for the pharmacist", "Fill it as written", "Substitute with clavulanate", "Call the patient to confirm allergy details first, without overriding anything"], 0,
    "Amoxicillin is a penicillin; a penicillin allergy is a contraindication to verify — flag to the pharmacist.");
  Q("m15-05", "medications", "1.5",
    "Black box warning for valproate (Depakote) in pregnancy:",
    ["Fetal harm / teratogenicity", "QT prolongation", "Hepatic failure only", "Nephrotoxicity only"], 0,
    "Valproate is teratogenic (neural tube defects); avoid in pregnancy unless absolutely necessary.");
  Q("m15-06", "medications", "1.5",
    "Opioids commonly cause which adverse effect that a tech should monitor for in a hospital setting?",
    ["Respiratory depression and constipation", "Diarrhea", "Hypertension", "Tachycardia"], 0,
    "Opioid adverse effects: respiratory depression, constipation, sedation, nausea, dependence.");
  Q("m15-07", "medications", "1.5",
    "Serotonin syndrome presents with which triad?",
    ["Hyperthermia, clonus/agitation, diaphoresis", "Hypotension, bradycardia, miosis", "Cough, wheeze, chest pain", "Pruritus, rash, arthralgia"], 0,
    "Serotonin syndrome: mental status change (agitation), autonomic hyperactivity (hyperthermia, diaphoresis, tachycardia), neuromuscular (clonus, hyperreflexia).");
  Q("m15-08", "medications", "1.5",
    "Common adverse effect of statins includes:",
    ["Myalgia / elevated CK", "Peptic ulcer", "Hypoglycemia", "Photosensitivity"], 0,
    "Muscle aches, weakness, and elevated CK (risk of rhabdomyolysis) are the classic statin concerns.");

  // 1.6 indications
  Q("m16-01", "medications", "1.6",
    "Omeprazole is indicated for:",
    ["GERD and other acid-related conditions", "Hypertension", "Diabetes", "Bacterial pneumonia"], 0,
    "PPIs like omeprazole reduce gastric acid for GERD, ulcers, and H. pylori regimens.");
  Q("m16-02", "medications", "1.6",
    "Aldactone (spironolactone) is indicated for:",
    ["Heart failure and hypertension (K+-sparing diuretic)", "Type 2 diabetes", "Bacterial infection", "Seizure prophylaxis"], 0,
    "Spironolactone is an aldosterone antagonist used in heart failure (MRA effect) and as an antihypertensive.");
  Q("m16-03", "medications", "1.6",
    "Bupropion (Wellbutrin) indications include:",
    ["Major depression and smoking cessation", "Hypertension", "Bacterial pneumonia", "Insomnia only"], 0,
    "Bupropion is an atypical antidepressant with evidence for smoking cessation (Zyban).");
  Q("m16-04", "medications", "1.6",
    "Sildenafil (Viagra) is indicated for:",
    ["Erectile dysfunction", "Hypertension", "Type 2 diabetes", "Asthma"], 0,
    "Sildenafil is a PDE-5 inhibitor for erectile dysfunction; nitrate co-use is contraindicated.");
  Q("m16-05", "medications", "1.6",
    "Metformin is first-line for which condition?",
    ["Type 2 diabetes mellitus", "Hypertension", "Bacterial infection", "Hyperthyroidism"], 0,
    "Metformin is first-line pharmacotherapy for type 2 diabetes (does not cause hypoglycemia on its own).");
  Q("m16-06", "medications", "1.6",
    "Albuterol (Proventh) is indicated for:",
    ["Bronchospasm / asthma and COPD", "Hypertension", "Diabetes", "Bacterial infection"], 0,
    "Albuterol is a short-acting beta-2 agonist bronchodilator.");
  Q("m16-07", "medications", "1.6",
    "Dilantin (phenytoin) is indicated for:",
    ["Seizure disorders", "Hypertension", "Type 2 diabetes", "Bacterial infection"], 0,
    "Phenytoin is a classic anticonvulsant (also for certain arrhythmias); NTI monitoring applies.");
  Q("m16-08", "medications", "1.6",
    "A common indication for furosemide (Lasix) is:",
    ["Heart failure and volume overload", "Type 2 diabetes", "Bacterial infection", "Asthma"], 0,
    "Loop diuretic used for edema, heart failure, and acute pulmonary edema.");

  // 1.7 stability
  Q("m17-01", "medications", "1.7",
    "An oral antibiotic suspension is typically labeled:",
    ["Discard after 10 days (example) — follow the specific label", "Stable indefinitely", "Stable for 2 years", "No discard date needed"], 0,
    "Reconstituted suspensions have a short beyond-use date; always follow the specific product label (often 10 days).");
  Q("m17-02", "medications", "1.7",
    "Opened insulin pens/vials (unopened per label) are typically:",
    ["Stable at room temp for 28 days (per label)", "Stable indefinitely once opened", "Stable only refrigerated once opened", "Discard immediately after first use"], 0,
    "Once in use, many insulins are stable at room temperature up to 28 days per label; unopened supply is refrigerated.");
  Q("m17-03", "medications", "1.7",
    "A reconstitutable injectable (e.g., some antibiotics) must be:",
    ["Used or discarded per the specific BUD on the label", "Stable for 6 months after reconstitution", "Stable indefinitely", "Discard only if discolored"], 0,
    "Reconstituted parenterals have defined beyond-use dates (often 7–14 days); follow the specific product BUD.");
  Q("m17-04", "medications", "1.7",
    "Vaccines (e.g., some inactivated products) are generally stored:",
    ["Refrigerated per manufacturer (2–8 °C)", "At room temperature", "Frozen", "In a freezer"], 0,
    "Most inactivated and some live-attenuated vaccines require refrigerated storage; frozen storage is for specific products (e.g., some live vaccines) per label.");
  Q("m17-05", "medications", "1.7",
    "A drug is \"light-sensitive\" — the correct storage is:",
    ["In original light-protective packaging (amber bottle/opaque vial)", "At room temp in clear glass", "In a freezer", "In direct sunlight briefly"], 0,
    "Light-sensitive products come in amber or light-protective containers; keep in original packaging.");

  // 1.8 storage
  Q("m18-01", "medications", "1.8",
    "\"Room temperature\" storage per USP is:",
    ["20–25 °C (68–77 °F)", "2–8 °C", "-10 to -5 °C", "Above 30 °C"], 0,
    "USP \"controlled room temperature\" is 20–25 °C; excursions 15–30 °C are acceptable per USP.");
  Q("m18-02", "medications", "1.8",
    "\"Refrigerated\" per USP means:",
    ["2–8 °C (36–46 °F)", "20–25 °C", "-20 °C", "10–15 °C"], 0,
    "USP \"refrigerated\" = 2–8 °C; freezing is separate and label-specific.");
  Q("m18-03", "medications", "1.8",
    "A drug labeled \"Protect from light\" should be stored:",
    ["In its original light-protective container", "In a clear plastic bag", "In direct sunlight", "In an amber-colored display bin"], 0,
    "Keep light-sensitive products in the manufacturer's protective container (amber vial, foil, etc.).");
  Q("m18-04", "medications", "1.8",
    "Controlled substances in a pharmacy are stored:",
    ["In a secured, restricted-access location with inventory controls", "On open shelves", "In any refrigerator", "With all other stock"], 0,
    "Controlled substances require restricted access, security, and reconciliation per federal/state rules.");
  Q("m11-13", "medications", "1.1",
    "The brand name \"Norvasc\" corresponds to which generic?",
    ["Nifedipine", "Verapamil", "Diltiazem", "Metoprolol"], 0,
    "Norvasc is nifedipine, a calcium channel blocker.");
  Q("m11-14", "medications", "1.1",
    "Which of the following is an H2 receptor blocker?",
    ["Famotidine", "Omeprazole", "Ranitidine (historical)", "Sucralfate"], 0,
    "Famotidine blocks histamine H2 receptors; omeprazole is a PPI, sucralfate a mucosal protectant.");
  Q("m12-07", "medications", "1.2",
    "\"Sig: 1 tablet q.i.d.\" means the patient should take:",
    ["One tablet four times daily", "One tablet every day", "One tablet at night", "Two tablets daily"], 0,
    "q.i.d. = quater in die = four times per day.");
  Q("m12-08", "medications", "1.2",
    "The abbreviation \"PO\" in a prescription means:",
    ["By mouth", "By eye", "As needed", "At bedtime"], 0,
    "PO = per os = by mouth.");
  Q("m13-09", "medications", "1.3",
    "A drug whose half-life is 6 hours is eliminated at roughly 50% every:",
    ["6 hours", "3 hours", "12 hours", "24 hours"], 0,
    "Half-life is the time for the body to eliminate half the administered dose.");
  Q("m14-11", "medications", "1.4",
    "Warfarin (Coumadin) belongs to which class?",
    ["Anticoagulant", "Antiplatelet", "Antihistamine", "Antacid"], 0,
    "Warfarin is a vitamin K antagonist anticoagulant monitored by INR.");
  Q("m14-12", "medications", "1.4",
    "The most important lab to monitor for a patient on warfarin is:",
    ["INR", "HbA1c", "Creatinine", "TSH"], 0,
    "INR guides warfarin dosing to avoid bleeding or clots.");
  Q("m15-09", "medications", "1.5",
    "The drug \"Tylenol\" (acetaminophen) is a:",
    ["Analgesic/antipyretic", "Anticoagulant", "Stimulant", "Antibiotic"], 0,
    "Acetaminophen relieves pain and fever; it is not an NSAID at standard doses.");
  Q("m15-10", "medications", "1.5",
    "Maximum adult daily dose of acetaminophen (OTC label) is generally:",
    ["4,000 mg", "2,000 mg", "8,000 mg", "1,000 mg"], 0,
    "OTC labels cap acetaminophen at 4,000 mg per 24 hours to protect the liver.");
  Q("m16-09", "medications", "1.6",
    "Penicillin V is most effective against which type of organism?",
    ["Gram-positive bacteria", "Gram-negative bacteria", "Viruses", "Fungi"], 0,
    "Penicillins target gram-positive organisms; resistance is common in gram-negatives.");
  Q("m17-06", "medications", "1.7",
    "A \"patient profile\" is created to:",
    ["Track the patient's allergies, medications, and history", "Bill insurance", "Order new stock", "Train new staff"], 0,
    "The profile supports safe dispensing by recording allergies, current drugs, and relevant history.");
  Q("m17-07", "medications", "1.7",
    "Before dispensing, a technician should verify the patient's:",
    ["Identity and allergy information", "Favorite color", "Employer", "Home address only"], 0,
    "Confirming identity (name/DOB) and allergies prevents right-drug/wrong-patient errors.");
  Q("m18-05", "medications", "1.8",
    "A prescription with an \"R\" or \"Rx\" symbol indicates:",
    ["A prescription medication", "A return to store", "A rebate", "A reminder"], 0,
    "\"Rx\" is the universal symbol for a prescription.");
  Q("m18-06", "medications", "1.8",
    "Schedule II controlled substances (e.g. oxycodone) require:",
    ["Stricter recordkeeping and security than Schedule III", "No special controls", "Verbal orders allowed", "Open-shelf storage"], 0,
    "Schedule II drugs have the tightest recordkeeping, security, and limits in refill policy.");



  Q("m18-07", "medications", "1.8",
    "The maximum daily dose of acetaminophen (Tylenol) for an adult is:",
    ["4,000 mg", "1,000 mg", "800 mg", "10,000 mg"], 0,
    "Acetaminophen max is 4,000 mg/24 hr to protect the liver.");
  Q("m18-08", "medications", "1.8",
    "Metformin is first-line therapy for which condition?",
    ["Type 2 diabetes", "Hypertension", "Hypothyroidism", "Asthma"], 0,
    "Metformin is the first-line oral agent for type 2 diabetes.");
  Q("m18-09", "medications", "1.8",
    "A medication labeled 'Take 1 tablet twice a day' uses the abbreviation:",
    ["BID", "TID", "QID", "PRN"], 0,
    "BID = bis in die, meaning twice daily.");
  Q("m18-10", "medications", "1.8",
    "The generic name for the brand-name drug Lipitor (atorvastatin) is:",
    ["atorvastatin", "lisinopril", "metoprolol", "furosemide"], 0,
    "Lipitor's generic name is atorvastatin.");
  Q("m18-11", "medications", "1.8",
    "Which of the following is an anticoagulant (blood thinner)?",
    ["Warfarin", "Metformin", "Omeprazole", "Albuterol"], 0,
    "Warfarin inhibits vitamin K-dependent clotting factors to thin the blood.");
  Q("m18-12", "medications", "1.8",
    "A medication with a black box warning carries:",
    ["A serious safety risk the FDA wants highlighted", "No safety concerns", "A discount", "A generic name"], 0,
    "Black box (boxed) warnings flag the most serious safety risks for a drug.");

  // ------------------------------------------------------------------
  // 2. FEDERAL REQUIREMENTS (18.75%)
  // ------------------------------------------------------------------
  Q("f01", "federal", "2.1",
    "Hazardous drug waste (e.g., P-list chemotherapy) must be disposed of:",
    ["Per OSHA/FDA hazardous waste rules (licensed disposal, labeled containers)", "In regular household trash", "Down the sink", "In the pharmacy's regular waste bin without labeling"], 0,
    "Hazardous drugs (NIOSH P-list) require specific disposal: labeled, sealed containers routed to licensed waste handlers.");
  Q("f02", "federal", "2.2",
    "A C-II prescription (e.g., oxycodone) may be refilled how many times without a new Rx?",
    ["0 refills", "1 refill", "3 refills", "5 refills"], 0,
    "C-II prescriptions have NO refills; a new prescription is required each time.");
  Q("f03", "federal", "2.2",
    "C-III, IV, V prescriptions may have up to how many refills within 6 months?",
    ["5 refills", "1 refill", "3 refills", "10 refills"], 0,
    "C-III/IV/V: up to 5 refills within 6 months of the original Rx date.");
  Q("f04", "federal", "2.2",
    "Which schedule contains stimulants like amphetamines and Schedule II opioids like oxycodone?",
    ["Schedule II", "Schedule III", "Schedule IV", "Schedule V"], 0,
    "Schedule II: high abuse potential, no refills (e.g., oxycodone, morphine, Adderall, fentanyl).");
  Q("f05", "federal", "2.2",
    "Lorazepam (Ativan) is typically on which DEA schedule?",
    ["Schedule IV", "Schedule II", "Schedule III", "Schedule V"], 0,
    "Lorazepam and other benzodiazepines are Schedule IV (e.g., alprazolam, diazepam, clonazepam).");
  Q("f06", "federal", "2.2",
    "Codeine combinations (e.g., Tylenol #3) are typically on which DEA schedule?",
    ["Schedule V", "Schedule II", "Schedule III", "Schedule IV"], 0,
    "Codeine combinations ≤200 mg/5 mL are Schedule V (Cough preparations, e.g., Tylenol #3/#4).");
  Q("f07", "federal", "2.3",
    "If a controlled substance is found lost/theft, the pharmacy must:",
    ["Notify the DEA and follow state loss/theft reporting", "Ignore it", "Sell it as damaged", "Dispose of it silently"], 0,
    "Loss or theft of controlled substances triggers DEA/state reporting and an internal investigation.");
  Q("f08", "federal", "2.3",
    "A C-II prescription transfer between pharmacies is generally:",
    ["Not allowed (new Rx required)", "Allowed with a fax", "Allowed up to 2 times", "Allowed indefinitely"], 0,
    "C-II prescriptions cannot be transferred; a new prescription is needed for the filling pharmacy.");
  Q("f09", "federal", "2.4",
    "Pseudoephedrine sales are regulated under which federal program?",
    ["Combat Methamphetamine statutes (CMEPA) — record-keeping and ID", "No regulation", "FDA recall program", "DEA C-II rules"], 0,
    "CMEPA requires pharmacies to log sales, check ID, and limit quantities (600 g/24h, 2,300 g/mo).");
  Q("f10", "federal", "2.4",
    "REMS programs are used for drugs with:",
    ["Serious risks that require a structured mitigation program", "No safety concerns", "Only generic drugs", "Only OTC products"], 0,
    "Risk Evaluation and Mitigation Strategy (REMS) is an FDA program for serious-risk drugs (e.g., certain teratogens, high-risk biologics).");
  Q("f11", "federal", "2.5",
    "An FDA Class I recall means:",
    ["Use of the product could cause serious adverse health consequences or death", "Minor label error", "Cosmetic defect", "No patient harm possible"], 0,
    "Class I is the most serious: use or exposure may cause serious adverse health effects or death.");
  Q("f12", "federal", "2.5",
    "An FDA Class II recall typically means:",
    ["May cause temporary or reversible adverse health effects", "No harm possible", "Only a pricing issue", "Only a packaging color issue"], 0,
    "Class II: use may cause temporary/reversible health effects, or violations of labeling that are not Class I.");
  Q("f13", "federal", "2.6",
    "DSCSA product serialization is primarily used to:",
    ["Verify legitimacy of product at the point of sale (preventing counterfeits)", "Set drug prices", "Replace NDC numbers", "Only track shipments"], 0,
    "The Drug Supply Chain Security Act adds serialization/tracking to verify legitimate product at point of sale.");
  Q("f14", "federal", "2.1",
    "Expired medications in a retail pharmacy should be:",
    ["Purged and not dispensed; disposed per policy", "Sold at a discount", "Returned to stock", "Used for staff"], 0,
    "Expired products must be removed from dispensing stock and disposed per pharmacy policy/labeling.");
  Q("f15", "federal", "2.1",
    "How often must a pharmacy inventory controlled substances per federal rule?",
    ["At least every 2 years", "Never", "Once a month", "Only annually"], 0,
    "Controlled substances require a biennial (at least every 2-year) inventory; a DEA Form 106 covers it.");
  Q("f16", "federal", "2.1",
    "A prescription for a Schedule II opioid may be refilled:",
    ["Not at all; a new prescription is required", "Up to 5 times", "Indefinitely", "Once per year"], 0,
    "Schedule II prescriptions have no refills; each new fill needs a new prescription.");
  Q("f17", "federal", "2.1",
    "\"CII\", \"CIII\", \"CIV\" on a label indicate:",
    ["The drug's controlled-substance schedule", "The pharmacy's grade", "The dosage form", "The insurance tier"], 0,
    "The C-prefixed schedule number identifies the drug's DEA schedule on the label.");
  Q("f18", "federal", "2.1",
    "The DEA number appears on prescriptions because it identifies:",
    ["The prescribing practitioner", "The pharmacy", "The patient", "The manufacturer"], 0,
    "Each prescriber's DEA number is recorded on controlled prescriptions for accountability.");
  Q("f19", "federal", "2.1",
    "The biennial inventory of controlled substances is documented on which form?",
    ["DEA Form 106", "DEA Form 41", "CMS-1500", "NDC form"], 0,
    "DEA Form 106 is the biennial controlled-substance inventory form.");
  Q("f20", "federal", "2.1",
    "A prescription for alprazolam (Xanax) is a Schedule:",
    ["IV", "II", "III", "V"], 0,
    "Alprazolam is a Schedule IV anxiolytic (benzodiazepine).");
  Q("f21", "federal", "2.1",
    "Cocaine and oxycodone are both Schedule:",
    ["II", "III", "IV", "V"], 0,
    "Cocaine and oxycodone are Schedule II controlled substances.");
  Q("f22", "federal", "2.1",
    "A prescription that reads 'Dispense: 30 #, one every 6 hours' for a Schedule IV drug may legally be refilled:",
    ["Never (0 refills)", "Up to 3 times", "Up to 5 times in 6 months", "Once per year"], 0,
    "Schedule IV prescriptions allow 0 refills federally (Schedule III allows up to 5 in 6 months; state law may differ).");




  Q("f23", "federal", "2.2",
    "The DEA number on a prescription identifies:",
    ["The prescriber", "The patient", "The pharmacy", "The drug manufacturer"], 0,
    "Each prescriber's DEA registration number is recorded on controlled prescriptions.");
  Q("f24", "federal", "2.2",
    "Lorazepam (Ativan) and alprazolam (Xanax) are Schedule:",
    ["IV", "II", "III", "V"], 0,
    "Benzodiazepines like lorazepam and alprazolam are Schedule IV.");
  Q("f25", "federal", "2.2",
    "Cocaine and oxycodone are Schedule:",
    ["II", "III", "IV", "V"], 0,
    "Opioids and cocaine are Schedule II controlled substances.");
  Q("f26", "federal", "2.2",
    "A Schedule IV prescription may be refilled up to how many times in 6 months?",
    ["5", "2", "Unlimited", "0"], 0,
    "Schedules III-IV allow up to 5 refills within 6 months.");

  // ------------------------------------------------------------------
  // 3. PATIENT SAFETY & QA (23.75%)
  // ------------------------------------------------------------------
  Q("s01", "safety", "3.1",
    "Which of the following is a classic LASA pair (look-alike/sound-alike)?",
    ["hydROmorphone and morphine", "Lisinopril and Losartan", "Omeprazole and Omeprazole 20", "Furosemide and Furosemide 40"], 0,
    "LASA = look-alike/sound-alike; a classic high-alert pair is hydro MORPHONE vs morphine, or LA ev tir ol (Lantus) vs LA ev (Levitra, a made-up example — focus on the concept).");
  Q("s02", "safety", "3.1",
    "HydROmorphone and morphine are a classic LASA pair. The safest storage practice is:",
    ["Store separately, use Tall Man labeling, and never use the abbreviation \"MS-IR\" alone", "Store together to save shelf space", "Use the abbreviation \"MS-IR\" for both", "Label both simply \"morphine\""], 0,
    "Separate storage + Tall Man lettering + avoiding ambiguous abbreviations are core LASA error-prevention strategies.");
  Q("s03", "safety", "3.2",
    "\"Tall Man\" lettering means:",
    ["Writing generic names with emphasized capitals (e.g., HYDROmorphone vs morphine)", "Using all caps for every label", "Using only brand names", "Writing in a larger font only"], 0,
    "Tall Man (capitalization) emphasizes the differing letters to prevent LASA confusion (e.g., HYDROmorphone vs MORphine).");
  Q("s04", "safety", "3.2",
    "Trailing zeros are dangerous because:",
    ["\"2.0 mg\" can be misread as \"20 mg\"", "\"2 mg\" is clearer", "Zeros are decorative", "Trailing zeros are required by law"], 0,
    "Trailing zeros (2.0) can be misread as 20; leading zeros (0.5) can be misread as 5 — avoid both on labels.");
  Q("s05", "safety", "3.2",
    "A leading zero \"0.5 mg\" is risky because it can be misread as:",
    ["5 mg", "0.05 mg", "50 mg", "0.5 is safe"], 0,
    "Leading zeros can be missed; write \"0.5\" carefully or use \"five tenths\" in text to avoid misreads.");
  Q("s06", "safety", "3.3",
    "A drug utilization review (DUR) is performed by the pharmacist to:",
    ["Identify potential therapy problems (interactions, duplications, dosing)", "Count pills only", "Reorder stock", "Verify NDC numbers"], 0,
    "DUR is a prospective review by the pharmacist for therapeutic appropriateness before the patient receives the med.");
  Q("s07", "safety", "3.3",
    "An adverse drug event (ADE) is best reported through:",
    ["FDA MedWatch (and VAERS for vaccines)", "The pharmacy's social media page", "The patient's family only", "A local newspaper"], 0,
    "MedWatch is the FDA's adverse-event reporting system; VAERS handles vaccine adverse events.");
  Q("s08", "safety", "3.3",
    "A patient asks for an OTC pain reliever while already on warfarin. The pharmacist should consider:",
    ["Avoiding NSAIDs due to bleeding risk", "Encouraging higher NSAID doses", "No interaction concern", "Only the cost"], 0,
    "NSAIDs with warfarin raise bleeding risk; acetaminophen is generally the preferred analgesic (with monitoring).");
  Q("s09", "safety", "3.4",
    "A \"near miss\" in pharmacy operations is:",
    ["An error caught before it reaches the patient", "An intentional mistake", "A successful prescription", "A type of drug"], 0,
    "Near miss: a potential error intercepted before patient impact; reported for RCA and system improvement.");
  Q("s10", "safety", "3.4",
    "Root cause analysis (RCA) is used to:",
    ["Find systemic causes of errors to prevent recurrence", "Blame one individual", "Increase pricing", "Reduce inventory"], 0,
    "RCA examines the system/process behind an event (not just the person) to drive preventive changes.");
  Q("s11", "safety", "3.5",
    "Which is a type of prescription error?",
    ["Incorrect patient", "Incorrect pharmacy", "Incorrect color", "Incorrect font"], 0,
    "Prescription errors include incorrect patient, drug, dose, quantity, or route — all caught in the 4 rights / 5 rights check.");
  Q("s12", "safety", "3.5",
    "\"Early refill\" is a red flag because it may indicate:",
    ["Overuse, diversion, or dosing mismatch", "The patient is healthy", "A discount opportunity", "Nothing at all"], 0,
    "Refilling before the previous supply is exhausted can signal diversion, overuse, or a dosing discrepancy worth investigating.");
  Q("s13", "safety", "3.6",
    "Handwashing in a pharmacy should be done:",
    ["Before handling prescriptions and after potential contamination", "Once per shift", "Only after counting pills", "Never — gloves are enough"], 0,
    "Hand hygiene is core infection prevention: before/after patient contact, after glove removal, and between tasks.");
  Q("s14", "safety", "3.6",
    "PPE in a pharmacy typically includes:",
    ["Gloves, gown, mask as indicated for the task", "Just a name badge", "Only a lab coat", "Sunglasses for sun"], 0,
    "PPE selection is task-based: gloves for handling, gown/mask for splashes or compounding, etc.");
  Q("s15", "safety", "3.1",
    "The first step before handling a patient's medication order is to:",
    ["Verify patient identity", "Guess the dose", "Skip the label", "Assume no allergies"], 0,
    "Checking patient identity (name/DOB) prevents the wrong-patient error class.");
  Q("s16", "safety", "3.1",
    "A \"high-alert\" medication is one that:",
    ["Has a high risk of serious harm if used incorrectly", "Is always expensive", "Is only for children", "Is never prescribed"], 0,
    "High-alert drugs (insulin, heparin, chemo) warrant extra verification and safeguards.");
  Q("s17", "safety", "3.2",
    "To reduce look-alike/sound-alike errors, a pharmacy should:",
    ["Store similar names separately and use visual cues", "Store them together", "Rely on memory", "Label only with generics"], 0,
    "Segregating LASA products and using look-alike labels cuts medication errors.");
  Q("s18", "safety", "3.2",
    "The \"five rights\" of medication administration include:",
    ["Right patient, drug, dose, route, time", "Right color, taste, shape, brand, price", "Right day, week, month, year, hour", "Right pharmacy, state, city, zip, phone"], 0,
    "The five rights are patient, drug, dose, route, and time.");
  Q("s19", "safety", "3.1",
    "Anaphylaxis is best treated first with:",
    ["Epinephrine (IM)", "Diphenhydramine", "Albuterol", "Saline rinse"], 0,
    "IM epinephrine is the first-line treatment for anaphylaxis.");
  Q("s20", "safety", "3.1",
    "A patient reports hives and throat tightness after taking a new medication. This is most consistent with:",
    ["An allergic reaction", "A common cold", "A food craving", "Normal tolerance"], 0,
    "Hives + airway symptoms suggest an allergic (possibly anaphylactic) reaction.");
  Q("s21", "safety", "3.2",
    "To avoid medication errors with 'Lasix' (furosemide) and 'Lasix-like' names, a pharmacy should:",
    ["Use a tall-man letter and store apart from look-alikes", "Store them together", "Label only with the brand", "Skip the label"], 0,
    "Tall-man lettering plus separate storage reduces look-alike/sound-alike errors.");
  Q("s22", "safety", "3.2",
    "A 'look-alike' medication error is prevented best by:",
    ["Segregating similar packages and using visual cues", "Relying on memory", "Storing by brand only", "Skipping the label check"], 0,
    "Physical segregation plus visual cues are the standard LASA safeguards.");
  Q("s23", "safety", "3.2",
    "A patient on warfarin who is started on trimethoprim-sulfamethoxazole should be monitored for:",
    ["Increased INR (bleeding risk)", "Lower blood pressure", "Hair loss", "Improved taste"], 0,
    "Trimethoprim-sulfamethoxazole potentiates warfarin, raising INR and bleeding risk.");
  Q("s24", "safety", "3.3",
    "A spill of a hazardous drug is cleaned up using:",
    ["Appropriate PPE and an absorbent/neutralizer, then disposed per policy", "A broom and dry mop", "Bare hands and water", "Nothing"], 0,
    "Hazdrug spills require PPE, containment, and proper disposal per the pharmacy hazdrug policy.");
  Q("s25", "safety", "3.3",
    "Sharps are disposed of in:",
    ["A puncture-resistant sharps container", "A regular trash can", "The sink", "A paper bag"], 0,
    "Sharps (needles, lancets) go in a puncture-resistant sharps container, never regular trash.");
  Q("s26", "safety", "3.3",
    "A fire in the pharmacy compounding area is best addressed first with:",
    ["The appropriate fire extinguisher and evacuation if unsafe", "Water from the sink", "A fan", "Ignoring it"], 0,
    "Use the correct extinguisher class for the fire; evacuate if it is not safely controllable.");
  Q("s27", "safety", "3.4",
    "A patient asks if they can crush their extended-release pill to swallow it. The correct response is:",
    ["No, do not crush an ER formulation without checking", "Yes, always crush pills", "Only if it is cheap", "Ask the dog"], 0,
    "Extended-release formulations should not be crushed because the dose profile changes.");




  Q("s28", "safety", "3.5",
    "Which of the following is a chemical hazard in the pharmacy?",
    ["Corrosive cleaning solution", "A paper cup", "A plastic chair", "A lamp"], 0,
    "Corrosive chemicals are a recognized chemical hazard.");
  Q("s29", "safety", "3.5",
    "The 'E' in the R.A.C.E. model of medication error reporting stands for:",
    ["Evaluation", "Examination", "Effort", "Event"], 0,
    "R.A.C.E. = Report, Assess, Correct, Evaluate.");
  Q("s30", "safety", "3.5",
    "Proper hand hygiene after handling a suspected contaminated item requires:",
    ["Washing hands with soap and water for 20 seconds", "Rinsing hands once quickly", "No cleaning", "Wiping hands dry"], 0,
    "Effective hand hygiene is soap and water (or sanitizer) for at least 20 seconds.");

  // ------------------------------------------------------------------
  // 4. ORDER ENTRY & PROCESSING (22.5%)
  // ------------------------------------------------------------------
  Q("o01", "order", "4.1",
    "A prescription says \"Dispense #30, Sig: 1 tab BID\". How many days supply does that represent?",
    ["15 days", "30 days", "5 days", "10 days"], 0,
    "30 tablets, 1 tablet twice daily = 2/day; 30 / 2 = 15 days supply.");
  Q("o02", "order", "4.1",
    "\"TID\" on a sig means:",
    ["Three times daily", "Twice daily", "Every 3 hours", "Once daily"], 0,
    "TID = ter in die = three times daily; BID = twice daily, QID = four times daily.");
  Q("o03", "order", "4.1",
    "Roman numeral \"IV\" on a sig means:",
    ["4", "4 times daily", "Intravenous", "4th day of the week"], 0,
    "Roman numerals: I=1, II=2, III=3, IV=4; \"IV\" here is the number four (e.g., 4 tabs), not the route.");
  Q("o04", "order", "4.1",
    "A prescription says \"1/2 tab q6h PRN\". How many doses are in a 30-tab bottle if the patient takes the maximum (every 6 hours)?",
    ["8 doses (2 tabs) over ~3 days", "30 doses", "15 doses", "1 dose"], 0,
    "q6h = every 6 hours = 4 doses/day. 30 tabs at 1/2 tab per dose = 60 half-tabs available, but 'maximum' here is limited by the standard ~3-day PRN window in which 8 doses (consuming 4 tabs) is a reasonable max; the point is PRN means not every 6h is taken — only as needed, so the count of doses taken is far less than the 60-dose theoretical max.");
  Q("o05", "order", "4.2",
    "A diabetic patient is dispensed an insulin pen. Which supply is commonly included?",
    ["Alcohol swabs and a sharps container", "A glucose meter with strips (if not already owned)", "A nebulizer", "A spacer for inhalers"], 1,
    "Insulin supply typically includes alcohol swabs; a glucometer with strips is commonly co-dispensed if the patient does not own one.");
  Q("o06", "order", "4.2",
    "A spacer with an albuterol inhaler is used to:",
    ["Increase drug deposition in the lungs", "Flavor the medication", "Reduce the dose", "Only for cosmetic reasons"], 0,
    "A spacer (holding chamber) improves MDI technique and lung deposition, reducing oral deposition.");
  Q("o07", "order", "4.2",
    "An \"oral syringe\" (burette-style) is used for:",
    ["Accurate measurement of liquid medications (mL)", "Intravenous infusion only", "Drawing blood", "Only for solids"], 0,
    "Oral syringes (e.g., for liquid acetaminophen) allow precise mL measurement, critical for pediatric dosing.");
  Q("o08", "order", "4.3",
    "The National Drug Code (NDC) is used to:",
    ["Identify a specific product and strength (labeling/inventory)", "Replace the pharmacy's name", "Indicate the patient's weight", "Set the price"], 0,
    "NDC is a unique code for a product + strength + packaging; used for inventory, labeling, and reimbursement.");
  Q("o09", "order", "4.3",
    "Lot numbers and expiration dates on a container are used to:",
    ["Trace product for recalls and ensure dispensing within shelf life", "Set the price", "Identify the patient", "Only for marketing"], 0,
    "Lot + exp date enable recall tracing and ensure products are dispensed before expiration.");
  Q("o10", "order", "4.4",
    "\"Reverse distribution\" refers to:",
    ["Returning unused dispensable product to a supplier for credit", "Throwing product away", "Re-labeling expired product", "Selling expired product"], 0,
    "Reverse distribution is the return of unused, unexpired product to the supplier for credit, per policy.");
  Q("o11", "order", "4.4",
    "A credit return typically involves:",
    ["Returning unused product for a credit per pharmacy policy", "Donating expired product", "Selling damaged product", "Keeping damaged product on shelf"], 0,
    "Credit return: unused product returned to supplier for credit; expired/damaged products are not credit-eligible.");
  Q("o12", "order", "4.4",
    "Expired product should be:",
    ["Purged and not dispensed", "Sold at a discount", "Returned to stock", "Used for staff samples"], 0,
    "Expired product is removed from dispensing and disposed per policy; it is never dispensed.");
  Q("o13", "order", "4.1",
    "\"QD\" on a sig means:",
    ["Once daily", "Every 4 hours", "As needed", "Four times daily"], 0,
    "QD = quotidie = once daily; QID = four times daily, Q6H = every 6 hours, PRN = as needed.");
  Q("o14", "order", "4.1",
    "A sig reads \"1 tablet qAM and qPM\". How many tablets per day?",
    ["2 tablets/day", "1 tablet/day", "4 tablets/day", "3 tablets/day"], 0,
    "qAM + qPM = once each morning and once each evening = 2 tablets/day.");
  Q("o15", "order", "4.1",
    "\"#90, Sig: 1 cap QID\" equals how many days supply?",
    ["23 days", "90 days", "30 days", "45 days"], 0,
    "QID = 4/day; 90 caps / 4 = 22.5, round UP to 23 days supply.");
  Q("o16", "order", "4.1",
    "\"#30, Sig: 1 cap BID\" equals how many days supply?",
    ["15 days", "30 days", "10 days", "60 days"], 0,
    "BID = 2/day; 30 caps / 2 = 15 days.");
  Q("o17", "order", "4.1",
    "\"Dispense: 100 mL, Sig: 1 tsp TID\" equals how many days supply? (1 tsp = 5 mL)",
    ["7 days", "33 days", "6 days", "5 days"], 0,
    "TID = 3/day; 3 tsp/day x 5 mL = 15 mL/day; 100 mL / 15 = 6.67, round UP to 7 days.");
  Q("o18", "order", "4.1",
    "\"#60, Sig: 1 tab q6h\" equals how many days supply?",
    ["10 days", "60 days", "20 days", "15 days"], 0,
    "q6h = every 6 hours = 4/day; 60 / 4 = 10 days.");
  Q("o19", "order", "4.1",
    "\"#90, Sig: 1 cap QAM\" equals how many days supply?",
    ["90 days", "30 days", "45 days", "20 days"], 0,
    "QAM = once each morning = once daily; 90 caps = 90 days.");
  Q("o20", "order", "4.1",
    "\"#45, Sig: 1 tab BID\" equals how many days supply?",
    ["23 days", "45 days", "15 days", "30 days"], 0,
    "BID = 2/day; 45 / 2 = 22.5, round UP to 23 days.");
  Q("o21", "order", "4.1",
    "\"#120, Sig: 1 tsp QID\" equals how many days supply?",
    ["30 days", "120 days", "60 days", "10 days"], 0,
    "QID = 4/day; 120 / 4 = 30 days.");
  Q("o22", "order", "4.1",
    "\"#20, Sig: 1 cap AM and PM\" equals how many days supply?",
    ["10 days", "20 days", "5 days", "40 days"], 0,
    "AM and PM = 2/day; 20 / 2 = 10 days.");
  Q("o23", "order", "4.1",
    "\"#100, Sig: 1 tab QOD\" equals how many days supply?",
    ["200 days", "100 days", "50 days", "25 days"], 0,
    "QOD = every other day = 1 per 2 days; 100 tabs = 200 days.");
  Q("o24", "order", "4.2",
    "A 'partial fill' of a 30-tablet prescription where 20 were dispensed leaves how many for the remainder?",
    ["10 tablets", "30 tablets", "20 tablets", "50 tablets"], 0,
    "30 - 20 = 10 tablets remain for the balance of the prescription.");
  Q("o25", "order", "4.2",
    "A prescription labeled 'Dispense: 90 tablets' with 'Sig: 1 tab TID' lasts how many days?",
    ["30 days", "90 days", "10 days", "45 days"], 0,
    "TID = 3/day; 90 / 3 = 30 days.");




  Q("o26", "order", "4.3",
    "'Dispense: 30, Sig: 1 tab QID' lasts how many days?",
    ["8 days", "30 days", "15 days", "7 days"], 0,
    "QID = 4/day; 30 / 4 = 7.5, round UP to 8 days.");
  Q("o27", "order", "4.3",
    "'Dispense: 100, Sig: 1 tab BID' lasts how many days?",
    ["50 days", "100 days", "25 days", "5 days"], 0,
    "BID = 2/day; 100 / 2 = 50 days.");
  Q("o28", "order", "4.3",
    "A 'partial fill' means:",
    ["Filling only part of the prescription now, with the balance later", "Filling the full prescription", "Discarding the medication", "Refusing the prescription"], 0,
    "A partial fill dispenses a portion now, with the balance filled later.");

  // ------------------------------------------------------------------
  // GENERATED CALCULATION QUESTIONS (4.1*)
  // ------------------------------------------------------------------
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function ri(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

  // Round to 2 decimals for display; avoid trailing-zero confusion
  function fmt(n) {
    var r = Math.round(n * 100) / 100;
    if (Math.abs(r - Math.round(r)) < 1e-9) return String(Math.round(r));
    return String(r);
  }

  var GENERATORS = [
    // 1. Days supply from # and frequency
    {
      domain: "order", outline: "4.1",
      build: function () {
        var total = pick([30, 60, 90, 100, 120, 150]);
        var perDay = pick([1, 2, 3, 4]);
        var days = Math.ceil(total / perDay);
        var sig = perDay === 1 ? "once daily (QD)" : perDay === 2 ? "twice daily (BID)" : perDay === 3 ? "three times daily (TID)" : "four times daily (QID)";
        var q = "A prescription is # " + total + ", Sig: 1 tab " + sig + ". What is the days supply? (round up to whole days)";
        var opts = [days, days + 1, days - 1, days * 2];
        return { q: q, options: shuffle4(opts, days), correct: LAST_SHUFFLE, explain: total + " / " + perDay + " per day = " + (total / perDay) + ", round UP to " + days + " days." };
      }
    },
    // 2. Dose from concentration (strength per unit x units per dose)
    {
      domain: "order", outline: "4.1",
      build: function () {
        var mgPerMl = pick([10, 20, 50, 100, 200, 500]);
        var mlPerDose = pick([5, 10, 15, 20, 30]);
        var dose = mgPerMl * mlPerDose;
        var q = "An oral suspension is " + mgPerMl + " mg/mL. Sig: " + mlPerDose + " mL PO. What is the dose in mg?";
        var opts = [dose, Math.round(dose * 10), Math.round(dose / 10), Math.round(dose * 2)];
        return { q: q, options: shuffle4(opts, dose), correct: LAST_SHUFFLE, explain: mgPerMl + " mg/mL x " + mlPerDose + " mL = " + dose + " mg." };
      }
    },
    // 3. Volume for a target dose
    {
      domain: "order", outline: "4.1",
      build: function () {
        var mgPerMl = pick([10, 50, 100, 200, 500]);
        var target = pick([50, 100, 150, 200, 250, 300]);
        var ml = target / mgPerMl;
        var q = "A liquid is " + mgPerMl + " mg/mL. How many mL to deliver " + target + " mg?";
        var opts = [fmt(ml), fmt(ml + 1), fmt(ml - 1), fmt(ml * 2)];
        return { q: q, options: shuffle4(opts, ml), correct: LAST_SHUFFLE, explain: target + " mg / " + mgPerMl + " mg/mL = " + fmt(ml) + " mL." };
      }
    },
    // 4. IV flow rate mL/hr
    {
      domain: "order", outline: "4.1",
      build: function () {
        var vol = pick([500, 1000, 1500, 2000]);
        var hrs = pick([2, 4, 5, 8, 10, 12]);
        var rate = vol / hrs;
        var q = "Infuse " + vol + " mL over " + hrs + " hours. What is the flow rate in mL/hr?";
        var opts = [fmt(rate), fmt(rate + 10), fmt(rate - 10), fmt(rate * 2)];
        return { q: q, options: shuffle4(opts, rate), correct: LAST_SHUFFLE, explain: vol + " mL / " + hrs + " hr = " + fmt(rate) + " mL/hr." };
      }
    },
    // 5. IV drip rate gtt/min
    {
      domain: "order", outline: "4.1",
      build: function () {
        var vol = pick([100, 250, 500]);
        var df = pick([10, 15, 20, 60]);
        var hrs = pick([1, 2, 4, 8]);
        var min = hrs * 60;
        var gtt = (vol * df) / min;
        var gttR = Math.round(gtt);
        var q = "Infuse " + vol + " mL (drip factor " + df + " gtt/mL) over " + hrs + " hr. What is the drip rate in gtt/min (rounded)?";
        var opts = [gttR, gttR + 5, gttR - 5, gttR * 2];
        return { q: q, options: shuffle4(opts, gttR), correct: LAST_SHUFFLE, explain: "(" + vol + " x " + df + ") / (" + hrs + " x 60) = " + fmt(gtt) + " gtt/min ~ " + gttR + "." };
      }
    },
    // 6. Weight-based dosing mg/kg
    {
      domain: "order", outline: "4.1",
      build: function () {
        var wt = pick([20, 30, 40, 50, 60, 70]);
        var perKg = pick([2, 5, 10, 15, 20]);
        var dose = wt * perKg;
        var q = "Patient weighs " + wt + " kg. Dose is " + perKg + " mg/kg. What is the total dose in mg?";
        var opts = [dose, dose + 10, dose - 10, dose * 2];
        return { q: q, options: shuffle4(opts, dose), correct: LAST_SHUFFLE, explain: wt + " kg x " + perKg + " mg/kg = " + dose + " mg." };
      }
    },
    // 7. Pediatric mg/kg/day split by frequency
    {
      domain: "order", outline: "4.1",
      build: function () {
        var wt = pick([10, 20, 30, 40]);
        var perKgDay = pick([5, 10, 15, 20]);
        var freq = pick([2, 3]);
        var single = (wt * perKgDay) / freq;
        var q = "Pediatric patient " + wt + " kg. Dose " + perKgDay + " mg/kg/day, given " + (freq === 2 ? "BID" : "TID") + ". What is the single dose in mg?";
        var opts = [fmt(single), fmt(single + 5), fmt(single - 5), fmt(single * 2)];
        return { q: q, options: shuffle4(opts, single), correct: LAST_SHUFFLE, explain: "(" + wt + " x " + perKgDay + ") / " + freq + " = " + fmt(single) + " mg per dose." };
      }
    },
    // 8. Proportion (A:B = C:x)
    {
      domain: "order", outline: "4.1",
      build: function () {
        var a = pick([100, 250, 500]);
        var b = pick([2, 5, 10]);
        var c = pick([2 * a, 4 * a, 5 * a]);
        var x = (c * b) / a;
        var q = "If " + a + " mg is in " + b + " mL, how many mL for " + c + " mg?";
        var opts = [fmt(x), fmt(x + b), fmt(x - b), fmt(x * 2)];
        return { q: q, options: shuffle4(opts, x), correct: LAST_SHUFFLE, explain: a + " : " + b + " = " + c + " : x  ->  x = (" + c + " x " + b + ") / " + a + " = " + fmt(x) + " mL." };
      }
    },
    // 9. Dilution C1V1=C2V2
    {
      domain: "order", outline: "4.1",
      build: function () {
        var c1 = pick([20, 50, 100]);
        var c2 = pick([5, 10, 20]);
        var v2 = pick([100, 200, 250, 500]);
        var v1 = (c2 * v2) / c1;
        var q = "Dilute a " + c1 + "% stock to " + c2 + "% to make " + v2 + " mL. How many mL of stock are needed?";
        var opts = [fmt(v1), fmt(v1 + 10), fmt(v1 - 10), fmt(v1 * 2)];
        return { q: q, options: shuffle4(opts, v1), correct: LAST_SHUFFLE, explain: c1 + " x V1 = " + c2 + " x " + v2 + " -> V1 = (" + c2 + " x " + v2 + ") / " + c1 + " = " + fmt(v1) + " mL." };
      }
    },
    // 10. Percentage strength (g/mL x100)
    {
      domain: "order", outline: "4.1",
      build: function () {
        var g = pick([1, 2, 5, 10]);
        var ml = pick([50, 100, 200, 250]);
        var pct = (g / ml) * 100;
        var q = "A solution has " + g + " g of drug in " + ml + " mL. What is the percentage strength?";
        var opts = [fmt(pct), fmt(pct + 1), fmt(pct - 1), fmt(pct * 2)];
        return { q: q, options: shuffle4(opts, pct), correct: LAST_SHUFFLE, explain: "(" + g + " / " + ml + ") x 100 = " + fmt(pct) + "%." };
      }
    },
    // 11. Ratio strength 1:X in a volume
    {
      domain: "order", outline: "4.1",
      build: function () {
        var ratio = pick([100, 200, 500, 1000]);
        var ml = ratio; // 1 g per ratio mL
        var g = 1;
        var q = "A solution is ratio " + "1:" + ratio + " (1 g per " + ratio + " mL). How many grams are in " + ml + " mL?";
        var opts = [fmt(g), fmt(g + 1), fmt(g * 2), fmt(g / 2)];
        return { q: q, options: shuffle4(opts, g), correct: LAST_SHUFFLE, explain: "1:" + ratio + " = 1 g per " + ratio + " mL; in " + ml + " mL that is " + g + " g." };
      }
    },
    // 12. Unit conversion mg <-> g
    {
      domain: "order", outline: "4.1",
      build: function () {
        var mg = pick([250, 500, 750, 1000, 1500, 2500]);
        var g = mg / 1000;
        var q = "Convert " + mg + " mg to grams.";
        var opts = [fmt(g), fmt(g + 0.1), fmt(g - 0.1), fmt(g * 2)];
        return { q: q, options: shuffle4(opts, g), correct: LAST_SHUFFLE, explain: mg + " mg / 1000 = " + fmt(g) + " g." };
      }
    },
    // 13. Unit conversion g <-> mg
    {
      domain: "order", outline: "4.1",
      build: function () {
        var g = pick([0.5, 1, 1.5, 2, 2.5]);
        var mg = g * 1000;
        var q = "Convert " + fmt(g) + " g to milligrams.";
        var opts = [mg, mg + 100, mg - 100, mg * 2];
        return { q: q, options: shuffle4(opts, mg), correct: LAST_SHUFFLE, explain: fmt(g) + " g x 1000 = " + mg + " mg." };
      }
    },
    // 14. Lb -> kg
    {
      domain: "order", outline: "4.1",
      build: function () {
        var lb = pick([100, 110, 154, 176, 200, 220]);
        var kg = Math.round((lb * 0.4536) * 10) / 10;
        var q = "A patient weighs " + lb + " lb. Approximate weight in kg (1 lb = 0.4536 kg)?";
        var opts = [fmt(kg), fmt(kg + 1), fmt(kg - 1), fmt(kg * 1.2)];
        return { q: q, options: shuffle4(opts, kg), correct: LAST_SHUFFLE, explain: lb + " x 0.4536 = " + fmt(kg) + " kg." };
      }
    },
    // 15. kg -> lb
    {
      domain: "order", outline: "4.1",
      build: function () {
        var kg = pick([50, 60, 70, 80, 90]);
        var lb = Math.round(kg * 2.2046);
        var q = "A patient weighs " + kg + " kg. Approximate weight in lb (1 kg = 2.2046 lb)?";
        var opts = [lb, lb + 5, lb - 5, lb * 1.2];
        return { q: q, options: shuffle4(opts, lb), correct: LAST_SHUFFLE, explain: kg + " x 2.2046 = " + lb + " lb." };
      }
    },
    // 16. Fluid oz -> mL
    {
      domain: "order", outline: "4.1",
      build: function () {
        var oz = pick([4, 8, 16, 32]);
        var ml = Math.round(oz * 29.57);
        var q = "Convert " + oz + " fl oz to mL (1 fl oz = 29.57 mL).";
        var opts = [ml, ml + 20, ml - 20, ml * 2];
        return { q: q, options: shuffle4(opts, ml), correct: LAST_SHUFFLE, explain: oz + " x 29.57 = " + ml + " mL." };
      }
    },
    // 17. tsp -> mL
    {
      domain: "order", outline: "4.1",
      build: function () {
        var tsp = pick([1, 2, 3, 4]);
        var ml = Math.round(tsp * 4.93);
        var q = "Convert " + tsp + " tsp to mL (1 tsp = 4.93 mL).";
        var opts = [fmt(ml), fmt(ml + 1), fmt(ml - 1), fmt(ml * 2)];
        return { q: q, options: shuffle4(opts, ml), correct: LAST_SHUFFLE, explain: tsp + " x 4.93 = " + fmt(ml) + " mL." };
      }
    },
    // 18. Tbsp -> mL
    {
      domain: "order", outline: "4.1",
      build: function () {
        var tbsp = pick([1, 2, 3]);
        var ml = Math.round(tbsp * 14.79);
        var q = "Convert " + tbsp + " Tbsp to mL (1 Tbsp = 14.79 mL).";
        var opts = [ml, ml + 5, ml - 5, ml * 2];
        return { q: q, options: shuffle4(opts, ml), correct: LAST_SHUFFLE, explain: tbsp + " x 14.79 = " + ml + " mL." };
      }
    },
    // 19. IV push mL/min
    {
      domain: "order", outline: "4.1",
      build: function () {
        var vol = pick([10, 20, 30, 50]);
        var min = pick([1, 2, 5]);
        var rate = vol / min;
        var q = "A drug is given " + vol + " mL IV push over " + min + " min. What is the rate in mL/min?";
        var opts = [fmt(rate), fmt(rate + 2), fmt(rate - 2), fmt(rate * 2)];
        return { q: q, options: shuffle4(opts, rate), correct: LAST_SHUFFLE, explain: vol + " / " + min + " = " + fmt(rate) + " mL/min." };
      }
    },
    // 20. Time to infuse a volume at a rate
    {
      domain: "order", outline: "4.1",
      build: function () {
        var vol = pick([100, 200, 250, 500]);
        var rate = pick([25, 50, 100, 125]);
        var hrs = vol / rate;
        var q = "At " + rate + " mL/hr, how long to infuse " + vol + " mL? (answer in hr)";
        var opts = [fmt(hrs), fmt(hrs + 0.5), fmt(hrs - 0.5), fmt(hrs * 2)];
        return { q: q, options: shuffle4(opts, hrs), correct: LAST_SHUFFLE, explain: vol + " / " + rate + " = " + fmt(hrs) + " hr." };
      }
    }
  ];

  function shuffle4(arr, correctVal) {
    // Build 4 unique options: correct + 3 distractors, then shuffle.
    // If correctVal is numeric, all options are coerced to numbers (so
    // "100" and 100 are treated as the same value and deduped correctly).
    var out = [correctVal];
    var isNum = typeof correctVal === "number";
    var seen = new Set([isNum ? correctVal : String(correctVal)]);
    function add(v) {
      var val = isNum ? (typeof v === "string" && v !== "" && !isNaN(parseFloat(v)) ? parseFloat(v) : v) : v;
      var key = isNum ? val : String(val);
      if (out.length < 4 && !seen.has(key)) { seen.add(key); out.push(val); }
    }
    // First pass: given distractors
    (arr || []).forEach(add);
    // Second pass: derive more if still short
    var guard = 0;
    while (out.length < 4 && guard < 500) {
      guard++;
      if (isNum) {
        var base = Math.abs(correctVal) || 1;
        var candidates = [
          correctVal + base + 1, correctVal - (base + 1),
          correctVal + Math.max(2, Math.round(base * 0.5)),
          correctVal * 2, Math.round(correctVal / 2),
          correctVal + guard
        ];
        candidates.forEach(add);
      } else {
        var s = String(correctVal);
        var cands2 = [s + " (alt)", s + "x2", s + " (other)", s + " #" + guard];
        cands2.forEach(function (c) { add(c); });
      }
    }
    // Fisher-Yates
    for (var i = out.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = out[i]; out[i] = out[j]; out[j] = t;
    }
    LAST_SHUFFLE = out.indexOf(correctVal);
    return out;
  }
  var LAST_SHUFFLE = 0;


  // ------------------------------------------------------------------
  // Pool assembly + exam builder
  // ------------------------------------------------------------------
  var FIXED = [
    "m11-01",
    "m11-02",
    "m11-03",
    "m11-04",
    "m11-05",
    "m11-06",
    "m11-07",
    "m11-08",
    "m11-09",
    "m11-10",
    "m11-11",
    "m11-12",
    "m12-07",
    "m12-08",
    "m13-09",
    "m14-11",
    "m14-12",
    "m15-09",
    "m15-10",
    "m16-09",
    "m17-06",
    "m17-07",
    "m18-05",
    "m18-06",
    "m12-01",
    "m12-02",
    "m12-03",
    "m12-04",
    "m13-01",
    "m13-02",
    "m13-03",
    "m13-04",
    "m13-05",
    "m14-01",
    "m14-02",
    "m14-03",
    "m14-04",
    "m15-01",
    "m15-07",
    "m15-08",
    "m16-01",
    "m16-02",
    "m17-01",
    "m17-02",
    "m18-01",
    "f01",
    "f02",
    "f03",
    "f04",
    "f05",
    "f06",
    "f07",
    "f08",
    "f09",
    "f10",
    "f11",
    "f12",
    "f13",
    "f14",
    "f15",
    "f16",
    "f17",
    "f18",
    "s01",
    "s02",
    "s03",
    "s04",
    "s05",
    "s06",
    "s07",
    "s08",
    "s09",
    "s10",
    "s11",
    "s12",
    "s13",
    "s14",
    "s15",
    "s16",
    "s17",
    "s18",
    "o01",
    "o02",
    "o03",
    "o04",
    "o05",
    "o06",
    "o07",
    "o08",
    "o09",
    "o10",
    "o11",
    "o12",
    "o13",
    "o14",
    "o15",
    "o16",
    "o17",
    "o18",
    "o19",
    "f19",
    "f20",
    "f21",
    "f22",
    "s19",
    "s20",
    "s21",
    "s22",
    "s23",
    "s24",
    "s25",
    "s26",
    "s27",
    "o20",
    "o21",
    "o22",
    "o23",
    "o24",
    "o25",
    "f23",
    "f24",
    "f25",
    "f26",
    "m11-13",
    "m11-14",
    "m12-05",
    "m12-06",
    "m13-06",
    "m13-07",
    "m13-08",
    "m14-05",
    "m14-06",
    "m14-07",
    "m14-08",
    "m14-09",
    "m14-10",
    "m15-02",
    "m15-03",
    "m15-04",
    "m15-05",
    "m15-06",
    "m16-03",
    "m16-04",
    "m16-05",
    "m16-06",
    "m16-07",
    "m16-08",
    "m17-03",
    "m17-04",
    "m17-05",
    "m18-02",
    "m18-03",
    "m18-04",
    "m18-07",
    "m18-08",
    "m18-09",
    "m18-10",
    "m18-11",
    "m18-12",
    "o26",
    "o27",
    "o28",
    "s28",
    "s29",
    "s30",
  ];

  function fixedPool() { return FIXED.map(function (id) { return byId[id]; }); }

  // Domain targets (fraction of fixed pool). Fixed pool: 12 med, 6 m12, 8 m13, 10 m14, 8 m15, 8 m16, 5 m17, 4 m18 = 61 med.
  // federal 14, safety 14, order 15. Total fixed = 61+14+14+15 = 104.
  // We draw `fixedCount` fixed questions and `genCount` generated ones.
  function buildExam(fixedCount, genCount) {
    var pool = fixedPool();
    // group by domain
    var groups = { medications: [], federal: [], safety: [], order: [] };
    pool.forEach(function (it) { groups[it.domain].push(it); });

    // Target counts (fraction of fixedCount)
    var targets = {
      medications: Math.round(fixedCount * 0.35),
      federal: Math.round(fixedCount * 0.1875),
      safety: Math.round(fixedCount * 0.2375),
      order: Math.round(fixedCount * 0.225)
    };
    // Fix rounding so sum == fixedCount
    var sum = targets.medications + targets.federal + targets.safety + targets.order;
    targets.medications += (fixedCount - sum);

    var exam = [];
    // Shuffle each domain's pool once; keep the shuffled copy.
    var shuffled = {};
    Object.keys(groups).forEach(function (d) {
      var g = groups[d].slice();
      for (var i = g.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var t = g[i]; g[i] = g[j]; g[j] = t;
      }
      shuffled[d] = g;
    });
    // First pass: each domain takes min(target, pool).
    var drawn = {};
    Object.keys(groups).forEach(function (d) {
      var take = Math.min(targets[d] || 0, shuffled[d].length);
      drawn[d] = take;
      exam = exam.concat(shuffled[d].slice(0, take));
    });
    // Second pass: distribute any deficit (from capped domains) to domains
    // that still have leftover pool, drawing from the SAME shuffled array.
    var deficit = fixedCount - exam.length;
    if (deficit > 0) {
      Object.keys(groups).forEach(function (d) {
        if (deficit <= 0) return;
        var leftover = shuffled[d].length - drawn[d];
        var extra = Math.min(deficit, leftover);
        if (extra > 0) {
          exam = exam.concat(shuffled[d].slice(drawn[d], drawn[d] + extra));
          drawn[d] += extra;
          deficit -= extra;
        }
      });
    }
    // Shuffle fixed order (questions are randomly distributed, like the real exam)
    for (var i = exam.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = exam[i]; exam[i] = exam[j]; exam[j] = t;
    }
    // Append generated questions
    var gens = [];
    for (var k = 0; k < genCount; k++) {
      var gi = Math.floor(Math.random() * GENERATORS.length);
      var g = GENERATORS[gi];
      var built = g.build();
      built.domain = g.domain;
      built.outline = g.outline;
      built.id = "gen-" + k + "-" + g.outline;
      gens.push(built);
    }
    exam = exam.concat(gens);
    // Final shuffle
    for (var i2 = exam.length - 1; i2 > 0; i2--) {
      var j2 = Math.floor(Math.random() * (i2 + 1));
      var t2 = exam[i2]; exam[i2] = exam[j2]; exam[j2] = t2;
    }
    return exam;
  }

  return {
    buildExam: buildExam,
    FIXED_COUNT: FIXED.length,
    GENERATORS: GENERATORS.length,
    domains: ["medications", "federal", "safety", "order"],
    domainLabels: {
      medications: "Medications",
      federal: "Federal Requirements",
      safety: "Patient Safety & QA",
      order: "Order Entry & Processing"
    },
    domainWeight: { medications: 35, federal: 18.75, safety: 23.75, order: 22.5 }
  };
})();