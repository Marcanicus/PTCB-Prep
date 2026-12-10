/* Domain 2 · Federal Requirements — application/scenario set (2.1–2.6). Original items. */
(function () {
var Q = window.Q;

/* 2.1 Hazardous / non-hazardous waste, handling */
Q("f21-201","2.1",3,"recall","Under USP <800>, antineoplastic hazardous drugs that need manipulation beyond counting must be stored:",
 ["Separately, in an externally vented, negative-pressure room","On the regular shelves alphabetically","In the refrigerator with vaccines","In a positive-pressure clean room"],0,
 "USP <800> requires separate storage in a negative-pressure, externally vented room with at least 12 air changes per hour.",
 ["","Not separated or contained.","Mixes HDs with other products.","Positive pressure pushes contamination out."],"usp");
Q("f21-202","2.1",3,"application","Under EPA Subpart P, what happens to a warfarin stock bottle once every tablet has been removed?",
 ["It's considered \"RCRA empty\" and doesn't need triple-rinsing","It must be triple-rinsed with solvent","It must always be managed as acutely hazardous waste","It must be returned to the manufacturer"],0,
 "Subpart P eased the rules: dispensing and stock bottles that held P-listed drugs are RCRA empty once fully emptied.",
 ["","Not required under Subpart P.","Only if residue remains.","Not required."],"epa");
Q("f21-203","2.1",3,"recall","What did EPA's 2019 Subpart P rule do for FDA-approved OTC nicotine replacement products (gum, patches, lozenges)?",
 ["Removed them from the P075 acute hazardous waste listing","Made them C-V controlled","Banned their sale","Required them to be flushed"],0,
 "The P075 listing amendment carved out FDA-approved over-the-counter NRT products.",
 ["","Not controlled.","Not banned.","Flushing hazardous waste is prohibited."],"epa");
Q("f21-204","2.1",2,"application","Under Subpart P, an expired hazardous waste pharmaceutical that may still earn manufacturer credit is called:",
 ["Potentially creditable; it may go to a reverse distributor","Non-creditable; it must go to a hazardous waste facility only","Sewerable","Household waste"],0,
 "Subpart P splits HW pharmaceuticals into potentially creditable (to a reverse distributor) and non-creditable (managed as HW).",
 ["","That's the other category.","Sewering is prohibited.","Not household waste."],"epa");
Q("f21-205","2.1",3,"scenario","A technician breaks a bottle of liquid cyclophosphamide on the floor. What should they do FIRST?",
 ["Warn others away, then use the HD spill kit wearing the required PPE (including two pairs of chemo gloves and a gown)","Wipe it up quickly with paper towels","Mop it with the regular mop","Leave it for the evening cleaners"],0,
 "USP <800> requires trained staff, a spill kit and appropriate PPE. Containing and isolating the area protects others.",
 ["","Without PPE it exposes the technician.","Spreads contamination.","Leaves a hazard for others."],"usp");
Q("f21-206","2.1",2,"recall","Under USP <800>, what is the correct order for cleaning a surface contaminated with hazardous drugs?",
 ["Deactivate → decontaminate → clean → disinfect (when sterile)","Disinfect → clean → deactivate","Clean only","Spray with water"],0,
 "USP <800> lists deactivation, decontamination, cleaning and (for sterile areas) disinfection.",
 ["","Out of order.","Not enough for HD residue.","Not enough."],"usp");
Q("f21-207","2.1",2,"application","When unpacking a shipment of antineoplastic drugs, USP <800> requires the receiver to wear:",
 ["Chemotherapy gloves","No PPE","Only a surgical mask","Sterile gown and full garb"],0,
 "Outer containers can carry HD residue. Chemo-tested gloves are required for receiving antineoplastic HDs.",
 ["","Gloves are required.","Not the key requirement.","Full sterile garb isn't required for receiving."],"usp");
Q("f21-208","2.1",2,"recall","USP <800> requires a closed-system drug-transfer device (CSTD) when:",
 ["Administering antineoplastic HDs, when the dosage form allows","Counting oral tablets","Reconstituting amoxicillin","Labeling vials"],0,
 "CSTDs must be used for administering antineoplastic HDs and should be used during compounding.",
 ["","Not required for counting.","Not an HD.","Not applicable."],"usp");
Q("f21-209","2.1",2,"application","In many pharmacies, which container color is used for RCRA hazardous waste pharmaceuticals?",
 ["Black","Red","Yellow","Blue/white"],0,
 "By common industry convention, black is used for RCRA hazardous pharmaceutical waste. Red is for sharps/biohazard, yellow for trace chemo and blue/white for non-hazardous pharmaceuticals. Always follow the facility's own color policy.",
 ["","Red is sharps/biohazard.","Yellow is trace chemotherapy.","Non-hazardous pharmaceuticals."],"epa");
Q("f21-210","2.1",1,"application","A patient asks how to dispose of used home insulin pen needles. What does FDA recommend?",
 ["An FDA-cleared sharps container, or a heavy-duty plastic household container if one isn't available, then follow local rules","Loose in household trash","Flush them","Recycling bin"],0,
 "FDA's sharps guidance: use a cleared sharps container or a sturdy, leak-resistant household container with a tight lid.",
 ["","Risk of needlesticks.","Never flush sharps.","Never recycle sharps."],"FDA — Safely Using Sharps (Needles and Syringes) at Home");
Q("f21-211","2.1",2,"scenario","A patient with leftover amoxicillin has no take-back site nearby. What does FDA say to do?",
 ["Mix with something unappealing (coffee grounds or cat litter), seal it in a bag and throw it in household trash","Flush it","Give it to a family member","Pour it down the sink"],0,
 "Only drugs on FDA's flush list should be flushed. Others go in the trash using these steps.",
 ["","Amoxicillin is not on the flush list.","Sharing prescriptions is unsafe and illegal.","Not recommended."],"FDA — Disposal of Unused Medicines");
Q("f21-212","2.1",2,"recall","Which product is on FDA's \"flush list\" when a take-back option isn't readily available?",
 ["Used fentanyl transdermal patches","Lisinopril tablets","Amoxicillin suspension","Ibuprofen tablets"],0,
 "FDA lists certain potent opioids (like fentanyl patches) for flushing to prevent accidental exposure.",
 ["","Not on the list.","Not on the list.","Not on the list."],"FDA — Disposal of Unused Medicines (flush list)");

/* 2.2 Controlled substance prescriptions & schedules */
Q("f22-201","2.2",3,"calc","Dr. Anna Brown's DEA number begins AB123456. What must the last (check) digit be?",
 ["3","9","4","6"],0,
 "(1 + 3 + 5) = 9. (2 + 4 + 6) = 12, × 2 = 24. 9 + 24 = 33. The check digit is the last digit: 3.",
 ["","That's just the first sum.","Wrong arithmetic.","Wrong arithmetic."],"calc");
Q("f22-202","2.2",3,"calc","Dr. Paul Jones writes a Rx with DEA number BJ314159_. What check digit makes it valid?",
 ["4","2","9","0"],0,
 "Positions 1,3,5: 3 + 4 + 5 = 12. Positions 2,4,6: 1 + 1 + 9 = 11, × 2 = 22. 12 + 22 = 34 → 4.",
 ["","That's the last digit of 22.","Wrong arithmetic.","Wrong arithmetic."],"calc");
Q("f22-203","2.2",2,"recall","Federally, testosterone products are Schedule:",
 ["III","II","IV","V"],0,
 "Anabolic steroids, including testosterone, are C-III.",
 ["","Too high.","Too low.","Too low."],"cfr1308");
Q("f22-204","2.2",2,"recall","Diphenoxylate/atropine (Lomotil) is federally Schedule:",
 ["V","II","III","Not controlled"],0,
 "Lomotil is C-V. The atropine is added to discourage abuse.",
 ["","Too high.","Too high.","It is controlled."],"cfr1308");
Q("f22-205","2.2",2,"recall","Phenobarbital is federally Schedule:",
 ["IV","II","III","V"],0,
 "Phenobarbital is C-IV.",
 ["","Too high.","Too high.","Too low."],"cfr1308");
Q("f22-206","2.2",3,"recall","A codeine/guaifenesin cough syrup containing no more than 200 mg codeine per 100 mL is federally Schedule:",
 ["V","II","III","IV"],0,
 "Low-concentration codeine preparations are C-V federally. Some states restrict them further.",
 ["","Codeine alone is C-II.","Tylenol #3 tablets are C-III.","Not IV."],"cfr1308");
Q("f22-207","2.2",2,"recall","Acetaminophen/codeine 300/30 mg (Tylenol #3) is federally Schedule:",
 ["III","II","IV","V"],0,
 "Codeine combination tablets with 90 mg or less per dosage unit are C-III.",
 ["","Single-entity codeine is C-II.","Not IV.","Cough syrups can be C-V."],"cfr1308");
Q("f22-208","2.2",2,"recall","Ketamine is federally Schedule:",
 ["III","I","II","IV"],0,
 "Ketamine is C-III. Esketamine (Spravato) is also C-III and has a REMS.",
 ["","It has accepted medical use.","Not II.","Not IV."],"cfr1308");
Q("f22-209","2.2",3,"application","How much of a C-V codeine cough syrup may one person buy without a prescription (where state law allows) in 48 hours?",
 ["No more than 120 mL","No more than 240 mL","No more than 480 mL","Any amount with ID"],0,
 "21 CFR 1306.26: up to 240 mL (48 units) of an opium-containing product, or 120 mL (24 units) of any other C-V, per 48 hours. Codeine is not an opium product for this limit.",
 ["","That limit is for opium-containing products.","Too much.","There is a limit."],"cfr1306");
Q("f22-210","2.2",2,"scenario","A C-III Rx written June 1 with 5 refills has had 2 refills used. The patient returns on December 10. What's correct?",
 ["It can't be filled: C-III–V Rxs expire 6 months after the date written","Fill it; refills remain","Fill it with prescriber's verbal OK only","Fill one final time as a courtesy"],0,
 "Federally, C-III–V prescriptions expire 6 months from the date written (here, December 1), whatever refills remain. A new Rx is needed.",
 ["","Refills don't extend the 6-month limit.","A new Rx is needed.","Not allowed."],"cfr1306");
Q("f22-211","2.2",2,"application","Which item on a paper C-II prescription may a pharmacist NEVER change, even after calling the prescriber?",
 ["The patient's name","The dosage form","The drug strength","The quantity"],0,
 "DEA guidance: the patient name, the drug (except generic substitution) and the prescriber's signature can't be changed.",
 ["","Can be changed after consulting the prescriber.","Can be changed after consulting.","Can be changed after consulting."],"dea");
Q("f22-212","2.2",2,"application","A paper prescription for oxycodone has a rubber-stamped prescriber signature. Is it valid?",
 ["No: paper controlled-substance Rxs must be manually signed by the prescriber","Yes, if the stamp is in ink","Yes, if a nurse initials it","Yes, for C-II only"],0,
 "21 CFR 1306.05: paper CS prescriptions must be signed by the practitioner as they would sign a check.",
 ["","Stamps aren't valid.","Agents can't sign.","Not valid."],"cfr1306");
Q("f22-213","2.2",3,"recall","Under federal law, who shares responsibility for making sure a controlled-substance Rx is issued for a legitimate medical purpose?",
 ["The pharmacist who fills it (\"corresponding responsibility\")","Only the prescriber","Only the patient","The insurer"],0,
 "21 CFR 1306.04: the prescriber is responsible, but a corresponding responsibility rests with the pharmacist.",
 ["","The pharmacist shares it.","Not the patient.","Not the insurer."],"cfr1306");
Q("f22-214","2.2",3,"recall","Since the 2023 MAT Act, what do prescribers need to prescribe buprenorphine for opioid use disorder?",
 ["A current DEA registration with Schedule III authority; the separate \"X-waiver\" was eliminated","A separate X-waiver number on every Rx","Hospital-only prescribing","No DEA registration"],0,
 "The Consolidated Appropriations Act of 2023 removed the DATA-waiver (X) requirement.",
 ["","Eliminated in 2023.","Not hospital-only.","DEA registration is still needed."],"dea");

/* 2.3 Ordering, receiving, storing, loss/theft, destruction */
Q("f23-201","2.3",2,"application","With the single-sheet DEA Form 222, what does the purchasing pharmacy keep?",
 ["A copy of the completed form, with quantities and dates received recorded","Nothing; the supplier keeps the only copy","The original only after DEA returns it","A carbon copy (copy 3)"],0,
 "Since 2019 the 222 is a single sheet. The purchaser makes and keeps a copy and records what was received.",
 ["","The purchaser must keep a copy.","DEA doesn't return it.","The old triplicate form had a copy 3."],"cfr1305");
Q("f23-202","2.3",3,"scenario","Oxycodone shipped from the wholesaler never arrives at the pharmacy. Who is responsible for reporting the in-transit loss to DEA?",
 ["The supplier (shipper)","The pharmacy","The patient","The delivery driver only"],0,
 "21 CFR 1301.74: the supplier reports in-transit losses. The pharmacy should notify the supplier.",
 ["","The supplier reports in-transit loss.","Not involved.","The supplier is the registrant."],"cfr1301");
Q("f23-203","2.3",2,"recall","When a pharmacy takes its biennial inventory, it must note:",
 ["Whether it was taken at the opening or close of business","The employee's home address","The wholesaler's DEA number","Patient names"],0,
 "21 CFR 1304.11: the inventory records the date and whether taken at opening or closing.",
 ["","Not required.","Not required.","Not part of the inventory."],"cfr1304");
Q("f23-204","2.3",3,"application","A drug becomes newly controlled (e.g., moved into Schedule V). What must a pharmacy do?",
 ["Inventory it on the date it becomes controlled","Wait until the next biennial inventory","Destroy existing stock","Return all stock"],0,
 "21 CFR 1304.11(d): newly scheduled substances are inventoried on the effective date.",
 ["","Must be done on the effective date.","Not required.","Not required."],"cfr1304");
Q("f23-205","2.3",2,"recall","How does a pharmacy order C-III–V drugs from a wholesaler?",
 ["Through the normal ordering process; no DEA Form 222 is needed","Only with a DEA Form 222","Only with a DEA Form 41","By sending the patient's Rx"],0,
 "Form 222 (or CSOS) is for C-I and C-II. C-III–V are ordered normally and documented with invoices.",
 ["","222 is for C-II.","41 is for destruction.","Not how ordering works."],"cfr1305");
Q("f23-206","2.3",3,"recall","If a pharmacy destroys controlled substances on-site, DEA requires:",
 ["A DEA Form 41 and two authorized employees to witness the destruction, rendering it non-retrievable","Only a note in the logbook","Flushing in front of a patient","DEA agent presence every time"],0,
 "21 CFR 1317: destruction must be non-retrievable, documented on Form 41 and witnessed by two employees.",
 ["","Not enough documentation.","Not compliant.","Not always required."],"cfr1317");
Q("f23-207","2.3",2,"application","Federal rules let a pharmacy store C-II drugs in a locked cabinet OR:",
 ["Dispersed throughout the stock of non-controlled drugs to deter theft","On an open shelf by the register","In an unlocked drawer","In the break room"],0,
 "21 CFR 1301.75: pharmacies may disperse CS throughout non-controlled stock. Many states require more.",
 ["","Not secure.","Not secure.","Not secure."],"cfr1301");
Q("f23-208","2.3",2,"recall","DEA rules say a registrant should NOT employ, in a role with CS access, a person who:",
 ["Has a felony conviction related to controlled substances","Is under age 25","Has a parking ticket","Is a pharmacy student"],0,
 "21 CFR 1301.76(a), unless DEA grants a waiver.",
 ["","Age isn't the rule.","Not relevant.","Not a bar."],"cfr1301");
Q("f23-209","2.3",3,"scenario","A pharmacy discovers its unused, blank DEA Form 222s were stolen. What should happen?",
 ["Report the loss or theft of the forms to DEA right away","Nothing; they're blank","Order more and say nothing","Report only to the wholesaler"],0,
 "Lost or stolen 222s must be reported to DEA so they can't be used fraudulently.",
 ["","They can be misused.","Must report.","DEA must be notified."],"cfr1305");
Q("f23-210","2.3",2,"recall","CSOS orders require:",
 ["A DEA-issued digital certificate for the person signing","A wet signature on paper","A Form 41","A patient Rx"],0,
 "CSOS replaces the paper 222 with digitally signed electronic orders.",
 ["","That's paper.","For destruction.","Not related."],"cfr1305");
Q("f23-211","2.3",2,"application","When C-III–V drugs arrive from the wholesaler, the pharmacy should:",
 ["Check items against the invoice, record the date received, and keep the invoice at least 2 years","Discard the invoice","Send the invoice to DEA","Record nothing"],0,
 "Receipt records for C-III–V are invoices with the date received, readily retrievable for 2 years.",
 ["","Must keep.","Not sent to DEA.","Records are required."],"cfr1304");
Q("f23-212","2.3",3,"scenario","A pharmacy counts its C-II inventory and finds 30 hydromorphone tablets missing. There's no obvious theft. Which should happen?",
 ["Notify the pharmacist-in-charge; if it's a significant loss, notify DEA in writing within 1 business day and file Form 106","Adjust the count to match","Ignore it until the next inventory","Report only to the state police"],0,
 "Significant losses must be reported to DEA (Form 106). Factors include quantity, pattern and the drug's diversion risk.",
 ["","Falsifying records is illegal.","Delays required reporting.","DEA must be notified."],"cfr1301");

/* 2.4 Restricted drug programs */
Q("f24-201","2.4",2,"recall","Which information must the CMEA logbook record for each pseudoephedrine sale?",
 ["Purchaser's name and address, product, quantity, date and time, and signature","Only the product","Only the purchaser's phone number","Only the receipt number"],0,
 "CMEA requires these entries. The seller also checks government-issued photo ID.",
 ["","Not enough.","Not enough.","Not enough."],"cfr1314");
Q("f24-202","2.4",2,"recall","Under CMEA, mail-order purchases of pseudoephedrine are limited to:",
 ["7.5 g per 30 days","9 g per 30 days","3.6 g per day","15 g per 30 days"],0,
 "The 30-day limit for mail order is lower than the 9 g retail limit.",
 ["","Retail limit.","Daily retail limit.","Too high."],"cfr1314");
Q("f24-203","2.4",2,"calc","Ignoring the salt-to-base conversion, how many 120 mg pseudoephedrine tablets equal the 9 g 30-day retail limit?",
 ["75","90","30","120"],0,
 "9 g = 9,000 mg ÷ 120 mg = 75 tablets.",
 ["","Wrong division.","3.6 g ÷ 120.","Too many: 120 × 120 mg = 14.4 g."],"calc");
Q("f24-204","2.4",2,"application","Which decongestant is NOT covered by CMEA sales limits?",
 ["Phenylephrine","Pseudoephedrine","Ephedrine","Phenylpropanolamine"],0,
 "CMEA covers ephedrine, pseudoephedrine and phenylpropanolamine.",
 ["","Covered.","Covered.","Covered."],"cfr1314");
Q("f24-205","2.4",2,"recall","Under CMEA, a regulated seller must:",
 ["Train employees and self-certify with DEA","Only post a sign","Register customers in a national database personally","Sell only on weekdays"],0,
 "Retailers self-certify and keep training records.",
 ["","Not enough.","Not how it works.","Not a rule."],"cfr1314");
Q("f24-206","2.4",3,"recall","Under iPLEDGE, how much isotretinoin can be dispensed per prescription?",
 ["Up to a 30-day supply, no refills","90-day supply with refills","60-day supply","Unlimited"],0,
 "Each fill needs a new authorization in the iPLEDGE system.",
 ["","Not allowed.","Not allowed.","Not allowed."],"rems");
Q("f24-207","2.4",3,"recall","The Spravato (esketamine) REMS requires that the drug be:",
 ["Given in a certified healthcare setting, with patient monitoring for at least 2 hours after each dose","Dispensed to patients to use at home","Given only by IV","Kept in a home safe"],0,
 "Because of sedation and dissociation, patients use the nasal spray under supervision and can't take it home.",
 ["","Not dispensed for home use.","It's a nasal spray.","Not dispensed."],"rems");
Q("f24-208","2.4",3,"recall","The lenalidomide (Revlimid) REMS centers on:",
 ["Preventing fetal exposure, with certified prescribers and pharmacies","Hearing loss","Hypoglycemia","Opioid overdose"],0,
 "Lenalidomide, like thalidomide, can cause birth defects. Pregnancy testing and contraception are required.",
 ["","Not the risk.","Not the risk.","Not the risk."],"rems");
Q("f24-209","2.4",3,"recall","The mycophenolate REMS warns patients about:",
 ["Pregnancy loss and birth defects","Tooth discoloration","Liver failure from alcohol","Tendon rupture"],0,
 "The REMS includes a Medication Guide and education on contraception.",
 ["","Tetracyclines.","Acetaminophen.","Fluoroquinolones."],"rems");
Q("f24-210","2.4",2,"scenario","A customer bought 3.6 g of pseudoephedrine yesterday and wants 2.4 g more today. Under CMEA, what's correct?",
 ["The sale is allowed if the 30-day total stays at or under 9 g; the daily limit resets each day","Decline: only one purchase per week","Allow any amount","Decline: 3.6 g is a monthly limit"],0,
 "The daily limit is 3.6 g per day. 3.6 + 2.4 = 6.0 g, under the 9 g 30-day limit, so it's allowed (if state law permits).",
 ["","No weekly rule federally.","Limits apply.","3.6 g is the daily limit."],"cfr1314");
Q("f24-211","2.4",2,"application","A pharmacy dispenses a drug whose REMS includes a Medication Guide. What must the technician make sure of?",
 ["The Medication Guide goes out with each dispense, as the REMS and FDA rules require","It's given only on the first fill","It's emailed to the prescriber","It's optional"],0,
 "Medication Guides are given when the drug is dispensed, including refills when required.",
 ["","Required more often.","Given to the patient.","Required."],"medguide");
Q("f24-212","2.4",2,"recall","Which are the three listed chemicals regulated for retail sale under CMEA?",
 ["Ephedrine, pseudoephedrine and phenylpropanolamine","Codeine, morphine and oxycodone","Dextromethorphan, guaifenesin and phenylephrine","Acetaminophen, ibuprofen and naproxen"],0,
 "These are methamphetamine precursors.",
 ["","Those are controlled opioids.","Not CMEA.","Not CMEA."],"cfr1314");

/* 2.5 FDA recalls */
Q("f25-201","2.5",2,"application","A recall notice says it extends \"to the consumer level.\" What does that mean for a pharmacy?",
 ["Patients who received the affected lot must be identified and contacted","Only the wholesaler is involved","Pull shelf stock only","Nothing for pharmacies"],0,
 "Recall depth can be wholesale, retail or consumer (patient). Consumer level is the deepest.",
 ["","Too shallow.","Patients must be contacted too.","Pharmacies must act."],"recalls");
Q("f25-202","2.5",1,"recall","Where does FDA publish recall information weekly?",
 ["The FDA Enforcement Report","The Orange Book","The Federal Register only","DailyMed"],0,
 "The Enforcement Report lists recalls by classification.",
 ["","For equivalence ratings.","Not the main source.","For labeling."],"recalls");
Q("f25-203","2.5",3,"scenario","Several lots of valsartan were recalled because of a nitrosamine impurity (NDMA) linked to long-term cancer risk. How would such a recall typically be classified?",
 ["Class II","Class I","Class III","Market withdrawal"],0,
 "A remote probability of serious harm, or a temporary or reversible effect, fits Class II.",
 ["","For a reasonable chance of serious harm or death.","For unlikely harm.","For minor issues."],"recalls");
Q("f25-204","2.5",3,"scenario","Insulin pens labeled 100 units/mL actually contain 200 units/mL. How would this recall most likely be classified?",
 ["Class I","Class II","Class III","Market withdrawal"],0,
 "Double the insulin concentration could cause severe hypoglycemia or death: a reasonable probability of serious harm.",
 ["","Understates the risk.","Understates the risk.","Not minor."],"recalls");
Q("f25-205","2.5",2,"application","A pharmacy receives a recall notice for a lot it never stocked. What should be done?",
 ["Document that no affected stock was found and file the notice per policy","Throw the notice away","Call DEA","Pull all strengths of the drug"],0,
 "Documentation shows the recall was checked and handled.",
 ["","Should be documented.","Not a DEA matter.","Too broad."],"recalls");
Q("f25-206","2.5",2,"application","How can a pharmacy identify which patients received a recalled lot?",
 ["Use dispensing records (and lot tracking if available) to find patients who got that product","Ask every customer","Check the Orange Book","Wait for patients to call"],0,
 "Records showing NDC (and lot, when captured) allow targeted outreach.",
 ["","Inefficient.","Not related.","Too passive."],"recalls");
Q("f25-207","2.5",1,"application","What should happen to recalled product pulled from the shelf?",
 ["Quarantine it, label it, and return it per the recall instructions","Put it back after a week","Dispense it first","Throw it in regular trash"],0,
 "Recalled stock is segregated and returned as directed for credit or destruction.",
 ["","Never return it to stock.","Never dispense it.","Follow recall instructions."],"recalls");
Q("f25-208","2.5",3,"recall","Under FDA regulations, \"stock recovery\" means:",
 ["Correcting or removing a product that hasn't left the firm's direct control","A Class I recall","A market withdrawal","A DEA seizure"],0,
 "21 CFR 7.3: stock recovery covers product still under the manufacturer's control.",
 ["","Different concept.","Different concept.","Not related."],"recalls");
Q("f25-209","2.5",2,"scenario","A Class III recall is issued for a lot of tablets because the bottle label has a minor typo in the manufacturer's address. Which is likely?",
 ["Pull the lot as instructed; harm is unlikely and patients probably won't need to be contacted","Contact every patient immediately","No action","Report to DEA"],0,
 "Class III means harm is unlikely. Depth is usually retail or wholesale.",
 ["","Probably not needed.","Some action is needed.","Not a DEA matter."],"recalls");
Q("f25-210","2.5",2,"recall","Which is TRUE about who usually starts a drug recall?",
 ["The manufacturer usually recalls voluntarily, sometimes at FDA's request","Only the pharmacy","Only the patient","Only DEA"],0,
 "Most recalls are voluntary actions by the firm.",
 ["","Not the pharmacy.","Not the patient.","Not DEA."],"recalls");

/* 2.6 DSCSA */
Q("f26-201","2.6",2,"recall","The DSCSA \"standardized numerical identifier\" (SNI) is made of:",
 ["The NDC plus a unique serial number","The lot number plus expiration date","The pharmacy's NPI","The patient's Rx number"],0,
 "SNI = NDC + serial number. With lot and expiration, it forms the product identifier.",
 ["","Parts of the product identifier but not the SNI.","Not related.","Not related."],"dscsa");
Q("f26-202","2.6",3,"application","Does dispensing a prescription to a patient count as a DSCSA \"transaction\"?",
 ["No: dispensing to a patient is excluded","Yes: TI must be given to the patient","Only for C-II drugs","Only for refrigerated drugs"],0,
 "DSCSA traces products between trading partners. Patient dispensing is excluded.",
 ["","Patients don't receive TI.","Not related.","Not related."],"dscsa");
Q("f26-203","2.6",3,"application","Under DSCSA, a pharmacy transfers a few tablets to another pharmacy to fill a specific patient's Rx. How is this treated?",
 ["Excluded from the \"transaction\" definition as a dispenser-to-dispenser transfer for a specific patient need","Requires a full T3 like a wholesaler sale","Not allowed under DSCSA","Requires FDA approval"],0,
 "Specific patient need transfers are an exception.",
 ["","Exempt.","Allowed.","No FDA approval needed."],"dscsa");
Q("f26-204","2.6",2,"application","How can a pharmacy confirm that a new wholesaler is an authorized trading partner?",
 ["Check that it holds a valid state or federal wholesale distributor license","Ask for a business card","Check its website","Check its prices"],0,
 "Authorized trading partners must be licensed (wholesalers) or registered (manufacturers).",
 ["","Not verification.","Not verification.","Prices don't prove authorization."],"dscsa");
Q("f26-205","2.6",2,"scenario","A tote arrives with a bottle whose tamper seal is broken and whose label looks reprinted. What should happen?",
 ["Quarantine it as suspect product and start an investigation; don't dispense it","Dispense it if the tablets look right","Return it to the shelf","Throw it away"],0,
 "Suspect product must be quarantined and investigated, including verifying the product identifier with the manufacturer.",
 ["","Never dispense suspect product.","Must be segregated.","Evidence is needed."],"dscsa");
Q("f26-206","2.6",3,"recall","Under the enhanced DSCSA requirements, how is transaction information exchanged?",
 ["Electronically, in a secure, interoperable way, at the package level","On paper invoices only","By phone","Only on request"],0,
 "Enhanced drug distribution security (from Nov 2023, with phased exemptions) needs package-level electronic tracing.",
 ["","Paper is replaced.","Not accepted.","Must accompany each transaction."],"dscsa");
Q("f26-207","2.6",3,"application","After a pharmacy reports illegitimate product to FDA and trading partners, the issue is resolved. What happens next?",
 ["The notification is terminated in consultation with FDA","Nothing; reports stay open forever","Product is returned to stock automatically","The pharmacy pays a fine"],0,
 "DSCSA lets the notification be terminated in consultation with FDA after the issue is resolved.",
 ["","Notifications can be terminated.","Illegitimate product isn't restocked.","Not automatic."],"dscsa");
Q("f26-208","2.6",2,"application","A pharmacy buyer notices a lot of inhalers being sold through a website, far below normal cost, from a seller with no license. What's the DSCSA issue?",
 ["Only buy from authorized trading partners; this may be diverted or counterfeit","None if the price is good","DSCSA covers only controlled drugs","DSCSA covers only vaccines"],0,
 "Unusually low prices from unlicensed sellers are a classic suspect-product red flag.",
 ["","Price isn't the test.","Covers most Rx drugs.","Covers most Rx drugs."],"dscsa");
Q("f26-209","2.6",2,"recall","Which law created the DSCSA tracing system?",
 ["The Drug Quality and Security Act of 2013 (Title II)","The Controlled Substances Act of 1970","HIPAA (1996)","The Poison Prevention Packaging Act"],0,
 "DSCSA is Title II of the DQSA, signed in 2013.",
 ["","Created DEA schedules.","Privacy.","Child-resistant packaging."],"dscsa");
Q("f26-210","2.6",2,"scenario","A manufacturer says a serial number scanned on a bottle doesn't exist in its system. What does this suggest?",
 ["Possible counterfeit (illegitimate) product: quarantine and notify per DSCSA","A printer error to ignore","The product is fine","A DEA issue only"],0,
 "A serial number the manufacturer never assigned is strong evidence of illegitimate product.",
 ["","Must be investigated.","Can't be assumed.","FDA, not DEA, handles DSCSA."],"dscsa");
})();
