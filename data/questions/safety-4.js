/* Domain 3 · Patient Safety & QA — application/scenario set A (3.1–3.3). Original items. */
(function () {
var Q = window.Q;

/* 3.1 High-alert & LASA */
Q("s31-201","3.1",3,"scenario","An Rx for busPIRone 15 mg BID is filled with buPROPion 150 mg. Which risk is MOST concerning for this patient?",
 ["Seizures and insomnia from an unintended drug","Hypoglycemia","Hyperkalemia","Bleeding"],0,
 "Bupropion lowers the seizure threshold. buPROPion/busPIRone is on ISMP's Tall Man list.",
 ["","Not a bupropion effect.","Not a bupropion effect.","Not a bupropion effect."],"tallman");
Q("s31-202","3.1",3,"scenario","A patient with epilepsy receives lamiVUDine instead of lamoTRIgine. What is the main danger?",
 ["Loss of seizure control, because she got an HIV/hepatitis B antiviral instead","Hypertension","Sedation only","No danger; they are equivalent"],0,
 "lamoTRIgine/lamiVUDine is a Tall Man pair. Missing anticonvulsant doses can cause breakthrough seizures.",
 ["","Not the main issue.","Not the main issue.","Very different drugs."],"tallman");
Q("s31-203","3.1",2,"application","Why are HumaLOG and HumuLIN a dangerous mix-up?",
 ["HumaLOG is rapid-acting insulin lispro; HumuLIN is human insulin (regular or NPH) with different timing","They are the same insulin","One is oral","One is a GLP-1 agonist"],0,
 "Different onset and duration can cause hypoglycemia or hyperglycemia.",
 ["","Different products.","Both are injectable.","Both are insulins."],"tallman");
Q("s31-204","3.1",2,"recall","Which is the correct Tall Man lettering for this pair?",
 ["ALPRAZolam / LORazepam","alprazolam / lorazepam","ALPrazolam / LORAZepam","alPRAZOLAM / loRAZEPAM"],0,
 "ISMP's list uses ALPRAZolam and LORazepam to highlight the different parts.",
 ["","No emphasis.","Not ISMP's format.","Not ISMP's format."],"tallman");
Q("s31-205","3.1",2,"recall","Which Tall Man pair from ISMP's list involves two diabetes drugs?",
 ["sAXagliptin / SITagliptin","traMADol / traZODone","buPROPion / busPIRone","tiZANidine / tiaGABine"],0,
 "Both are DPP-4 inhibitors with different doses (saxagliptin 2.5–5 mg; sitagliptin 25–100 mg).",
 ["","Analgesic / antidepressant.","Antidepressant / anxiolytic.","Muscle relaxant / anticonvulsant."],"tallman");
Q("s31-206","3.1",3,"scenario","An Rx for tiZANidine 4 mg is filled with tiaGABine 4 mg. What does the patient get?",
 ["An anticonvulsant instead of a muscle relaxant","A stronger muscle relaxant","An opioid","The same drug"],0,
 "Tiagabine (Gabitril) is an anticonvulsant. Wrong-drug errors from LASA names are why Tall Man letters exist.",
 ["","Not a muscle relaxant.","Not an opioid.","Different drugs."],"tallman");
Q("s31-207","3.1",2,"recall","Which classic LASA trio has long been on ISMP's confused names list?",
 ["Zantac / Xanax / Zyrtec","Lipitor / Plavix / Synthroid","Norvasc / Coreg / Lasix","Keflex / Cipro / Bactrim"],0,
 "These brand names look and sound similar, especially handwritten or by phone.",
 ["","Not similar names.","Not similar names.","Not similar names."],"ismpLasa");
Q("s31-208","3.1",3,"recall","The antidepressant Brintellix was renamed Trintellix in 2016. Why?",
 ["Its name was confused with the antiplatelet Brilinta","It changed ingredients","It became generic","A trademark dispute only"],0,
 "FDA approved the name change after reports of mix-ups between Brintellix (vortioxetine) and Brilinta (ticagrelor).",
 ["","Same drug.","Not the reason.","The reason was LASA errors."],"ismpLasa");
Q("s31-209","3.1",3,"recall","Kapidex (dexlansoprazole) was renamed Dexilant because it was confused with:",
 ["Casodex (bicalutamide), a prostate cancer drug","Kapvay","Keppra","Kenalog"],0,
 "Brand name changes after market launch are one way FDA handles LASA errors.",
 ["","Not the cited pair.","Not the cited pair.","Not the cited pair."],"ismpLasa");
Q("s31-210","3.1",2,"recall","Which drug group is on ISMP's high-alert list for community/ambulatory settings?",
 ["Oral chemotherapy agents","Oral antihistamines","Vitamins","Topical antifungals"],0,
 "ISMP's community list includes oral chemotherapy, insulin, opioids, anticoagulants, and more.",
 ["","Low risk.","Low risk.","Low risk."],"ismpHigh");
Q("s31-211","3.1",3,"application","Why does ISMP recommend a \"Warning: Paralyzing agent\" label on neuromuscular blockers like vecuronium?",
 ["They stop breathing; giving one by mistake to a patient who isn't ventilated is fatal","They cause rash","They're controlled","They're light-sensitive"],0,
 "Neuromuscular blockers are high-alert. Labels and segregated storage are key safeguards.",
 ["","Not the reason.","They aren't controlled.","Not the reason."],"ismpHigh");
Q("s31-212","3.1",2,"application","Which safety practice helps most for concentrated potassium chloride injection?",
 ["Remove it from patient-care unit stock and use premixed bags","Store it next to sodium chloride","Allow nurses to dilute at the bedside","Stock larger vials"],0,
 "Removing concentrated electrolytes from floor stock is a classic high-alert safeguard.",
 ["","Increases mix-up risk.","Increases risk.","Increases risk."],"ismpHigh");
Q("s31-213","3.1",3,"scenario","A methotrexate Rx reads \"2.5 mg, take 4 tabs daily\" for rheumatoid arthritis. What's the safest step?",
 ["Have the pharmacist confirm with the prescriber; RA dosing is almost always WEEKLY","Fill as written","Change it to weekly yourself","Give half the quantity"],0,
 "Daily instead of weekly methotrexate dosing has caused deaths. ISMP recommends weekly default and verifying indication.",
 ["","Likely a fatal error.","Technicians can't change sigs.","Doesn't fix it."],"ismpHigh");
Q("s31-214","3.1",3,"scenario","A fentanyl patch Rx arrives for a patient whose profile shows no opioid use. Why is this a red flag?",
 ["Fentanyl patches are only for opioid-tolerant patients; opioid-naive use can cause fatal breathing problems","Patches only come in one strength","Fentanyl isn't an opioid","No concern"],0,
 "The boxed warning limits transdermal fentanyl to opioid-tolerant patients.",
 ["","Several strengths exist.","It is an opioid.","A major concern."],"ismpHigh");
Q("s31-215","3.1",2,"application","Why do ISMP's Tall Man letters capitalize part of a drug name (predniSONE / prednisoLONE)?",
 ["To draw attention to the letters that differ","To show the brand name","To show the generic","To show the strength"],0,
 "Tall Man letters help the eye catch the difference in look-alike names.",
 ["","Not the purpose.","Not the purpose.","Not the purpose."],"tallman");
Q("s31-216","3.1",3,"scenario","Morphine 2 mg is ordered, but hydromorphone 2 mg is pulled. Why is this mix-up especially dangerous?",
 ["Hydromorphone is several times more potent than morphine, so it can cause overdose","Morphine is more potent","They're equal","Neither is an opioid"],0,
 "HYDROmorphone vs. morphine mix-ups have caused fatal overdoses.",
 ["","Hydromorphone is more potent.","Not equal.","Both are opioids."],"tallman");
Q("s31-217","3.1",3,"scenario","An Rx reads \"oxyCODONE 10 mg q12h.\" The technician pulls OxyCONTIN 10 mg. What's the issue?",
 ["IR vs. ER: the formulation differs, so the dose and timing may be wrong","None; same drug, same strength","OxyContin is weaker","OxyContin isn't controlled"],0,
 "oxyCODONE/OxyCONTIN is on ISMP's Tall Man list. The pharmacist must clarify whether ER was meant.",
 ["","Different release.","Not the issue.","It is C-II."],"tallman");
Q("s31-218","3.1",2,"recall","What is the BEST reason for \"name alert\" shelf labels?",
 ["To warn staff about LASA products stored nearby","To mark sale items","To mark refrigerated drugs","To mark C-II drugs"],0,
 "Shelf alerts are a low-tech LASA safeguard, paired with separation and barcode scanning.",
 ["","Not the use.","Not the use.","Not the use."],"ismpLasa");
Q("s31-219","3.1",2,"recall","Which shows the insulin pair NovoLog/NovoLin in correct ISMP Tall Man lettering?",
 ["NovoLOG / NovoLIN","Novolog / Novolin","NOVOlog / NOVOlin","novoLog / novoLin"],0,
 "ISMP uses NovoLOG and NovoLIN, emphasizing the parts that differ.",
 ["","No emphasis.","Emphasizes the identical part.","Not ISMP's format."],"tallman");
Q("s31-220","3.1",3,"application","Insulin products are high-alert in a pharmacy. Which practice adds the MOST safety?",
 ["Scanning the barcode of every insulin product and storing different types apart","Storing all insulins together alphabetically","Picking by box color","Relying on memory"],0,
 "Insulin boxes look alike. Barcode checks and segregation catch selection errors.",
 ["","Increases mix-ups.","Colors vary and mislead.","Unreliable."],"ismpHigh");

/* 3.2 Error prevention */
Q("s32-201","3.2",2,"application","How should liquid medicine doses be shown on prescription labels, per ISMP and NCPDP?",
 ["In mL only, using leading zeros and no trailing zeros","In teaspoons","In both teaspoons and tablespoons","In drams"],0,
 "Metric-only dosing (mL) avoids teaspoon/tablespoon mix-ups. Pair it with an oral syringe or cup marked in mL.",
 ["","Leads to errors.","Leads to errors.","Obsolete."],"ismpAbbr");
Q("s32-202","3.2",2,"application","Which is the safest way to write a large dose?",
 ["100,000 units","100000 units","100000U","1 lakh units"],0,
 "ISMP recommends commas for numbers of 1,000 and above so zeros are easy to count.",
 ["","Hard to count zeros.","\"U\" is on the Do Not Use list.","Not a standard form."],"ismpAbbr");
Q("s32-203","3.2",2,"recall","What should replace the abbreviation \"cc\"?",
 ["mL","cm","ml/kg","cu"],0,
 "\"cc\" can be mistaken for \"U\" (units) when handwritten. ISMP recommends mL.",
 ["","Not a volume.","Not equivalent.","Not standard."],"ismpAbbr");
Q("s32-204","3.2",2,"recall","ISMP recommends writing out \"left ear,\" \"right ear\" and \"both ears\" instead of:",
 ["AS, AD, AU","OS, OD, OU only","PO, PR","IM, IV"],0,
 "AS/AD/AU can be mistaken for OS/OD/OU (eyes) and each other.",
 ["","Eye abbreviations are also error-prone, but the question is about ears.","Routes, not ears.","Routes, not ears."],"ismpAbbr");
Q("s32-205","3.2",3,"application","Why does ISMP discourage drug-name abbreviations such as \"MTX\" or \"HCT\"?",
 ["They can stand for more than one drug (methotrexate or mitoxantrone; hydrocortisone or hydrochlorothiazide)","They are always used for controlled drugs","They are too long","They violate HIPAA"],0,
 "Abbreviated drug names are on ISMP's error-prone list.",
 ["","Not related.","Not related.","Not related."],"ismpAbbr");
Q("s32-206","3.2",2,"application","Which written dose follows ISMP spacing guidance?",
 ["10 mg","10mg","10 MG.","10m.g."],0,
 "Put a space between the number and the unit so they don't run together.",
 ["","Number and unit can blur (\"10mg\" can look like \"100 g\").","Periods and caps add confusion.","Not standard."],"ismpAbbr");
Q("s32-207","3.2",2,"application","Which pickup practice catches errors before the patient leaves?",
 ["Opening the bag and showing the medication while confirming the name and use","Handing the bag over quickly","Skipping the counseling offer","Only scanning the bag tag"],0,
 "Show-and-tell at pickup lets the patient spot a wrong drug, especially on refills that \"look different.\"",
 ["","Misses errors.","Misses errors.","Doesn't check contents."],"ismpHigh");
Q("s32-208","3.2",2,"recall","For pediatric patients, how should weight be recorded?",
 ["In kilograms only","In pounds","In pounds and ounces","Estimated by age"],0,
 "Weight-based doses use mg/kg. Recording in kg removes a conversion step that causes double-dosing.",
 ["","Conversion errors.","Conversion errors.","Inaccurate."],"ismpHigh");
Q("s32-209","3.2",2,"application","What's the main safety value of a \"no-interruption zone\" around the filling station?",
 ["It reduces distractions, a major cause of dispensing errors","It speeds up phone answering","It's a legal requirement in every state","It improves sales"],0,
 "Interruptions are strongly linked to errors.",
 ["","Not the goal.","Not universal law.","Not the goal."],"ismpHigh");
Q("s32-210","3.2",2,"application","Why are pill images shown on screen at verification?",
 ["The pharmacist can compare the dispensed tablets to the expected appearance","To decorate the label","For marketing","To replace barcode scanning"],0,
 "Visual checks add another layer, especially for look-alike tablets.",
 ["","Not the purpose.","Not the purpose.","An addition, not a replacement."],"ismpHigh");
Q("s32-211","3.2",1,"application","An auxiliary label \"For external use only\" belongs on which product?",
 ["Clotrimazole cream","Amoxicillin capsules","Ondansetron ODT","Metformin tablets"],0,
 "Topical products get this label to prevent swallowing.",
 ["","Oral.","Oral.","Oral."],"ismpAbbr");
Q("s32-212","3.2",2,"application","What is the \"teach-back\" method?",
 ["Asking patients to explain in their own words how to take the medicine","Reading the label aloud to them","Giving a printout only","Having the technician repeat the sig"],0,
 "Teach-back confirms the patient understands. The pharmacist uses it during counseling.",
 ["","Doesn't confirm understanding.","Doesn't confirm understanding.","The patient should explain it."],"ismpHigh");
Q("s32-213","3.2",2,"recall","What are the classic \"five rights\" of medication use?",
 ["Right patient, drug, dose, route and time","Right price, pharmacy, insurer, label, bag","Right bottle, cap, label, bag, receipt","Right doctor, nurse, pharmacist, tech, patient"],0,
 "These are the basic checks behind most error-prevention steps.",
 ["","Not safety checks.","Not safety checks.","Not the rights."],"ismpHigh");
Q("s32-214","3.2",2,"application","Why do hospitals use standardized drug concentrations (e.g., one heparin drip concentration)?",
 ["They reduce calculation and selection errors","They lower drug costs only","They're required by DEA","They avoid labeling"],0,
 "Fewer concentrations mean fewer chances to pick or calculate wrong.",
 ["","Safety is the main purpose.","Not a DEA rule.","Labels are still required."],"ismpHigh");
Q("s32-215","3.2",2,"application","Two patients named Maria Lopez use the same pharmacy. What's the best way to prevent mix-ups?",
 ["Always confirm two identifiers, such as date of birth and address, and add a profile alert","Only ask the first name","Use the phone number they give","Look at their face"],0,
 "Name alerts and two identifiers prevent wrong-patient errors.",
 ["","Not enough.","Not enough alone.","Not reliable."],"tjc");
Q("s32-216","3.2",3,"application","At final verification, the pharmacist compares the filled product to the original Rx image rather than only the typed label. Why?",
 ["Typing (data-entry) errors on the label would otherwise be copied into the check","It's faster","It's required for C-V only","It isn't necessary"],0,
 "Checking against the source catches transcription errors.",
 ["","Safety, not speed.","Applies to all Rxs.","It is necessary."],"ismpHigh");
Q("s32-217","3.2",2,"application","In a hospital, why should overrides on automated dispensing cabinets be limited?",
 ["Overrides skip pharmacist review of the order","Overrides cost money","Overrides break the cabinet","Overrides are illegal"],0,
 "Overrides are for emergencies. Frequent use bypasses order verification.",
 ["","Safety is the issue.","Not the issue.","Not illegal."],"ismpHigh");
Q("s32-218","3.2",2,"application","Which is an example of a checklist used to prevent errors?",
 ["A step-by-step verification list for compounded preparations","A staff schedule","A price list","A delivery route"],0,
 "Checklists standardize critical steps.",
 ["","Not a safety tool.","Not a safety tool.","Not a safety tool."],"ismpHigh");
Q("s32-219","3.2",2,"application","Why should pharmacies limit the number of strengths of a high-alert drug they stock?",
 ["Fewer strengths means fewer chances to pick the wrong one","To increase sales","Because DEA requires it","To avoid recalls"],0,
 "Limiting choices is a simple error-reduction strategy.",
 ["","Not the reason.","Not a DEA rule.","Not the reason."],"ismpHigh");
Q("s32-220","3.2",3,"application","Which strategy is ranked MOST effective in the error-prevention hierarchy?",
 ["Forcing functions and constraints (e.g., oral syringes that can't fit IV tubing)","Education and training","Policies and rules","Reminders and warnings"],0,
 "Design-based fixes work regardless of human memory; education is weakest.",
 ["","Weak on its own.","Weak on its own.","Moderate."],"ismpHigh");

/* 3.3 Issues requiring pharmacist intervention */
Q("s33-201","3.3",3,"calc","A 10 kg child has an Rx for amoxicillin 500 mg PO TID. High-dose amoxicillin is about 90 mg/kg/day. What should the technician do?",
 ["Flag it: 1,500 mg/day is 150 mg/kg/day, well above the usual maximum","Fill it; it's a normal dose","Halve the dose","Change it to BID"],0,
 "500 × 3 = 1,500 mg ÷ 10 kg = 150 mg/kg/day. The pharmacist verifies with the prescriber.",
 ["","It exceeds usual dosing.","Technicians can't change doses.","Technicians can't change sigs."],"calc");
Q("s33-202","3.3",3,"calc","A 12 kg child's Rx: acetaminophen 160 mg/5 mL, 7.5 mL q6h. Usual dose is up to 15 mg/kg/dose. What's the issue?",
 ["7.5 mL = 240 mg = 20 mg/kg/dose: above the usual dose. Refer to the pharmacist.","No issue","It's too low","The concentration is wrong"],0,
 "160 mg/5 mL = 32 mg/mL × 7.5 = 240 mg. 240 ÷ 12 = 20 mg/kg.",
 ["","Exceeds 15 mg/kg.","It's high.","That's the standard concentration."],"calc");
Q("s33-203","3.3",3,"calc","Sig: \"Acetaminophen 500 mg, 2 tabs PO q4h.\" Taken around the clock, how much is that per day, and is it a problem?",
 ["6,000 mg/day: above the 4,000 mg adult maximum, so flag it","3,000 mg/day: fine","4,000 mg/day: exactly the maximum","1,000 mg/day: too low"],0,
 "24 ÷ 4 = 6 doses × 1,000 mg = 6,000 mg.",
 ["","Wrong math.","Wrong math.","That's one dose."],"calc");
Q("s33-204","3.3",3,"scenario","While picking up lisinopril, a patient mentions she just found out she's pregnant. What should the technician do?",
 ["Get the pharmacist: ACE inhibitors carry a boxed warning for fetal toxicity","Congratulate her and complete the sale","Tell her to stop taking it","Swap it for losartan"],0,
 "ACE inhibitors and ARBs should be stopped when pregnancy is detected. The pharmacist contacts the prescriber.",
 ["","Misses a major safety issue.","Not a technician's advice.","ARBs have the same warning."],"dailymed");
Q("s33-205","3.3",3,"scenario","A patient on lamotrigine for 3 weeks mentions a new rash. What's correct?",
 ["Get the pharmacist now: rash on lamotrigine may be serious (SJS)","Recommend hydrocortisone cream","Tell them it's normal","Wait for the next refill"],0,
 "Lamotrigine's boxed warning covers serious rashes, often within the first 2–8 weeks.",
 ["","Not a tech recommendation.","Not to be assumed.","Delays care."],"dailymed");
Q("s33-206","3.3",3,"scenario","A patient pays cash for oxycodone from a prescriber 150 miles away and has filled at 4 pharmacies this month (per PDMP). What should happen?",
 ["Pharmacist evaluates the red flags before deciding whether to fill","Fill quickly","Refuse and call police yourself","Fill half"],0,
 "Distance, cash payment and pharmacy shopping are diversion red flags. The pharmacist uses corresponding responsibility.",
 ["","Ignores red flags.","Not the technician's decision.","Doesn't address it."],"cfr1306");
Q("s33-207","3.3",2,"scenario","A patient asks if they can stop their blood pressure medicine because they feel fine. What should the technician say?",
 ["\"Let me get the pharmacist to talk with you about that.\"","\"Yes, if you feel fine.\"","\"No, never stop.\"","\"Ask your insurance.\""],0,
 "Questions about stopping or changing therapy need pharmacist counseling.",
 ["","Clinical advice.","Clinical advice.","Not appropriate."],"dailymed");
Q("s33-208","3.3",1,"application","Which request can a technician handle WITHOUT the pharmacist?",
 ["Telling a patient their copay","Recommending a cold medicine","Explaining a side effect","Advising whether to take with food"],0,
 "Non-clinical information is within the technician's role. Clinical advice is not.",
 ["","Clinical.","Clinical.","Clinical."],"dailymed");
Q("s33-209","3.3",2,"scenario","A patient taking sertraline wants to buy St. John's wort. What should the technician do?",
 ["Refer to the pharmacist: risk of serotonin syndrome","Ring it up","Suggest double the dose","Tell them herbals are always safe"],0,
 "St. John's wort is serotonergic and interacts with many drugs.",
 ["","Misses an interaction.","Unsafe.","Not true."],"dailymed");
Q("s33-210","3.3",2,"scenario","A patient asks the technician how to use a newly prescribed inhaler. What's correct?",
 ["The pharmacist does the counseling on device technique","The technician explains it","Give the box and leave it","Tell them to watch a video"],0,
 "Counseling is a pharmacist duty.",
 ["","Outside scope.","Missing counseling.","Not a substitute."],"dailymed");
Q("s33-211","3.3",2,"scenario","A patient with kidney disease mentions her new nitrofurantoin Rx. What should the technician do?",
 ["Alert the pharmacist: nitrofurantoin is contraindicated with significant kidney impairment","Fill without comment","Change it to amoxicillin","Halve the dose"],0,
 "Labeling contraindicates nitrofurantoin when CrCl is under 60 mL/min. The pharmacist checks renal function.",
 ["","Misses a concern.","Not allowed.","Not allowed."],"dailymed");
Q("s33-212","3.3",2,"scenario","A patient wants to split a Toprol XL tablet. What should happen?",
 ["Refer to the pharmacist; some ER tablets may be split on the score, but this needs professional advice","Crush it","Tell them never","Chew it"],0,
 "Toprol XL is scored and may be divided but not crushed or chewed. The pharmacist confirms.",
 ["","Never crush ER.","Not always true.","Never chew ER."],"dailymed");
Q("s33-213","3.3",2,"scenario","A patient mentions an egg allergy before her flu shot. Who decides how to proceed?",
 ["The pharmacist (immunizer) using current CDC/ACIP guidance","The technician","The cashier","The patient alone"],0,
 "Screening answers are reviewed by the immunizing pharmacist. CDC no longer requires extra precautions for egg allergy, but that judgment is the pharmacist's.",
 ["","Outside scope.","Outside scope.","Screening is required."],"cdcAdmin");
Q("s33-214","3.3",2,"scenario","A patient says the glipizide makes her shaky and sweaty before lunch. What should happen?",
 ["Get the pharmacist: these may be hypoglycemia symptoms","Tell her to skip lunch","Tell her it's normal","Suggest a different brand"],0,
 "Sulfonylureas can cause hypoglycemia; the pharmacist counsels and may contact the prescriber.",
 ["","Worsens hypoglycemia.","Not normal.","Not the issue."],"dailymed");
Q("s33-215","3.3",2,"scenario","During data entry, the screen shows a \"drug–allergy\" alert: new Rx for Augmentin; profile allergy: amoxicillin. What's correct?",
 ["Stop and give it to the pharmacist; Augmentin contains amoxicillin","Override it","Delete the allergy","Fill it with a note"],0,
 "Allergy alerts are never overridden by technicians.",
 ["","Not allowed.","Not allowed.","Not adequate."],"dailymed");
Q("s33-216","3.3",3,"calc","A patient on levothyroxine got 90 tablets (1 daily) 45 days ago and asks for a refill because she \"lost the bottle.\" What should the technician do?",
 ["Inform the pharmacist; an early refill needs professional review and possibly an insurance override","Refill immediately","Refuse","Fill only 30 tablets without telling anyone"],0,
 "45 of 90 days used, so it's about 45 days early. The pharmacist decides on lost-medication overrides.",
 ["","Needs review.","Not the tech's decision.","Not appropriate."],"calc");
Q("s33-217","3.3",2,"scenario","A parent asks whether to give a 4-year-old an adult cough-and-cold medicine at half dose. What should the technician do?",
 ["Refer to the pharmacist","Agree; half is fine","Recommend another product","Say \"never\" and walk away"],0,
 "Pediatric OTC dosing and product choice need the pharmacist.",
 ["","Unsafe guessing.","Clinical recommendation.","Not helpful."],"dailymed");
Q("s33-218","3.3",2,"scenario","A new Rx for warfarin arrives and the patient mentions starting turmeric and fish-oil supplements. What should the technician do?",
 ["Tell the pharmacist; some supplements may increase bleeding risk with warfarin","Nothing","Tell her to stop warfarin","Recommend more supplements"],0,
 "The pharmacist assesses supplement interactions.",
 ["","Misses a concern.","Clinical advice.","Unsafe."],"dailymed");
Q("s33-219","3.3",3,"calc","A 70 kg adult has an Rx for gentamicin 7 mg/kg IV once daily. The order says 4,900 mg. What's wrong?",
 ["It should be 490 mg (7 × 70); the order is 10-fold too high","Nothing","It should be 49 mg","It should be 4.9 mg"],0,
 "7 mg × 70 kg = 490 mg. A 10-fold error needs pharmacist intervention.",
 ["","10-fold error.","Too low.","Too low."],"calc");
Q("s33-220","3.3",2,"scenario","A patient asks the technician if their new antibiotic will make birth control less effective. What should happen?",
 ["The pharmacist answers the drug-interaction question","The technician guesses","Tell them to read the leaflet","Tell them \"no\""],0,
 "Drug-interaction counseling requires the pharmacist.",
 ["","Outside scope.","Not adequate.","Could be wrong (e.g., rifampin)."],"dailymed");
})();
