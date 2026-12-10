/* Domain 3 · Patient Safety & QA — 3.1 high-alert/LASA, 3.2 error prevention, 3.3 pharmacist intervention. Original items. */
(function () {
var Q = window.Q;

/* ---------- 3.1 High-alert & look-alike/sound-alike ---------- */
Q("s31-001","3.1",1,"recall","\"High-alert\" medications are those that:",
 ["Carry a heightened risk of significant patient harm when used in error","Are the most expensive","Are always controlled","Must be refrigerated"],0,
 "ISMP defines high-alert drugs by the consequences of errors, not by how often errors occur.",
 ["","Not the definition.","Many aren't controlled (e.g., insulin).","Not related."],"ismpHigh");
Q("s31-002","3.1",2,"recall","Which group appears on ISMP's high-alert medication lists?",
 ["Insulin, opioids, anticoagulants, oral methotrexate (non-oncology)","Antihistamines, PPIs, statins","Vitamins and minerals","Topical antifungals"],0,
 "Errors with these drugs can cause severe harm or death.",
 ["","Not on the list.","Not on the list.","Not on the list."],"ismpHigh");
Q("s31-003","3.1",2,"recall","Using Tall Man lettering, the correct way to show this look-alike pair is:",
 ["hydrOXYzine / hydrALAZINE","HYDROXYZINE / HYDRALAZINE","hydroxyZINE / hydralaZINE","Hydroxyzine / Hydralazine"],0,
 "Tall Man lettering capitalizes the letters that DIFFER, drawing the eye to the difference.",
 ["","All caps hides the difference.","Capitalizes the parts that are the same.","No emphasis."],"tallman");
Q("s31-004","3.1",2,"recall","Which pair is a well-known look-alike/sound-alike (LASA) confusion?",
 ["Celebrex / Celexa","Lipitor / Lasix","Norvasc / Zocor","Coumadin / Synthroid"],0,
 "Celebrex (celecoxib), Celexa (citalopram) and Cerebyx (fosphenytoin) are on ISMP's confused-names list.",
 ["","Not a recognized LASA pair.","Not a recognized LASA pair.","Not a recognized LASA pair."],"ismpLasa");
Q("s31-005","3.1",2,"recall","Which Tall Man pair is correctly written?",
 ["traMADol / traZODone","TRAmadol / TRAzodone","tramaDOL / trazoDONE","Tramadol / TRAZODONE"],0,
 "ISMP pairs tramadol and trazodone with Tall Man letters.",
 ["","Capitalizes the shared letters.","Emphasizes the wrong portion.","Inconsistent."],"tallman");
Q("s31-006","3.1",3,"scenario","A technician pulls \"risperidone 1 mg\" for an Rx that reads \"ropinirole 1 mg.\" Why is this dangerous?",
 ["The patient would get an antipsychotic instead of a dopamine agonist for Parkinson's/RLS","They are the same drug","Only the color differs","There is no clinical difference"],0,
 "risperiDONE/rOPINIRole is an ISMP Tall Man pair with opposite effects on dopamine.",
 ["","Different drugs.","Different drugs entirely.","Major clinical difference."],"ismpLasa");
Q("s31-007","3.1",2,"recall","Which is a strategy to reduce LASA errors in the pharmacy?",
 ["Separating look-alike products on shelves and using shelf alerts","Storing them side by side alphabetically","Removing all labels","Using abbreviations"],0,
 "Also: Tall Man lettering, barcode scanning, and including the indication on the prescription.",
 ["","Increases risk.","Dangerous.","Increases risk."],"ismpLasa");
Q("s31-008","3.1",3,"recall","Which pair is easily confused because of similar brand names?",
 ["Zyprexa (olanzapine) / Zyrtec (cetirizine)","Lipitor / Crestor","Ambien / Lunesta","Toprol / Zestril"],0,
 "Zyprexa/Zyrtec is on ISMP's confused-names list. A dispensing mix-up could give an antipsychotic for allergies.",
 ["","Same class, but names aren't confused.","Not a listed pair.","Not a listed pair."],"ismpLasa");
Q("s31-009","3.1",2,"recall","Why is concentrated potassium chloride injection considered high-alert?",
 ["An IV push or wrong dilution can cause fatal cardiac arrest","It's a controlled substance","It's expensive","It must be frozen"],0,
 "Concentrated KCl must never be given IV push.",
 ["","Not controlled.","Not the reason.","Not related."],"ismpHigh");
Q("s31-010","3.1",2,"recall","Which pair can be confused and both are on the Top-240 list?",
 ["clonazePAM / cloNIDine","atorvastatin / metformin","amlodipine / omeprazole","sertraline / losartan"],0,
 "ISMP pairs clonazepam (benzodiazepine) and clonidine (alpha-2 agonist) with Tall Man letters.",
 ["","Not confused.","Not confused.","Not confused."],"tallman");
Q("s31-011","3.1",3,"recall","Humalog and NovoLog are a notable LASA risk because:",
 ["Both are rapid-acting insulins with similar names, packaging and strengths","One is oral and one is injected","One is a controlled substance","They have different units"],0,
 "Insulins are high-alert. Mix-ups between products (or with Humulin/Novolin) are common.",
 ["","Both are injectable.","Neither is controlled.","Both are U-100."],"ismpLasa");
Q("s31-012","3.1",2,"recall","Lantus and Latuda are confused because of similar names. What are they?",
 ["Insulin glargine / lurasidone (antipsychotic)","Two insulins","Two antipsychotics","An antibiotic / an antiviral"],0,
 "ISMP lists Lantus/Latuda as a confused pair.",
 ["","Different classes.","Different classes.","Not correct."],"ismpLasa");
Q("s31-013","3.1",2,"recall","Which is NOT typically considered a high-alert drug in community pharmacy?",
 ["Cetirizine","Warfarin","Insulin glargine","Fentanyl patch"],0,
 "Cetirizine is a low-risk antihistamine.",
 ["","Anticoagulant — high-alert.","Insulin — high-alert.","Opioid — high-alert."],"ismpHigh");
Q("s31-014","3.1",3,"recall","Which pair are both on the Top-240 list and look/sound alike?",
 ["Adderall / Inderal","Xanax / Zantac","Paxil / Taxol","Flomax / Volmax"],0,
 "Adderall (amphetamine) and Inderal (propranolol) are on ISMP's confused-names list.",
 ["","Zantac isn't on the list (withdrawn from the market).","Taxol isn't on the list.","Volmax isn't on the list."],"ismpLasa");
Q("s31-015","3.1",3,"recall","Which pair could be confused and would give a patient the wrong diabetes drug?",
 ["glipiZIDE / glyBURIDE","metFORMIN / metroNIDAZOLE","Lantus / Lasix","Januvia / Jardiance"],0,
 "glipiZIDE/glyBURIDE is a Tall Man pair (both sulfonylureas with different doses). metFORMIN/metroNIDAZOLE is a LASA pair too, but metronidazole isn't a diabetes drug.",
 ["","Metronidazole is an antimicrobial — wrong drug, but not a diabetes drug.","Lasix is a diuretic.","Both are diabetes drugs but not a recognized Tall Man pair."],"tallman");
Q("s31-016","3.1",2,"recall","Which is a recommended safeguard for dispensing high-alert drugs?",
 ["Independent double-checks and barcode verification","Skipping verification to save time","Removing auxiliary labels","Allowing any staff to override alerts"],0,
 "Independent double-checks catch errors before they reach patients.",
 ["","Unsafe.","Unsafe.","Unsafe."],"ismpHigh");

/* ---------- 3.2 Error prevention strategies ---------- */
Q("s32-001","3.2",1,"recall","Which dose is written correctly to prevent a 10-fold error?",
 ["0.5 mg",".5 mg","5.0 mg","0.50 mg"],0,
 "Always use a LEADING zero before a decimal (0.5). Never use a TRAILING zero (5.0 can be misread as 50).",
 ["","A missing leading zero can be misread as 5 mg.","A trailing zero can be misread as 50 mg.","The trailing zero is unnecessary and risky."],"tjc");
Q("s32-002","3.2",2,"recall","Which abbreviation is on The Joint Commission's official \"Do Not Use\" list?",
 ["U (for unit)","mg","mL","PO"],0,
 "TJC Do Not Use: U, IU, Q.D., Q.O.D., trailing zero, missing leading zero, MS, MSO4, MgSO4.",
 ["","Acceptable.","Acceptable.","Acceptable (though ISMP prefers \"by mouth\" or \"orally\")."],"tjc");
Q("s32-003","3.2",2,"recall","Why is \"QD\" on the Do Not Use list?",
 ["It can be mistaken for QID (four times daily)","It means every other day","It's a brand name","It's a Latin route"],0,
 "Write \"daily\" instead.",
 ["","That's QOD (also banned).","Not correct.","Not correct."],"tjc");
Q("s32-004","3.2",2,"recall","\"MS\" or \"MSO4\" should not be used because it can mean:",
 ["Morphine sulfate or magnesium sulfate","Milligram per second","Multiple sclerosis medication","Mouth spray"],0,
 "Write the full drug name.",
 ["","Not correct.","Not the error concern.","Not correct."],"tjc");
Q("s32-005","3.2",2,"recall","Which best confirms you have the correct patient at pick-up?",
 ["Two identifiers, such as full name AND date of birth","First name only","Asking \"Are you John?\"","Matching the car they drive"],0,
 "Use two identifiers, and have the patient state them rather than asking a yes/no question.",
 ["","Not enough.","Leading question; people may answer yes by mistake.","Not an identifier."],"tjc");
Q("s32-006","3.2",2,"recall","Scanning the stock bottle barcode during filling helps prevent:",
 ["Selecting the wrong drug or strength","Insurance rejections","Late deliveries","Price errors"],0,
 "Barcode verification matches the NDC to the prescription.",
 ["","Not the main purpose.","Not related.","Not the main purpose."],"ismpHigh");
Q("s32-007","3.2",3,"recall","ISMP recommends writing \"units\" instead of \"U\" because \"U\" can be misread as:",
 ["0 (zero), 4, or \"cc\"","mL","mcg","mg"],0,
 "\"10U\" has been read as 100, leading to insulin overdoses.",
 ["","Not the concern.","Not the concern.","Not the concern."],"ismpAbbr");
Q("s32-008","3.2",2,"recall","Why should the abbreviation \"µg\" be avoided?",
 ["It can be mistaken for mg (1,000-fold error)","It means milliliter","It's a brand","It's illegal"],0,
 "Write \"mcg\" instead.",
 ["","Not correct.","Not correct.","Not illegal, but error-prone."],"ismpAbbr");
Q("s32-009","3.2",3,"recall","Including the INDICATION on the prescription label or order helps to:",
 ["Catch LASA errors and wrong-drug selection","Increase insurance payments","Speed up the printer","Replace counseling"],0,
 "For example, \"for blood pressure\" would flag hydroxyzine dispensed in place of hydralazine.",
 ["","Not related.","Not related.","Doesn't replace counseling."],"ismpLasa");
Q("s32-010","3.2",2,"recall","\"Separating inventory\" as an error-prevention strategy means:",
 ["Storing look-alike products or different strengths apart from each other","Keeping all drugs in one bin","Mixing returns with new stock","Grouping by color"],0,
 "Physical separation reduces picking errors.",
 ["","Increases errors.","Unsafe.","Increases look-alike errors."],"ismpLasa");
Q("s32-011","3.2",3,"recall","ISMP recommends avoiding \"HS\" because it can mean:",
 ["Half-strength OR at bedtime","Hourly","Hypodermic syringe","Hospital supply"],0,
 "Write \"bedtime\" or \"half-strength\" instead.",
 ["","Not correct.","Not correct.","Not correct."],"ismpAbbr");
Q("s32-012","3.2",2,"recall","Which is a \"forcing function\" that prevents errors?",
 ["Oral syringes that cannot attach to IV tubing","A reminder poster","Asking the pharmacist","Highlighting the label"],0,
 "Forcing functions make the error physically impossible — the strongest type of error prevention.",
 ["","Weak (education).","Helpful, but not a forcing function.","Weak."],"ismpHigh");
Q("s32-013","3.2",2,"recall","\"D/C\" is error-prone because it can mean:",
 ["Discharge or discontinue","Daily or certain","Dextrose or calcium","Dose or concentration"],0,
 "Write out \"discharge\" or \"discontinue.\"",
 ["","Not correct.","Not correct.","Not correct."],"ismpAbbr");
Q("s32-014","3.2",3,"recall","Which of these is the STRONGEST error-reduction strategy?",
 ["Automation and forcing functions","Staff education","Policies and procedures","Double-checks alone"],0,
 "ISMP's hierarchy ranks forcing functions and constraints highest, then automation and standardization, then checklists and double-checks, and finally education and policy.",
 ["","Weakest tier.","Weak.","Moderate."],"ismpHigh");
Q("s32-015","3.2",2,"recall","Which practice helps prevent \"wrong patient\" errors when bagging completed prescriptions?",
 ["Matching the label, receipt and bag to the patient with two identifiers","Bagging several patients' prescriptions together","Bagging by last name only","Leaving prescriptions unbagged"],0,
 "Two identifiers at each step.",
 ["","Risk of mix-ups.","Insufficient (common last names).","Not safe."],"tjc");
Q("s32-016","3.2",3,"recall","Writing \"IU\" is discouraged because it can be mistaken for:",
 ["IV (intravenous) or 10","Insulin units","International unit only","Inhaled units"],0,
 "On TJC's Do Not Use list. Write \"units\" or \"international units.\"",
 ["","Not the error mode.","That is its meaning, but the abbreviation is still misread.","Not correct."],"tjc");

/* ---------- 3.3 Issues requiring pharmacist intervention ---------- */
Q("s33-001","3.3",1,"recall","A patient asks the technician which OTC cough medicine is best with her blood pressure pills. The technician should:",
 ["Refer the question to the pharmacist","Recommend pseudoephedrine","Recommend the cheapest one","Tell her any is fine"],0,
 "OTC recommendations require pharmacist judgment.",
 ["","Decongestants can raise BP — and it's a clinical decision.","Not appropriate.","Clinical advice is outside technician scope."],"ptcb");
Q("s33-002","3.3",2,"recall","A Drug Utilization Review (DUR) alert during data entry should be:",
 ["Brought to the pharmacist for review","Overridden by the technician","Ignored if the patient is in a hurry","Deleted"],0,
 "DUR alerts (interactions, duplications, allergies, dose ranges) require pharmacist evaluation.",
 ["","Outside technician scope.","Unsafe.","Not allowed."],"ptcb");
Q("s33-003","3.3",2,"scenario","A patient picking up lisinopril mentions her lips have been swelling since starting it. What should the technician do?",
 ["Get the pharmacist immediately — possible angioedema","Tell her it's normal","Suggest an antihistamine","Hand over the prescription"],0,
 "Angioedema from ACE inhibitors can be life-threatening.",
 ["","It's not normal.","Clinical advice is outside technician scope.","A safety concern must be addressed first."],"dailymed");
Q("s33-004","3.3",2,"recall","Which situation requires pharmacist intervention?",
 ["Patient asks whether they can take ibuprofen with warfarin","Patient asks for the store hours","Patient asks to pay with a credit card","Patient asks where the restroom is"],0,
 "Drug interaction questions need the pharmacist.",
 ["","Not clinical.","Not clinical.","Not clinical."],"ptcb");
Q("s33-005","3.3",2,"recall","A patient refilling a 30-day supply of a maintenance drug every 60 days suggests:",
 ["Possible non-adherence — a pharmacist intervention","Perfect adherence","Early refilling","Insurance fraud"],0,
 "Adherence problems are an outline example for pharmacist intervention.",
 ["","Gaps suggest missed doses.","The opposite.","Not evidence of fraud."],"ptcb");
Q("s33-006","3.3",3,"scenario","A patient requests early refills of alprazolam several times from different prescribers. This pattern may indicate:",
 ["Possible misuse — the pharmacist should evaluate (PDMP check)","Good adherence","A billing glitch","Nothing concerning"],0,
 "Misuse is an outline example. Pharmacists use Prescription Drug Monitoring Programs.",
 ["","Not a sign of adherence.","Unlikely.","It's a red flag."],"ptcb");
Q("s33-007","3.3",2,"recall","After a patient receives a vaccine in the pharmacy, who handles questions about post-immunization reactions and care?",
 ["The pharmacist (immunizer)","The cashier","The technician without consulting anyone","The patient's employer"],0,
 "Post-immunization care is a pharmacist intervention item in the outline (technicians may immunize in some states but escalate clinical questions).",
 ["","Not appropriate.","Clinical issues go to the pharmacist.","Not appropriate."],"ptcb");
Q("s33-008","3.3",3,"recall","\"Therapeutic substitution\" means:",
 ["Replacing a drug with a DIFFERENT drug in the same class, with prescriber authorization","Dispensing a generic for a brand","Changing the bottle size","Changing the label color"],0,
 "Example: switching to a formulary statin. It requires pharmacist and prescriber involvement. Generic substitution is a different concept.",
 ["","That's generic substitution.","Not clinical.","Not clinical."],"ptcb");
Q("s33-009","3.3",2,"scenario","A patient's profile lists a sulfa allergy, and a new Rx arrives for Bactrim. The technician should:",
 ["Alert the pharmacist before processing","Fill it — allergies are often wrong","Remove the allergy from the profile","Ask the patient to sign a waiver"],0,
 "Allergy conflicts require pharmacist review.",
 ["","Unsafe assumption.","Never change allergy records on your own.","Not appropriate."],"ptcb");
Q("s33-010","3.3",3,"application","A child's amoxicillin Rx reads 875 mg PO BID, but the child weighs 12 kg. Why should the technician flag it?",
 ["The dose may exceed the usual pediatric mg/kg range — pharmacist must check","Amoxicillin is never used in children","The route is wrong","Nothing is wrong"],0,
 "875 mg × 2 = 1,750 mg/day ÷ 12 kg ≈ 146 mg/kg/day, well above typical high-dose regimens (~80–90 mg/kg/day).",
 ["","Commonly used in children.","Oral is correct.","The dose is concerning."],"calc");
Q("s33-011","3.3",2,"recall","Which is an adverse drug event (ADE)?",
 ["Injury resulting from use of a medication, including side effects and errors","A billing error","A late delivery","Running out of stock"],0,
 "ADEs include allergic reactions, side effects, overdoses and medication errors that cause harm.",
 ["","Not an ADE.","Not an ADE.","Not an ADE."],"ptcb");
Q("s33-012","3.3",2,"recall","Which question CAN a technician answer without pharmacist involvement?",
 ["\"Is my prescription ready?\"","\"Can I drink alcohol with this?\"","\"What should I take for my headache?\"","\"Is this side effect serious?\""],0,
 "Non-clinical questions are within technician scope.",
 ["","Clinical — pharmacist.","OTC recommendation — pharmacist.","Clinical — pharmacist."],"ptcb");
Q("s33-013","3.3",3,"scenario","An older adult on warfarin buys an OTC aspirin 325 mg bottle. The technician should:",
 ["Notify the pharmacist so they can counsel on bleeding risk","Ring it up silently","Refuse the sale","Suggest a larger bottle"],0,
 "Aspirin plus warfarin raises bleeding risk. Counseling is the pharmacist's role.",
 ["","Missed safety opportunity.","Technicians shouldn't refuse — refer.","Inappropriate."],"dailymed");
Q("s33-014","3.3",2,"recall","A patient says the new refill \"looks different\" than before. The technician should:",
 ["Have the pharmacist verify the product before the patient leaves","Tell the patient it's the same","Swap it for another bottle","Ignore it"],0,
 "It could be a manufacturer change or a dispensing error — verify.",
 ["","Don't assume.","Not without verifying.","Missed safety check."],"ptcb");
})();
