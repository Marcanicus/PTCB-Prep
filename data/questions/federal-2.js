/* Domain 2 · Federal Requirements — 2.3 controls lifecycle, 2.4 restricted programs, 2.5 recalls, 2.6 DSCSA. Original items. */
(function () {
var Q = window.Q;

/* ---------- 2.3 Receiving, storing, ordering, labeling, dispensing, returning, take-back, loss/theft, destruction ---------- */
Q("f23-001","2.3",1,"recall","Which DEA form (or its electronic equivalent, CSOS) is used to ORDER Schedule I and II controlled substances?",
 ["DEA Form 222","DEA Form 106","DEA Form 41","DEA Form 224"],0,
 "Form 222 (single-sheet since 2019) or CSOS for C-I/II orders.",
 ["","106 reports theft or significant loss.","41 records destruction.","224 is the pharmacy registration application."],"cfr1305");
Q("f23-002","2.3",1,"recall","DEA Form 106 is used to:",
 ["Report theft or significant loss of controlled substances","Order C-II drugs","Register a new pharmacy","Record destruction of controlled substances"],0,
 "Notify DEA in writing within 1 business day of discovering the theft or significant loss, then file Form 106 within 45 days.",
 ["","That's Form 222.","That's Form 224.","That's Form 41."],"cfr1301");
Q("f23-003","2.3",2,"recall","DEA Form 41 is used to:",
 ["Document the destruction of controlled substances","Report theft","Order C-II drugs","Renew a registration"],0,
 "Form 41 records what was destroyed, by what method, and witnesses.",
 ["","Form 106.","Form 222.","Registrations renew online (Form 224a for pharmacies)."],"cfr1317");
Q("f23-004","2.3",2,"recall","A pharmacy's DEA registration (Form 224) must be renewed every:",
 ["3 years","1 year","5 years","10 years"],0,
 "Retail pharmacy registrations are renewed every 3 years.",
 ["","Not correct.","Not correct.","Not correct."],"cfr1301");
Q("f23-005","2.3",2,"recall","How often must a pharmacy take a complete inventory of all controlled substances under federal law?",
 ["At least every 2 years (biennial)","Every month","Every 5 years","Only when the pharmacy opens"],0,
 "An initial inventory is taken on opening, then at least every 2 years. Many states require annual inventories.",
 ["","Not federally required.","Too long.","Also required biennially."],"cfr1304");
Q("f23-006","2.3",3,"recall","During the biennial inventory, which items require an EXACT count?",
 ["All C-II drugs, and opened C-III–V containers holding more than 1,000 units","Only C-V drugs","Nothing — estimates are always fine","Only unopened bottles"],0,
 "C-III–V may be estimated unless the opened container holds more than 1,000 tablets or capsules.",
 ["","C-II always require an exact count.","C-II require exact counts.","Unopened bottles are counted by container."],"cfr1304");
Q("f23-007","2.3",2,"recall","Upon receiving a C-II order placed on a Form 222, the pharmacy must record:",
 ["The number of containers received and the date received for each item","Only the invoice total","Nothing — the supplier keeps the record","The patient's name"],0,
 "The purchaser records quantity and date received on its copy of the Form 222 (or in the electronic CSOS record).",
 ["","Not sufficient.","Both parties keep records.","Not related."],"cfr1305");
Q("f23-008","2.3",3,"recall","A DEA Form 222 is valid for how long after the date the purchaser executes it?",
 ["60 days","30 days","6 months","1 year"],0,
 "Suppliers may not fill a 222 more than 60 days after execution.",
 ["","Not correct.","Not correct.","Not correct."],"cfr1305");
Q("f23-009","2.3",2,"recall","Records of C-III–V drugs received (invoices) must be:",
 ["Kept for 2 years and readily retrievable, with the date received noted","Thrown away after 30 days","Kept only if requested","Stored at the prescriber's office"],0,
 "Federal records must be kept for 2 years. C-II records are kept separately from all other records.",
 ["","Not allowed.","Required.","Kept at the registered location."],"cfr1304");
Q("f23-010","2.3",3,"scenario","A technician notices 60 oxycodone tablets missing after a count, and theft is suspected. What is the first federal requirement?",
 ["Notify the DEA Field Division Office in writing within 1 business day of discovery","Wait until the next biennial inventory","File Form 41","Report only to the insurance company"],0,
 "Then complete Form 106 within 45 days. Local police are often notified as well.",
 ["","Too late.","41 is destruction.","DEA must be notified."],"cfr1301");
Q("f23-011","2.3",2,"recall","Expired C-II drugs in a retail pharmacy are typically disposed of by:",
 ["Transferring them to a DEA-registered reverse distributor","Flushing them","Throwing them in the trash","Selling them to another pharmacy"],0,
 "The reverse distributor issues a Form 222 (or CSOS order) to the pharmacy for C-II transfers.",
 ["","Not allowed for inventory.","Not allowed.","Not allowed."],"cfr1317");
Q("f23-012","2.3",3,"recall","When a pharmacy sends C-II drugs to a reverse distributor, who issues the DEA Form 222?",
 ["The reverse distributor (the receiving party)","The pharmacy","The manufacturer","The patient"],0,
 "The party RECEIVING C-II drugs always issues the Form 222.",
 ["","The pharmacy is the supplier here.","Not involved.","Not involved."],"cfr1305");
Q("f23-013","2.3",2,"recall","Which may legally collect unused controlled substances from patients (take-back)?",
 ["DEA-registered authorized collectors such as pharmacies with collection receptacles, plus law-enforcement take-back events","Any store","Pharmacy technicians at their homes","Doctors' receptionists"],0,
 "Under 21 CFR 1317, registered manufacturers, distributors, reverse distributors, narcotic treatment programs, hospitals/clinics with an on-site pharmacy, and retail pharmacies may become authorized collectors.",
 ["","Not authorized.","Not authorized.","Not authorized."],"cfr1317");
Q("f23-014","2.3",3,"recall","Pharmacy staff may NOT do which with a take-back collection receptacle?",
 ["Count, sort or inventory the contents","Supervise the receptacle","Install the inner liner","Seal the liner for removal per procedure"],0,
 "Contents must not be counted, sorted or handled individually. Liners are sealed and handled per DEA rules.",
 ["","Allowed.","Allowed.","Allowed."],"cfr1317");
Q("f23-015","2.3",2,"recall","DEA's National Prescription Drug Take Back Days are generally held:",
 ["Twice a year (spring and fall)","Monthly","Once every 5 years","Only on holidays"],0,
 "Held twice yearly, typically in April and October.",
 ["","Not correct.","Not correct.","Not correct."],"dea");
Q("f23-016","2.3",3,"recall","A pharmacy that wants to change its business address must:",
 ["Request a modification of its DEA registration before moving controlled substances","Just move — DEA tracks automatically","Wait until renewal","Get a new NDC"],0,
 "Registration is location-specific.",
 ["","Not allowed.","Must be approved first.","NDCs are for products."],"cfr1301");
Q("f23-017","2.3",2,"recall","CSOS (Controlled Substance Ordering System) allows:",
 ["Electronic ordering of C-I–V with digital certificates, replacing paper Form 222 for C-II","Ordering of OTC products only","Reporting theft","Patient prescriptions"],0,
 "CSOS orders are faster and reduce errors.",
 ["","It's for controlled substances.","Form 106.","Prescriptions use EPCS."],"cfr1305");
Q("f23-018","2.3",3,"recall","Who may sign a DEA Form 222 on behalf of a pharmacy?",
 ["The registrant who signed the most recent registration, or a person granted power of attorney","Any technician","The delivery driver","The wholesaler"],0,
 "Power of attorney must be documented.",
 ["","Only with POA.","Not authorized.","Not authorized."],"cfr1305");
Q("f23-019","2.3",2,"recall","Breakage or spillage of a controlled substance (e.g., a dropped bottle of oxycodone liquid):",
 ["Is documented — it does not count as a theft/loss for Form 106, but the recoverable product is disposed of properly and recorded (e.g., Form 41)","Must be reported on Form 106 always","Doesn't need to be documented","Is reported to FDA MedWatch"],0,
 "DEA guidance: breakage and spillage aren't \"losses\" but must be documented; recoverable product is destroyed and recorded.",
 ["","Not a loss.","Must be documented.","MedWatch is for adverse events."],"cfr1317");
Q("f23-020","2.3",3,"recall","Which statement about C-II record keeping is TRUE?",
 ["C-II records must be kept separate from all other records","C-II records may be mixed with OTC invoices","C-II records are kept for 6 months","C-II records are kept by the patient"],0,
 "C-III–V records may be separate or readily retrievable.",
 ["","Not allowed.","2 years federally.","Not correct."],"cfr1304");

/* ---------- 2.4 Restricted drug programs (pseudoephedrine, REMS) ---------- */
Q("f24-001","2.4",2,"recall","Under the Combat Methamphetamine Epidemic Act (CMEA), the daily retail sales limit of pseudoephedrine base per purchaser is:",
 ["3.6 grams","9 grams","7.5 grams","1 gram"],0,
 "3.6 g per day. 9 g per 30 days (retail). 7.5 g per 30 days for mail order.",
 ["","That's the 30-day retail limit.","That's the 30-day mail-order limit.","Not correct."],"cfr1314");
Q("f24-002","2.4",2,"recall","The 30-day retail purchase limit of pseudoephedrine under CMEA is:",
 ["9 grams","3.6 grams","15 grams","No limit"],0,
 "Purchasers must also show photo ID and sign the logbook.",
 ["","That's the daily limit.","Not correct.","Limits apply."],"cfr1314");
Q("f24-003","2.4",2,"recall","Pseudoephedrine products must be stored:",
 ["Behind the counter or in a locked cabinet","On open shelves","In the refrigerator","With the C-II drugs"],0,
 "Behind-the-counter placement is required for scheduled listed chemical products.",
 ["","Not allowed.","Not required.","Not required."],"cfr1314");
Q("f24-004","2.4",3,"recall","How long must the pseudoephedrine logbook be kept?",
 ["At least 2 years from the date of the last entry","6 months","30 days","10 years"],0,
 "The logbook records name, address, date/time, product, quantity and signature.",
 ["","Too short.","Too short.","Too long."],"cfr1314");
Q("f24-005","2.4",3,"application","A customer wants pseudoephedrine HCl 30 mg tablets. Ignoring the salt-to-base conversion for this question, what is the maximum number of tablets they may buy in one day under the 3.6 g limit?",
 ["120 tablets","90 tablets","300 tablets","30 tablets"],0,
 "3,600 mg ÷ 30 mg = 120 tablets. (In practice, limits apply to pseudoephedrine BASE, so the real salt-form count is slightly higher; stores use built-in lookup tables.)",
 ["","Not correct.","Exceeds the limit.","Too few."],"cfr1314");
Q("f24-006","2.4",2,"recall","A REMS (Risk Evaluation and Mitigation Strategy) is:",
 ["An FDA-required safety program for certain drugs with serious risks","A DEA ordering form","An insurance prior authorization","A compounding standard"],0,
 "REMS may include Medication Guides, communication plans or Elements to Assure Safe Use (ETASU).",
 ["","Not DEA.","Not insurance.","Not USP."],"rems");
Q("f24-007","2.4",2,"recall","iPLEDGE is the REMS program for:",
 ["Isotretinoin","Warfarin","Atorvastatin","Insulin"],0,
 "Isotretinoin causes severe birth defects. Prescribers, pharmacies and patients must enroll; patients who can become pregnant need negative pregnancy tests.",
 ["","No REMS.","No REMS.","No REMS."],"rems");
Q("f24-008","2.4",3,"recall","Which is an example of Elements to Assure Safe Use (ETASU) in a REMS?",
 ["Pharmacy certification and verification before dispensing","A colorful bottle","Lower copay","Free shipping"],0,
 "ETASU can include prescriber/pharmacy certification, patient enrollment, lab monitoring and restricted distribution.",
 ["","Not an ETASU.","Not an ETASU.","Not an ETASU."],"rems");
Q("f24-009","2.4",3,"recall","Lomitapide (Juxtapid), on the Top-240 list, requires:",
 ["A REMS with prescriber certification and pharmacy certification because of liver toxicity risk","Nothing special","DEA Form 222 ordering","Refrigeration only"],0,
 "Juxtapid has a REMS with restricted distribution because of hepatotoxicity.",
 ["","It has a REMS.","Not controlled.","Not the key requirement."],"rems");
Q("f24-010","2.4",3,"recall","The Transmucosal Immediate-Release Fentanyl (TIRF) REMS requires:",
 ["That patients be opioid-tolerant and that pharmacies be enrolled/certified to dispense","No special requirements","Only a pregnancy test","Dispensing only in hospitals"],0,
 "TIRF products are restricted to opioid-tolerant cancer patients.",
 ["","It has a REMS.","Not relevant.","Outpatient pharmacies can enroll."],"rems");
Q("f24-011","2.4",2,"recall","Which REMS component is the MOST common?",
 ["A Medication Guide","Pharmacy certification","Restricted distribution","Mandatory lab tests"],0,
 "Many REMS consist only of a Medication Guide and/or a communication plan.",
 ["","Less common (ETASU).","Less common (ETASU).","Less common (ETASU)."],"rems");
Q("f24-012","2.4",3,"recall","A Medication Guide must be given to the patient:",
 ["With each new prescription AND each refill (when required by labeling or REMS), and on request","Only with the first fill","Only if the patient asks","Only in hospitals"],0,
 "FDA requires Medication Guides each time the drug is dispensed in outpatient settings when required.",
 ["","Required at refills too.","Required regardless.","Required in outpatient settings."],"medguide");

/* ---------- 2.5 FDA recalls ---------- */
Q("f25-001","2.5",1,"recall","A Class I recall involves:",
 ["A reasonable probability that the product will cause serious adverse health consequences or death","A product unlikely to cause harm","Temporary or reversible health effects","A labeling typo with no health risk"],0,
 "Class I is the most serious recall.",
 ["","Class III.","Class II.","Class III or a market withdrawal."],"recalls");
Q("f25-002","2.5",2,"recall","A Class II recall involves a product that:",
 ["May cause temporary or medically reversible health problems, with remote probability of serious harm","Will definitely cause death","Is not likely to cause harm","Has no defect"],0,
 "The middle tier.",
 ["","Class I.","Class III.","Not a recall."],"recalls");
Q("f25-003","2.5",2,"recall","A Class III recall involves a product that:",
 ["Is not likely to cause adverse health consequences","Will cause serious harm","Causes temporary harm","Is counterfeit"],0,
 "Example: minor labeling or packaging violations.",
 ["","Class I.","Class II.","Counterfeits fall under DSCSA/illegitimate product handling."],"recalls");
Q("f25-004","2.5",2,"recall","Which identifier does a pharmacy use to find recalled product on its shelves?",
 ["Lot number (plus NDC and expiration date)","Patient name","Pharmacist's license number","Store phone number"],0,
 "Recalls specify NDC and lot numbers.",
 ["","Not on stock bottles.","Not related.","Not related."],"recalls");
Q("f25-005","2.5",3,"recall","Most drug recalls are:",
 ["Voluntary — initiated by the manufacturer or distributor, often at FDA's request","Ordered by DEA","Decided by the pharmacy","Ordered by the state board"],0,
 "FDA oversees and classifies recalls.",
 ["","DEA doesn't run recalls.","Pharmacies respond to recalls.","State boards don't initiate them."],"recalls");
Q("f25-006","2.5",3,"scenario","A Class I recall reaches the patient level for a lot you dispensed. What should the pharmacy do?",
 ["Pull and quarantine stock, identify affected patients from dispensing records, and contact them per the recall notice","Do nothing until patients complain","Destroy all records","Relabel the product"],0,
 "Recall notices specify the depth (wholesale, retail or consumer level) and the action required.",
 ["","Unsafe.","Records are needed to identify patients.","Not allowed."],"recalls");
Q("f25-007","2.5",2,"recall","A \"market withdrawal\" differs from a recall in that it involves:",
 ["A minor violation not subject to FDA legal action, or no violation","A Class I hazard","DEA seizure","Counterfeit product only"],0,
 "Example: a company removes a product for business reasons.",
 ["","That's a recall.","Not related.","Not related."],"recalls");
Q("f25-008","2.5",2,"recall","Recalled product pulled from the shelf should be:",
 ["Quarantined, clearly labeled, and returned or destroyed per the recall instructions","Placed back on the shelf","Given away","Mixed with expired stock without labels"],0,
 "Segregation prevents accidental dispensing.",
 ["","Never.","Never.","It must be labeled."],"recalls");

/* ---------- 2.6 DSCSA — serialization, tracing, quarantine ---------- */
Q("f26-001","2.6",2,"recall","Under DSCSA, a product identifier on a package includes:",
 ["NDC, serial number, lot number and expiration date (in human-readable form and a 2D data matrix barcode)","Only the NDC","Patient name and address","Pharmacist's signature"],0,
 "This is the \"standardized numerical identifier\" (NDC + serial number) plus lot and expiration.",
 ["","Not enough.","Not related.","Not related."],"dscsa");
Q("f26-002","2.6",2,"recall","What does DSCSA primarily aim to do?",
 ["Build an electronic, interoperable system to identify and trace prescription drugs through the U.S. supply chain","Set drug prices","Schedule controlled substances","Regulate compounding"],0,
 "Enacted in 2013 to protect patients from counterfeit, stolen, contaminated or otherwise harmful drugs.",
 ["","Not price-related.","DEA's role.","USP / FDA 503A/503B."],"dscsa");
Q("f26-003","2.6",3,"recall","Under DSCSA, dispensers must keep transaction information and transaction statements for:",
 ["6 years","2 years","1 year","10 years"],0,
 "Trading partners keep DSCSA documentation for at least 6 years.",
 ["","That's DEA's federal record minimum.","Too short.","Not correct."],"dscsa");
Q("f26-004","2.6",3,"scenario","A pharmacy receives a bottle with a damaged seal and a lot number that doesn't match the shipping documents. Under DSCSA, the product should be:",
 ["Quarantined as suspect product and investigated","Dispensed immediately","Returned to the shelf","Thrown away without documentation"],0,
 "Suspect product is quarantined pending investigation. If it is found to be illegitimate, FDA and trading partners must be notified.",
 ["","Unsafe.","Unsafe.","Documentation is required."],"dscsa");
Q("f26-005","2.6",3,"recall","If a pharmacy determines a product is ILLEGITIMATE (e.g., counterfeit), it must notify FDA and affected trading partners within:",
 ["24 hours","7 days","30 days","6 months"],0,
 "Notification uses FDA Form 3911. The product is quarantined and properly dispositioned.",
 ["","Too long.","Too long.","Too long."],"dscsa");
Q("f26-006","2.6",2,"recall","Which form is used to notify FDA of an illegitimate product under DSCSA?",
 ["FDA Form 3911","DEA Form 106","FDA Form 3500","DEA Form 41"],0,
 "Form 3911 is also used for terminating notifications.",
 ["","DEA theft/loss.","MedWatch voluntary adverse event report.","DEA destruction."],"dscsa");
Q("f26-007","2.6",2,"recall","Under DSCSA, a pharmacy may only buy prescription drugs from:",
 ["Authorized trading partners (properly licensed or registered)","Any online seller","Other patients","Unlicensed brokers"],0,
 "Authorized trading partners hold valid state licenses or FDA registration.",
 ["","Not allowed.","Not allowed.","Not allowed."],"dscsa");
Q("f26-008","2.6",3,"recall","A \"suspect product\" under DSCSA is one with reason to believe it may be:",
 ["Counterfeit, diverted, stolen, intentionally adulterated, subject of a fraudulent transaction, or otherwise unfit to distribute","Brand-name only","Expired next year","Controlled"],0,
 "Suspect product triggers quarantine and investigation.",
 ["","Not related.","Not related.","Not related."],"dscsa");
Q("f26-009","2.6",2,"recall","Which barcode type carries the DSCSA product identifier on prescription drug packages?",
 ["2D data matrix","1D UPC only","QR code for marketing","No barcode"],0,
 "The 2D data matrix encodes NDC/GTIN, serial number, lot and expiration date.",
 ["","Doesn't hold serial or lot data.","Not the DSCSA standard.","A barcode is required."],"dscsa");
Q("f26-010","2.6",3,"recall","Under DSCSA, the documents that travel with each change of ownership are:",
 ["Transaction information (TI) and the transaction statement (TS)","Only the invoice total","The patient's prescription","DEA Form 222 for every drug"],0,
 "Transaction history (TH) requirements ended with enhanced (electronic, interoperable) tracing.",
 ["","Insufficient.","Not related.","Only for C-I/II."],"dscsa");
Q("f26-011","2.6",2,"recall","Who enforces DSCSA?",
 ["FDA","DEA","EPA","CMS"],0,
 "DSCSA is part of the Federal Food, Drug, and Cosmetic Act.",
 ["","Controlled substances.","Environmental waste.","Medicare/Medicaid."],"dscsa");
Q("f26-012","2.6",3,"scenario","A distributor sends a verification request for a product's serial number. Under DSCSA, the dispenser should:",
 ["Respond in a timely manner, verifying whether the product identifier corresponds to the product","Ignore it","Sell the product to another pharmacy first","Destroy the product"],0,
 "Verification of the product identifier is a core DSCSA requirement.",
 ["","Required.","Not allowed.","Not appropriate."],"dscsa");
})();
