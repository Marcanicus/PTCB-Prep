/* Domain 3 · Patient Safety & QA — scenario set (3.1–3.6). Original items. */
(function () {
var Q = window.Q;

/* 3.1 */
Q("s31-101","3.1",3,"scenario","A refill request reads \"hydroxyzine 25 mg — for blood pressure.\" The profile shows hydralazine 25 mg TID. What should the technician do?",
 ["Flag it for the pharmacist: the drug name and the indication don't match","Fill hydroxyzine as written","Fill hydralazine without telling anyone","Cancel the refill"],0,
 "Hydroxyzine is an antihistamine; hydralazine treats blood pressure. The stated indication exposes a likely LASA error. The pharmacist clarifies with the prescriber.",
 ["","Fills the wrong drug for the indication.","Technicians can't change the drug on their own.","Not appropriate."],"ismpLasa");
Q("s31-102","3.1",2,"scenario","While restocking, a technician sees clonazepam 0.5 mg stored right next to clonidine 0.1 mg. Best action?",
 ["Separate them and use a shelf alert per pharmacy policy","Leave them — alphabetical is required","Combine them in one bin","Remove the labels"],0,
 "Separating LASA products and adding shelf alerts are standard ISMP strategies.",
 ["","Alphabetical storage can be overridden for safety.","Dangerous.","Dangerous."],"ismpLasa");
Q("s31-103","3.1",3,"scenario","An insulin order is entered as \"Humalog 10 units\" but the pen pulled is NovoLog. The barcode scan fails. What does this show?",
 ["Barcode scanning caught a LASA selection error before dispensing (a near miss)","The scanner is broken","NovoLog and Humalog are the same","Override the scan and dispense"],0,
 "Lispro and aspart are different products. The failed scan is a near miss to document.",
 ["","The scanner worked.","Different drugs.","Never override a mismatch without pharmacist review."],"ismpHigh");
Q("s31-104","3.1",2,"application","Which medication on a profile would MOST likely trigger a high-alert double-check?",
 ["Methotrexate 2.5 mg tablets","Cetirizine 10 mg","Famotidine 20 mg","Docusate 100 mg"],0,
 "Oral methotrexate for non-cancer use is on ISMP's high-alert list (weekly-dosing errors).",
 ["","Low risk.","Low risk.","Low risk."],"ismpHigh");
Q("s31-105","3.1",3,"scenario","A prescription is written for \"Zyrtec 10 mg\" and data entry selects Zyprexa 10 mg. Who is MOST at risk?",
 ["An allergy patient receiving an antipsychotic","A schizophrenia patient receiving an antihistamine","Nobody — same drug","Only the pharmacy's finances"],0,
 "Zyprexa is olanzapine. Giving it to an allergy patient causes sedation, metabolic effects and more.",
 ["","That's the reverse case.","Different drugs.","Patient harm is the issue."],"ismpLasa");
Q("s31-106","3.1",2,"recall","Which Top-240 pair is on ISMP's confused-name list because of brand similarity?",
 ["Paxil / Plavix","Prozac / Zoloft","Norco / Percocet","Advil / Aleve"],0,
 "Paxil (paroxetine) and Plavix (clopidogrel) look alike when written.",
 ["","Different names.","Different names.","Different names."],"ismpLasa");

/* 3.2 */
Q("s32-101","3.2",3,"scenario","A handwritten order reads \"Coumadin 1.0 mg daily.\" How could this cause harm, and what's the safe form?",
 ["The trailing zero could be read as 10 mg; write \"1 mg\"","It could be read as 0.1 mg; write \".1 mg\"","No risk; leave it","Write \"1.00 mg\" for precision"],0,
 "Trailing zeros are on The Joint Commission's Do Not Use list. A 10-fold warfarin overdose is life-threatening.",
 ["","Misidentifies the risk.","There is a risk.","More trailing zeros = more risk."],"tjc");
Q("s32-102","3.2",3,"scenario","A phone order: \"Give fifteen mg of prednisone.\" What should the technician or pharmacist do?",
 ["Read it back and spell the number (\"one-five milligrams\") to avoid 15/50 confusion","Write it down silently","Ask for it in Latin","Round to 20 mg"],0,
 "Read-back of verbal orders and saying each digit prevents sound-alike number errors. Only pharmacists take new verbal Rxs in most states.",
 ["","Skips verification.","Not helpful.","Never alter a dose."],"tjc");
Q("s32-103","3.2",2,"scenario","At pick-up, a patient says \"Yes\" when asked \"Are you Maria Garcia?\" Why is this risky?",
 ["Leading yes/no questions don't confirm identity; ask the patient to state name and DOB","It isn't risky","Garcia is a common name, so always skip it","Only ID cards count"],0,
 "Patients may mishear or agree by mistake. Use two identifiers stated by the patient.",
 ["","It is risky.","Not the point.","Two stated identifiers are the standard."],"tjc");
Q("s32-104","3.2",3,"application","Which change would MOST reliably prevent oral liquids from being given IV in a hospital?",
 ["Stocking only oral syringes that can't connect to IV tubing","Telling nurses to be careful","Adding a poster","Using red labels only"],0,
 "A forcing function (physically incompatible connectors) is the strongest strategy.",
 ["","Education is the weakest tier.","Weak.","Helpful but weaker."],"ismpHigh");
Q("s32-105","3.2",2,"scenario","A label is printed with \"Take 1/2 tab q.d.\" What should change?",
 ["Write \"Take one-half tablet daily\" — QD is on the Do Not Use list","Nothing","Use \"QOD\" instead","Use \"ss tab qd\""],0,
 "Patient labels should be in plain language without error-prone abbreviations.",
 ["","QD is banned.","QOD is also banned.","Both are error-prone."],"tjc");
Q("s32-106","3.2",3,"application","Why should insulin orders show the dose in \"units\" and the delivery device?",
 ["Units prevent U-for-zero misreads; naming the device (vial, pen, U-100/U-500) prevents concentration errors","For billing only","To use fewer words","It's optional style"],0,
 "Concentrated insulins (U-200, U-300, U-500) have caused overdoses when confused with U-100.",
 ["","Safety, not billing.","Not the reason.","It's a safety practice."],"ismpHigh");
Q("s32-107","3.2",2,"recall","Which is a recommended way to write a dose of half a milligram?",
 ["0.5 mg","1/2 mg","½ mg","500 mcg mg"],0,
 "Use a leading zero with decimals. Fractions and symbols are error-prone.",
 ["","Fractions are error-prone.","Symbols can be misread.","Mixed units."],"ismpAbbr");
Q("s32-108","3.2",3,"scenario","A technician notices that a newly delivered generic for metoprolol succinate looks nearly identical to the store's metoprolol tartrate. The BEST system-level fix is:",
 ["Store them apart, add shelf alerts, and require a barcode scan at fill","Memorize the difference","Rely on the pharmacist","Move both to the top shelf together"],0,
 "Combining separation, alerts and barcode verification layers several defenses.",
 ["","Memory is unreliable.","Errors should be stopped earlier.","Keeps them together."],"ismpLasa");

/* 3.3 */
Q("s33-101","3.3",3,"scenario","An elderly patient asks the technician whether she can take Benadryl at night for sleep. Best response?",
 ["\"Let me get the pharmacist — they can review that with your other medicines.\"","\"Sure, it's OTC.\"","\"Take two to be safe.\"","\"Use your husband's sleeping pills instead.\""],0,
 "OTC recommendations are pharmacist duties. Sedating antihistamines are risky in older adults.",
 ["","Outside technician scope.","Clinical advice.","Dangerous and illegal."],"ptcb");
Q("s33-102","3.3",3,"scenario","A patient picks up atorvastatin and mentions severe muscle pain and dark urine. The technician should:",
 ["Get the pharmacist now — possible rhabdomyolysis","Tell him to drink water","Sell him ibuprofen","Ring him up"],0,
 "Possible statin myopathy with dark urine is urgent.",
 ["","Clinical advice.","Clinical advice.","Misses a safety issue."],"dailymed");
Q("s33-103","3.3",2,"scenario","A mother asks whether to give her 1-year-old honey-based cough syrup. The technician should:",
 ["Refer her to the pharmacist","Recommend a brand","Say any cough syrup is fine","Recommend promethazine"],0,
 "This is an OTC recommendation and a pediatric safety question. (Honey isn't for infants under 1, and many OTC cough products aren't for young children.)",
 ["","Clinical.","Unsafe.","Promethazine is contraindicated under 2 years."],"ptcb");
Q("s33-104","3.3",3,"scenario","Refill history: levothyroxine 30-day supply filled on 1/1, 3/15 and 6/1. What does this suggest, and who handles it?",
 ["Non-adherence; pharmacist counsels","Perfect adherence; nobody","Overuse; call police","Insurance error; technician fixes"],0,
 "Gaps of 2+ months between 30-day fills suggest missed doses.",
 ["","Large gaps.","Not overuse.","Clinical follow-up is needed."],"ptcb");
Q("s33-105","3.3",3,"scenario","The DUR screen shows a SEVERE interaction between a new clarithromycin Rx and the patient's simvastatin. The pharmacist is at lunch. The technician should:",
 ["Hold the prescription and leave it for pharmacist review; do not override","Override it to keep the line moving","Fill only half","Remove simvastatin from the profile"],0,
 "Interaction overrides are pharmacist decisions. Simvastatin + clarithromycin is contraindicated.",
 ["","Never.","Still unsafe.","Never alter the profile to dodge an alert."],"dailymed");
Q("s33-106","3.3",3,"scenario","After a flu shot, a patient in the waiting area says she feels faint and her lips are tingling. What happens first?",
 ["Alert the pharmacist (immunizer) immediately — possible anaphylaxis","Offer a glass of water and wait","Ask her to leave","Report to VAERS first"],0,
 "Emergency response comes first (the pharmacist may give epinephrine and call 911). Reporting comes later.",
 ["","Delays treatment.","Dangerous.","Report after the emergency is handled."],"cdcAdmin");
Q("s33-107","3.3",2,"application","A prescriber's office calls to switch a patient from Crestor to the formulary drug atorvastatin. This is:",
 ["Therapeutic substitution (needs prescriber authorization)","Generic substitution","A transfer","Prior authorization"],0,
 "Different drugs in the same class.",
 ["","Generic substitution = same drug.","Not a transfer.","Not prior authorization."],"orange");
Q("s33-108","3.3",3,"calc","A 22-lb toddler has an Rx for acetaminophen 160 mg/5 mL, 10 mL q6h. A usual dose is about 10–15 mg/kg per dose. Why should the technician flag it?",
 ["10 mL = 320 mg ≈ 32 mg/kg — about twice the usual maximum per dose","The dose is too low","Acetaminophen isn't used in children","The route is missing"],0,
 "22 lb ÷ 2.2 = 10 kg. 10 mL × 32 mg/mL = 320 mg ÷ 10 kg = 32 mg/kg.",
 ["","It's too high.","Commonly used.","Not the main issue."],"calc");

/* 3.4 */
Q("s34-101","3.4",3,"scenario","A technician fills a prescription with the wrong strength. The pharmacist catches it at final verification. What should happen?",
 ["Correct it and document it as a near miss in the CQI system","Fix it quietly — no harm was done","Fire the technician","Report it to DEA"],0,
 "Near misses are reported to find system causes. Just culture is non-punitive for human error.",
 ["","Loses the learning.","Not just culture.","Not a DEA matter."],"ptcb");
Q("s34-102","3.4",2,"scenario","A patient reports severe hives after starting a new generic antibiotic. Where should a serious reaction be reported?",
 ["FDA MedWatch","VAERS","DEA","ISMP only"],0,
 "MedWatch handles adverse drug events. (ISMP MERP is for medication errors.)",
 ["","Vaccines only.","Not related.","MERP is for errors, not reactions."],"medwatch");
Q("s34-103","3.4",3,"scenario","A child developed a high fever and seizure the day after an MMR vaccine at the pharmacy. Report to:",
 ["VAERS","MedWatch","DEA Form 106","No report needed"],0,
 "Vaccine adverse events go to VAERS.",
 ["","Use VAERS for vaccines.","Not related.","It should be reported."],"vaers");
Q("s34-104","3.4",3,"application","After a patient was harmed by a dispensing error, the team maps each step and asks \"why\" repeatedly to find system gaps. This is:",
 ["Root cause analysis","FMEA","Inventory","A recall"],0,
 "RCA is retrospective and system-focused.",
 ["","FMEA is prospective.","Not related.","Not related."],"ptcb");
Q("s34-105","3.4",3,"application","Before launching a new automated dispensing machine, the pharmacy lists everything that could go wrong and scores each risk. This is:",
 ["FMEA (failure mode and effects analysis)","RCA","CQI audit after an error","MedWatch"],0,
 "FMEA is proactive.",
 ["","RCA is after the fact.","Close, but FMEA is the named proactive tool.","Not related."],"ptcb");
Q("s34-106","3.4",2,"scenario","A technician notices tablets in a new stock bottle are chipped and discolored. What is this, and what's the response?",
 ["A product integrity issue — quarantine and report to the manufacturer/MedWatch per policy","Normal variation — dispense","A DEA loss — file Form 106","A billing issue"],0,
 "Product quality problems are reportable.",
 ["","Don't dispense defective product.","Not a loss.","Not billing."],"medwatch");

/* 3.5 */
Q("s35-101","3.5",3,"scenario","Rx: \"Keflex 500 mg 1 cap PO QID x 7 days.\" The label reads \"Take 1 capsule by mouth four times daily for 7 days\" and #14 are dispensed. Error?",
 ["Wrong quantity — 28 are needed","Wrong drug","Wrong directions","No error"],0,
 "1 × 4 × 7 = 28.",
 ["","The drug is correct.","The directions are correct.","The quantity is half."],"calc");
Q("s35-102","3.5",3,"scenario","An Rx for \"Ciloxan ophthalmic drops OU\" is filled with ciprofloxacin otic drops. Error type and risk?",
 ["Wrong dosage form/route — otic products aren't sterile-for-eye and can injure the eye","Wrong patient","Wrong quantity","No error — same drug"],0,
 "Same active ingredient doesn't make the products interchangeable.",
 ["","Patient was correct.","Quantity wasn't the issue.","It is an error."],"ptcb");
Q("s35-103","3.5",3,"scenario","A prescriber orders \"methotrexate 2.5 mg, take 4 tablets once weekly.\" The label says \"Take 4 tablets daily.\" This is:",
 ["A wrong-frequency/dose error with potentially fatal results","A correct label","A wrong-route error","A wrong-patient error"],0,
 "Daily methotrexate dosing has caused deaths. Pharmacist verification and the patient counseling should catch this.",
 ["","Incorrect.","Route is correct.","Patient is correct."],"ismpHigh");
Q("s35-104","3.5",2,"application","A prescription for Mr. James Lee is placed in a bag labeled for Ms. Jamie Lee. Even if the drug is correct for him, this is a:",
 ["Wrong-patient risk — bag/label mismatch","Wrong-dose error","Wrong-route error","Correct practice"],0,
 "Label, bag and receipt must match the patient.",
 ["","Not dose.","Not route.","Unsafe."],"tjc");
Q("s35-105","3.5",3,"scenario","Rx: amoxicillin 400 mg/5 mL, 5 mL BID x 10 days. The technician reconstitutes amoxicillin 250 mg/5 mL. What error type?",
 ["Wrong strength/dose (the child would get 250 mg instead of 400 mg per dose)","Wrong quantity only","Wrong route","No error"],0,
 "Selecting the wrong concentration changes the dose delivered.",
 ["","The strength is the problem.","Oral is correct.","It's an error."],"calc");
Q("s35-106","3.5",2,"application","A patient receives prednisone 20 mg tablets when 2 mg was prescribed. This is a:",
 ["10-fold wrong-strength error","Wrong patient","Wrong route","Omission"],0,
 "A classic decimal or strength selection error.",
 ["","Not a patient error.","Not a route error.","Not an omission."],"tjc");

/* 3.6 */
Q("s36-101","3.6",2,"scenario","A technician just counted sulfamethoxazole/trimethoprim. The next prescription is for a patient with a sulfa allergy. What should happen first?",
 ["Clean the counting tray and spatula with 70% isopropyl alcohol","Use the tray as is","Wipe with a dry tissue","Rinse with tap water only"],0,
 "Residual powder could cause a reaction in an allergic patient.",
 ["","Contamination risk.","Doesn't remove residue reliably.","Alcohol is the standard."],"usp");
Q("s36-102","3.6",3,"scenario","A technician with visibly dirty hands after unpacking boxes needs to fill prescriptions. Best hand hygiene?",
 ["Wash with soap and water for at least 20 seconds","Use alcohol rub only","Put gloves on over dirty hands","Wipe on a towel"],0,
 "Alcohol rubs don't work well on visibly soiled hands.",
 ["","Not effective on soil.","Gloves don't replace hand hygiene.","Insufficient."],"cdcHands");
Q("s36-103","3.6",3,"scenario","During compounding in the ISO 5 hood, a technician touches their face mask with a gloved hand. What should they do?",
 ["Re-sanitize the gloves with sterile 70% IPA (or replace them) before continuing","Continue","Wipe the gloves on the gown","Blow on the gloves"],0,
 "Touching non-sterile surfaces contaminates gloves.",
 ["","Contaminates the preparation.","Spreads contamination.","Never."],"usp");
Q("s36-104","3.6",2,"application","In what order should a technician don garb for sterile compounding?",
 ["Shoe covers → hair cover → mask → wash hands → gown → sterile gloves","Gloves → gown → mask → shoe covers","Gown → wash hands → shoe covers → gloves","Mask → gloves → gown → shoe covers"],0,
 "Dirtiest to cleanest; sterile gloves go on last.",
 ["","Wrong order.","Wrong order.","Wrong order."],"usp");
Q("s36-105","3.6",3,"recall","Under USP <797>, how long should hand hygiene (washing hands and forearms) last before sterile compounding?",
 ["At least 30 seconds","At least 5 seconds","At least 20 minutes","No set time"],0,
 "USP <797> (2023) specifies at least 30 seconds, nails cleaned under running water, then drying with low-lint towels.",
 ["","Too short.","Excessive.","There is a minimum."],"usp");
Q("s36-106","3.6",2,"scenario","A patient coughs repeatedly onto the counter at the pickup window. After the patient leaves, the technician should:",
 ["Clean and disinfect the counter per pharmacy procedure and perform hand hygiene","Ignore it","Spray air freshener","Only wipe with a dry cloth"],0,
 "Cleaning shared surfaces reduces the spread of infection.",
 ["","Infection risk.","Doesn't disinfect.","Insufficient."],"cdcHands");
})();
