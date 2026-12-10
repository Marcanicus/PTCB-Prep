/* Domain 4 · Order Entry & Processing — 4.1 sig codes/terminology/calcs, 4.2 equipment, 4.3 NDC/lot/exp, 4.4 returns. Original items. */
(function () {
var Q = window.Q;

/* ---------- 4.1 Sig codes, abbreviations, terminology, calculations ---------- */
Q("o41-001","4.1",1,"recall","\"t.i.d.\" means:",
 ["Three times a day","Twice a day","Four times a day","Every third day"],0,"From the Latin ter in die.",
 ["","b.i.d.","q.i.d.","Not correct."],"ismpAbbr");
Q("o41-002","4.1",1,"recall","\"a.c.\" means:",
 ["Before meals","After meals","At bedtime","As needed"],0,"Ante cibum. p.c. = after meals.",
 ["","p.c.","h.s. (error-prone — write \"bedtime\").","p.r.n."],"ismpAbbr");
Q("o41-003","4.1",2,"application","Translate: \"i tab PO q4-6h prn pain, NTE 6 tabs/24h.\"",
 ["Take 1 tablet by mouth every 4 to 6 hours as needed for pain; do not exceed 6 tablets in 24 hours","Take 1 tablet 4 to 6 times daily","Take 4–6 tablets every hour","Take 1 tablet under the tongue every 4–6 hours"],0,
 "q = every, prn = as needed, NTE = not to exceed.",
 ["","Misreads q4-6h.","Not correct.","PO = by mouth, not sublingual."],"ismpAbbr");
Q("o41-004","4.1",2,"recall","\"OU\" (error-prone) refers to:",
 ["Both eyes","Both ears","Right eye","Left ear"],0,
 "OD = right eye, OS = left eye, OU = both eyes. ISMP recommends writing them out.",
 ["","AU.","OD.","AS."],"ismpAbbr");
Q("o41-005","4.1",2,"recall","\"NPO\" means:",
 ["Nothing by mouth","Normal by mouth","No pain, ok","New prescription order"],0,"Nil per os.",
 ["","Not correct.","Not correct.","Not correct."],"ismpAbbr");
Q("o41-006","4.1",2,"recall","\"gtt\" stands for:",
 ["Drop(s)","Gram","Gallon","Gargle"],0,"From the Latin gutta.",
 ["","g.","gal.","Not standard."],"ismpAbbr");
Q("o41-007","4.1",2,"recall","\"ung\" refers to:",
 ["Ointment","Under the tongue","Urgent","Unit"],0,"Unguentum.",
 ["","SL.","Stat.","Write \"unit.\""],"ismpAbbr");
Q("o41-008","4.1",2,"recall","\"stat\" means:",
 ["Immediately","Daily","Static","Every other day"],0,"From the Latin statim — give right away.",
 ["","Not correct.","Not correct.","Not correct (and QOD is on the Do Not Use list)."],"ismpAbbr");
Q("o41-009","4.1",2,"recall","The prefix \"hepat-\" refers to the:",
 ["Liver","Kidney","Heart","Stomach"],0,"Hepatitis = liver inflammation.",
 ["","nephr-/ren-.","cardi-.","gastr-."],"ptcb");
Q("o41-010","4.1",2,"recall","\"Nephrotoxic\" means toxic to the:",
 ["Kidneys","Nerves","Liver","Lungs"],0,"nephr- = kidney.",
 ["","neur-.","hepat-.","pulm-/pneum-."],"ptcb");
Q("o41-011","4.1",2,"recall","The suffix \"-itis\" means:",
 ["Inflammation","Removal","Pain","Study of"],0,"e.g., arthritis, dermatitis.",
 ["","-ectomy.","-algia.","-ology."],"ptcb");
Q("o41-012","4.1",2,"recall","\"Bradycardia\" means:",
 ["Slow heart rate","Fast heart rate","Low blood pressure","Irregular breathing"],0,"brady- = slow, cardi- = heart. Tachycardia = fast.",
 ["","Tachycardia.","Hypotension.","Not correct."],"ptcb");
Q("o41-013","4.1",2,"recall","\"Hyperglycemia\" means:",
 ["High blood sugar","Low blood sugar","High blood pressure","High potassium"],0,"hyper- = above, glyc- = sugar, -emia = blood.",
 ["","Hypoglycemia.","Hypertension.","Hyperkalemia."],"ptcb");
Q("o41-014","4.1",3,"calc","How many tablets should be dispensed? Sig: \"ii tabs PO stat, then i tab PO daily x 4 days.\"",
 ["6","5","4","8"],0,"2 (stat) + 1 × 4 = 6 tablets. (Like a Z-Pak.)",
 ["","Missed one of the stat tablets.","Missed the stat dose.","Doubled the daily doses."],"calc");
Q("o41-015","4.1",3,"calc","A taper: \"40 mg daily x 3 days, then 30 mg x 3 days, then 20 mg x 3 days, then 10 mg x 3 days\" using 10 mg tablets. How many tablets?",
 ["30","12","40","24"],0,"(4 + 3 + 2 + 1) tablets × 3 days = 30 tablets.",
 ["","Counted days, not tablets.","Not correct.","Not correct."],"calc");
Q("o41-016","4.1",2,"calc","How many mL in 2 tablespoons?",
 ["30 mL","10 mL","15 mL","60 mL"],0,"1 tbsp = 15 mL.",
 ["","Used tsp.","Only 1 tbsp.","Used fl oz."],"calc");
Q("o41-017","4.1",3,"calc","An inhaler contains 200 actuations. Sig: \"2 puffs q.i.d.\" Days' supply?",
 ["25 days","50 days","100 days","12 days"],0,"2 × 4 = 8 puffs/day. 200 ÷ 8 = 25 days.",
 ["","Used 4 puffs per day.","Used 2 puffs per day.","Not correct."],"calc");
Q("o41-018","4.1",3,"calc","Ophthalmic solution 5 mL; assume 20 drops/mL. Sig: \"1 gtt OU b.i.d.\" Days' supply?",
 ["25 days","50 days","100 days","12 days"],0,"5 × 20 = 100 drops. 1 drop × 2 eyes × 2/day = 4 drops/day → 25 days.",
 ["","Forgot both eyes.","Forgot both eyes and BID.","Not correct."],"calc");
Q("o41-019","4.1",2,"recall","\"q.h.s.\" (error-prone) is intended to mean:",
 ["Every night at bedtime","Every hour","Every half-strength dose","Every other day"],0,"Write \"nightly at bedtime.\"",
 ["","Not correct.","Not correct.","Not correct."],"ismpAbbr");
Q("o41-020","4.1",3,"calc","A patient needs 0.4 mg. Available: 0.2 mg tablets. How many tablets per dose?",
 ["2","0.5","4","20"],0,"0.4 ÷ 0.2 = 2.",
 ["","Inverted.","Not correct.","Decimal slip."],"calc");
Q("o41-021","4.1",3,"calc","A 2 g dose is ordered. How many 500 mg capsules?",
 ["4","2","0.25","40"],0,"2 g = 2,000 mg ÷ 500 = 4.",
 ["","Not correct.","Inverted.","Decimal slip."],"calc");
Q("o41-022","4.1",2,"recall","\"p.r.n.\" means:",
 ["As needed","Every evening","By rectum","Before noon"],0,"Pro re nata.",
 ["","Not correct.","PR = per rectum.","Not correct."],"ismpAbbr");
Q("o41-023","4.1",2,"recall","\"SL\" means:",
 ["Sublingual (under the tongue)","Slow release","Subcutaneous","Solution"],0,"e.g., nitroglycerin SL.",
 ["","SR.","subcut.","soln."],"ismpAbbr");
Q("o41-024","4.1",2,"recall","\"q.o.d.\" is on the Do Not Use list. What should be written instead?",
 ["Every other day","Every day","Four times daily","Every hour"],0,"QOD was confused with QD and QID.",
 ["","Opposite.","Not correct.","Not correct."],"tjc");
Q("o41-025","4.1",3,"recall","The symbol \"ss\" on an older prescription means:",
 ["One-half","Sliding scale","Single strength","Suspension"],0,"Apothecary \"semis.\" ISMP lists it as error-prone (mistaken for 55).",
 ["","Also an error-prone meaning.","Not correct.","susp."],"ismpAbbr");
Q("o41-026","4.1",3,"calc","Rx: \"Lantus 30 units subcut daily.\" Dispense 1 box of 5 × 3 mL pens (U-100). Days' supply? (ignore priming/BUD)",
 ["50 days","30 days","100 days","10 days"],0,"5 × 3 mL × 100 = 1,500 units ÷ 30 = 50 days.",
 ["","Not correct.","Not correct.","Counted only one pen."],"calc");
Q("o41-027","4.1",2,"recall","\"Dyspnea\" means:",
 ["Difficulty breathing","Difficulty swallowing","Painful urination","Indigestion"],0,"dys- = difficult, -pnea = breathing.",
 ["","Dysphagia.","Dysuria.","Dyspepsia."],"ptcb");
Q("o41-028","4.1",2,"recall","\"Hypokalemia\" refers to low blood:",
 ["Potassium","Sodium","Calcium","Glucose"],0,"Kalium = potassium.",
 ["","Hyponatremia.","Hypocalcemia.","Hypoglycemia."],"ptcb");
Q("o41-029","4.1",3,"calc","A child weighs 44 lb. Dose: 15 mg/kg/day divided q12h. How many mg per dose?",
 ["150 mg","300 mg","330 mg","660 mg"],0,"44 ÷ 2.2 = 20 kg × 15 = 300 mg/day ÷ 2 = 150 mg per dose.",
 ["","Daily total, not per dose.","Used lb × 15 ÷ 2.","Used pounds."],"calc");
Q("o41-030","4.1",3,"calc","How many grams of dextrose are in 500 mL of D5W?",
 ["25 g","5 g","50 g","2.5 g"],0,"D5W = 5% dextrose = 5 g/100 mL × 500 = 25 g.",
 ["","Per 100 mL.","Used 10%.","Decimal slip."],"calc");
Q("o41-031","4.1",3,"calc","How much sodium chloride is in 1 L of 0.9% NS?",
 ["9 g","0.9 g","90 g","900 mg"],0,"0.9 g/100 mL × 1,000 mL = 9 g.",
 ["","Per 100 mL.","Decimal slip.","Same as 0.9 g — per 100 mL."],"calc");
Q("o41-032","4.1",2,"recall","\"Rx\" on a prescription is derived from Latin meaning:",
 ["Recipe — \"take thou\"","Reaction","Relieve","Refill"],0,"Historical origin.",
 ["","Not correct.","Not correct.","Not correct."],"ptcb");
Q("o41-033","4.1",3,"calc","Rx: amoxicillin 400 mg/5 mL, 1 tsp BID x 10 days. What volume should be dispensed?",
 ["100 mL","50 mL","150 mL","200 mL"],0,"5 mL × 2 × 10 = 100 mL.",
 ["","Missed BID.","Not correct.","Doubled."],"calc");
Q("o41-034","4.1",2,"recall","\"DAW\" on a prescription stands for:",
 ["Dispense as written","Drug administration warning","Daily as wanted","Discard after week"],0,"Used for substitution instructions (e.g., brand medically necessary).",
 ["","Not correct.","Not correct.","Not correct."],"orange");
Q("o41-035","4.1",3,"recall","The FDA Orange Book is used to determine:",
 ["Therapeutic equivalence of generics (e.g., \"AB\" ratings) for substitution","Drug prices","DEA schedules","Vaccine schedules"],0,
 "AB-rated generics are considered therapeutically equivalent to the reference product.",
 ["","Not correct.","21 CFR 1308.","CDC/ACIP."],"orange");
Q("o41-036","4.1",2,"calc","How many mL in 1 fluid ounce (standard pharmacy rounding)?",
 ["30 mL","5 mL","15 mL","100 mL"],0,"1 fl oz ≈ 29.57 mL, rounded to 30 mL in practice.",
 ["","tsp.","tbsp.","Not correct."],"calc");
Q("o41-037","4.1",3,"calc","A patient uses 1 patch every 72 hours. How many patches for 30 days?",
 ["10","15","30","5"],0,"30 days ÷ 3 days = 10 patches.",
 ["","Every 48 hours.","Daily.","Not correct."],"calc");
Q("o41-038","4.1",3,"calc","Convert 98.6 °F to °C.",
 ["37 °C","32 °C","42 °C","35 °C"],0,"(98.6 − 32) × 5/9 = 37 °C.",
 ["","Not correct.","Not correct.","Not correct."],"calc");

/* ---------- 4.2 Equipment & supplies for administration ---------- */
Q("o42-001","4.2",2,"recall","A spacer used with a metered-dose inhaler (MDI) helps by:",
 ["Improving delivery of medicine to the lungs and reducing deposits in the mouth","Replacing the inhaler","Turning it into a nebulizer","Counting doses"],0,"Especially helpful for children and for coordination problems.",
 ["","Used with, not instead of.","Different device.","Not its purpose."],"dailymed");
Q("o42-002","4.2",2,"recall","Which needle has the SMALLEST diameter?",
 ["30 gauge","18 gauge","22 gauge","25 gauge"],0,"Higher gauge number = thinner needle.",
 ["","Largest of these.","Medium.","Thicker than 30."],"cdcAdmin");
Q("o42-003","4.2",2,"recall","Insulin syringes are calibrated in:",
 ["Units (for U-100 insulin)","mg","mL only","Drops"],0,"Common sizes: 0.3 mL (30 units), 0.5 mL (50 units), 1 mL (100 units).",
 ["","Not correct.","They're marked in units.","Not correct."],"dailymed");
Q("o42-004","4.2",3,"recall","Which supply should be used when withdrawing medication from a glass ampule?",
 ["A filter needle (or filter straw)","A regular needle with no filter","An oral syringe","A nebulizer cup"],0,"Filter needles catch glass particles. Change to a regular needle before administering.",
 ["","Risk of injecting glass.","Not for injectables.","Not related."],"usp");
Q("o42-005","4.2",2,"recall","Oral syringes help prevent errors because they:",
 ["Can't connect to IV lines and are labeled \"oral use only\"","Are sterile","Hold more medicine","Are cheaper"],0,"A forcing function against wrong-route errors.",
 ["","Sterility isn't the point.","Not the point.","Not the point."],"ismpHigh");
Q("o42-006","4.2",2,"recall","A diabetic patient using a glucose meter needs which supplies?",
 ["Test strips, lancets and a lancing device","Spacers","Filter needles","Nebulizer tubing"],0,"Strips must match the meter brand.",
 ["","Inhaler accessory.","Ampule accessory.","Breathing accessory."],"dailymed");
Q("o42-007","4.2",2,"recall","A nebulizer is used to:",
 ["Turn liquid medicine (e.g., albuterol solution) into a mist to inhale","Measure blood pressure","Inject insulin","Check blood sugar"],0,"Useful for young children and severe respiratory illness.",
 ["","Sphygmomanometer.","Pen or syringe.","Glucometer."],"dailymed");
Q("o42-008","4.2",3,"recall","For an adult IM vaccine in the deltoid (patient 130–152 lb), CDC generally recommends a needle length of:",
 ["1 inch","5/8 inch","3 inches","1/4 inch"],0,"CDC: 1 inch for most adults 130–152 lb. 5/8 inch is typical for subcut vaccines.",
 ["","Subcut length.","Too long.","Too short."],"cdcAdmin");
Q("o42-009","4.2",3,"recall","A 0.22-micron filter is used in sterile preparation to:",
 ["Sterilize solutions by removing bacteria","Remove glass from ampules only","Speed up infusion","Measure doses"],0,"0.22 µm filters are sterilizing filters. 5-µm filter needles remove particulates.",
 ["","5 µm filter needle.","Not correct.","Not correct."],"usp");
Q("o42-010","4.2",2,"recall","Which diluent should be avoided in neonates because of a preservative?",
 ["Bacteriostatic water or saline (contains benzyl alcohol)","Sterile water for injection (preservative-free)","Normal saline (preservative-free)","D5W"],0,"Benzyl alcohol is linked to \"gasping syndrome\" in neonates.",
 ["","Preservative-free.","Preservative-free.","Not the concern."],"dailymed");
Q("o42-011","4.2",2,"recall","Pen needles are used with:",
 ["Insulin and GLP-1 injection pens","Inhalers","Nebulizers","Glucose meters"],0,"Pens use screw-on, single-use pen needles.",
 ["","Not correct.","Not correct.","Lancets."],"dailymed");
Q("o42-012","4.2",3,"recall","Which immunization supply must a pharmacy have available when giving vaccines?",
 ["Emergency anaphylaxis supplies such as epinephrine","A nebulizer","A glucose meter","A spacer"],0,"Epinephrine is the first-line treatment for anaphylaxis.",
 ["","Not required.","Not required.","Not required."],"cdcAdmin");
Q("o42-013","4.2",2,"recall","A tuberculin (TB) syringe typically holds:",
 ["1 mL","10 mL","0.1 mL","60 mL"],0,"Calibrated in hundredths of a mL for small, precise volumes.",
 ["","Too large.","Not standard.","Too large."],"cdcAdmin");
Q("o42-014","4.2",2,"recall","Which dilution solution is commonly used to reconstitute many injectable antibiotics?",
 ["Sterile water for injection or 0.9% sodium chloride (per labeling)","Tap water","Alcohol","Mineral oil"],0,"Always follow the product's labeling for diluent and volume.",
 ["","Not sterile.","Not correct.","Not correct."],"dailymed");

/* ---------- 4.3 Lot numbers, expiration dates, NDC ---------- */
Q("o43-001","4.3",1,"recall","An NDC number consists of three segments representing:",
 ["Labeler, product, package","Manufacturer, lot, price","Schedule, strength, size","Pharmacy, patient, prescriber"],0,"10 digits total, in 4-4-2, 5-3-2 or 5-4-1 format.",
 ["","Lot and price aren't in the NDC.","Not correct.","Not correct."],"ndc");
Q("o43-002","4.3",2,"recall","Which agency assigns the labeler code portion of the NDC?",
 ["FDA","DEA","CDC","USP"],0,"The labeler assigns the product and package codes.",
 ["","Not correct.","Not correct.","Not correct."],"ndc");
Q("o43-003","4.3",2,"recall","A lot number is used mainly to:",
 ["Trace a specific manufacturing batch, e.g., during recalls","Show price","Show the DEA schedule","Identify the patient"],0,"Recalls target specific lots.",
 ["","Not correct.","Not correct.","Not correct."],"recalls");
Q("o43-004","4.3",2,"recall","If two bottles of the same drug have different package sizes (100 vs 500 tablets), their NDCs differ in the:",
 ["Package (third) segment","Labeler (first) segment","Product (second) segment","They are identical"],0,"The package code identifies size and type.",
 ["","Same manufacturer.","Same product.","Different packages = different NDCs."],"ndc");
Q("o43-005","4.3",3,"recall","Changing the STRENGTH of a product (e.g., 10 mg vs 20 mg) changes which NDC segment?",
 ["Product (second) segment","Labeler (first) segment","Package (third) segment only","None"],0,"The product code identifies strength, dosage form and formulation.",
 ["","Same labeler.","Package is a different attribute.","It changes."],"ndc");
Q("o43-006","4.3",2,"recall","Before dispensing, the technician compares the NDC on the stock bottle with:",
 ["The NDC selected in the prescription record","The patient's phone number","The price tag","The prescriber's DEA number"],0,"NDC matching (often by barcode) prevents wrong-product errors.",
 ["","Not related.","Not related.","Not related."],"ndc");
Q("o43-007","4.3",3,"recall","A stock bottle's expiration date is \"11/2027.\" Through what date may it be used (unopened, stored properly)?",
 ["November 30, 2027","November 1, 2027","October 31, 2027","December 31, 2027"],0,"Month/year expiration = the last day of that month.",
 ["","Too early.","Previous month.","Too late."],"usp");
Q("o43-008","4.3",3,"recall","The beyond-use date on a prescription vial differs from the manufacturer's expiration date in that it:",
 ["Reflects how long the repackaged or compounded product remains suitable, often shorter than the expiration date","Is always longer","Is the same date","Applies only to C-II drugs"],0,"Many states set a default (e.g., 1 year from dispensing or the manufacturer's expiration date, whichever is earlier).",
 ["","Usually shorter.","Usually different.","Applies to all."],"usp");
Q("o43-009","4.3",2,"recall","Which identifier is NOT found in the DSCSA 2D barcode on a prescription drug package?",
 ["Patient name","Lot number","Expiration date","Serial number"],0,"The barcode holds the NDC (in GTIN), serial number, lot and expiration date.",
 ["","Included.","Included.","Included."],"dscsa");
Q("o43-010","4.3",3,"recall","Under HIPAA billing standards, NDCs on claims are submitted in which format?",
 ["11-digit (5-4-2)","10-digit only","12-digit UPC","9-digit"],0,"A leading zero is added to the short segment to reach 5-4-2.",
 ["","Not used for claims.","Not used for claims.","Not correct."],"ndc");

/* ---------- 4.4 Returns ---------- */
Q("o44-001","4.4",2,"recall","A filled prescription never picked up by the patient may be:",
 ["Returned to stock per pharmacy policy, with the claim reversed","Thrown away","Given to another patient with the original label","Sold OTC"],0,"Return-to-stock requires reversing the insurance claim and proper labeling/BUD per state law.",
 ["","Wasteful if still suitable.","Never use another patient's label.","Not allowed."],"ptcb");
Q("o44-002","4.4",2,"recall","A reverse distributor:",
 ["Handles returns of expired or unwanted drugs from pharmacies for credit and/or destruction","Delivers new stock","Bills insurance","Writes prescriptions"],0,"Controlled-substance reverse distributors must be DEA-registered.",
 ["","Wholesaler.","PBM/billing.","Prescriber."],"cfr1317");
Q("o44-003","4.4",3,"recall","Which product generally CANNOT be returned to the pharmacy's dispensable stock once it has left the pharmacy?",
 ["Medication returned by a patient after it was dispensed and taken home","An unopened stock bottle in the store","A will-call item never picked up","Overstock awaiting a wholesaler credit"],0,"Integrity can't be assured after it leaves pharmacy control. Most states prohibit re-dispensing.",
 ["","Still controlled by the pharmacy.","Never left the pharmacy.","Never left the pharmacy."],"ptcb");
Q("o44-004","4.4",2,"recall","\"Credit return\" refers to:",
 ["Returning eligible products (e.g., overstock, damaged, short-dated) to the wholesaler or manufacturer for credit","Refunding a patient's copay","Returning a C-II with Form 106","Paying a bill late"],0,"Terms depend on the supplier's return policy.",
 ["","Different process.","106 is for theft or loss.","Not related."],"ptcb");
Q("o44-005","4.4",2,"recall","Expired medications on the shelf should be:",
 ["Removed, segregated and labeled as non-dispensable until returned or destroyed","Kept on the shelf until sold","Mixed into new stock","Given away"],0,"Regular outdate checks prevent dispensing expired products.",
 ["","Never.","Never.","Never."],"ptcb");
Q("o44-006","4.4",3,"recall","Which is \"non-dispensable\" inventory?",
 ["Damaged, expired or recalled products","Unopened in-date stock","A new shipment checked against the invoice","Will-call bags within the hold period"],0,"Non-dispensable items are quarantined for return or disposal.",
 ["","Dispensable.","Dispensable.","Dispensable."],"ptcb");
Q("o44-007","4.4",3,"recall","Returning C-III–V expired inventory to a reverse distributor requires:",
 ["An invoice or record of transfer showing drug, quantity and date (no Form 222)","A Form 222","A Form 106","Nothing"],0,"Form 222 is only for C-I/II transfers.",
 ["","Only C-I/II.","Theft or loss.","Records are required."],"cfr1304");
Q("o44-008","4.4",2,"recall","When returning a will-call prescription to stock in its labeled vial, the vial should show:",
 ["Drug name, strength, NDC/manufacturer, lot and the appropriate expiration or beyond-use date","Only the patient's name","Nothing","A sticker saying \"Return\""],0,"Lot and expiration must remain traceable for recalls.",
 ["","Remove patient information.","Must be identifiable.","Not sufficient."],"ptcb");
})();
