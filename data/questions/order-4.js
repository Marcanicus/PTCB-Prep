/* Domain 4 · Order Entry — equipment, NDC/lot/expiration, returns (4.2–4.4). Original items. */
(function () {
var Q = window.Q;

/* 4.2 Administration equipment & supplies */
Q("o42-201","4.2",2,"application","Which needle gauge has the LARGEST inside diameter?",
 ["18 gauge","22 gauge","25 gauge","30 gauge"],0,
 "Higher gauge = thinner needle. 18 G is the widest here.",
 ["","Thinner.","Thinner.","Thinnest."],"usp");
Q("o42-202","4.2",2,"calc","A dose of 0.3 mL must be drawn up. Which syringe gives the most accurate measurement?",
 ["1 mL syringe","3 mL syringe","5 mL syringe","10 mL syringe"],0,
 "Choose the smallest syringe that holds the volume.",
 ["","Less accurate.","Less accurate.","Least accurate."],"calc");
Q("o42-203","4.2",2,"calc","A patient injects 25 units of U-100 insulin from a vial. Which insulin syringe is best?",
 ["0.3 mL (30-unit)","0.5 mL (50-unit)","1 mL (100-unit)","3 mL hypodermic"],0,
 "25 units fits in a 30-unit syringe, which has finer markings.",
 ["","Works but less precise.","Least precise.","Not an insulin syringe."],"calc");
Q("o42-204","4.2",2,"calc","A 7.5 mL dose is drawn up. Which syringe should be chosen?",
 ["10 mL","5 mL","3 mL","1 mL"],0,
 "The smallest syringe that holds the full volume is 10 mL.",
 ["","Too small.","Too small.","Too small."],"calc");
Q("o42-205","4.2",2,"application","A peak flow meter is used by patients with asthma to:",
 ["Measure how fast air can be blown out of the lungs","Deliver medicine","Measure blood oxygen","Measure blood pressure"],0,
 "Peak expiratory flow helps track asthma control.",
 ["","Inhalers deliver medicine.","Pulse oximeter.","BP monitor."],"dailymed");
Q("o42-206","4.2",1,"application","How often should a lancet be used?",
 ["Once: single use","Up to 10 times","Weekly","Until it's dull"],0,
 "Reuse increases infection risk and pain.",
 ["","Not recommended.","Not recommended.","Not recommended."],"cdcHands");
Q("o42-207","4.2",2,"application","A patient asks for a pill splitter. Which tablet is generally appropriate to split?",
 ["A scored immediate-release tablet like lisinopril 20 mg","An enteric-coated aspirin","OxyContin","A capsule"],0,
 "Scored IR tablets can often be split. Coated, ER and capsules usually can't.",
 ["","Damages the coating.","Dangerous.","Capsules can't be split."],"dailymed");
Q("o42-208","4.2",2,"application","How should a glass ampule be opened and its contents drawn up?",
 ["Snap the neck away from you using a guard or gauze, then draw up with a filter needle","Use a regular needle without a filter","Pour it into a cup","Use a vented spike"],0,
 "Glass particles can fall into the solution. A filter needle removes them.",
 ["","Risk of glass particles.","Not sterile.","Not for ampules."],"usp");
Q("o42-209","4.2",1,"recall","What does a Luer-lock syringe do?",
 ["Screws the needle onto the tip for a secure connection","Prevents IV use","Makes the syringe oral-only","Measures in units"],0,
 "Luer-lock tips twist on; slip tips push on.",
 ["","Not its function.","Not its function.","Not its function."],"usp");
Q("o42-210","4.2",1,"recall","The slanted tip of a needle is called the:",
 ["Bevel","Hub","Shaft","Plunger"],0,
 "The hub attaches to the syringe; the shaft is the length.",
 ["","Attaches to syringe.","The length.","Part of the syringe."],"usp");
Q("o42-211","4.2",1,"application","When should a sharps container be replaced?",
 ["When about three-quarters full","When overflowing","Monthly regardless","Never; empty it"],0,
 "Overfilling causes needlesticks.",
 ["","Unsafe.","Fill level matters.","Never empty sharps containers."],"cdcHands");
Q("o42-212","4.2",2,"application","Before each injection with most insulin pens, patients should:",
 ["Attach a new needle and do a 2-unit \"air shot\" (prime)","Reuse the needle","Shake the pen hard","Remove the cartridge"],0,
 "Priming removes air and confirms flow. Use a new needle each time.",
 ["","Infection and dosing risk.","Not for clear insulins.","Not how pens work."],"dailymed");
Q("o42-213","4.2",2,"application","A bottle of vitamin D drops comes with its own calibrated dropper. What should the parent use?",
 ["Only the dropper supplied with that product","Any household dropper","A teaspoon","A medicine cup"],0,
 "Droppers are calibrated to the specific product. Switching devices causes dosing errors.",
 ["","Different calibration.","Inaccurate.","Inaccurate for small volumes."],"ismpHigh");
Q("o42-214","4.2",2,"application","A patient uses a home blood pressure monitor and gets high readings. Which supply issue is common?",
 ["A cuff that is the wrong size for the arm","Using it seated","Using it twice daily","Wearing a short sleeve"],0,
 "A cuff that's too small reads falsely high.",
 ["","Proper position.","Fine.","Fine."],"dailymed");
Q("o42-215","4.2",2,"application","For a thick (viscous) injection, which needle choice is better?",
 ["A lower gauge (wider) needle","A higher gauge (thinner) needle","An insulin needle","A filter straw"],0,
 "Viscous liquids flow more easily through a wider bore.",
 ["","Harder to push.","Too thin.","Not for injection."],"usp");
Q("o42-216","4.2",2,"calc","A 2.4 mL dose is ordered. Which syringe is best?",
 ["3 mL","1 mL","10 mL","20 mL"],0,
 "3 mL is the smallest that holds 2.4 mL.",
 ["","Too small.","Less precise.","Less precise."],"calc");
Q("o42-217","4.2",2,"application","Why is a dosing cup a poor choice for a 2.5 mL pediatric dose?",
 ["Cups are inaccurate for small volumes; an oral syringe is more precise","Cups are too small","Cups can't be cleaned","Cups are only for adults"],0,
 "Oral syringes marked in mL give the most accurate small doses.",
 ["","Size isn't the issue.","Not the issue.","Not the issue."],"ismpHigh");
Q("o42-218","4.2",2,"application","What's the main difference between a vial and an ampule?",
 ["A vial has a rubber stopper; an ampule is sealed glass that is broken open","Ampules have rubber stoppers","Vials are always single-dose","No difference"],0,
 "Vials can be single- or multi-dose. Ampules are single-use.",
 ["","Reversed.","Some are multi-dose.","They differ."],"usp");
Q("o42-219","4.2",1,"application","Which supply helps a patient remember daily doses?",
 ["A weekly pill organizer or blister compliance pack","A pill crusher","A lancet","A spacer"],0,
 "Adherence packaging helps patients track doses.",
 ["","Not for reminders.","Not related.","For inhalers."],"ismpHigh");
Q("o42-220","4.2",2,"application","An inhaler without a dose counter is used daily. What's the best way to know when it's empty?",
 ["Track puffs used against the labeled number","Float it in water","Shake it and guess","Use until it stops"],0,
 "Floating canisters isn't reliable. Counting or a dose counter is.",
 ["","Not recommended.","Unreliable.","May spray propellant only."],"dailymed");
Q("o42-221","4.2",2,"calc","A 0.75 mL IM dose is ordered. Which syringe gives the most accurate measurement?",
 ["1 mL","3 mL","5 mL","10 mL"],0,
 "1 mL is the smallest syringe that holds 0.75 mL.",
 ["","Less precise.","Less precise.","Less precise."],"calc");
Q("o42-222","4.2",2,"application","A patient using an insulin pen asks where to throw used pen needles at home. What's correct?",
 ["In a sharps container (or sturdy plastic container), per FDA guidance","In the recycling","Loose in the trash","Down the toilet"],0,
 "Pen needles are sharps.",
 ["","Never.","Risk of injury.","Never."],"cdcHands");
Q("o42-223","4.2",2,"application","Why are oral syringes often amber or purple with \"oral use only\" printed on them?",
 ["To set them apart from IV syringes and prevent wrong-route errors","For light protection only","To show they're sterile","For decoration"],0,
 "Distinct color and labeling, plus non-Luer tips, prevent oral liquids from going IV.",
 ["","Not the main reason.","Not the meaning.","Not the reason."],"ismpHigh");
Q("o42-224","4.2",1,"recall","What does a glucometer measure?",
 ["Blood glucose","Blood pressure","Cholesterol","Peak airflow"],0,
 "Used with matching test strips and lancets.",
 ["","BP monitor.","Lipid panel.","Peak flow meter."],"dailymed");
Q("o42-225","4.2",2,"application","Which device turns liquid medicine into a mist breathed in through a mask or mouthpiece over several minutes?",
 ["Nebulizer","Metered-dose inhaler","Dry powder inhaler","Spacer"],0,
 "Nebulizers are useful for young children and patients who can't use inhalers.",
 ["","Quick puffs.","Powder.","Attaches to an MDI."],"dailymed");

/* 4.3 Lot numbers, expiration dates, NDCs */
Q("o43-201","4.3",2,"recall","Which three configurations can a 10-digit NDC have?",
 ["4-4-2, 5-3-2 and 5-4-1","3-3-4, 4-3-3 and 5-5-0","2-4-4 only","6-2-2 and 3-5-2"],0,
 "Labeler-product-package. HIPAA billing pads them to 11 digits (5-4-2).",
 ["","Not valid.","Not valid.","Not valid."],"ndc");
Q("o43-202","4.3",2,"calc","Convert NDC 1234-5678-90 (4-4-2) to the 11-digit format.",
 ["01234-5678-90","12340-5678-90","1234-05678-90","1234-5678-090"],0,
 "Add a leading zero to the 4-digit labeler segment.",
 ["","Zero in the wrong place.","Pads the wrong segment.","Pads the wrong segment."],"ndc");
Q("o43-203","4.3",2,"calc","Convert NDC 12345-6789-1 (5-4-1) to the 11-digit format.",
 ["12345-6789-01","012345-6789-1","12345-06789-1","12345-6789-10"],0,
 "Add a leading zero to the 1-digit package segment.",
 ["","Pads the wrong segment.","Pads the wrong segment.","Zero in the wrong place."],"ndc");
Q("o43-204","4.3",3,"calc","The 11-digit NDC 00093-0058-01 started as a 10-digit 4-4-2 code. What was the original?",
 ["0093-0058-01","00093-058-01","00093-0058-1","093-0058-01"],0,
 "The padded zero was the first digit of the labeler segment.",
 ["","Wrong segment.","Wrong segment.","Removes too much."],"ndc");
Q("o43-205","4.3",2,"application","A stock bottle has an exact expiration of \"2028-05-15.\" Through what date can it be used?",
 ["May 15, 2028","May 31, 2028","May 1, 2028","April 30, 2028"],0,
 "When a day is given, it expires on that date. Month/year only means the last day of the month.",
 ["","Only for month/year.","Too early.","Too early."],"ndc");
Q("o43-206","4.3",2,"application","A stock bottle expires in 4 months. A 90-day supply is dispensed. What's the latest beyond-use date on the label?",
 ["No later than the manufacturer's expiration date","One year from today","Two years from today","No date needed"],0,
 "A BUD can't be later than the stock's expiration date. Many states default to 1 year or the expiration date, whichever is earlier.",
 ["","Exceeds expiration.","Exceeds expiration.","Required."],"ndc");
Q("o43-207","4.3",2,"recall","Federal law (NCVIA) requires a vaccine provider to record:",
 ["Vaccine manufacturer and lot number, date given, administrator, and VIS edition date","Only the patient's name","Only the vaccine name","Only the NDC"],0,
 "This allows tracing if there is a safety issue or recall.",
 ["","Not enough.","Not enough.","Not enough."],"cdcAdmin");
Q("o43-208","4.3",2,"application","A pharmacy switches from one manufacturer's generic atorvastatin to another. Which NDC segment changes?",
 ["The labeler code (and usually the others too)","Only the package code","Nothing","Only the expiration date"],0,
 "A different company has its own labeler code. Patients may notice a new tablet appearance.",
 ["","Different company.","It changes.","Not part of the NDC."],"ndc");
Q("o43-209","4.3",2,"application","Why must the NDC billed to insurance match the product actually dispensed?",
 ["Billing a different NDC is inaccurate and can be treated as fraud in an audit","It doesn't matter","Only for C-II drugs","Only for brand drugs"],0,
 "Audits compare purchase records with claims.",
 ["","It matters.","Applies to all.","Applies to all."],"ndc");
Q("o43-210","4.3",1,"application","What's encoded in the linear (UPC) barcode on most prescription stock bottles?",
 ["The NDC","The patient's name","The pharmacy's DEA number","The price"],0,
 "Scanning this barcode confirms the right product during filling.",
 ["","Not on stock bottles.","Not on stock bottles.","Not encoded."],"ndc");
Q("o43-211","4.3",2,"scenario","A patient says the refill tablets look different. The NDC on the vial differs from last time. What's the likely explanation?",
 ["A different manufacturer's generic; the pharmacist confirms and counsels","A dispensing error for sure","The drug was recalled","The patient is confused"],0,
 "Generic suppliers change, but the pharmacist must confirm before reassuring the patient.",
 ["","Possible, but must verify.","Not necessarily.","Take it seriously."],"ndc");
Q("o43-212","4.3",2,"calc","Pharmacy policy pulls items within 90 days of expiration. On February 10, 2027, which item should be pulled?",
 ["EXP 03/2027","EXP 12/2027","EXP 08/2027","EXP 06/2028"],0,
 "03/2027 expires March 31, 2027, within 90 days of February 10.",
 ["","Not within 90 days.","Not within 90 days.","Not within 90 days."],"calc");
Q("o43-213","4.3",2,"application","An opened insulin vial has a manufacturer's expiration of 10/2027 and was opened 30 days ago (28-day in-use limit). Can it be used?",
 ["No: the in-use limit is reached, even though the printed expiration is later","Yes, until 10/2027","Yes, if refrigerated","Only for one more week"],0,
 "Use the earlier of the in-use date or the expiration date.",
 ["","Ignores in-use limit.","Not after the in-use limit.","Not allowed."],"dailymed");
Q("o43-214","4.3",2,"recall","A repackager puts medication into unit-dose packaging. Whose labeler code is on the new package's NDC?",
 ["The repackager's","The original manufacturer's","The pharmacy's","No NDC is used"],0,
 "Repackagers list products under their own labeler code.",
 ["","Changes to repackager.","Pharmacies don't have labeler codes for dispensing.","An NDC is assigned."],"ndc");
Q("o43-215","4.3",2,"recall","Do compounded prescriptions made in a pharmacy have an NDC?",
 ["Generally no: patient-specific compounds aren't listed in the NDC directory","Always","Only if sterile","Only if refrigerated"],0,
 "Billing compounds usually lists the NDCs of the ingredients.",
 ["","Not listed.","Not listed.","Not listed."],"ndc");
Q("o43-216","4.3",3,"recall","Does having an NDC mean a drug is FDA-approved?",
 ["No: being listed in the NDC Directory doesn't mean FDA approval","Yes, always","Only for generics","Only for OTC drugs"],0,
 "FDA states that an NDC number doesn't denote approval.",
 ["","Not always.","Not the rule.","Not the rule."],"ndc");
Q("o43-217","4.3",2,"application","During a recall, how is the lot number used?",
 ["To identify the exact batch affected so only those units are pulled","To identify the patient","To set the price","To calculate days' supply"],0,
 "Lot numbers trace a specific manufacturing batch.",
 ["","Not the use.","Not the use.","Not the use."],"recalls");
Q("o43-218","4.3",2,"calc","Which NDC is properly written in the 11-digit HIPAA format?",
 ["00378-0123-01","378-0123-01","0378-123-01","00378-123-001"],0,
 "11-digit format is 5-4-2.",
 ["","Too short.","10-digit.","Wrong segments."],"ndc");
Q("o43-219","4.3",1,"application","Where is the official FDA listing of NDCs found?",
 ["The FDA NDC Directory","The Orange Book","The DEA website","The CMS website"],0,
 "The Orange Book lists therapeutic equivalence, not all NDCs.",
 ["","For equivalence.","Not for NDCs.","Not the official list."],"ndc");
Q("o43-220","4.3",2,"application","Two products have different lot numbers but the same NDC. What's different?",
 ["The manufacturing batch","The drug","The strength","The package size"],0,
 "Same NDC = same product and package. The lot identifies the batch.",
 ["","Same NDC = same drug.","Same strength.","Same package."],"ndc");
Q("o43-221","4.3",1,"recall","The middle (product) segment of an NDC identifies:",
 ["Strength, dosage form and formulation","The manufacturer","The package size","The lot"],0,
 "Labeler – product – package.",
 ["","First segment.","Third segment.","Not part of the NDC."],"ndc");
Q("o43-222","4.3",2,"application","A technician finds a bottle with no lot number or expiration date visible. What should happen?",
 ["Don't use it; quarantine it and ask the pharmacist","Use it if the tablets look fine","Write in a date","Throw it away without telling anyone"],0,
 "Without lot and expiration, the product can't be traced or confirmed in date.",
 ["","Can't confirm.","Falsifying.","Should be reported."],"dscsa");
Q("o43-223","4.3",2,"application","When filling from a stock bottle, why does the technician record or scan the NDC?",
 ["To confirm the right product and support billing and tracing","To check the patient's age","To check the DEA number","To find the price only"],0,
 "Scanning the NDC is a key accuracy check.",
 ["","Not related.","Not related.","Not the main purpose."],"ndc");
Q("o43-224","4.3",2,"calc","An item says \"EXP 11/2027.\" A technician finds it on December 1, 2027. What should happen?",
 ["Remove it: it expired November 30, 2027","Keep it until 11/2028","Use it until end of December","Sell at discount"],0,
 "Month/year means the last day of that month.",
 ["","Not how dates work.","Already expired.","Expired drugs can't be sold."],"calc");

/* 4.4 Returns */
Q("o44-201","4.4",2,"application","Why must the insurance claim be reversed when an unclaimed Rx is returned to stock?",
 ["Billing for medication the patient never received is improper and can be fraud","To change the price","Only for C-II drugs","It's optional"],0,
 "Payer contracts usually require reversal within a set time.",
 ["","Not the reason.","Applies to all.","Required."],"ndc");
Q("o44-202","4.4",2,"application","When returning an unclaimed Rx to stock, what should be done with the tablets?",
 ["Keep them in the labeled vial with lot and expiration info; don't pour them back into the stock bottle","Pour them back into the stock bottle","Mix with a different lot","Throw them away"],0,
 "Mixing lots or expiration dates in a stock bottle breaks traceability.",
 ["","Mixes lots.","Mixes lots.","Wasteful if still usable."],"recalls");
Q("o44-203","4.4",2,"application","How should patient labels on returned-to-stock vials be handled when the vials are later disposed of?",
 ["Remove or destroy patient information to protect PHI","Toss them in regular trash with the label","Give them to the next patient","Recycle them as is"],0,
 "HIPAA requires protecting PHI, including on vial labels.",
 ["","PHI exposure.","Not appropriate.","PHI exposure."],"hipaa");
Q("o44-204","4.4",2,"application","Can opened, partial bottles be sent to a reverse distributor?",
 ["Often yes, for partial credit depending on the manufacturer's return policy","Never","Only if full","Only C-II"],0,
 "Return policies vary by manufacturer.",
 ["","Often allowed.","Partials often accepted.","Not limited."],"recalls");
Q("o44-205","4.4",2,"application","Refrigerated products are often not returnable for credit. Why?",
 ["The pharmacy usually can't prove the cold chain was kept","They never expire","They're always controlled","Reverse distributors don't take any returns"],0,
 "Many manufacturers won't credit temperature-sensitive returns.",
 ["","They expire.","Not controlled.","They do take returns."],"recalls");
Q("o44-206","4.4",2,"calc","A reverse distributor reports $400 in credit and charges an 8% service fee. What's the net credit?",
 ["$368","$392","$432","$320"],0,
 "8% of $400 = $32. $400 − $32 = $368.",
 ["","Used 2%.","Added the fee.","Used 20%."],"calc");
Q("o44-207","4.4",2,"application","In a hospital, unused unit-dose meds come back from a nursing unit. When may they be restocked?",
 ["When packaging is intact, properly labeled and storage conditions were maintained","Always","Never","Only if the patient died"],0,
 "Sealed unit doses can be reused if integrity and storage are verified.",
 ["","Not always.","Often allowed.","Not relevant."],"usp");
Q("o44-208","4.4",2,"application","A pharmacy has slow-moving stock that will expire before use. What's a good step?",
 ["Return it for credit while still eligible, or transfer it per policy","Leave it to expire","Dispense it to anyone","Throw it away now"],0,
 "Managing dead stock saves money.",
 ["","Wasteful.","Inappropriate.","Wasteful."],"recalls");
Q("o44-209","4.4",3,"application","An unclaimed alprazolam Rx is returned to stock. What else must happen?",
 ["Reverse the claim and update the controlled-substance records so inventory matches","Nothing","Mail it to DEA","File a Form 106"],0,
 "CS records must reflect the return to inventory.",
 ["","Records must match.","Not needed.","Not a loss."],"cfr1304");
Q("o44-210","4.4",2,"application","A returned C-II prescription is returned to stock. What's correct?",
 ["Reverse the claim and update C-II records so the perpetual count and dispensing records match","Destroy it","Give it to another patient","Leave it in the will-call bin"],0,
 "C-II returns must be documented accurately.",
 ["","Not needed if returned properly.","Not allowed.","Must be addressed."],"cfr1304");
Q("o44-211","4.4",1,"application","Which product is a candidate for return to the wholesaler for credit?",
 ["An unopened, in-date bottle shipped in error","A bottle returned by a patient","An opened insulin vial","An expired C-II"],0,
 "Mis-shipments are returned to the wholesaler within its window.",
 ["","Patient returns aren't resold.","Not returnable.","Goes to a reverse distributor."],"recalls");
Q("o44-212","4.4",2,"application","Expired product that can't be returned for credit should be:",
 ["Segregated and disposed of through proper waste channels (Subpart P if hazardous)","Dispensed","Sold at discount","Flushed"],0,
 "Expired, non-creditable products are waste.",
 ["","Illegal.","Illegal.","Usually not allowed."],"epa");
Q("o44-213","4.4",2,"application","How are expired C-III–V drugs transferred to a reverse distributor?",
 ["With a record such as an invoice listing the drug, strength, quantity and date","With DEA Form 222","With Form 106","No record needed"],0,
 "C-III–V transfers are documented with invoice-type records.",
 ["","For C-II.","For theft/loss.","Records are required."],"cfr1304");
Q("o44-214","4.4",2,"recall","Which form is used when a reverse distributor receives C-II drugs from a pharmacy?",
 ["DEA Form 222 (or CSOS) issued by the reverse distributor","DEA Form 41","DEA Form 106","No form"],0,
 "The receiving registrant issues the 222.",
 ["","For destruction.","For loss.","Required."],"cfr1305");
Q("o44-215","4.4",2,"application","A patient returns an unopened box of an OTC cold medicine from their home. Can it be put back on the pharmacy shelf?",
 ["Depends on store policy; prescription drugs that left the pharmacy generally can't go back to stock","Always","Never for any reason","Only if refrigerated"],0,
 "Integrity can't be verified once a drug leaves the pharmacy. Rx returns are generally not restocked.",
 ["","Not always.","Policy varies for OTC.","Not related."],"recalls");
Q("o44-216","4.4",2,"application","Why does a pharmacy keep a record of all reverse distributor shipments?",
 ["To track credits owed and support inventory and controlled-substance records","For marketing","Only to satisfy HIPAA","It isn't necessary"],0,
 "Records reconcile credits and CS inventory.",
 ["","Not marketing.","Not HIPAA.","Necessary."],"recalls");
Q("o44-217","4.4",2,"application","Will-call bins are checked weekly. Rxs older than the pharmacy's limit (e.g., 10–14 days) should be:",
 ["Reversed and returned to stock per policy","Left indefinitely","Thrown away","Mailed to the patient"],0,
 "Return-to-stock policies and payer rules set the timeframe.",
 ["","Billing problem.","Wasteful.","Not policy."],"recalls");
Q("o44-218","4.4",2,"application","A tote from the wholesaler has a broken bottle. What should be done?",
 ["Document it and request a credit from the wholesaler within its claim window","Put it on the shelf","Throw it away without notice","Dispense the intact tablets"],0,
 "Damaged shipments are reported promptly.",
 ["","Unsafe.","Loses credit.","Unsafe."],"recalls");
Q("o44-219","4.4",2,"application","Under DSCSA, returning saleable product to a wholesaler:",
 ["Goes back to the trading partner it was bought from, with proper documentation","Can be sold to any buyer","Needs DEA approval","Isn't allowed"],0,
 "DSCSA governs saleable returns between trading partners.",
 ["","Not allowed.","Not DEA.","It's allowed."],"dscsa");
Q("o44-220","4.4",2,"application","A patient picks up only part of a partially filled Rx (an \"owe\"). Days later the patient says they don't want the rest. What's correct?",
 ["Reverse or adjust the claim for the quantity not dispensed","Bill the full amount anyway","Give the rest to another patient","Nothing"],0,
 "Only bill for what was dispensed.",
 ["","Improper.","Improper.","Billing must be fixed."],"ndc");
Q("o44-221","4.4",2,"application","Expired products in a hospital are moved to a separate \"Do not use\" area. Why?",
 ["To keep them from being dispensed while awaiting return or disposal","To save shelf space only","Because they're controlled","To sell later"],0,
 "Segregation prevents accidental use.",
 ["","Safety is the reason.","Not always.","Not allowed."],"recalls");
Q("o44-222","4.4",2,"calc","A pharmacy returns 12 expired bottles. Each costs $25, and the manufacturer credits 50% of cost. What's the credit?",
 ["$150","$300","$600","$75"],0,
 "12 × $25 = $300 × 50% = $150.",
 ["","Full cost.","Double.","25%."],"calc");
Q("o44-223","4.4",2,"application","Which item belongs in the reverse distributor box?",
 ["Expired, unopened manufacturer bottles eligible for credit","A patient's returned medicine from home","A used syringe","A broken HD bottle"],0,
 "Reverse distributors handle creditable pharmacy stock.",
 ["","Not pharmacy inventory.","Sharps container.","HD spill waste."],"recalls");
Q("o44-224","4.4",2,"application","A will-call Rx for an antibiotic suspension was reconstituted but never picked up. Can it return to stock?",
 ["No: once reconstituted it has a short BUD and can't be returned","Yes, always","Yes, if refrigerated","Yes, after 1 week"],0,
 "Reconstituted products can't go back into inventory.",
 ["","Not reusable.","Still not reusable.","Not reusable."],"recalls");
})();
