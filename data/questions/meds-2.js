/* Domain 1 · Medications — 1.3 interactions/contraindications, 1.5 side effects, 1.6 indications. Original items. */
(function () {
var Q = window.Q;

/* ---------- 1.3 Interactions & contraindications ---------- */
Q("m13-001","1.3",2,"recall","Which combination is contraindicated because it can cause severe, sudden hypotension?",
 ["Sildenafil + nitroglycerin","Sildenafil + metformin","Nitroglycerin + aspirin","Tadalafil + tamsulosin at bedtime"],0,
 "PDE-5 inhibitors (sildenafil, tadalafil, vardenafil) plus nitrates cause dangerous drops in blood pressure.",
 ["","No significant interaction.","Commonly used together in heart disease.","Alpha-blocker + PDE-5 needs caution, but nitrates are the absolute contraindication."],"dailymed");
Q("m13-002","1.3",2,"recall","Patients taking metronidazole should avoid:",
 ["Dairy products","Alcohol","Grapefruit juice","Leafy green vegetables"],1,
 "Metronidazole + alcohol can cause a disulfiram-like reaction (flushing, nausea, vomiting, fast heartbeat). Avoid alcohol during therapy and for 3 days after.",
 ["Dairy affects tetracyclines and fluoroquinolones.","","Grapefruit affects certain statins and CCBs.","Vitamin K foods affect warfarin."],"dailymed");
Q("m13-003","1.3",2,"application","A patient on doxycycline also takes calcium supplements and antacids. What counseling point should the pharmacist give?",
 ["Take them all together to reduce stomach upset","Separate them — calcium, magnesium, aluminum and iron bind doxycycline and reduce absorption","Antacids increase doxycycline levels to toxic","There is no interaction"],1,
 "Polyvalent cations chelate tetracyclines and fluoroquinolones. Separate doses by several hours.",
 ["Taking them together reduces absorption.","","They decrease, not increase, levels.","This is a well-known chelation interaction."],"dailymed");
Q("m13-004","1.3",3,"scenario","A patient taking warfarin receives a new Rx for sulfamethoxazole/trimethoprim (Bactrim DS). Why is this flagged?",
 ["SMX/TMP can significantly increase INR and bleeding risk","SMX/TMP decreases warfarin effect","They are a therapeutic duplication","SMX/TMP must be refrigerated"],0,
 "SMX/TMP inhibits warfarin metabolism (CYP2C9), raising INR. The pharmacist will consult the prescriber.",
 ["","It increases, not decreases, warfarin effect.","Different classes entirely.","Not a storage issue."],"dailymed");
Q("m13-005","1.3",2,"recall","Grapefruit juice raises blood levels of which drug, increasing the risk of muscle toxicity?",
 ["Pravastatin","Rosuvastatin","Simvastatin","Ezetimibe"],2,
 "Grapefruit inhibits CYP3A4 in the gut. Simvastatin and lovastatin are most affected.",
 ["Pravastatin isn't metabolized by CYP3A4 to a meaningful degree.","Rosuvastatin is minimally affected.","","Ezetimibe isn't a statin."],"dailymed");
Q("m13-006","1.3",3,"scenario","Which combination is CONTRAINDICATED per labeling because of a strong CYP1A2 interaction?",
 ["Tizanidine + ciprofloxacin","Tizanidine + ibuprofen","Ciprofloxacin + acetaminophen","Baclofen + ciprofloxacin"],0,
 "Ciprofloxacin (and fluvoxamine) greatly increase tizanidine levels, causing severe low BP and sedation. The combination is contraindicated.",
 ["","No significant interaction.","No significant interaction.","Baclofen isn't CYP1A2-dependent."],"dailymed");
Q("m13-007","1.3",2,"application","Levothyroxine should be taken how relative to calcium or iron supplements?",
 ["Together at breakfast","Separated by about 4 hours","Within 15 minutes","It doesn't matter"],1,
 "Calcium and iron reduce levothyroxine absorption. Separate by about 4 hours; take levothyroxine on an empty stomach.",
 ["Taking them together lowers absorption.","","Too close together.","Absorption is affected."],"dailymed");
Q("m13-008","1.3",3,"scenario","A patient on lisinopril receives a new Rx for spironolactone and is also buying a potassium-based salt substitute. The main risk is:",
 ["Hypokalemia","Hyperkalemia","Hypoglycemia","Hypernatremia"],1,
 "ACE inhibitors and spironolactone both raise potassium; salt substitutes contain potassium chloride.",
 ["These raise potassium.","","Not a glucose issue.","Salt substitutes replace sodium with potassium."],"dailymed");
Q("m13-009","1.3",3,"recall","Which statement about clopidogrel and omeprazole is correct per FDA labeling?",
 ["Omeprazole may reduce clopidogrel's antiplatelet effect; the combination should be avoided","Omeprazole doubles clopidogrel's effect","There is no interaction","Omeprazole must be taken with clopidogrel"],0,
 "Omeprazole and esomeprazole inhibit CYP2C19, which activates clopidogrel. Labeling advises avoiding them together.",
 ["","It reduces, not increases, effect.","There is a labeled interaction.","Not required."],"dailymed");
Q("m13-010","1.3",2,"recall","The FDA boxed warning for combining opioids with benzodiazepines warns of:",
 ["Profound sedation, respiratory depression, coma and death","Kidney stones","Hair loss","Hyperglycemia"],0,
 "FDA added boxed warnings in 2016 to both opioid and benzodiazepine labeling about concomitant use.",
 ["","Not related.","Not related.","Not related."],"dailymed");
Q("m13-011","1.3",2,"recall","A nonselective beta blocker such as propranolol should be used with caution or avoided in patients with:",
 ["Asthma","Osteoporosis","Gout","Hypothyroidism"],0,
 "Blocking beta-2 receptors in the lungs can trigger bronchospasm.",
 ["","Not a typical contraindication.","Not a typical contraindication.","Propranolol is actually used for HYPERthyroid symptoms."],"dailymed");
Q("m13-012","1.3",3,"recall","Which drug is contraindicated in a patient with a seizure disorder or a current/prior diagnosis of bulimia or anorexia?",
 ["Bupropion","Sertraline","Mirtazapine","Buspirone"],0,
 "Bupropion lowers the seizure threshold; eating disorders increase that risk.",
 ["","Not contraindicated for these.","Not contraindicated for these.","Not contraindicated for these."],"dailymed");
Q("m13-013","1.3",2,"recall","Anticholinergic drugs such as oxybutynin are a concern for patients with:",
 ["Uncontrolled narrow-angle glaucoma","High cholesterol","Hypothyroidism","Allergic rhinitis"],0,
 "Anticholinergics dilate the pupil and can precipitate acute angle-closure glaucoma; they can also worsen urinary retention.",
 ["","Not related.","Not related.","Not related."],"dailymed");
Q("m13-014","1.3",3,"recall","ACE inhibitors such as lisinopril are contraindicated in:",
 ["Pregnancy and patients with a history of ACE-inhibitor angioedema","Patients with diabetes","Patients over 65","Patients taking statins"],0,
 "Drugs acting on the renin–angiotensin system have a boxed warning for fetal toxicity. Prior angioedema is a contraindication.",
 ["","ACE inhibitors are often preferred in diabetes.","Age alone isn't a contraindication.","Statins are commonly co-prescribed."],"dailymed");
Q("m13-015","1.3",2,"recall","Which food interaction matters for a patient on warfarin?",
 ["Large swings in vitamin K intake (e.g., leafy greens)","Dairy","Caffeine","Bananas"],0,
 "Vitamin K counters warfarin. Patients should keep vitamin K intake CONSISTENT, not avoid it entirely.",
 ["","Dairy affects tetracycline absorption.","Not a major warfarin issue.","Potassium foods matter with ACE inhibitors or spironolactone."],"dailymed");
Q("m13-016","1.3",3,"scenario","A patient taking an MAO inhibitor should avoid foods high in:",
 ["Tyramine (aged cheese, cured meats, tap beer)","Calcium","Fiber","Vitamin C"],0,
 "MAOIs plus tyramine can cause a hypertensive crisis.",
 ["","Not an MAOI issue.","Not an MAOI issue.","Not an MAOI issue."],"dailymed");
Q("m13-017","1.3",3,"scenario","Metformin should be temporarily held around iodinated contrast imaging in certain patients because of the risk of:",
 ["Lactic acidosis","Hyperkalemia","Hypertensive crisis","Serotonin syndrome"],0,
 "Contrast can impair kidney function; metformin build-up can lead to lactic acidosis.",
 ["","Not a metformin concern.","Not related.","Not related."],"dailymed");
Q("m13-018","1.3",3,"recall","Which herbal supplement can reduce the effectiveness of oral contraceptives and interacts with many drugs?",
 ["St. John's wort","Echinacea","Ginger","Melatonin"],0,
 "St. John's wort induces CYP3A4, lowering levels of oral contraceptives, cyclosporine and others; with SSRIs it adds serotonin risk.",
 ["","Not a major inducer.","Not a major inducer.","Not a major inducer."],"dailymed");
Q("m13-019","1.3",2,"application","Which pair is a significant interaction raising digoxin levels?",
 ["Amiodarone + digoxin","Furosemide + acetaminophen","Metformin + digoxin at bedtime","Loratadine + digoxin"],0,
 "Amiodarone increases digoxin concentrations. Digoxin doses are usually reduced when amiodarone is started.",
 ["","No such interaction.","Not a recognized major interaction.","Not a recognized major interaction."],"dailymed");
Q("m13-020","1.3",3,"recall","Simvastatin's labeling contraindicates combining it with which antibiotic?",
 ["Clarithromycin","Amoxicillin","Cephalexin","Nitrofurantoin"],0,
 "Strong CYP3A4 inhibitors (clarithromycin, itraconazole, ketoconazole, some HIV drugs) raise simvastatin levels and rhabdomyolysis risk.",
 ["","No CYP3A4 effect.","No CYP3A4 effect.","No CYP3A4 effect."],"dailymed");
Q("m13-021","1.3",2,"recall","A drug–disease interaction exists between oral decongestants (e.g., pseudoephedrine) and:",
 ["Uncontrolled hypertension","Seasonal allergies","Hypothyroidism","Eczema"],0,
 "Decongestants constrict blood vessels and can raise blood pressure.",
 ["","That's what they treat.","Not a classic contraindication.","Not related."],"dailymed");
Q("m13-022","1.3",3,"recall","A drug–laboratory interaction example is:",
 ["Biotin supplements interfering with some immunoassay lab tests","Grapefruit raising statin levels","Alcohol with metronidazole","Calcium binding doxycycline"],0,
 "High-dose biotin can falsely raise or lower some lab results (e.g., thyroid tests, troponin).",
 ["","That's drug–food.","That's drug–alcohol.","That's drug–drug/nutrient chelation."],"dailymed");
Q("m13-023","1.3",2,"application","Fluoroquinolones carry a boxed warning that they may worsen muscle weakness in patients with:",
 ["Myasthenia gravis","Gout","Glaucoma","Psoriasis"],0,
 "Fluoroquinolones can exacerbate myasthenia gravis.",
 ["","Not in the boxed warning.","Not in the boxed warning.","Not in the boxed warning."],"dailymed");
Q("m13-024","1.3",3,"scenario","A woman who is 38, smokes a pack a day, and requests a refill of Yaz. Why might the pharmacist intervene?",
 ["Combined hormonal contraceptives have a boxed warning for cardiovascular risk in women over 35 who smoke","Yaz is a controlled substance","Yaz interacts with nicotine gum","There's no concern"],0,
 "Cigarette smoking increases the risk of serious cardiovascular events with combination oral contraceptives, especially over age 35.",
 ["","It's not controlled.","Not the issue.","This is a labeled boxed warning."],"dailymed");
Q("m13-025","1.3",2,"recall","Taking an NSAID with lithium can:",
 ["Raise lithium levels toward toxicity","Lower lithium levels","Cause hypoglycemia","Have no effect"],0,
 "NSAIDs reduce lithium clearance by the kidneys.",
 ["","They raise levels.","Not related.","This is a well-known interaction."],"dailymed");
Q("m13-026","1.3",3,"recall","Pioglitazone carries a boxed warning against use in patients with:",
 ["Symptomatic (NYHA class III/IV) heart failure","Asthma","Osteoarthritis","Hyperlipidemia"],0,
 "Thiazolidinediones cause fluid retention that can worsen heart failure.",
 ["","Not in its boxed warning.","Not in its boxed warning.","Not in its boxed warning."],"dailymed");

/* ---------- 1.5 Side effects, adverse effects, allergies ---------- */
Q("m15-001","1.5",1,"recall","A dry, persistent cough is a common side effect of:",
 ["Lisinopril","Losartan","Amlodipine","Metoprolol"],0,
 "ACE inhibitors raise bradykinin, causing cough. Patients are often switched to an ARB.",
 ["","ARBs rarely cause cough — that's why they're the alternative.","Amlodipine typically causes ankle edema.","Metoprolol can cause fatigue and bradycardia."],"dailymed");
Q("m15-002","1.5",2,"recall","Which side effect is most associated with amlodipine?",
 ["Peripheral (ankle) edema","Dry cough","Hyperkalemia","Tendon rupture"],0,
 "Dihydropyridine CCBs dilate arterioles, often causing ankle swelling.",
 ["","ACE inhibitor effect.","ACE inhibitor/ARB/K-sparing effect.","Fluoroquinolone effect."],"dailymed");
Q("m15-003","1.5",2,"recall","Muscle pain that could signal rhabdomyolysis is a warning for which class?",
 ["Statins","PPIs","SSRIs","Thiazides"],0,
 "Statins can cause myopathy. Unexplained muscle pain with dark urine needs prompt attention.",
 ["","PPIs aren't linked.","SSRIs aren't linked.","Thiazides aren't linked."],"dailymed");
Q("m15-004","1.5",3,"recall","Tendon rupture, peripheral neuropathy and CNS effects are in the boxed warning for:",
 ["Fluoroquinolones","Macrolides","Cephalosporins","Penicillins"],0,
 "Fluoroquinolones (cipro, levo, moxi) carry a boxed warning for disabling, potentially permanent effects.",
 ["","Macrolides are linked to QT prolongation.","Not in a boxed warning.","Not in a boxed warning."],"dailymed");
Q("m15-005","1.5",2,"application","A patient asks why her urine turned reddish-orange after starting a bladder pain medication. Which drug is it?",
 ["Phenazopyridine","Nitrofurantoin","Oxybutynin","Tamsulosin"],0,
 "Phenazopyridine (Pyridium) turns urine orange-red and can stain contact lenses and clothing — expected and harmless.",
 ["","Nitrofurantoin can turn urine brown.","Not associated.","Not associated."],"dailymed");
Q("m15-006","1.5",3,"recall","Which drug can cause pulmonary toxicity, thyroid problems, photosensitivity and blue-gray skin discoloration?",
 ["Amiodarone","Digoxin","Diltiazem","Dronedarone"],0,
 "Amiodarone has a boxed warning for pulmonary, liver and arrhythmia toxicity, plus many other organ effects.",
 ["","Digoxin toxicity causes nausea and visual changes.","Diltiazem causes bradycardia and edema.","Dronedarone was designed to have fewer of these effects."],"dailymed");
Q("m15-007","1.5",2,"recall","Visual changes (yellow-green halos), nausea and confusion suggest toxicity of:",
 ["Digoxin","Lisinopril","Atorvastatin","Warfarin"],0,
 "Classic digoxin toxicity signs; narrow therapeutic range.",
 ["","Not typical.","Not typical.","Warfarin toxicity causes bleeding."],"dailymed");
Q("m15-008","1.5",3,"recall","Lamotrigine has a boxed warning for:",
 ["Serious skin rashes including Stevens–Johnson syndrome","Tendon rupture","Lactic acidosis","Ototoxicity"],0,
 "The risk is higher with fast dose escalation and with valproate. Titration packs exist for this reason.",
 ["","Fluoroquinolone warning.","Metformin warning.","Loop diuretics/aminoglycosides."],"dailymed");
Q("m15-009","1.5",2,"recall","Gingival (gum) hyperplasia is a classic side effect of:",
 ["Phenytoin","Levetiracetam","Gabapentin","Topiramate"],0,
 "Phenytoin (Dilantin) causes gum overgrowth; good oral hygiene helps.",
 ["","Levetiracetam is linked to mood changes.","Gabapentin causes dizziness and sleepiness.","Topiramate causes tingling and word-finding trouble."],"dailymed");
Q("m15-010","1.5",2,"recall","Which side effect is most associated with SGLT2 inhibitors like empagliflozin?",
 ["Genital yeast infections and UTIs","Weight gain","Dry cough","Hypokalemia"],0,
 "Sugar in the urine promotes genital fungal infections.",
 ["","They usually cause modest weight LOSS.","ACE inhibitor effect.","Not typical."],"dailymed");
Q("m15-011","1.5",3,"recall","GLP-1 receptor agonists such as liraglutide and dulaglutide carry a boxed warning for:",
 ["Risk of thyroid C-cell tumors","Tendon rupture","Suicidal thoughts in children","Severe hypotension with nitrates"],0,
 "Contraindicated in patients with a personal or family history of medullary thyroid carcinoma or MEN 2.",
 ["","Fluoroquinolone warning.","Antidepressant warning.","PDE-5 inhibitor interaction."],"dailymed");
Q("m15-012","1.5",2,"recall","Antidepressants carry a boxed warning for:",
 ["Increased suicidal thoughts and behaviors in children, adolescents and young adults","Liver failure in all ages","Tendon rupture","Hearing loss"],0,
 "A Medication Guide must be dispensed with antidepressants.",
 ["","Not the boxed warning.","Not the boxed warning.","Not the boxed warning."],"medguide");
Q("m15-013","1.5",3,"recall","Metoclopramide (Reglan) has a boxed warning for:",
 ["Tardive dyskinesia","Serotonin syndrome","Bone fractures","Angioedema"],0,
 "Long-term or high-dose use can cause irreversible involuntary movements; avoid use longer than 12 weeks.",
 ["","Not its boxed warning.","PPIs are associated with fractures.","ACE inhibitor effect."],"dailymed");
Q("m15-014","1.5",2,"recall","Which drug class can MASK the symptoms of hypoglycemia (like a racing heart)?",
 ["Beta blockers","ACE inhibitors","Statins","PPIs"],0,
 "Beta blockers blunt the fast heartbeat and tremor of low blood sugar. Sweating is not masked.",
 ["","Not typical.","Not typical.","Not typical."],"dailymed");
Q("m15-015","1.5",3,"recall","Stopping clonidine abruptly can cause:",
 ["Rebound hypertension","Hypoglycemia","Hyperkalemia","Bradycardia"],0,
 "Clonidine must be tapered to avoid a sharp rebound rise in blood pressure.",
 ["","Not typical.","Not typical.","Withdrawal causes fast heart rate, not slow."],"dailymed");
Q("m15-016","1.5",2,"recall","A patient with a documented penicillin allergy brings in a new Rx for Augmentin. The technician should:",
 ["Fill it — Augmentin is not a penicillin","Alert the pharmacist — Augmentin contains amoxicillin, a penicillin","Substitute azithromycin","Fill it with a warning sticker"],1,
 "Amoxicillin is a penicillin. Allergy alerts must go to the pharmacist.",
 ["Augmentin contains amoxicillin.","","Technicians can't change therapy.","Fill only after pharmacist review."],"dailymed");
Q("m15-017","1.5",3,"recall","Sulfamethoxazole/trimethoprim should be flagged for a patient with which allergy?",
 ["Sulfonamide (\"sulfa\") antibiotics","Penicillin","Codeine","Latex"],0,
 "SMX is a sulfonamide antibiotic.",
 ["","Not related.","Not related.","Not related."],"dailymed");
Q("m15-018","1.5",2,"recall","Which is a common side effect of trazodone that patients should report immediately if prolonged?",
 ["Priapism","Hair loss","Tinnitus","Hypoglycemia"],0,
 "Trazodone can cause priapism (prolonged, painful erection) — a medical emergency.",
 ["","Not typical.","Not typical.","Not typical."],"dailymed");
Q("m15-019","1.5",2,"recall","Hypokalemia is a common side effect of:",
 ["Furosemide","Spironolactone","Lisinopril","Triamterene"],0,
 "Loop and thiazide diuretics cause potassium loss; potassium supplements are often added.",
 ["","Spironolactone raises potassium.","ACE inhibitors raise potassium.","Triamterene raises potassium."],"dailymed");
Q("m15-020","1.5",3,"recall","Which statement about the fentanyl transdermal patch is TRUE?",
 ["Heat (heating pads, hot tubs, fever) can increase absorption and cause overdose","It is safe for opioid-naive patients","It works within 15 minutes","Patches may be cut to lower the dose"],0,
 "Heat raises skin absorption. Duragesic is only for opioid-TOLERANT patients and is changed every 72 hours.",
 ["","Contraindicated in opioid-naive patients (boxed warning).","Onset takes hours.","Cutting patches is not allowed."],"dailymed");
Q("m15-021","1.5",2,"recall","Zolpidem carries a boxed warning for:",
 ["Complex sleep behaviors (sleep-walking, sleep-driving)","Liver failure","Tendon rupture","Thyroid tumors"],0,
 "Added in 2019 for zolpidem, eszopiclone and zaleplon.",
 ["","Not its boxed warning.","Fluoroquinolones.","GLP-1 agonists."],"dailymed");
Q("m15-022","1.5",3,"recall","Montelukast carries a boxed warning for:",
 ["Serious neuropsychiatric events (agitation, depression, suicidal thinking)","Bronchospasm","Bleeding","Kidney stones"],0,
 "FDA added this boxed warning in 2020.",
 ["","Not its boxed warning.","Not its boxed warning.","Not its boxed warning."],"dailymed");
Q("m15-023","1.5",2,"recall","Taking a bisphosphonate (alendronate) incorrectly can cause:",
 ["Esophageal irritation and ulcers","Hypoglycemia","Hair loss","Orange urine"],0,
 "Take with a full glass of plain water on an empty stomach, and stay upright for at least 30 minutes.",
 ["","Not related.","Not related.","Phenazopyridine."],"dailymed");
Q("m15-024","1.5",2,"recall","Which side effect is most associated with sulfonylureas like glipizide?",
 ["Hypoglycemia","Hyperkalemia","Cough","Tendinitis"],0,
 "They stimulate insulin release regardless of glucose level.",
 ["","Not typical.","Not typical.","Not typical."],"dailymed");
Q("m15-025","1.5",3,"recall","Promethazine injection has a boxed warning for:",
 ["Severe tissue injury, including gangrene, and respiratory depression in children under 2","Thyroid C-cell tumors","Lactic acidosis","Hearing loss"],0,
 "Promethazine is contraindicated in children under 2. The injection can cause severe tissue injury.",
 ["","GLP-1 warning.","Metformin warning.","Not related."],"dailymed");
Q("m15-026","1.5",2,"recall","Photosensitivity (sunburn risk) is a notable side effect of:",
 ["Doxycycline","Amoxicillin","Cephalexin","Azithromycin"],0,
 "Tetracyclines, fluoroquinolones, SMX/TMP, HCTZ and amiodarone increase sun sensitivity.",
 ["","Not typical.","Not typical.","Not typical."],"dailymed");
Q("m15-027","1.5",3,"recall","Which drug's boxed warning includes lactic acidosis?",
 ["Metformin","Glipizide","Sitagliptin","Insulin glargine"],0,
 "Lactic acidosis is rare but serious; risk is higher with kidney impairment.",
 ["","Hypoglycemia is the main concern.","Not a boxed warning.","Not a boxed warning."],"dailymed");
Q("m15-028","1.5",2,"recall","Which describes a true allergic reaction rather than a side effect?",
 ["Hives and throat swelling after a dose","Nausea after taking on an empty stomach","Drowsiness from an antihistamine","Dry mouth from an anticholinergic"],0,
 "Hives, swelling and anaphylaxis are immune-mediated allergic reactions. The others are predictable side effects.",
 ["","Intolerance/side effect.","Expected side effect.","Expected side effect."],"dailymed");

/* ---------- 1.6 Indications ---------- */
Q("m16-001","1.6",1,"recall","Ondansetron (Zofran) is used to treat:",
 ["Nausea and vomiting","Heartburn","Insomnia","Muscle spasms"],0,
 "5-HT3 antagonist antiemetic (chemo, post-op, etc.).",
 ["","PPIs and H2 blockers treat heartburn.","Not indicated.","Not indicated."],"dailymed");
Q("m16-002","1.6",2,"recall","Oseltamivir (Tamiflu) is indicated for:",
 ["Influenza","COVID-19","Herpes zoster","Strep throat"],0,
 "A neuraminidase inhibitor for treating and preventing influenza A and B. Best started within 48 hours of symptoms.",
 ["","Not indicated.","Valacyclovir/acyclovir.","Antibiotics such as amoxicillin."],"dailymed");
Q("m16-003","1.6",2,"recall","Which drug treats erectile dysfunction AND BPH symptoms?",
 ["Tadalafil","Sildenafil","Tamsulosin","Finasteride"],0,
 "Tadalafil (Cialis) is approved for both ED and BPH.",
 ["","Sildenafil is for ED (and PAH as Revatio), not BPH.","Tamsulosin is for BPH only.","Finasteride treats BPH (and hair loss)."],"dailymed");
Q("m16-004","1.6",2,"recall","Hydroxychloroquine (Plaquenil) is primarily used today for:",
 ["Lupus and rheumatoid arthritis","High blood pressure","Diabetes","Migraines"],0,
 "Originally an antimalarial; now widely used for lupus and RA.",
 ["","Not indicated.","Not indicated.","Not indicated."],"dailymed");
Q("m16-005","1.6",2,"recall","Latanoprost (Xalatan) eye drops treat:",
 ["Glaucoma / ocular hypertension","Allergic conjunctivitis","Bacterial conjunctivitis","Dry eye"],0,
 "A prostaglandin analog that lowers intraocular pressure; dosed once daily in the evening.",
 ["","Olopatadine (Patanol).","Antibiotic drops.","Artificial tears or cyclosporine."],"dailymed");
Q("m16-006","1.6",2,"recall","Benzonatate (Tessalon Perles) is used for:",
 ["Cough","Nasal congestion","Sore throat","Diarrhea"],0,
 "A non-opioid antitussive. Capsules must be swallowed whole — chewing can numb the mouth and throat and cause choking.",
 ["","Decongestants.","Not indicated.","Not indicated."],"dailymed");
Q("m16-007","1.6",2,"recall","Mirabegron (Myrbetriq) is indicated for:",
 ["Overactive bladder","BPH","Erectile dysfunction","Kidney stones"],0,
 "A beta-3 agonist that relaxes the bladder muscle.",
 ["","Alpha blockers / 5-ARIs.","PDE-5 inhibitors.","Not indicated."],"dailymed");
Q("m16-008","1.6",3,"recall","Roflumilast (Daliresp) is used to:",
 ["Reduce COPD exacerbations","Treat acute asthma attacks","Treat psoriasis only","Lower blood pressure"],0,
 "An oral PDE-4 inhibitor for severe COPD with chronic bronchitis. Not a rescue drug.",
 ["","It's not a bronchodilator for acute use.","Topical roflumilast exists, but Daliresp is for COPD.","Not indicated."],"dailymed");
Q("m16-009","1.6",2,"recall","Meclizine (Antivert) is used for:",
 ["Vertigo and motion sickness","Anxiety","Allergic asthma","Gout"],0,
 "An antihistamine with anti-vertigo effects.",
 ["","Not indicated.","Not indicated.","Not indicated."],"dailymed");
Q("m16-010","1.6",2,"recall","Isosorbide mononitrate (Imdur) is used to:",
 ["Prevent angina (chest pain)","Treat an acute angina attack","Treat heart failure only","Lower cholesterol"],0,
 "Long-acting nitrates PREVENT angina. Sublingual nitroglycerin treats acute attacks.",
 ["","That's SL nitroglycerin.","Not its primary indication.","Not indicated."],"dailymed");
Q("m16-011","1.6",3,"recall","Which drug is indicated for opioid use disorder?",
 ["Buprenorphine/naloxone","Oxycodone/APAP","Tramadol","Methocarbamol"],0,
 "Suboxone (buprenorphine/naloxone) treats opioid dependence.",
 ["","An opioid analgesic.","An opioid analgesic.","A muscle relaxant."],"dailymed");
Q("m16-012","1.6",2,"recall","Allopurinol is used to:",
 ["Prevent gout attacks by lowering uric acid","Treat an acute gout flare","Treat rheumatoid arthritis","Relieve muscle spasms"],0,
 "Allopurinol is for long-term prevention. Colchicine or NSAIDs treat acute flares.",
 ["","Starting allopurinol during a flare isn't its role.","Not indicated.","Not indicated."],"dailymed");
Q("m16-013","1.6",2,"recall","Donepezil is indicated for:",
 ["Alzheimer's dementia","Parkinson's disease","Multiple sclerosis","ADHD"],0,
 "Cholinesterase inhibitor for mild to severe Alzheimer's.",
 ["","Carbidopa/levodopa, ropinirole, pramipexole.","Disease-modifying MS drugs.","Stimulants, atomoxetine, guanfacine."],"dailymed");
Q("m16-014","1.6",3,"recall","Which drug is indicated for both seizures and bipolar disorder (mood stabilization)?",
 ["Lamotrigine","Levetiracetam","Gabapentin","Phenytoin"],0,
 "Lamotrigine and divalproex are used for both. (Carbamazepine ER as Equetro is also approved for bipolar.)",
 ["","Seizures only.","Seizures and nerve pain, not bipolar.","Seizures only."],"dailymed");
Q("m16-015","1.6",2,"recall","Varenicline (Chantix) is indicated for:",
 ["Smoking cessation","Alcohol dependence","Weight loss","Opioid withdrawal"],0,
 "Typically started 1 week before the quit date.",
 ["","Naltrexone or acamprosate.","Phentermine and others.","Clonidine (off-label), buprenorphine."],"dailymed");
Q("m16-016","1.6",2,"recall","Prazosin is FDA-approved for hypertension and commonly used off-label for:",
 ["PTSD-related nightmares","Insomnia","Migraine","Glaucoma"],0,
 "Off-label prazosin use for PTSD nightmares is common.",
 ["","Not a typical use.","Not a typical use.","Not a typical use."],"dailymed");
Q("m16-017","1.6",3,"recall","Which anticoagulant is indicated to prevent stroke in non-valvular atrial fibrillation AND treat DVT/PE?",
 ["Apixaban","Clopidogrel","Aspirin","Ticagrelor"],0,
 "DOACs (apixaban, rivaroxaban, dabigatran, edoxaban) are approved for both.",
 ["","Antiplatelet, not for AFib stroke prevention.","Antiplatelet.","Antiplatelet for acute coronary syndrome."],"dailymed");
Q("m16-018","1.6",2,"recall","Lidocaine 5% patch (Lidoderm) is FDA-approved for:",
 ["Pain of post-herpetic neuralgia","Migraine","Arthritis of the knee","Back spasms"],0,
 "Lidoderm is labeled for post-shingles nerve pain: up to 3 patches, 12 hours on and 12 hours off.",
 ["","Not approved.","Used off-label, but not the labeled indication.","Not approved."],"dailymed");
Q("m16-019","1.6",2,"recall","Which drug is used to treat Parkinson's-like side effects (EPS) from antipsychotics?",
 ["Benztropine","Risperidone","Haloperidol","Metoclopramide"],0,
 "Benztropine (Cogentin) is an anticholinergic for drug-induced EPS.",
 ["","Risperidone can CAUSE EPS.","Haloperidol commonly causes EPS.","Metoclopramide can cause EPS."],"dailymed");
Q("m16-020","1.6",3,"recall","Which drug is indicated for pulmonary arterial hypertension under a different brand than its ED brand?",
 ["Sildenafil (Revatio)","Tamsulosin","Finasteride","Mirabegron"],0,
 "Sildenafil is Viagra for ED and Revatio for PAH.",
 ["","Not indicated.","Not indicated.","Not indicated."],"dailymed");
Q("m16-021","1.6",2,"recall","Dicyclomine (Bentyl) is used for:",
 ["Irritable bowel syndrome cramping","GERD","Constipation","Nausea"],0,
 "An anticholinergic antispasmodic for IBS.",
 ["","PPIs/H2 blockers.","Laxatives such as PEG.","Antiemetics."],"dailymed");
Q("m16-022","1.6",2,"recall","Polyethylene glycol 3350 (MiraLAX/GlycoLax) treats:",
 ["Occasional constipation","Diarrhea","Heartburn","Hemorrhoids"],0,
 "An osmotic laxative; also used in higher volumes for bowel prep.",
 ["","Opposite effect.","Not indicated.","Not indicated."],"dailymed");
Q("m16-023","1.6",3,"recall","Methotrexate (oral, low dose) for rheumatoid arthritis is taken:",
 ["Once WEEKLY","Once daily","Twice daily","Every 72 hours"],0,
 "Accidental DAILY dosing of weekly methotrexate has caused deaths — it is on ISMP's high-alert list.",
 ["","Daily dosing is a fatal error.","Not correct.","Not correct."],"ismpHigh");
Q("m16-024","1.6",2,"recall","Which drug is indicated to prevent migraines rather than stop an attack?",
 ["Topiramate","Sumatriptan","Rizatriptan","Ibuprofen"],0,
 "Topiramate and propranolol are migraine PREVENTIVES.",
 ["","Abortive triptan.","Abortive triptan.","Used for acute pain."],"dailymed");
Q("m16-025","1.6",2,"recall","Hydroxyzine is used for anxiety and:",
 ["Itching (pruritus)","High blood pressure","Gout","Diabetes"],0,
 "A sedating antihistamine.",
 ["","Don't confuse with hydralazine, a BP drug (LASA pair).","Not indicated.","Not indicated."],"ismpLasa");
})();
