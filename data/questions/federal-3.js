/* Domain 2 · Federal Requirements — scenario set. Original items. */
(function () {
var Q = window.Q;

/* 2.1 */
Q("f21-101","2.1",3,"scenario","A pharmacy has a partially used warfarin 5 mg stock bottle that expired. Under EPA Subpart P, the technician should:",
 ["Place it in the designated hazardous waste pharmaceutical container (it's P-listed); never sewer it","Flush it","Throw it in the regular trash","Return it to the shelf"],0,
 "Warfarin above 0.3% is P-listed (P001). Healthcare facilities can't sewer hazardous waste pharmaceuticals.",
 ["","Sewering is banned.","Not allowed for hazardous waste.","Expired product must be removed."],"epa");
Q("f21-102","2.1",2,"scenario","A delivery box of methotrexate arrives with a crushed corner and damp packaging. What's the safest approach?",
 ["Treat it as potentially contaminated: wear chemo gloves, open in the designated area, and follow the hazardous drug spill/damaged-package procedure","Open it at the front counter with bare hands","Refuse to touch it and leave it in the aisle","Shake it to check for leaks"],0,
 "USP <800> requires procedures for damaged hazardous-drug shipments.",
 ["","Exposure risk.","Creates a hazard for others.","Spreads contamination."],"usp");
Q("f21-103","2.1",2,"application","Which item belongs in a sharps container?",
 ["A used insulin pen needle","An empty pill bottle","A used alcohol pad wrapper","An expired paper label"],0,"Needles and lancets go in sharps containers.",
 ["","Regular trash or recycling.","Regular trash.","Shred if it has PHI; otherwise trash."],"cdcAdmin");

/* 2.2 */
Q("f22-101","2.2",3,"scenario","A patient brings a paper Rx for Adderall 20 mg #60 with \"Refills: 2.\" What should happen?",
 ["Fill the original quantity only; C-II refills are not allowed — the prescriber must issue new Rxs","Fill 180 tablets","Fill it and add 2 refills to the profile","Refuse the entire prescription"],0,
 "The refill authorization on a C-II is void. The prescription itself may still be filled if otherwise valid.",
 ["","Exceeds the quantity.","C-II refills are prohibited.","The original quantity can be filled."],"cfr1306");
Q("f22-102","2.2",3,"scenario","A faxed Rx for oxycodone 10 mg arrives for an outpatient (not hospice, LTCF or infusion). What's correct?",
 ["The fax can be used to prepare the order, but the original signed Rx (or EPCS) must be presented before dispensing","Dispense from the fax","Fax C-II Rxs are never accepted for any purpose","Call it in as an emergency"],0,
 "Faxed C-IIs may only serve as the original for the hospice, LTCF and home infusion exceptions.",
 ["","Not for routine outpatients.","It may be used for preparation.","Emergency rules are separate and narrow."],"cfr1306");
Q("f22-103","2.2",3,"scenario","Dr. Kim calls in an emergency oxycodone Rx on Monday. By when must the written or electronic follow-up be received?",
 ["Within 7 days (by the following Monday)","Within 72 hours","Within 30 days","No follow-up is needed"],0,
 "If not received, the pharmacist must notify DEA.",
 ["","72 hours is the partial-fill rule.","Too long.","It's required."],"cfr1306");
Q("f22-104","2.2",3,"calc","Which DEA number could be valid for Dr. Susan Ortiz?",
 ["BO6125416","BS6125416","BO6125413","AO6125410"],0,
 "Digits 6 1 2 5 4 1 | check: (6 + 2 + 4) = 12; 2 × (1 + 5 + 1) = 14; 12 + 14 = 26 → last digit 6 matches the 7th digit. Second letter O matches Ortiz.",
 ["","Second letter must be O (Ortiz), not her first initial.","Check digit should be 6.","Check digit should be 6."],"dea");
Q("f22-105","2.2",2,"scenario","A patient wants to transfer remaining refills of alprazolam to another pharmacy. It was already transferred once from a third pharmacy. They don't share a real-time database. What applies?",
 ["It cannot be transferred again; the patient needs a new prescription","It can be transferred unlimited times","Transfer half","The technician can transfer it alone"],0,
 "C-III–V refills may be transferred only once between pharmacies without a shared real-time database.",
 ["","Not allowed.","Not a rule.","Pharmacist-to-pharmacist communication is required."],"cfr1306");
Q("f22-106","2.2",3,"scenario","A patient in hospice needs morphine oral solution. The prescriber faxes the C-II Rx noting \"hospice patient.\" What applies?",
 ["The faxed Rx may serve as the original","An original paper Rx must be mailed first","It must be phoned in","Hospice patients can't receive C-II"],0,"Hospice is one of the three fax exceptions.",
 ["","Not required.","Not required.","Not true."],"cfr1306");
Q("f22-107","2.2",3,"scenario","A pharmacy has only 20 of 60 hydrocodone/APAP tablets ordered on a C-II Rx (the patient didn't request a partial). What must happen?",
 ["Dispense 20 and note it; the remaining 40 must be supplied within 72 hours, or that portion is void and the prescriber is notified","Dispense 20 and hold the rest for 30 days","Dispense 20 and create a refill","Cancel the whole Rx"],0,"Pharmacy-inability partial-fill rule.",
 ["","30 days applies to patient/prescriber-requested partials.","C-II can't be refilled.","Partial filling is allowed."],"cfr1306");
Q("f22-108","2.2",2,"application","Which is NOT required on a controlled-substance prescription under federal law?",
 ["Patient's date of birth","Prescriber's DEA number","Patient's address","Date issued"],0,
 "DOB isn't a federal element (many states and pharmacies require it anyway).",
 ["","Required.","Required.","Required."],"cfr1306");
Q("f22-109","2.2",3,"recall","A nurse practitioner's DEA registration usually begins with which letter?",
 ["M","A","F","X"],0,"Mid-level practitioners: M.",
 ["","Practitioner/registrant.","Practitioner/registrant.","X numbers were used for DATA-waived buprenorphine prescribing, which ended in 2023."],"dea");

/* 2.3 */
Q("f23-101","2.3",3,"scenario","Monday morning a pharmacist finds the back door forced open and C-II drugs missing. Which sequence is correct?",
 ["Notify DEA in writing within 1 business day, notify police, then complete DEA Form 106 within 45 days","Complete Form 41 within 30 days","Wait until the biennial inventory","Call the wholesaler only"],0,"Theft and significant loss rules.",
 ["","Form 41 is destruction.","Too late.","DEA must be notified."],"cfr1301");
Q("f23-102","2.3",3,"scenario","A new pharmacy opens on June 1. When must its first controlled-substance inventory be taken?",
 ["On the date it first engages in business with controlled substances (initial inventory), then at least every 2 years","After 1 year","After the first DEA inspection","Never"],0,"Initial inventory, then biennial.",
 ["","Not correct.","Not correct.","Required."],"cfr1304");
Q("f23-103","2.3",3,"scenario","During the biennial inventory, an opened bottle of 1,000 alprazolam tablets is about half full. How should it be counted?",
 ["An estimated count is acceptable (C-IV, container holds 1,000 — not more than 1,000)","Exact count required because it's C-IV","Skip it","Count only unopened bottles"],0,
 "C-III–V may be estimated unless the opened container held MORE than 1,000 units.",
 ["","Exact counts are required for C-II and >1,000-unit opened C-III–V containers.","All must be inventoried.","Opened bottles are inventoried too."],"cfr1304");
Q("f23-104","2.3",2,"scenario","A tote from the wholesaler contains oxycodone ordered on a Form 222. What should the receiving pharmacist do?",
 ["Check the contents against the 222 and record the quantity and date received for each item","Sign the driver's sheet and shelve it unchecked","Return the 222 to the supplier","File the invoice with OTC invoices"],0,"Accurate receiving records are required.",
 ["","Required checks.","The purchaser keeps its record.","C-II records are kept separately."],"cfr1305");
Q("f23-105","2.3",2,"scenario","A patient asks where to dispose of leftover hydrocodone. The pharmacy has a DEA-registered collection receptacle. What can staff do?",
 ["Direct the patient to drop it in the receptacle themselves; staff don't handle or count it","Take it and count it into stock","Flush it for the patient","Put it in the C-II safe"],0,"Collected substances aren't inventoried or handled individually.",
 ["","Never re-dispense collected drugs.","Not the pharmacy's role.","Not allowed."],"cfr1317");
Q("f23-106","2.3",3,"application","A Form 222 was signed (executed) on March 1. What is the last day the supplier may fill it?",
 ["April 30 (60 days)","March 31","June 1","March 8"],0,"222 forms are valid for 60 days after execution.",
 ["","30 days.","90 days.","7 days."],"cfr1305");

/* 2.4 */
Q("f24-101","2.4",3,"scenario","A customer bought 3.6 g of pseudoephedrine today and returns this afternoon for one more box. What should the technician do?",
 ["Decline the sale — the daily 3.6 g limit has been reached","Sell it if they show ID again","Sell it to a family member standing next to them","Sell a smaller box"],0,"The CMEA daily limit is per purchaser per day.",
 ["","ID doesn't reset the limit.","A straw purchase is illegal.","Any amount exceeds the limit."],"cfr1314");
Q("f24-102","2.4",2,"scenario","A pseudoephedrine buyer doesn't have a government-issued photo ID. The sale should be:",
 ["Declined","Completed with a verbal name","Completed if under 3.6 g","Completed with a credit card as ID"],0,"CMEA requires an identification document.",
 ["","Insufficient.","ID is still required.","Not valid ID."],"cfr1314");
Q("f24-103","2.4",3,"scenario","A patient brings an isotretinoin Rx 9 days after the iPLEDGE pregnancy test and authorization. The iPLEDGE system shows the fill window has passed. What happens?",
 ["The pharmacy can't dispense; the patient must re-qualify per iPLEDGE rules","Dispense anyway","Dispense half","Call it a partial fill"],0,"REMS ETASU restrict dispensing to the authorized window.",
 ["","Violates the REMS.","Not allowed.","Not applicable."],"rems");
Q("f24-104","2.4",2,"recall","Which drug class has a shared REMS focused on prescriber education and patient counseling materials for pain management?",
 ["Opioid analgesics","Statins","ACE inhibitors","PPIs"],0,"The Opioid Analgesic REMS.",
 ["","No REMS.","No REMS.","No REMS."],"rems");

/* 2.5 */
Q("f25-101","2.5",3,"scenario","An FDA Class II recall arrives for a lot of metformin ER at the retail level. What should the pharmacy do?",
 ["Check inventory for the lot, quarantine it, and return it per the notice; contact patients only if the notice specifies consumer level","Contact every metformin patient immediately","Ignore it — Class II is minor","Destroy all metformin"],0,"Follow the notice's depth and instructions.",
 ["","Only if consumer-level.","Class II still requires action.","Over-broad."],"recalls");
Q("f25-102","2.5",2,"application","Which scenario is MOST likely a Class I recall?",
 ["Tablets labeled as 10 mg actually contain 100 mg of a narrow-margin drug","A typo in the patient leaflet","A bottle with a faded logo","A dented outer carton"],0,"Serious harm or death is probable.",
 ["","Class III or a market withdrawal.","Class III.","Not likely a recall."],"recalls");

/* 2.6 */
Q("f26-101","2.6",3,"scenario","A pharmacy is offered brand-name inhalers at 60% off by an unlicensed online broker. Under DSCSA, the pharmacy should:",
 ["Decline — only buy from authorized trading partners","Buy them; the price is good","Buy and check later","Buy a small test quantity"],0,"Unauthorized sources are a major counterfeit risk.",
 ["","Violates DSCSA.","Violates DSCSA.","Still violates DSCSA."],"dscsa");
Q("f26-102","2.6",3,"scenario","A product scans with a serial number that the manufacturer says was never issued. This product is now considered:",
 ["Suspect, likely illegitimate — quarantine, investigate, and notify FDA (Form 3911) and partners within 24 hours if confirmed illegitimate","Fine to dispense","Expired","A Class III recall"],0,"Product identifier mismatch triggers DSCSA procedures.",
 ["","Never dispense.","Not related.","Not a recall."],"dscsa");
Q("f26-103","2.6",2,"recall","How long must a pharmacy keep DSCSA transaction documents?",
 ["6 years","2 years","1 year","Until the product expires"],0,"DSCSA retention is 6 years.",
 ["","DEA records.","Too short.","Not the rule."],"dscsa");
Q("f26-104","2.6",3,"application","Which is part of the DSCSA \"product identifier\" but NOT part of the 10-digit NDC?",
 ["Serial number","Labeler code","Product code","Package code"],0,"The serial number makes each package unique.",
 ["","Part of the NDC.","Part of the NDC.","Part of the NDC."],"dscsa");
})();
