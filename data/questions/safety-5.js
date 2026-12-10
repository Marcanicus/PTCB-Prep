/* Domain 3 · Patient Safety & QA — application/scenario set B (3.4–3.6). Original items. */
(function () {
var Q = window.Q;

/* 3.4 Event reporting */
Q("s34-201","3.4",2,"recall","FDA MedWatch has two voluntary reporting forms. Which is designed for consumers?",
 ["Form 3500B","Form 3500","Form 3500A","Form 222"],0,
 "3500 is for health professionals, 3500A for mandatory (manufacturer) reports and 3500B is the consumer-friendly version.",
 ["","For health professionals.","Mandatory reporting by manufacturers and others.","DEA order form."],"medwatch");
Q("s34-202","3.4",2,"recall","For health professionals, reporting adverse events to MedWatch is generally:",
 ["Voluntary (manufacturers have mandatory reporting duties)","Mandatory within 24 hours","Required only for C-II drugs","Not allowed"],0,
 "Pharmacies are encouraged to report. Manufacturers must report what they receive.",
 ["","Not for most health professionals.","Not limited to CS.","It's encouraged."],"medwatch");
Q("s34-203","3.4",3,"recall","Which VAERS reports are REQUIRED of healthcare providers?",
 ["Events listed in the VAERS Table of Reportable Events, and events required by an EUA or ACIP-related program","All side effects, however minor","None; VAERS is always voluntary","Only deaths"],0,
 "Providers must report table events. Anyone may report any other event.",
 ["","Minor events are optional.","Some reports are required.","More than deaths."],"vaers");
Q("s34-204","3.4",2,"recall","CQI programs often use the PDSA cycle. What does it stand for?",
 ["Plan–Do–Study–Act","Prepare–Dispense–Store–Audit","Pharmacy–Doctor–Safety–Action","Prevent–Detect–Stop–Analyze"],0,
 "PDSA tests a change, measures it, and adopts or adjusts.",
 ["","Not the term.","Not the term.","Not the term."],"ismpHigh");
Q("s34-205","3.4",2,"application","A root cause analysis team keeps asking \"why?\" about each cause. What is this technique called?",
 ["The \"5 Whys\"","FMEA","PDSA","Teach-back"],0,
 "Asking why repeatedly moves past the surface error to system causes.",
 ["","Proactive analysis.","Improvement cycle.","Counseling technique."],"ismpHigh");
Q("s34-206","3.4",3,"recall","In the NCC MERP error index, an error that occurred but did NOT reach the patient is category:",
 ["B","A","C","E"],0,
 "A: circumstances that could cause error. B: error didn't reach patient. C: reached patient, no harm. E: temporary harm requiring intervention.",
 ["","A is circumstances only.","C reached the patient.","E involves harm."],"ismpHigh");
Q("s34-207","3.4",2,"application","A patient's glucose meter gives wildly wrong readings. Where should the problem be reported?",
 ["FDA MedWatch (devices are included)","VAERS","DEA","ISMP VERP"],0,
 "MedWatch covers drugs, biologics, devices and more.",
 ["","Vaccines only.","Not a DEA matter.","Vaccine errors."],"medwatch");
Q("s34-208","3.4",2,"application","A patient has heart palpitations after starting a weight-loss dietary supplement. Where can it be reported?",
 ["FDA MedWatch / Safety Reporting Portal","VAERS","DEA Form 106","The supplement store only"],0,
 "FDA accepts adverse event reports for dietary supplements.",
 ["","Vaccines only.","Theft/loss.","FDA should know."],"medwatch");
Q("s34-209","3.4",2,"application","A pharmacy gave a patient the wrong vaccine, without harm. Which program is designed for vaccine error reporting?",
 ["ISMP's Vaccine Errors Reporting Program (VERP)","DEA","MedWatch Form 3500A","Orange Book"],0,
 "VERP collects vaccine errors. VAERS is used if an adverse event occurs.",
 ["","Not DEA.","For mandatory reporters.","Not related."],"ismpHigh");
Q("s34-210","3.4",3,"recall","Patient Safety Organizations (PSOs) under the 2005 Patient Safety Act offer:",
 ["Legal privilege and confidentiality for safety reports, to encourage reporting","Fines for errors","DEA registration","Insurance coverage"],0,
 "Privilege protections reduce fear of liability when reporting.",
 ["","Not their role.","Not related.","Not related."],"ismpHigh");
Q("s34-211","3.4",2,"application","Under a just culture, how is a technician who took a known shortcut (at-risk behavior) usually handled?",
 ["Coached to understand the risk, while the system is reviewed","Fired immediately","Ignored","Fined"],0,
 "Just culture consoles human error, coaches at-risk behavior and disciplines reckless behavior.",
 ["","For reckless behavior.","Misses learning.","Not typical."],"ismpHigh");
Q("s34-212","3.4",2,"application","How should an incident report about a dispensing error be written?",
 ["Objectively: what happened, when and how, without blame","With opinions about who is careless","Only verbally","After a month"],0,
 "Factual reports help find system fixes.",
 ["","Blame discourages reporting.","Should be documented.","Should be prompt."],"ismpHigh");
Q("s34-213","3.4",2,"application","After a dispensing error reaches a patient, what is the recommended approach to the patient?",
 ["Honest, prompt disclosure by the pharmacist, with steps to make it right","Deny it","Say nothing unless asked","Blame the prescriber"],0,
 "Transparency is a standard part of quality and safety culture.",
 ["","Unethical.","Not recommended.","Not appropriate."],"ismpHigh");
Q("s34-214","3.4",2,"scenario","A patient develops Guillain-Barré syndrome a few weeks after a flu shot. Where is it reported?",
 ["VAERS","MedWatch only","DEA","ISMP MERP only"],0,
 "Adverse events after vaccines go to VAERS.",
 ["","VAERS is the vaccine system.","Not DEA.","For errors, not adverse events."],"vaers");
Q("s34-215","3.4",2,"application","A pharmacy tracks its monthly dispensing-error rate and reviews trends at staff meetings. This is part of:",
 ["Continuous quality improvement (CQI)","DSCSA","CMEA","HIPAA"],0,
 "CQI measures, analyzes and improves processes over time.",
 ["","Supply chain.","Pseudoephedrine.","Privacy."],"ismpHigh");
Q("s34-216","3.4",2,"recall","What's the difference between an adverse drug reaction (ADR) and a medication error?",
 ["An ADR is harm from a correctly used drug; a medication error is a preventable mistake in the process","They're the same","An ADR is always preventable","A medication error always causes harm"],0,
 "ADRs can happen with correct use. Errors may or may not cause harm.",
 ["","Different concepts.","ADRs often aren't.","Many errors cause no harm."],"medwatch");
Q("s34-217","3.4",2,"application","A technician catches a wrong-strength fill at the counting station. What should happen?",
 ["Correct it and report it as a near miss so the cause can be studied","Correct it quietly","Dispense anyway","Blame the wholesaler"],0,
 "Near misses show weak spots before harm happens.",
 ["","Misses learning.","Unsafe.","Not helpful."],"ismpHigh");
Q("s34-218","3.4",2,"recall","Who may report to ISMP's National Medication Errors Reporting Program (MERP)?",
 ["Healthcare professionals (and consumers have a separate ISMP portal)","Only physicians","Only DEA","Only manufacturers"],0,
 "MERP is voluntary and confidential.",
 ["","Broader.","Not DEA.","Not only manufacturers."],"ismpHigh");

/* 3.5 Types of prescription errors */
Q("s35-201","3.5",2,"scenario","An Rx says \"simvastatin 20 mg at bedtime,\" but the label reads \"take every morning.\" What type of error is this?",
 ["Wrong time","Wrong drug","Wrong patient","Wrong route"],0,
 "The drug and dose are right, but the timing is wrong.",
 ["","Right drug.","Right patient.","Right route."],"ismpHigh");
Q("s35-202","3.5",2,"calc","Rx: \"cephalexin 500 mg, 1 cap PO BID x 14 days.\" The technician dispenses 14 capsules. What's the error?",
 ["Wrong quantity: 28 needed","Wrong drug","Wrong dose","None"],0,
 "1 × 2 × 14 = 28 capsules.",
 ["","Right drug.","Dose is right.","Half the course."],"calc");
Q("s35-203","3.5",2,"scenario","Rx: losartan 25 mg. The vial contains losartan 50 mg tablets with a 25 mg label. What type of error is this?",
 ["Wrong strength (wrong dose)","Wrong patient","Wrong route","Omission"],0,
 "The selected product doesn't match the strength prescribed.",
 ["","Right patient.","Right route.","Drug was given."],"ismpHigh");
Q("s35-204","3.5",3,"scenario","Rx: Depakote DR 250 mg BID. The pharmacy dispenses Depakote ER 250 mg. What type of error is this?",
 ["Wrong dosage form: DR and ER aren't interchangeable","No error","Wrong patient","Wrong time"],0,
 "Divalproex DR and ER have different release profiles and dosing.",
 ["","They aren't interchangeable.","Right patient.","Timing is the same."],"dailymed");
Q("s35-205","3.5",2,"scenario","A technician enters \"1 tab BID\" when the Rx says \"1 tab TID.\" This is a:",
 ["Data-entry (transcription) error","Prescribing error","Monitoring error","Compliance error"],0,
 "The mistake happened during order entry.",
 ["","The prescriber wrote it correctly.","Not monitoring.","Not patient behavior."],"ismpHigh");
Q("s35-206","3.5",2,"scenario","A prescriber writes a dose above the labeled maximum, and the pharmacist catches it. Where did the error start?",
 ["Prescribing","Dispensing","Administration","Monitoring"],0,
 "The mistake was made by the prescriber and intercepted by the pharmacist.",
 ["","Caught before dispensing.","Not given.","Not monitoring."],"ismpHigh");
Q("s35-207","3.5",2,"scenario","A bottle that expired last month is used to fill a prescription. What type of error is this?",
 ["Deteriorated drug error (expired product)","Wrong patient","Wrong time","Omission"],0,
 "Dispensing expired or improperly stored product is a recognized error type.",
 ["","Right patient.","Not timing.","Drug was given."],"ismpHigh");
Q("s35-208","3.5",2,"scenario","A patient on warfarin never had an INR checked for 6 months despite orders. What type of error is this?",
 ["Monitoring error","Wrong drug","Prescribing error","Wrong route"],0,
 "Failing to monitor a drug that requires it is a monitoring error.",
 ["","Right drug.","Prescribed correctly.","Route is fine."],"ismpHigh");
Q("s35-209","3.5",2,"scenario","A patient takes his antibiotic only when he \"remembers.\" What type of error is this?",
 ["Patient compliance (adherence) error","Dispensing error","Prescribing error","Wrong strength"],0,
 "Not taking a medication as directed is a compliance error.",
 ["","Dispensed correctly.","Prescribed correctly.","Strength is right."],"ismpHigh");
Q("s35-210","3.5",3,"calc","Rx: \"0.5 mL PO BID.\" The label says \"Give 5 mL by mouth twice daily.\" What's the error?",
 ["A 10-fold overdose from a misread decimal","No error","A 10-fold underdose","Wrong route"],0,
 "0.5 × 10 = 5. Leading zeros and careful reading prevent this.",
 ["","It's an error.","It's an overdose.","Route is right."],"calc");
Q("s35-211","3.5",3,"calc","Rx: levothyroxine 50 mcg. The label reads levothyroxine 50 mg. If dispensed this way, how big is the error?",
 ["1,000-fold","10-fold","100-fold","None"],0,
 "1 mg = 1,000 mcg. mg vs. mcg confusion is a classic error.",
 ["","Too small.","Too small.","It's an error."],"calc");
Q("s35-212","3.5",2,"calc","90 tablets with sig \"1 tab TID\" are entered as a 90-day supply. What's the correct days' supply?",
 ["30 days","90 days","45 days","60 days"],0,
 "90 ÷ 3 per day = 30 days. Wrong days' supply causes billing and refill-timing errors.",
 ["","That's 1 a day.","That's 2 a day.","Wrong math."],"calc");
Q("s35-213","3.5",2,"calc","Rx: \"1 tsp PO BID.\" The label says \"Take 15 mL by mouth twice daily.\" What's the error?",
 ["Tablespoon confusion: 1 tsp = 5 mL, so the label triples the dose","No error","It's an underdose","Wrong route"],0,
 "15 mL is a tablespoon. Writing doses in mL only prevents this.",
 ["","It's an error.","It's an overdose.","Route is right."],"calc");
Q("s35-214","3.5",2,"scenario","A patient had two prescriptions, but only one was placed in the bag. What type of error is this?",
 ["Omission","Wrong drug","Wrong patient","Wrong time"],0,
 "A prescribed medication never reached the patient.",
 ["","Not a substitution.","Right patient.","Not timing."],"ismpHigh");
Q("s35-215","3.5",3,"scenario","Rx: Keppra 500 mg BID. The pharmacy dispenses Keflex 500 mg. What type of error is this?",
 ["Wrong drug from look-alike names","Wrong strength","Wrong time","Wrong patient"],0,
 "Keppra (levetiracetam) and Keflex (cephalexin) look alike. The patient would miss seizure therapy.",
 ["","Strength matches.","Not timing.","Right patient."],"ismpLasa");
Q("s35-216","3.5",3,"scenario","A refill is dispensed after the prescription had no refills left, with no new authorization. What type of error is this?",
 ["Unauthorized drug error","Wrong strength","Wrong time","Monitoring error"],0,
 "Dispensing without a valid order is an unauthorized drug error.",
 ["","Strength isn't the issue.","Not timing.","Not monitoring."],"ismpHigh");
Q("s35-217","3.5",2,"calc","Rx: \"insulin glargine 20 units at bedtime\"; dispensed: 1 vial (1,000 units). The entered days' supply is 25. Is it correct, ignoring the 28-day in-use limit?",
 ["No: 1,000 ÷ 20 = 50 days","Yes","No: it should be 20","No: it should be 100"],0,
 "The days' supply should be 50 by math, then capped by the 28-day in-use limit (per payer rules).",
 ["","Wrong math.","Wrong math.","Wrong math."],"calc");
Q("s35-218","3.5",2,"scenario","A patient's Rx for eye drops is labeled \"instill 2 drops in left ear.\" What type of error is this?",
 ["Wrong route","Wrong drug","Wrong patient","Omission"],0,
 "The intended site was the eye.",
 ["","Right drug.","Right patient.","Not omitted."],"ismpHigh");
Q("s35-219","3.5",2,"scenario","Rx: amoxicillin 500 mg caps. Amoxicillin 250 mg caps are dispensed with the label \"take 1 capsule.\" What's the error?",
 ["Wrong strength: the patient gets half the dose","Wrong drug","Wrong route","None"],0,
 "The patient would take 250 mg, not 500 mg.",
 ["","Same drug.","Same route.","It's an error."],"ismpHigh");
Q("s35-220","3.5",2,"scenario","An insulin order is written as \"6U.\" It is read as \"60.\" What type of error is this, and what is the root cause?",
 ["A 10-fold dosing error caused by the error-prone \"U\" abbreviation","A wrong-patient error","A wrong-time error","A wrong-route error"],0,
 "\"U\" can look like a zero. Write \"units.\"",
 ["","Right patient.","Not timing.","Not the route."],"tjc");

/* 3.6 Infection prevention */
Q("s36-201","3.6",3,"recall","Under USP <797> (2023), a Category 1 CSP stored at controlled room temperature has a maximum BUD of:",
 ["12 hours","4 days","45 days","30 days"],0,
 "Category 1: ≤12 hours at room temperature or ≤24 hours refrigerated. Category 2 and 3 allow longer dating under stricter conditions.",
 ["","Too long.","Category 3 territory.","Too long."],"usp");
Q("s36-202","3.6",2,"application","When cleaning a horizontal laminar airflow workbench, which direction should you wipe?",
 ["Back to front, top to bottom","Front to back","Bottom to top","Random"],0,
 "Cleaning moves contaminants away from the HEPA filter and out toward the front.",
 ["","Pushes contaminants toward the filter.","Moves dirt upward.","Not controlled."],"usp");
Q("s36-203","3.6",2,"application","In a laminar airflow hood, what does \"first air\" mean?",
 ["Air coming straight from the HEPA filter, before it hits any object","The first air of the day","Room air","Air after passing the critical site"],0,
 "Nothing should block first air between the filter and critical sites.",
 ["","Not a time term.","Unfiltered.","That's contaminated air."],"usp");
Q("s36-204","3.6",2,"recall","Which ISO class is required inside the primary engineering control (hood) for sterile compounding?",
 ["ISO Class 5","ISO Class 7","ISO Class 8","ISO Class 9"],0,
 "The PEC is ISO 5. The buffer room is ISO 7. The anteroom is ISO 7 or 8.",
 ["","Buffer room.","Anteroom.","Room air."],"usp");
Q("s36-205","3.6",2,"application","Which device is used for compounding sterile hazardous drugs?",
 ["A biological safety cabinet (BSC) or compounding aseptic containment isolator (CACI)","A horizontal laminar airflow workbench","A regular counter","A fume hood for chemicals"],0,
 "HDs require containment PECs that protect the worker. Horizontal flow blows toward the operator.",
 ["","Blows HD toward the worker.","Not sterile.","Not sterile."],"usp");
Q("s36-206","3.6",1,"recall","What does \"standard precautions\" mean?",
 ["Treat all blood and body fluids as potentially infectious","Only use gloves for known infections","Wear gowns all day","Disinfect only at night"],0,
 "Standard precautions apply to every patient.",
 ["","Applies to all.","Not required.","Not adequate."],"cdcHands");
Q("s36-207","3.6",2,"scenario","A technician helping with immunizations gets a needlestick from a used needle. What should they do first?",
 ["Wash the area with soap and water and report it immediately","Ignore it","Squeeze bleach into the wound","Wait until end of shift"],0,
 "CDC: wash with soap and water, then report promptly for evaluation and post-exposure care.",
 ["","Risky.","Bleach is not recommended.","Delays care."],"cdcHands");
Q("s36-208","3.6",2,"application","After giving an injection, what should be done with the needle?",
 ["Put it directly into a sharps container without recapping","Recap with two hands","Bend it","Put it on the counter"],0,
 "Two-handed recapping causes needlesticks. Use safety devices and sharps containers.",
 ["","Unsafe.","Unsafe.","Unsafe."],"cdcHands");
Q("s36-209","3.6",2,"application","A single-dose vial has medicine left after one patient's dose. What should be done?",
 ["Discard it; single-dose vials are for one patient, one time","Save it for the next patient","Combine leftovers","Refrigerate for a week"],0,
 "CDC injection safety: never pool or reuse single-dose vials.",
 ["","Infection risk.","Infection risk.","Not allowed."],"cdcHands");
Q("s36-210","3.6",2,"recall","Unless the manufacturer says otherwise, an opened multiple-dose vial should be discarded after:",
 ["28 days","7 days","6 months","1 year"],0,
 "The 28-day default is from USP and CDC guidance. Write the discard date on the vial.",
 ["","Too short.","Too long.","Too long."],"usp");
Q("s36-211","3.6",1,"application","Before puncturing a vial's rubber stopper, what should be done?",
 ["Disinfect it with sterile 70% isopropyl alcohol and let it dry","Blow on it","Rinse with water","Nothing"],0,
 "Alcohol disinfection of the septum prevents contamination.",
 ["","Contaminates.","Not sterile.","Required."],"cdcHands");
Q("s36-212","3.6",2,"application","Do gloves replace hand hygiene?",
 ["No: clean hands before putting on gloves and after removing them","Yes, always","Yes, if the gloves are sterile","Only during flu season"],0,
 "Gloves can have tiny holes, and hands can be contaminated during removal.",
 ["","Not true.","Still needed.","Always needed."],"cdcHands");
Q("s36-213","3.6",1,"application","How long should hands be rubbed with alcohol-based hand rub?",
 ["Until dry, about 20 seconds","2 seconds","5 minutes","Rinse off immediately"],0,
 "Rubbing until dry covers all surfaces.",
 ["","Too short.","Too long.","Don't rinse."],"cdcHands");
Q("s36-214","3.6",2,"application","Which practice protects patients and staff in a busy pharmacy during flu season?",
 ["Staff flu vaccination, hand hygiene and respiratory etiquette signage","Turning off ventilation","Sharing pens with all patients without cleaning","Working while febrile"],0,
 "Layers of protection reduce spread.",
 ["","Unsafe.","Unsafe.","Unsafe."],"cdcHands");
Q("s36-215","3.6",2,"application","In sterile compounding, which surfaces are \"critical sites\"?",
 ["Needle tips, syringe tips and vial septa after cleaning","The floor","The ceiling","The outside of the gown"],0,
 "Critical sites must never be touched or blocked from first air.",
 ["","Not critical.","Not critical.","Not critical."],"usp");
Q("s36-216","3.6",2,"application","An immunizer must wash hands between patients. When is alcohol hand rub NOT enough?",
 ["When hands are visibly soiled","Never","After touching a clean pen","After using a keyboard"],0,
 "Visible dirt requires soap and water.",
 ["","Sometimes it isn't.","Hand rub is fine.","Hand rub is fine."],"cdcHands");
Q("s36-217","3.6",2,"application","What should be cleaned between patients at a pharmacy immunization station?",
 ["High-touch surfaces like the chair arms and the work surface","Only the floor","Nothing","Only the window"],0,
 "Cleaning high-touch surfaces reduces transmission.",
 ["","Not enough.","Required.","Not relevant."],"cdcHands");
Q("s36-218","3.6",3,"application","Under USP <797>, what should a compounder do after sneezing inside the cleanroom?",
 ["Step away from the PEC, then re-don the face mask and re-sanitize gloves per policy","Continue","Wipe the nose with a sterile glove","Leave the hood running and walk off"],0,
 "Garb and gloves can become contaminated. Compounding resumes after replacing compromised garb.",
 ["","Contamination risk.","Contaminates gloves.","Not proper."],"usp");
Q("s36-219","3.6",2,"application","Why shouldn't jewelry or artificial nails be worn when compounding sterile preparations?",
 ["They can harbor microorganisms and tear gloves","They slow the technician","They're against fashion rules","They interfere with HIPAA"],0,
 "USP <797> prohibits hand, wrist and other visible jewelry and artificial nails.",
 ["","Not the reason.","Not the reason.","Not related."],"usp");
Q("s36-220","3.6",2,"recall","Which statement about sterile 70% isopropyl alcohol (IPA) is correct?",
 ["It's used to disinfect gloves and surfaces in sterile compounding, after cleaning","It sterilizes products","It replaces handwashing in garbing","It kills spores reliably"],0,
 "IPA is a disinfectant, not a sporicidal or sterilant.",
 ["","Not a sterilant.","Hand washing is still required.","Not sporicidal."],"usp");
})();
