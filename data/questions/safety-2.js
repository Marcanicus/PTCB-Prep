/* Domain 3 · Patient Safety & QA — 3.4 event reporting, 3.5 Rx error types, 3.6 infection prevention. Original items. */
(function () {
var Q = window.Q;

/* ---------- 3.4 Event reporting ---------- */
Q("s34-001","3.4",1,"recall","Serious adverse drug reactions and product quality problems are voluntarily reported to FDA through:",
 ["MedWatch","VAERS","DEA Form 106","CSOS"],0,
 "MedWatch (FDA Form 3500 for voluntary reports by health professionals; 3500B for consumers).",
 ["","Vaccines only.","Controlled-substance theft or loss.","Controlled-substance ordering."],"medwatch");
Q("s34-002","3.4",1,"recall","Adverse events after a vaccine are reported to:",
 ["VAERS","MedWatch","DEA","CMS"],0,
 "VAERS is co-managed by CDC and FDA.",
 ["","Vaccines go to VAERS.","Not related.","Not related."],"vaers");
Q("s34-003","3.4",2,"recall","A \"near miss\" is:",
 ["An error caught before it reached the patient","An error that caused death","A delayed delivery","A drug shortage"],0,
 "Near misses should still be reported — they reveal system weaknesses.",
 ["","That's a sentinel event.","Not an error type.","Not an error type."],"ptcb");
Q("s34-004","3.4",2,"recall","Root cause analysis (RCA) is:",
 ["A retrospective investigation of WHY an error happened, focusing on systems and processes","Blaming the individual who made the error","A prospective prediction method","A billing audit"],0,
 "RCA looks backward at a specific event to find underlying causes.",
 ["","RCA is blame-free and system-focused.","That's FMEA (failure mode and effects analysis).","Not related."],"ptcb");
Q("s34-005","3.4",2,"recall","Continuous quality improvement (CQI) in a pharmacy means:",
 ["Ongoing monitoring of processes, analyzing errors and near misses, and making improvements","A one-time inspection","Punishing staff for every error","Annual inventory"],0,
 "Many states require pharmacies to run a CQI program.",
 ["","It is continuous.","CQI is non-punitive.","Not related."],"ptcb");
Q("s34-006","3.4",2,"recall","ISMP's National Medication Errors Reporting Program (MERP) is:",
 ["A voluntary, confidential program for reporting medication errors and near misses","Mandatory for all patients","Run by DEA","For vaccine reactions only"],0,
 "ISMP shares lessons learned nationally.",
 ["","Voluntary.","Not DEA.","That's VAERS."],"ismpHigh");
Q("s34-007","3.4",3,"recall","Failure Mode and Effects Analysis (FMEA) differs from RCA because it is:",
 ["Proactive — it identifies how a process could fail BEFORE an error happens","Retrospective","Only for vaccines","Done by the patient"],0,
 "FMEA assesses risk in new or existing processes.",
 ["","That's RCA.","Not related.","Not related."],"ptcb");
Q("s34-008","3.4",2,"recall","A sentinel event (Joint Commission term) is:",
 ["A patient safety event resulting in death, permanent harm, or severe temporary harm","Any typo on a label","A near miss","A drug recall"],0,
 "Sentinel events require an immediate investigation (RCA).",
 ["","Too minor.","Didn't reach the patient.","Not by definition."],"tjc");
Q("s34-009","3.4",2,"recall","Which is a \"product integrity\" issue that should be reported?",
 ["Tablets that are discolored or a vial with particles","A patient's insurance change","A late shipment","A price increase"],0,
 "Quality defects go to the manufacturer and FDA MedWatch.",
 ["","Not product quality.","Not product quality.","Not product quality."],"medwatch");
Q("s34-010","3.4",3,"recall","Under a \"just culture,\" how is an employee who made an honest error within a flawed system treated?",
 ["Consoled and the system fixed — not punished","Fired immediately","Fined","Ignored"],0,
 "Just culture separates human error (console), at-risk behavior (coach) and reckless behavior (discipline).",
 ["","Not just culture.","Not just culture.","Errors must be addressed."],"ptcb");
Q("s34-011","3.4",2,"recall","Who may submit a report to VAERS?",
 ["Anyone — healthcare providers, manufacturers, patients and caregivers","Only physicians","Only manufacturers","Only CDC staff"],0,
 "Healthcare providers are required to report certain events.",
 ["","Anyone can report.","Anyone can report.","Anyone can report."],"vaers");
Q("s34-012","3.4",2,"recall","When a dispensing error reaches the patient, the pharmacy should FIRST:",
 ["Ensure patient safety (pharmacist contacts the patient and prescriber), then document and report","Hide the error","Blame the patient","Wait to see if harm occurs"],0,
 "Patient safety comes first, then internal reporting, then CQI review.",
 ["","Unethical.","Unethical.","Unsafe."],"ptcb");

/* ---------- 3.5 Types of prescription errors ---------- */
Q("s35-001","3.5",2,"application","An Rx for metoprolol succinate ER 50 mg is filled with metoprolol tartrate 50 mg. What error type is this?",
 ["Wrong drug (wrong salt/formulation)","Wrong quantity","Wrong patient","Wrong route"],0,
 "Different salt and release forms make it a wrong-drug or wrong-formulation error.",
 ["","Quantity wasn't the issue.","Patient was correct.","Both are oral."],"ptcb");
Q("s35-002","3.5",2,"application","Sig: \"1 tab PO daily\" but the label reads \"Take 1 tablet by mouth twice daily.\" This is:",
 ["Wrong dose/frequency (labeling error)","Wrong drug","Wrong route","Wrong patient"],0,
 "Transcription errors in directions double the daily dose.",
 ["","Drug was correct.","Route was correct.","Patient was correct."],"ptcb");
Q("s35-003","3.5",2,"application","A bag is handed to John A. Smith, but it belongs to John B. Smith. Error type?",
 ["Wrong patient","Wrong dose","Wrong drug","Wrong route"],0,
 "Prevented by using two identifiers (name + DOB).",
 ["","Not a dose error.","The bag held the other patient's correct drug.","Not a route error."],"tjc");
Q("s35-004","3.5",3,"calc","Rx: amoxicillin 500 mg, 1 cap PO TID x 10 days. The technician dispenses #21. What error occurred?",
 ["Wrong quantity — should be #30","Wrong drug","Wrong strength","No error"],0,
 "1 × 3 × 10 = 30 capsules. #21 is a 7-day supply.",
 ["","Drug was correct.","Strength was correct.","Quantity is short."],"calc");
Q("s35-005","3.5",3,"application","An Rx for an ophthalmic solution is filled with the otic suspension of the same drug. Error type?",
 ["Wrong dosage form/route","Wrong patient","Wrong quantity","No error — they're interchangeable"],0,
 "Otic products are not sterile for eye use and may irritate or damage the eye.",
 ["","Not a patient error.","Not a quantity error.","Never use otic products in the eye."],"ptcb");
Q("s35-006","3.5",2,"application","A prescriber writes \"Lamictal 25 mg\" and the pharmacy fills Lamisil 250 mg. This is an example of:",
 ["Wrong drug from a LASA name","Wrong route","Wrong patient","Wrong quantity only"],0,
 "Lamictal (lamotrigine) and Lamisil (terbinafine) are on ISMP's confused-names list.",
 ["","Not a route error.","Not a patient error.","The drug itself is wrong."],"ismpLasa");
Q("s35-007","3.5",3,"application","Rx: \"warfarin 5 mg daily.\" The pharmacy dispenses warfarin 5 mg tablets labeled \"take 1 tablet weekly.\" Which error type?",
 ["Wrong dose/frequency","Wrong drug","Wrong patient","Wrong route"],0,
 "Weekly vs daily confusion is especially dangerous (and the reverse with methotrexate).",
 ["","Drug was correct.","Patient was correct.","Route was correct."],"ptcb");
Q("s35-008","3.5",2,"recall","An \"omission\" error is:",
 ["A prescribed dose or medication that was not given or dispensed","Giving an extra dose","Wrong drug","Wrong time"],0,
 "For example, leaving one of three prescriptions out of the bag.",
 ["","That's an extra-dose error.","Different category.","Different category."],"ptcb");
Q("s35-009","3.5",3,"calc","A child's Rx for ibuprofen 100 mg/5 mL reads \"give 7.5 mL q6h prn.\" The label says \"give 75 mL.\" This is a:",
 ["10-fold dosing error from a decimal mistake","Correct label","Wrong drug","Wrong route"],0,
 "Decimal errors cause 10-fold overdoses. 75 mL = 1,500 mg, a dangerous dose for a child.",
 ["","It's wrong.","Drug was correct.","Route was correct."],"tjc");
Q("s35-010","3.5",2,"application","A prescription for prednisone is filled with prednisolone. What type of error?",
 ["Wrong drug (Tall Man pair predniSONE/prednisoLONE)","Wrong route","Wrong patient","No error"],0,
 "Different drugs. Strengths and formulations differ.",
 ["","Not a route error.","Not a patient error.","It is an error."],"tallman");
Q("s35-011","3.5",3,"application","An insulin order says \"10U\" and the label reads \"100 units.\" What likely happened?",
 ["The \"U\" was misread as a zero — a reason \"U\" is on the Do Not Use list","Correct conversion","Wrong route","Wrong patient"],0,
 "Always write \"units.\"",
 ["","10 units ≠ 100 units.","Not a route error.","Not a patient error."],"tjc");

/* ---------- 3.6 Infection prevention & cleaning ---------- */
Q("s36-001","3.6",1,"recall","CDC recommends washing hands with soap and water for at least:",
 ["20 seconds","5 seconds","1 minute","2 minutes"],0,
 "Scrubbing for at least 20 seconds. (Sterile compounding hand hygiene under USP <797> uses at least 30 seconds.)",
 ["","Too short.","Longer than the minimum.","Longer than the minimum."],"cdcHands");
Q("s36-002","3.6",2,"recall","When is soap and water preferred over alcohol-based hand rub?",
 ["When hands are visibly soiled, or after caring for patients with C. difficile or norovirus","Never","Always","Only at the end of the day"],0,
 "Alcohol doesn't kill C. diff spores well, and it doesn't remove visible dirt.",
 ["","There are clear situations.","Alcohol rub is preferred for routine use.","Not correct."],"cdcHands");
Q("s36-003","3.6",2,"recall","Counting trays and spatulas should be cleaned:",
 ["Regularly, and especially after counting sulfa drugs, penicillins or hazardous drugs, using 70% isopropyl alcohol","Once a year","Never","Only with water"],0,
 "Residue can cause allergic reactions or cross-contamination.",
 ["","Too infrequent.","Unsafe.","Alcohol disinfects better."],"usp");
Q("s36-004","3.6",3,"recall","Effective alcohol-based hand rubs contain:",
 ["60–95% alcohol","10–20% alcohol","100% alcohol","Any alcohol amount"],0,
 "CDC recommends at least 60% alcohol.",
 ["","Too low.","Pure alcohol evaporates too fast and is less effective.","Concentration matters."],"cdcHands");
Q("s36-005","3.6",3,"recall","Under USP <797>, which is the correct garbing order before entering the cleanroom (buffer room)?",
 ["Shoe covers, head/facial hair covers, face mask → hand hygiene → gown → (in the buffer room) sterile gloves","Gloves → gown → mask → shoe covers","Gown → gloves → hand wash → mask","Mask → gloves → shoe covers → hand wash"],0,
 "Garb from \"dirtiest\" to \"cleanest.\" Sterile gloves go on last.",
 ["","Gloves first contaminates everything.","Hand hygiene comes before the gown and gloves.","Out of order."],"usp");
Q("s36-006","3.6",2,"recall","Which PPE is required when compounding hazardous drugs under USP <800>?",
 ["Two pairs of chemotherapy gloves, a hazardous-drug gown, plus head, hair and shoe covers","A single pair of latex gloves","No PPE","A cloth apron"],0,
 "Gowns must be impermeable and close in the back.",
 ["","Insufficient.","Unsafe.","Not protective."],"usp");
Q("s36-007","3.6",2,"recall","Which is used to disinfect gloved hands and critical surfaces during sterile compounding?",
 ["Sterile 70% isopropyl alcohol","Tap water","Bleach on gloves","Hand lotion"],0,
 "Sterile 70% IPA is applied to gloves and to critical sites (vial tops) before use.",
 ["","Not sterile or disinfecting.","Too harsh for gloves.","Not a disinfectant."],"usp");
Q("s36-008","3.6",3,"recall","Under USP <797>, primary engineering control (PEC) work surfaces are cleaned and disinfected:",
 ["At the beginning and end of each shift, after spills, and when contaminated — with sterile 70% IPA on direct work surfaces between batches","Once a month","Only when visibly dirty","Never — they're self-cleaning"],0,
 "Sterile compounding areas follow strict cleaning frequencies.",
 ["","Too infrequent.","Not sufficient.","Not correct."],"usp");
Q("s36-009","3.6",2,"recall","Which sequence is correct for cleaning in sterile compounding?",
 ["Clean (remove residue), then disinfect, and apply sterile IPA where required","Disinfect, then clean","Only rinse with water","Use a dry cloth only"],0,
 "Disinfectants don't work well on dirty surfaces.",
 ["","Out of order.","Insufficient.","Insufficient."],"usp");
Q("s36-010","3.6",2,"recall","Which statement about countertops in a community pharmacy is correct?",
 ["They should be cleaned and disinfected regularly per the pharmacy's SOP","They never need cleaning","Clean only after inspections","Clean only with paper towels"],0,
 "The outline lists cleaning counting trays, countertops and equipment.",
 ["","Unsafe.","Not sufficient.","No disinfectant."],"ptcb");
Q("s36-011","3.6",3,"recall","Which practice is proper when using a laminar airflow workbench (horizontal)?",
 ["Work at least 6 inches inside the hood and don't block first air","Work at the front edge","Place items behind the critical site","Talk and cough toward the hood"],0,
 "First air is the HEPA-filtered air reaching the critical site — never block it.",
 ["","Outside the clean zone.","Blocks first air.","Contaminates."],"usp");
Q("s36-012","3.6",2,"recall","Which is the BEST way to prevent spreading illness among pharmacy staff?",
 ["Hand hygiene, staying home when sick, and cleaning shared surfaces","Sharing pens with patients","Skipping gloves","Avoiding all hand washing"],0,
 "Basic infection control.",
 ["","Spreads germs.","Gloves matter in some tasks.","Unsafe."],"cdcHands");
})();
