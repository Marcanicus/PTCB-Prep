/* Domain 1 · Medications — 1.4 dosage forms/routes/handling, 1.7 stability, 1.8 storage. Original items. */
(function () {
var Q = window.Q;

/* ---------- 1.4 Strengths, dosage forms, routes, special handling, duration ---------- */
Q("m14-001","1.4",2,"recall","Which product should NOT be crushed or chewed?",
 ["Metoprolol succinate ER (Toprol XL)","Lisinopril tablet","Amlodipine tablet","Prednisone tablet"],0,
 "Extended-release products (XL, ER, SR, CR, LA) release the whole dose at once if crushed, risking toxicity.",
 ["","Immediate-release — may be crushed if needed.","Immediate-release.","Immediate-release."],"dailymed");
Q("m14-002","1.4",2,"recall","Nitroglycerin sublingual tablets are administered:",
 ["Under the tongue, allowed to dissolve","Swallowed whole with water","Chewed","Placed between cheek and gum for 8 hours"],0,
 "SL nitroglycerin: 1 tablet under the tongue at the first sign of angina; may repeat every 5 minutes, up to 3 doses in 15 minutes. Call 911 if pain is not improved 5 minutes after the first dose.",
 ["","Swallowing destroys most of the dose (first-pass metabolism).","Not correct.","That describes a buccal product."],"dailymed");
Q("m14-003","1.4",2,"recall","Alendronate 70 mg is typically dosed:",
 ["Once weekly","Once daily","Once monthly","Every 3 months"],0,
 "Fosamax 70 mg = once weekly (35 mg weekly for prevention). Ibandronate 150 mg is once monthly.",
 ["","10 mg is the daily strength.","Ibandronate (Boniva) 150 mg is monthly.","IV ibandronate is every 3 months."],"dailymed");
Q("m14-004","1.4",3,"application","A patient asks how to take alendronate. Which instruction is correct?",
 ["First thing in the morning with 6–8 oz plain water, 30 minutes before food or other meds, and stay upright 30 minutes","With breakfast and orange juice","At bedtime lying down","With a calcium supplement to boost absorption"],0,
 "These steps maximize absorption and prevent esophageal injury.",
 ["","Food and juice greatly reduce absorption.","Lying down risks esophageal injury.","Calcium blocks absorption."],"dailymed");
Q("m14-005","1.4",2,"recall","Which route abbreviation means \"under the skin\" and is the safer way to write it?",
 ["subcut (or \"subcutaneously\")","SC","SQ","IM"],0,
 "ISMP lists SC/SQ as error-prone (SC misread as SL; SQ as \"5 every\"). Use \"subcut\" or write it out.",
 ["","Error-prone.","Error-prone.","IM = intramuscular."],"ismpAbbr");
Q("m14-006","1.4",2,"recall","The Duragesic (fentanyl) patch is changed every:",
 ["72 hours","24 hours","12 hours","7 days"],0,
 "Most patients change it every 72 hours.",
 ["","Too frequent.","Lidoderm is 12 hours on/12 off.","Some clonidine and estrogen patches are weekly."],"dailymed");
Q("m14-007","1.4",2,"recall","Which dosage form is designed to dissolve in the mouth without water?",
 ["Orally disintegrating tablet (ODT)","Enteric-coated tablet","Extended-release capsule","Suppository"],0,
 "Ondansetron ODT and mirtazapine ODT are examples.",
 ["","EC tablets pass the stomach intact; swallow whole.","Swallow whole.","Rectal or vaginal use."],"dailymed");
Q("m14-008","1.4",3,"recall","Why is enteric coating used on some tablets (e.g., divalproex DR, aspirin EC)?",
 ["To protect the stomach and/or protect the drug from stomach acid","To make the tablet dissolve under the tongue","To extend release over 24 hours","To make the tablet chewable"],0,
 "EC tablets dissolve in the intestine. Crushing them defeats the coating.",
 ["","That's sublingual.","That's extended release.","EC tablets must not be chewed."],"dailymed");
Q("m14-009","1.4",2,"recall","Spiriva HandiHaler capsules should be:",
 ["Placed in the HandiHaler device and inhaled — never swallowed","Swallowed with water","Opened and sprinkled on food","Dissolved in a nebulizer"],0,
 "Swallowing inhalation capsules is a reported medication error.",
 ["","Swallowing gives no benefit.","Not correct.","Not a nebulizer product."],"dailymed");
Q("m14-010","1.4",2,"recall","After using a corticosteroid inhaler such as Advair, patients should:",
 ["Rinse the mouth with water and spit","Lie down for 30 minutes","Use the rescue inhaler immediately","Drink milk"],0,
 "Rinsing prevents oral thrush (candidiasis) and hoarseness.",
 ["","Not necessary.","Not routine.","Not necessary."],"dailymed");
Q("m14-011","1.4",2,"application","\"Medrol Dosepak\" contains methylprednisolone 4 mg tablets packaged for:",
 ["A 6-day tapering course","A 30-day maintenance course","A single dose","A weekly dose"],0,
 "21 tablets taper from 24 mg on day 1 down to 4 mg on day 6.",
 ["","Not maintenance.","Not a single dose.","Not weekly."],"dailymed");
Q("m14-012","1.4",3,"recall","How should the Lidoderm 5% patch be used?",
 ["Up to 3 patches at once for up to 12 hours within a 24-hour period","1 patch for 72 hours","Applied twice daily continuously","Cut and applied only at night for 24 hours"],0,
 "12 hours on and 12 hours off; patches may be cut to size before removing the liner.",
 ["","That's fentanyl.","Continuous use is not the labeled regimen.","Wear time is 12 hours."],"dailymed");
Q("m14-013","1.4",2,"recall","Which formulation abbreviation indicates extended release?",
 ["XL","SL","ODT","IR"],0,
 "XL, XR, ER, SR, CR, LA, CD and 24 all signal modified release.",
 ["","SL = sublingual.","ODT = orally disintegrating tablet.","IR = immediate release."],"dailymed");
Q("m14-014","1.4",2,"recall","Enoxaparin (Lovenox) is administered by which route?",
 ["Subcutaneous injection","Oral tablet","Intramuscular injection","Inhalation"],0,
 "Prefilled syringes are injected subcutaneously into the abdomen. Do not expel the air bubble before injecting.",
 ["","Not available orally.","IM injection is not recommended (hematoma risk).","Not inhaled."],"dailymed");
Q("m14-015","1.4",3,"recall","Which statement about OxyContin is correct?",
 ["It is an extended-release oxycodone that must be swallowed whole","It is oxycodone with acetaminophen","It can be crushed to speed relief","It is C-III"],0,
 "Crushing, chewing or dissolving can release a potentially fatal dose. It is C-II.",
 ["","Percocet is oxycodone/APAP.","Dangerous.","Oxycodone products are C-II."],"dailymed");
Q("m14-016","1.4",2,"recall","Ophthalmic route means:",
 ["Into the eye","Into the ear","Into the nose","On the skin"],0,
 "Ophthalmic products are sterile and can be used in the ear if prescribed — but otic products must NEVER go in the eye.",
 ["","That's otic.","That's nasal/intranasal.","That's topical/dermal."],"dailymed");
Q("m14-017","1.4",3,"application","An Rx reads \"Ciprodex 4 gtts AU BID x 7 days.\" Which instruction is correct?",
 ["4 drops in each ear twice daily for 7 days","4 drops in each eye twice daily","4 drops in the right ear","4 drops by mouth twice daily"],0,
 "AU = both ears (error-prone; ISMP recommends writing \"both ears\"). Ciprodex is an otic suspension.",
 ["","AU means ears; OU means eyes.","AD means right ear.","Not oral."],"dailymed");
Q("m14-018","1.4",2,"recall","Which statement about levothyroxine administration is correct?",
 ["Take on an empty stomach, 30–60 minutes before breakfast","Take with a high-fiber breakfast","Take with calcium for better absorption","Take only at bedtime with a snack"],0,
 "Consistent timing on an empty stomach helps keep thyroid levels steady.",
 ["","Fiber reduces absorption.","Calcium reduces absorption.","Bedtime dosing is possible but needs an empty stomach, not a snack."],"dailymed");
Q("m14-019","1.4",2,"recall","PPIs like omeprazole work best when taken:",
 ["30–60 minutes before a meal (usually breakfast)","After dinner","With antacids","Only at bedtime"],0,
 "PPIs block pumps activated by food.",
 ["","Less effective.","Not required.","Not standard dosing."],"dailymed");
Q("m14-020","1.4",3,"recall","Which oral liquid dosage form must be shaken well because particles settle?",
 ["Suspension","Solution","Syrup","Elixir"],0,
 "Suspensions (e.g., amoxicillin, cefdinir) have undissolved particles. Label with \"Shake well.\"",
 ["","Solutions are fully dissolved.","Syrups are sugar-based solutions.","Elixirs are hydroalcoholic solutions."],"dailymed");
Q("m14-021","1.4",3,"recall","Which dosage form contains alcohol as part of its vehicle?",
 ["Elixir","Suspension","Emulsion","Syrup"],0,
 "Elixirs are sweetened hydroalcoholic solutions.",
 ["","Water-based with suspended solids.","Oil-in-water or water-in-oil.","Usually sugar and water."],"dailymed");
Q("m14-022","1.4",2,"recall","A typical course of amoxicillin for strep throat is:",
 ["10 days","3 days","1 day","30 days"],0,
 "Guideline courses for strep pharyngitis are 10 days of penicillin or amoxicillin.",
 ["","Too short (azithromycin uses 5 days).","Too short.","Too long."],"dailymed");
Q("m14-023","1.4",2,"recall","Azithromycin \"Z-Pak\" contains how many 250 mg tablets?",
 ["6","5","10","4"],0,
 "500 mg (2 tabs) on day 1, then 250 mg daily on days 2–5 = 6 tablets.",
 ["","5 days, but 6 tablets.","Not correct.","Not correct."],"dailymed");
Q("m14-024","1.4",3,"recall","Nitrofurantoin capsules (Macrobid) should be taken:",
 ["With food","On an empty stomach","With antacids","At bedtime only"],0,
 "Food improves absorption and reduces GI upset.",
 ["","Food is recommended.","Magnesium antacids reduce absorption.","Not required."],"dailymed");
Q("m14-025","1.4",2,"recall","Which is an intramuscular injection site commonly used for adult vaccines?",
 ["Deltoid","Abdomen","Inner forearm","Earlobe"],0,
 "The deltoid is preferred for most adult IM vaccines.",
 ["","Subcutaneous site (insulin, enoxaparin).","Intradermal site (TB skin test).","Not an injection site."],"cdcAdmin");
Q("m14-026","1.4",3,"recall","Which is TRUE of transdermal patch disposal (e.g., fentanyl)?",
 ["Fold the used patch sticky sides together, then dispose per labeling — it still contains drug","Throw it loose in the trash","Cut it up and throw it away","Reuse it if it still sticks"],0,
 "Used patches retain active drug. FDA lists fentanyl patches among medicines that may be flushed when a take-back option isn't readily available.",
 ["","Children and pets can be exposed.","Not recommended.","Never reuse."],"dailymed");
Q("m14-027","1.4",2,"recall","Which statement about potassium chloride ER tablets is correct?",
 ["Swallow whole with a full glass of water, with or after meals","Crush and mix with juice","Chew for faster effect","Take on an empty stomach lying down"],0,
 "KCl can irritate the GI tract.",
 ["","ER tablets should not be crushed (some are scored and can be split, or dispersed per labeling).","Not chewable.","Increases irritation risk."],"dailymed");
Q("m14-028","1.4",3,"recall","Which statement about Concerta (methylphenidate ER) is correct?",
 ["Swallow whole; the tablet shell may appear in stool","It can be chewed","It is dosed four times daily","It is not controlled"],0,
 "Concerta uses an osmotic (OROS) system — the empty shell is passed in the stool. It's C-II.",
 ["","Must be swallowed whole.","Once daily in the morning.","Methylphenidate is C-II."],"dailymed");
Q("m14-029","1.4",2,"recall","Insulin is most commonly administered by which route?",
 ["Subcutaneous","Oral","Intramuscular","Sublingual"],0,
 "Subcut injection via syringe or pen (IV regular insulin is used in hospitals).",
 ["","Destroyed in the GI tract.","Not routine.","Not available."],"dailymed");
Q("m14-030","1.4",3,"recall","Which statement about Trulicity (dulaglutide) is correct?",
 ["Once-weekly subcutaneous injection, any time of day, with or without meals","Once-daily oral tablet","Injected intramuscularly","Must be mixed before each dose"],0,
 "Single-dose pens are injected weekly on the same day each week.",
 ["","Rybelsus is the oral GLP-1.","Not IM.","Prefilled — no mixing."],"dailymed");

/* ---------- 1.7 Drug stability ---------- */
Q("m17-001","1.7",2,"recall","After reconstitution, amoxicillin oral suspension is generally stable for:",
 ["14 days (refrigeration preferred, not required)","24 hours","10 days frozen","6 months"],0,
 "Discard 14 days after mixing per labeling. Refrigeration improves taste but is not required.",
 ["","Too short.","Never freeze.","Too long."],"dailymed");
Q("m17-002","1.7",3,"recall","Amoxicillin/clavulanate (Augmentin) suspension after reconstitution should be:",
 ["Refrigerated and discarded after 10 days","Kept at room temperature for 14 days","Frozen","Kept 30 days at room temperature"],0,
 "Clavulanate is less stable. Keep Augmentin suspension refrigerated and discard after 10 days.",
 ["","That's amoxicillin's timeline.","Not frozen.","Too long."],"dailymed");
Q("m17-003","1.7",3,"recall","Cefdinir oral suspension after reconstitution is stored:",
 ["At room temperature for up to 10 days","Refrigerated for 30 days","Frozen","Refrigerated only, for 7 days"],0,
 "Cefdinir suspension is kept at room temperature and discarded after 10 days.",
 ["","Too long.","Not frozen.","Not required."],"dailymed");
Q("m17-004","1.7",2,"recall","Once opened (in use), most insulin vials such as Lantus, Humalog and NovoLog may be kept at room temperature for up to:",
 ["28 days","7 days","6 months","1 year"],0,
 "28 days is the common in-use limit. Exceptions: Levemir 42 days, Tresiba 56 days.",
 ["","Too short.","Too long.","Too long."],"dailymed");
Q("m17-005","1.7",3,"recall","Insulin degludec (Tresiba) pens, once in use, are good for:",
 ["56 days","28 days","14 days","90 days"],0,
 "Tresiba has a longer in-use period (56 days) than most insulins.",
 ["","Most insulins are 28 days.","Too short.","Too long."],"dailymed");
Q("m17-006","1.7",2,"recall","Which is a sign a suspension may be unstable or improperly mixed?",
 ["Caking that won't resuspend after shaking","A pleasant flavor","Uniform cloudiness after shaking","A child-resistant cap"],0,
 "Caking or color change means the product should not be used.",
 ["","Not a stability indicator.","That's the expected appearance.","Not related."],"dailymed");
Q("m17-007","1.7",3,"recall","Dabigatran (Pradaxa) capsules should be:",
 ["Kept in the original bottle or blister and used within 4 months after opening the bottle","Repackaged into a weekly pill organizer","Stored in the refrigerator","Opened and sprinkled on food"],0,
 "Dabigatran is moisture-sensitive. Capsules must not be opened — that greatly increases absorption and bleeding risk.",
 ["","Moisture degrades it.","Room temperature in the original container.","Opening capsules raises the dose absorbed."],"dailymed");
Q("m17-008","1.7",2,"recall","Nitroglycerin sublingual tablets must be stored:",
 ["In the original glass container, tightly capped","In a plastic pill organizer","In the refrigerator in a bag","Loose in a pocket"],0,
 "Nitroglycerin is volatile and loses potency in plastic or open containers.",
 ["","Loses potency.","Not required and moisture is a concern.","Heat and air reduce potency."],"dailymed");
Q("m17-009","1.7",3,"recall","Unopened latanoprost (Xalatan) is stored refrigerated. Once opened, it may be kept at room temperature for up to:",
 ["6 weeks","1 week","6 months","1 year"],0,
 "Per labeling, the opened bottle may be stored at room temperature for up to 6 weeks.",
 ["","Too short.","Too long.","Too long."],"dailymed");
Q("m17-010","1.7",2,"recall","A reconstituted antibiotic suspension's beyond-use date is based on:",
 ["The date it was mixed plus the labeled stability period","The manufacturer's expiration on the powder bottle only","The patient's next appointment","Any date the pharmacist chooses"],0,
 "Once mixed, labeled stability (e.g., 10 or 14 days) applies — not the powder's original expiration.",
 ["","The powder expiration doesn't apply once mixed.","Not related.","It must follow labeling."],"dailymed");
Q("m17-011","1.7",2,"recall","Which water should be used to reconstitute oral antibiotic powders in the pharmacy?",
 ["Purified (or distilled) water","Tap water","Sterile water for injection","Saline"],0,
 "Labeling calls for water. Purified water is the pharmacy standard.",
 ["","Not standard practice.","Not needed for oral products.","Wrong diluent."],"dailymed");
Q("m17-012","1.7",3,"recall","Adalimumab (Humira) may be kept at room temperature (up to 77 °F) for up to:",
 ["14 days, protected from light","6 months","24 hours only","It may never leave the fridge"],0,
 "Once at room temperature it must not be returned to the refrigerator, and is discarded after 14 days.",
 ["","Too long.","Too short.","Room-temperature storage is allowed per labeling."],"dailymed");
Q("m17-013","1.7",3,"recall","Liraglutide (Victoza) pens, after first use, may be used for:",
 ["30 days at room temperature or refrigerated","7 days","56 days","1 year"],0,
 "Discard the pen 30 days after first use.",
 ["","Too short.","That's Tresiba.","Too long."],"dailymed");
Q("m17-014","1.7",2,"recall","Which factor does NOT usually speed up drug degradation?",
 ["Storing in the labeled tight, light-resistant container","Heat","Moisture","Light"],0,
 "Heat, moisture and light all speed degradation. Proper containers protect the drug.",
 ["","Accelerates degradation.","Accelerates degradation.","Accelerates degradation."],"dailymed");

/* ---------- 1.8 Proper storage ---------- */
Q("m18-001","1.8",1,"recall","USP \"refrigerated\" storage temperature is:",
 ["2–8 °C (36–46 °F)","0–4 °C","8–15 °C","20–25 °C"],0,
 "Refrigerator = 2–8 °C. Freezer = −25 to −10 °C (−13 to 14 °F). Controlled room temperature = 20–25 °C (68–77 °F).",
 ["","Not the USP range.","That's \"cool.\"","That's controlled room temperature."],"usp");
Q("m18-002","1.8",1,"recall","USP controlled room temperature is:",
 ["20–25 °C (68–77 °F)","15–30 °C only","2–8 °C","30–40 °C"],0,
 "Excursions to 15–30 °C (59–86 °F) are permitted.",
 ["","15–30 °C is the excursion range, not the target.","That's the refrigerator.","That's \"warm\" or excessive heat."],"usp");
Q("m18-003","1.8",2,"recall","Which vaccine must be stored FROZEN?",
 ["Varicella vaccine (Varivax)","Influenza (inactivated)","Tdap","Hepatitis B"],0,
 "Varicella (and MMRV) must be frozen between −50 °C and −15 °C. MMR may be refrigerated or frozen.",
 ["","Refrigerated.","Refrigerated.","Refrigerated."],"cdcVax");
Q("m18-004","1.8",2,"recall","Unopened insulin vials and pens should be stored:",
 ["In the refrigerator (2–8 °C), never frozen","In the freezer","At room temperature until expiration","In a car glove box"],0,
 "Unopened insulin is refrigerated until the printed expiration. Frozen insulin must be discarded.",
 ["","Freezing destroys insulin.","Room temperature limits apply once out of the fridge.","Heat and cold extremes degrade it."],"dailymed");
Q("m18-005","1.8",2,"recall","According to CDC guidance, vaccines should be stored in:",
 ["A stand-alone or purpose-built unit with a digital data logger","A dorm-style mini fridge with a freezer compartment","The refrigerator door shelves","A bag next to the freezer coils"],0,
 "CDC discourages dorm-style units; vaccines go in the middle of the unit, away from walls and doors. Temperatures are monitored with a calibrated data logger.",
 ["","Not recommended — temperatures fluctuate.","Doors have the most temperature swings.","Risk of freezing."],"cdcVax");
Q("m18-006","1.8",2,"recall","\"Protect from light\" products should be dispensed in:",
 ["Amber or opaque containers","Clear plastic vials","Paper envelopes","Any container"],0,
 "Amber containers filter UV light.",
 ["","Clear vials let light through.","Not protective or moisture-resistant.","Container choice matters."],"usp");
Q("m18-007","1.8",3,"recall","Which statement about storing epinephrine auto-injectors is correct?",
 ["Room temperature; do not refrigerate; protect from light","Refrigerate","Freeze between uses","Store in a hot car for quick access"],0,
 "Extreme temperatures degrade epinephrine. Check the window — discard if discolored.",
 ["","Not recommended.","Never freeze.","Heat degrades it."],"dailymed");
Q("m18-008","1.8",2,"recall","A refrigerator in the pharmacy reads 10 °C at the morning check. The technician should:",
 ["Follow the pharmacy's temperature-excursion procedure: notify the pharmacist, label affected products \"do not use\" and document","Ignore it — 10 °C is fine","Move everything to the freezer","Throw out all products immediately without documenting"],0,
 "Excursions are documented and evaluated (often with the manufacturer) before products are used or discarded.",
 ["","Above 8 °C is out of range.","Freezing would damage many products.","Products may still be usable — evaluate first."],"cdcVax");
Q("m18-009","1.8",2,"recall","The USP \"freezer\" range is:",
 ["−25 °C to −10 °C (−13 °F to 14 °F)","0 °C to 4 °C","−80 °C only","2 °C to 8 °C"],0,
 "Standard pharmacy freezers hold −25 to −10 °C.",
 ["","Too warm.","Ultra-cold storage is for a few products only.","Refrigerator range."],"usp");
Q("m18-010","1.8",3,"recall","Where in the pharmacy should C-II medications be stored under federal rules?",
 ["In a securely locked, substantially constructed cabinet, or dispersed throughout non-controlled stock to obstruct theft","Anywhere behind the counter","At the front register","In the employee break room"],0,
 "21 CFR 1301.75 allows a locked cabinet or dispersal throughout stock (states may be stricter).",
 ["","Federal security rules apply.","Not secure.","Not secure."],"cfr1301");
Q("m18-011","1.8",2,"recall","Which drugs commonly require refrigeration before dispensing?",
 ["Insulin, many vaccines, latanoprost (unopened), etanercept","Atorvastatin, lisinopril, metformin","Amoxicillin capsules, ibuprofen","Levothyroxine, omeprazole"],0,
 "Biologics, insulins, vaccines and some ophthalmics need cold-chain storage.",
 ["","Room temperature.","Room temperature (capsules; the suspension once mixed is different).","Room temperature."],"dailymed");
Q("m18-012","1.8",2,"recall","Sterile ophthalmic products should be stored and dispensed:",
 ["With the cap tightly closed, and the tip never touching any surface","With the cap off to breathe","After rinsing the tip with tap water","In the freezer"],0,
 "Contamination of the tip can cause eye infections.",
 ["","Contamination risk.","Tap water contaminates the tip.","Most are stored at room temperature or refrigerated."],"dailymed");
Q("m18-013","1.8",3,"recall","Which storage condition is described as \"cool\" by USP?",
 ["8–15 °C (46–59 °F)","2–8 °C","20–25 °C","Below −10 °C"],0,
 "A \"cool\" place is 8–15 °C. A refrigerator also meets \"store in a cool place\" unless stated otherwise.",
 ["","That's refrigerated.","That's room temperature.","That's frozen."],"usp");
Q("m18-014","1.8",3,"recall","Restricted-access storage in a pharmacy is required for:",
 ["Controlled substances and other high-risk items per federal and state rules","All OTC vitamins","Greeting cards","Shampoo"],0,
 "The outline highlights \"restricted access\" as a storage concept — controlled substances, some hazardous drugs and investigational drugs.",
 ["","Not restricted.","Not restricted.","Not restricted."],"cfr1301");
})();
