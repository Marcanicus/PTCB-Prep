/* Domain 4 · Order Entry & Processing — scenario & calculation set. Original items. */
(function () {
var Q = window.Q;

/* 4.1 — reading prescriptions & calculations */
Q("o41-101","4.1",3,"calc","How many tablets should be dispensed?",
 ["30","15","20","45"],0,"1 tab BID = 2/day × 15 days = 30.",
 ["","Missed the BID.","Not correct.","Used TID."],"calc","metformin 500 mg\nSig: i tab PO bid c meals x 15 days\nDisp: ?");
Q("o41-102","4.1",3,"calc","What is the days' supply?",
 ["25 days","50 days","12 days","100 days"],0,"Inhaler 200 puffs ÷ (2 puffs × 4/day = 8) = 25 days.",
 ["","Used 4 puffs/day.","Not correct.","Used 2 puffs/day."],"calc","albuterol HFA 90 mcg/actuation, 200 actuations\nSig: ii puffs inh q6h prn wheezing (max use)\nDisp: 1 inhaler");
Q("o41-103","4.1",3,"calc","How many mL should be dispensed for the full course?",
 ["150 mL","100 mL","75 mL","300 mL"],0,"7.5 mL × 2/day × 10 days = 150 mL.",
 ["","Used 5 mL.","Forgot BID.","Doubled it."],"calc","cefdinir 250 mg/5 mL\nSig: 7.5 mL PO bid x 10 days");
Q("o41-104","4.1",3,"calc","Translate and calculate: how many tablets are dispensed?",
 ["24","12","18","36"],0,"2 tabs × 3/day × 4 days = 24.",
 ["","Forgot the 2-tablet dose.","Used 3 days.","Used 6 days."],"calc","ibuprofen 400 mg\nSig: ii tabs PO tid pc x 4d\nDisp: ?");
Q("o41-105","4.1",3,"application","What does this sig mean?",
 ["Instill 1 drop in the left eye at bedtime","Instill 1 drop in the right ear at bedtime","Instill 1 drop in both eyes twice daily","Take 1 drop by mouth at bedtime"],0,"OS = left eye, qhs = every night at bedtime. ISMP recommends writing these out.",
 ["","AD = right ear.","OU bid would be both eyes twice daily.","Not oral."],"ismpAbbr","latanoprost 0.005%\nSig: i gtt OS qhs");
Q("o41-106","4.1",3,"calc","How many days will this vial last? (U-100, ignore beyond-use date)",
 ["40 days","20 days","100 days","25 days"],0,"10 mL × 100 units/mL = 1,000 units ÷ 25 units/day = 40 days.",
 ["","Used 50 units/day.","Used 10 units/day.","Not correct."],"calc","insulin glargine U-100, 10 mL vial\nSig: inject 25 units subcut qhs");
Q("o41-107","4.1",3,"calc","A prescription for prednisone 10 mg tablets tapers as written. How many tablets are needed?",
 ["21","12","30","18"],0,"(3 × 3) + (2 × 3) + (1 × 6) = 9 + 6 + 6 = 21.",
 ["","Counted days, not tablets.","Not correct.","Miscounted the last step."],"calc","prednisone 10 mg\nSig: 3 tabs daily x 3 days, then 2 tabs daily x 3 days, then 1 tab daily x 6 days");
Q("o41-108","4.1",3,"calc","Dispense: how many patches?",
 ["10 patches","30 patches","15 patches","4 patches"],0,"Every 72 h = every 3 days. 30 ÷ 3 = 10.",
 ["","Daily.","Every 2 days.","Weekly."],"calc","fentanyl 25 mcg/hr transdermal\nSig: apply 1 patch q72h\nDays' supply requested: 30");
Q("o41-109","4.1",3,"calc","Ordered: 2,000 units of heparin. Available: 5,000 units/mL. How many mL?",
 ["0.4 mL","2.5 mL","4 mL","0.25 mL"],0,"2,000 ÷ 5,000 = 0.4 mL.",
 ["","Inverted.","Decimal error.","Not correct."],"calc");
Q("o41-110","4.1",3,"calc","An IV of 1,000 mL D5W is ordered at 125 mL/hr. How long will it run?",
 ["8 hours","12.5 hours","6 hours","10 hours"],0,"1,000 ÷ 125 = 8 h.",
 ["","Not correct.","Not correct.","Not correct."],"calc");
Q("o41-111","4.1",3,"calc","Infuse 500 mL over 4 hours with a 20 gtt/mL set. Drip rate (round to the nearest whole drop)?",
 ["42 gtt/min","125 gtt/min","25 gtt/min","2,500 gtt/min"],0,"(500 × 20) ÷ 240 = 41.67 → 42 gtt/min.",
 ["","That's mL/hr.","Not correct.","Forgot to divide by minutes."],"calc");
Q("o41-112","4.1",3,"calc","How many grams of hydrocortisone are in 30 g of 2.5% cream?",
 ["0.75 g","7.5 g","0.075 g","12 g"],0,"2.5 g/100 g × 30 g = 0.75 g.",
 ["","Decimal error.","Decimal error.","Not correct."],"calc");
Q("o41-113","4.1",3,"calc","How many mL of a 1:1,000 epinephrine solution contain 0.3 mg?",
 ["0.3 mL","3 mL","0.03 mL","30 mL"],0,"1:1,000 = 1 mg/mL → 0.3 mg = 0.3 mL.",
 ["","Treated it as 0.1 mg/mL.","Treated it as 10 mg/mL.","Not correct."],"calc");
Q("o41-114","4.1",3,"calc","How many mL of 70% isopropyl alcohol are needed to make 500 mL of 35%?",
 ["250 mL","175 mL","350 mL","700 mL"],0,"C1V1 = C2V2 → 70 × V1 = 35 × 500 → V1 = 250 mL.",
 ["","Not correct.","Not correct.","Swapped the concentrations."],"calc");
Q("o41-115","4.1",2,"calc","A patient weighs 70 kg. What is the weight in pounds?",
 ["154 lb","31.8 lb","140 lb","72.2 lb"],0,"70 × 2.2 = 154.",
 ["","Divided instead.","Used 2.","Added 2.2."],"calc");
Q("o41-116","4.1",3,"calc","A child weighs 33 lb. Amoxicillin is ordered at 90 mg/kg/day divided BID. Suspension 400 mg/5 mL. How many mL per dose?",
 ["8.4 mL","16.9 mL","4.2 mL","9.3 mL"],0,"33 ÷ 2.2 = 15 kg × 90 = 1,350 mg/day ÷ 2 = 675 mg/dose ÷ 80 mg/mL = 8.4 mL (8.44).",
 ["","That's the daily volume.","Halved twice.","Not correct."],"calc");
Q("o41-117","4.1",3,"application","Rx: \"ophthalmic soln 1 gtt OU qid.\" Which is correct?",
 ["1 drop in both eyes four times daily","1 drop in the left eye daily","1 drop in each ear four times daily","1 drop in the right eye every other day"],0,"OU = both eyes; qid = 4 times daily.",
 ["","OS daily.","AU.","OD qod."],"ismpAbbr");
Q("o41-118","4.1",2,"recall","Which Roman numeral equals 14?",
 ["XIV","XVI","IVX","XIIII"],0,"X (10) + IV (4) = XIV.",
 ["","16.","Not valid.","Non-standard."],"calc");
Q("o41-119","4.1",3,"calc","A 5 mL bottle of eye drops (20 gtt/mL). Sig: 2 gtts OD tid. Days' supply?",
 ["16 days","33 days","8 days","25 days"],0,"100 drops ÷ (2 × 3 = 6/day) = 16.7 → 16 full days.",
 ["","Used 3 drops/day.","Counted both eyes.","Not correct."],"calc");
Q("o41-120","4.1",3,"calc","How many grams of NaCl are needed to make 250 mL of normal saline (0.9%)?",
 ["2.25 g","22.5 g","0.225 g","9 g"],0,"0.9 g/100 mL × 250 = 2.25 g.",
 ["","Decimal error.","Decimal error.","That's per liter."],"calc");
Q("o41-121","4.1",2,"recall","\"c̄\" on a prescription means:",
 ["With","Without","Before","After"],0,"c̄ = cum (with); s̄ = sine (without).",
 ["","s̄.","a (ante).","p (post)."],"ismpAbbr");
Q("o41-122","4.1",3,"calc","Rx: azithromycin 200 mg/5 mL. Sig: 10 mg/kg on day 1, then 5 mg/kg days 2–5. Child = 20 kg. Total mL for the course?",
 ["15 mL","10 mL","25 mL","5 mL"],0,"Day 1: 200 mg = 5 mL. Days 2–5: 100 mg = 2.5 mL × 4 = 10 mL. Total 15 mL.",
 ["","Missed day 1.","Not correct.","Only day 1."],"calc");
Q("o41-123","4.1",2,"recall","\"po pc\" means:",
 ["By mouth after meals","By mouth before meals","By mouth as needed","Per rectum after meals"],0,"po = by mouth; pc = after meals.",
 ["","ac.","prn.","PR = rectal."],"ismpAbbr");
Q("o41-124","4.1",3,"calc","A patient takes 1 tablet every other day. How many tablets for 30 days?",
 ["15","30","10","60"],0,"30 ÷ 2 = 15. (Write \"every other day\" — QOD is banned.)",
 ["","Daily.","Every 3 days.","Twice daily."],"calc");
Q("o41-125","4.1",3,"calc","How many 250 mg tablets are needed per dose for an order of 0.75 g?",
 ["3","0.3","30","1.5"],0,"0.75 g = 750 mg ÷ 250 = 3.",
 ["","Decimal error.","Decimal error.","Not correct."],"calc");

/* 4.2 — equipment */
Q("o42-101","4.2",3,"scenario","A parent needs to measure 3.75 mL of a liquid antibiotic. Which device should be dispensed?",
 ["An oral syringe marked in 0.25 mL (or finer) increments","A household teaspoon","A 30 mL dosing cup","An insulin syringe"],0,"Oral syringes are the most accurate for small pediatric volumes. Household spoons are inaccurate.",
 ["","Inaccurate.","Too imprecise for 3.75 mL.","Not for oral use, and has a needle."],"ismpHigh");
Q("o42-102","4.2",3,"scenario","A patient using 35 units of U-100 insulin per dose by vial needs syringes. Best choice?",
 ["0.5 mL (50-unit) insulin syringe","0.3 mL (30-unit) insulin syringe","3 mL hypodermic syringe","1 mL tuberculin syringe"],0,"Pick the smallest syringe that holds the full dose for the best accuracy.",
 ["","Too small for 35 units.","Not marked in units.","Not insulin-calibrated."],"dailymed");
Q("o42-103","4.2",2,"scenario","A child struggles to coordinate an albuterol MDI. What supply helps most?",
 ["A spacer with a face mask","A larger needle","A glucose meter","A pill splitter"],0,"Spacers (valved holding chambers) with masks help children get the dose.",
 ["","Not related.","Not related.","Not related."],"dailymed");
Q("o42-104","4.2",2,"application","Which pairing is correct?",
 ["Glucose meter → matching-brand test strips","Inhaler → lancets","Nebulizer → pen needles","Insulin pen → spacer"],0,"Strips are meter-specific.",
 ["","Mismatched.","Mismatched.","Mismatched."],"dailymed");
Q("o42-105","4.2",3,"scenario","Which needle is MOST appropriate for a subcutaneous vaccine (e.g., MMR) in an adult?",
 ["23–25 gauge, 5/8 inch","18 gauge, 1.5 inch","30 gauge, 3/16 inch","22 gauge, 3 inch"],0,"CDC: subcut vaccines use 23–25 G, 5/8 inch needles.",
 ["","Too large.","Too short for vaccine subcut.","Too long."],"cdcAdmin");
Q("o42-106","4.2",3,"scenario","A drug comes as a lyophilized powder vial labeled \"reconstitute with 10 mL sterile water for injection.\" The technician only has bacteriostatic water. What should happen?",
 ["Ask the pharmacist — use only the labeled diluent unless the pharmacist approves an acceptable alternative","Use bacteriostatic water — it's the same","Use tap water","Use 70% alcohol"],0,"Diluents differ (preservatives, compatibility). Follow labeling.",
 ["","Not the same; contains benzyl alcohol.","Never.","Never."],"dailymed");

/* 4.3 — NDC / lot / expiration */
Q("o43-101","4.3",3,"application","Two NDCs: 0093-7180-01 and 0093-7180-10. What differs?",
 ["Package size or type","Manufacturer","Drug strength","Nothing"],0,"Only the third (package) segment changed.",
 ["","The labeler code is the same.","The product code is the same.","The package segment differs."],"ndc");
Q("o43-102","4.3",3,"application","Two NDCs: 0378-1805-01 and 0378-1810-01. What most likely differs?",
 ["Strength or formulation (product segment)","Labeler","Package size","Lot number"],0,"The second (product) segment changed.",
 ["","Same labeler.","Same package code.","Lot isn't in the NDC."],"ndc");
Q("o43-103","4.3",3,"calc","Convert NDC 12345-678-90 (5-3-2) to 11 digits.",
 ["12345-0678-90","012345-678-90","12345-6780-90","12345-678-090"],0,"Add a leading zero to the 3-digit product segment.",
 ["","Labeler is already 5 digits.","The zero goes in front.","Package is already 2 digits."],"ndc");
Q("o43-104","4.3",2,"scenario","During a monthly outdate check (it's March 2027), which bottle must be pulled?",
 ["EXP 02/2027","EXP 03/2028","EXP 12/2027","EXP 06/2027"],0,"02/2027 expired at the end of February 2027.",
 ["","In date.","In date.","In date."],"usp");
Q("o43-105","4.3",3,"scenario","A recall notice lists NDC 00591-0405-01, lot AB1234. The shelf has that NDC with lots AB1234 and AB1299. What should be pulled?",
 ["Only lot AB1234","Both lots","Neither","Every product from that manufacturer"],0,"Recalls are lot-specific unless the notice says otherwise.",
 ["","AB1299 isn't recalled.","AB1234 must be pulled.","Over-broad."],"recalls");
Q("o43-106","4.3",2,"recall","What does a product's lot number identify?",
 ["A specific manufacturing batch","The drug's DEA schedule","The patient","The pharmacy"],0,"Used for recalls and DSCSA tracing.",
 ["","Not related.","Not related.","Not related."],"recalls");

/* 4.4 — returns */
Q("o44-101","4.4",3,"scenario","A will-call prescription has sat for 14 days and the patient isn't answering. Per policy, the technician returns it to stock. Which step is REQUIRED?",
 ["Reverse the insurance claim","Keep the patient label on the vial","Discard the medication","Dispense it to the next patient as is"],0,"Billing for a drug never received is improper. Claims must be reversed.",
 ["","Remove patient information.","Wasteful if still suitable.","Never."],"ptcb");
Q("o44-102","4.4",3,"scenario","A wholesaler mistakenly ships 3 extra bottles of atorvastatin. Best handling?",
 ["Process a credit return with the wholesaler per its return policy","Keep them","Throw them away","Sell them online"],0,"Overstock and errors are credit returns.",
 ["","Improper.","Wasteful.","Illegal."],"ptcb");
Q("o44-103","4.4",3,"scenario","A patient returns unused lisinopril from home and asks for a refund. Under most state rules, the pharmacy:",
 ["Cannot return it to stock; it may be disposed of appropriately","Puts it back on the shelf","Gives it to another patient","Sends it to the wholesaler for credit"],0,"Product integrity can't be verified after it leaves the pharmacy.",
 ["","Not allowed.","Not allowed.","Not eligible."],"ptcb");
Q("o44-104","4.4",2,"application","Short-dated stock that will expire before it can be used is best handled by:",
 ["Returning it for credit if eligible, or quarantining it for the reverse distributor","Relabeling with a later date","Dispensing first without checking","Discarding with regular trash"],0,"Never relabel expiration dates.",
 ["","Illegal.","Risky.","Improper."],"ptcb");
Q("o44-105","4.4",3,"scenario","Expired oxycodone (C-II) needs to go to the reverse distributor. Which is correct?",
 ["The reverse distributor issues a Form 222 (or CSOS order) to the pharmacy","The pharmacy fills out Form 106","The pharmacy flushes it","A technician takes it home for disposal"],0,"The receiving registrant issues the 222.",
 ["","106 is theft or loss.","Not allowed.","Never."],"cfr1305");
})();
