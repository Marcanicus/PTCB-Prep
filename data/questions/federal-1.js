/* Domain 2 · Federal Requirements — 2.1 waste/disposal, 2.2 controlled-substance Rx & schedules. Original items. */
(function () {
var Q = window.Q;

/* ---------- 2.1 Storage, handling & disposal of hazardous / non-hazardous waste ---------- */
Q("f21-001","2.1",2,"recall","Under EPA's Subpart P rule for healthcare facilities, hazardous waste pharmaceuticals may NOT be:",
 ["Sewered (flushed or poured down a drain)","Placed in a labeled hazardous waste container","Sent to a permitted treatment facility","Accumulated for up to one year on site"],0,
 "Subpart P (2019) bans sewering of hazardous waste pharmaceuticals by healthcare facilities and reverse distributors.",
 ["","That is the correct practice.","That is the correct destination.","Subpart P allows on-site accumulation for up to one year."],"epa");
Q("f21-002","2.1",3,"recall","Which drug is a classic example of an EPA P-listed (acutely hazardous) waste when it is the sole active ingredient above 0.3%?",
 ["Warfarin","Amoxicillin","Lisinopril","Omeprazole"],0,
 "Warfarin (P001) is P-listed at concentrations above 0.3%. Arsenic trioxide (P012) is another example.",
 ["","Not listed.","Not listed.","Not listed."],"epa");
Q("f21-003","2.1",2,"recall","What is the main difference between P-listed and U-listed hazardous wastes?",
 ["P-listed are acutely hazardous; U-listed are toxic but not acutely hazardous","P-listed are only pills; U-listed are only liquids","U-listed are more dangerous","There is no difference"],0,
 "Both are lists of discarded commercial chemical products. P-list items are acutely hazardous.",
 ["","Not based on dosage form.","P is the acutely hazardous list.","They are different categories."],"epa");
Q("f21-004","2.1",2,"recall","Chemotherapy and other NIOSH hazardous drugs should be received and unpacked:",
 ["In a neutral/normal or negative-pressure area, wearing chemo gloves","On the front counter","In the positive-pressure sterile cleanroom","Without PPE if the package looks intact"],0,
 "USP <800> requires hazardous drugs to be unpacked in neutral/normal or negative pressure, with appropriate gloves. Never in positive pressure.",
 ["","Exposes staff and the public.","Positive pressure pushes contamination outward.","Outer packaging may be contaminated."],"usp");
Q("f21-005","2.1",3,"recall","Gloves used when handling hazardous drugs under USP <800> must:",
 ["Meet ASTM D6978 (chemotherapy glove) standards","Be any latex exam glove","Be cotton","Be reused for the whole shift"],0,
 "Chemotherapy gloves are tested for permeation by chemo drugs. Two pairs are required for compounding.",
 ["","Exam gloves aren't tested for chemo.","Not protective.","Change regularly and when damaged."],"usp");
Q("f21-006","2.1",2,"recall","A broken bottle of a hazardous drug spills on the floor. The technician should:",
 ["Use the pharmacy's hazardous drug spill kit while wearing the required PPE","Sweep it into regular trash","Mop with water and pour into the sink","Leave it for the next shift"],0,
 "USP <800> requires spill kits and trained staff.",
 ["","Improper disposal and exposure.","Sewering hazardous waste isn't allowed.","Must be handled immediately."],"usp");
Q("f21-007","2.1",2,"recall","Used needles and syringes in the pharmacy (e.g., after immunizations) go into:",
 ["An FDA-cleared sharps container","Regular trash","A recycling bin","A plastic grocery bag"],0,
 "Sharps containers prevent needlestick injuries; full containers are disposed of per regulations.",
 ["","Needlestick risk.","Not allowed.","Not puncture-resistant."],"cdcAdmin");
Q("f21-008","2.1",3,"recall","Under Subpart P, a pharmaceutical that is a hazardous waste and also a DEA controlled substance:",
 ["Is conditionally exempt from RCRA if destroyed by a DEA-compliant method and combusted at an approved facility","Must be flushed","May go in regular trash","Must be returned to the patient"],0,
 "EPA conditionally exempts hazardous-waste controlled substances when they're destroyed via DEA-compliant methods and combusted at a permitted facility.",
 ["","Sewering is banned.","Not allowed.","Not allowed."],"epa");
Q("f21-009","2.1",2,"recall","Which is NOT an example of non-hazardous pharmaceutical waste handling?",
 ["Pouring a P-listed drug down the drain","Sending expired non-hazardous tablets to a reverse distributor","Using a designated non-hazardous pharmaceutical waste bin","Following the facility's waste-segregation chart"],0,
 "P-listed drugs are hazardous, and sewering is prohibited.",
 ["","Correct practice.","Correct practice.","Correct practice."],"epa");
Q("f21-010","2.1",2,"recall","The NIOSH list identifies:",
 ["Hazardous drugs in healthcare settings that require special handling","All controlled substances","Drugs on recall","Look-alike drug names"],0,
 "USP <800> uses the NIOSH list to decide which drugs need hazardous handling precautions.",
 ["","That's the DEA schedules.","That's FDA's recall database.","That's ISMP's confused names list."],"niosh");
Q("f21-011","2.1",3,"recall","Why should pregnant women avoid handling crushed or broken finasteride or dutasteride tablets?",
 ["The drug can be absorbed through the skin and may harm a male fetus","They are controlled substances","They are flammable","They contain latex"],0,
 "Labeling warns women who are or may become pregnant not to handle broken tablets or leaking capsules.",
 ["","Not controlled.","Not related.","Not related."],"dailymed");
Q("f21-012","2.1",2,"recall","Counting trays used for hazardous drugs (e.g., methotrexate) should be:",
 ["Dedicated to hazardous drugs or cleaned thoroughly after use","Used for all drugs without cleaning","Rinsed only once a week","Shared with food preparation"],0,
 "Hazardous drug residue can contaminate other prescriptions.",
 ["","Cross-contamination risk.","Too infrequent.","Never."],"usp");

/* ---------- 2.2 Controlled-substance prescriptions & DEA schedules ---------- */
Q("f22-001","2.2",1,"recall","Schedule I substances are defined as having:",
 ["High abuse potential and no currently accepted medical use in the U.S.","Low abuse potential","Accepted medical use and moderate abuse potential","OTC availability"],0,
 "Examples: heroin, LSD. (Marijuana remains in Schedule I federally unless rescheduling is finalized.)",
 ["","That describes Schedule V.","That describes Schedules III–IV.","Not correct."],"cfr1308");
Q("f22-002","2.2",2,"recall","Which drug is Schedule II?",
 ["Hydrocodone/acetaminophen (Norco)","Tylenol with codeine #3","Alprazolam","Pregabalin"],0,
 "Hydrocodone combination products moved from C-III to C-II in October 2014.",
 ["","C-III.","C-IV.","C-V."],"cfr1308");
Q("f22-003","2.2",2,"recall","Tramadol is federally scheduled as:",
 ["C-IV","C-II","C-III","Not controlled"],0,
 "Tramadol was placed in Schedule IV in 2014.",
 ["","Not correct.","Not correct.","It is controlled."],"cfr1308");
Q("f22-004","2.2",2,"recall","Which is federally Schedule V?",
 ["Pregabalin (Lyrica)","Gabapentin (Neurontin)","Carisoprodol (Soma)","Zolpidem (Ambien)"],0,
 "Pregabalin is C-V. Gabapentin is not federally controlled (some states schedule it).",
 ["","Not federally controlled.","C-IV.","C-IV."],"cfr1308");
Q("f22-005","2.2",2,"recall","How many refills are allowed on a C-II prescription under federal law?",
 ["None","1","5 within 6 months","Unlimited within 1 year"],0,
 "C-II prescriptions cannot be refilled; a new prescription is needed. (Prescribers may issue multiple C-II Rxs for up to a 90-day supply with \"do not fill before\" dates.)",
 ["","Not allowed.","That's C-III–IV.","That applies to non-controlled drugs in many states."],"cfr1306");
Q("f22-006","2.2",2,"recall","Federally, a C-III or C-IV prescription may be refilled:",
 ["Up to 5 times within 6 months of the date issued","Up to 11 times within 1 year","Never","Up to 5 times within 1 year"],0,
 "21 CFR 1306.22. After 5 refills or 6 months, whichever comes first, a new prescription is required.",
 ["","Non-controlled rules in many states.","That's C-II.","The limit is 6 months, not 1 year."],"cfr1306");
Q("f22-007","2.2",3,"scenario","A C-IV prescription was written on January 10 with 5 refills. The patient requests the 3rd refill on August 2. What should happen?",
 ["It cannot be filled — refills expired 6 months after the date written (July 10)","Fill it — 2 refills remain","Fill it as a partial","Fill it once more as a courtesy"],0,
 "Refills of C-III/IV prescriptions expire 6 months after the issue date, even if refills remain.",
 ["","Time limit exceeded.","Not a partial-fill situation.","No exceptions."],"cfr1306");
Q("f22-008","2.2",2,"recall","In an emergency, a prescriber may phone in a C-II prescription. The prescriber must deliver a written or electronic follow-up prescription within:",
 ["7 days","72 hours","30 days","24 hours"],0,
 "The emergency quantity is limited to the emergency period. The pharmacist must notify DEA if the follow-up doesn't arrive.",
 ["","72 hours is a partial-fill timeline.","Too long.","Too short."],"cfr1306");
Q("f22-009","2.2",3,"recall","Under federal law, when a pharmacy can't supply the full quantity of a C-II prescription, the remaining quantity must be supplied within:",
 ["72 hours, or the remainder is void","7 days","30 days","6 months"],0,
 "If not filled within 72 hours, the prescriber must be notified, and no further quantity may be supplied on that Rx.",
 ["","7 days is the emergency follow-up rule.","30 days applies to partials requested by the patient or prescriber (CARA).","Not for C-II."],"cfr1306");
Q("f22-010","2.2",3,"recall","Under the CARA provision, a C-II prescription may be partially filled at the patient's or prescriber's request, with the remaining portions filled no later than:",
 ["30 days after the date written","72 hours","7 days","6 months"],0,
 "Total quantity dispensed can't exceed the amount prescribed.",
 ["","That's the pharmacy-inability rule.","That's the emergency follow-up rule.","Not for C-II."],"cfr1306");
Q("f22-011","2.2",3,"recall","For a patient in a long-term care facility or with a terminal illness, partial fills of a C-II prescription are allowed for up to:",
 ["60 days from the date issued","30 days","72 hours","1 year"],0,
 "The pharmacist records the patient's status, and each partial fill is documented.",
 ["","30 days is the CARA patient-request rule.","Not this exception.","Too long."],"cfr1306");
Q("f22-012","2.2",2,"recall","Which element is federally REQUIRED on a controlled-substance prescription?",
 ["Prescriber's DEA registration number","Patient's Social Security number","Patient's insurance ID","Prescriber's home phone number"],0,
 "Also required: patient full name and address; prescriber name and address; drug name, strength, dosage form, quantity; directions; date issued; signature.",
 ["","Not required.","Not required.","Not required."],"cfr1306");
Q("f22-013","2.2",3,"application","The second letter of a valid DEA number for Dr. Maria Lopez (not using a business-name registration) should be:",
 ["L","M","A","D"],0,
 "The second character is the first letter of the registrant's last name.",
 ["","That's her first name.","The first letter indicates registrant type.","Not correct."],"dea");
Q("f22-014","2.2",3,"application","Which first letter of a DEA number indicates a mid-level practitioner (e.g., NP or PA)?",
 ["M","A","B","F"],0,
 "A, B, F and G are used for practitioners and businesses such as pharmacies and hospitals. M is for mid-level practitioners.",
 ["","Practitioner/registrant prefix.","Practitioner/registrant prefix.","Practitioner/registrant prefix."],"dea");
Q("f22-015","2.2",2,"recall","Who may sign a controlled-substance prescription?",
 ["A practitioner registered with DEA and authorized by the state","Any pharmacy technician","The patient","The prescriber's receptionist"],0,
 "A prescription must be issued for a legitimate medical purpose by a registered practitioner acting in the usual course of practice.",
 ["","Not authorized.","Not authorized.","Agents may prepare, but the practitioner must sign."],"cfr1306");
Q("f22-016","2.2",3,"recall","Federally, how many times may an unfilled or partially filled C-III–V prescription's refills be transferred between pharmacies that do NOT share a real-time online database?",
 ["One time only","Unlimited","Up to 5 times","Never"],0,
 "Pharmacies sharing a real-time online database may transfer up to the maximum refills allowed.",
 ["","Not without a shared database.","Not correct.","Transfers are allowed."],"cfr1306");
Q("f22-017","2.2",3,"recall","Since 2023, DEA rules allow an UNFILLED electronic C-II prescription to be transferred:",
 ["One time, electronically, between DEA-registered retail pharmacies at the patient's request","Unlimited times by phone","Never","Only by fax"],0,
 "DEA's 2023 final rule permits a one-time electronic transfer of unfilled EPCS prescriptions for C-II–V.",
 ["","Not permitted.","Now permitted under conditions.","Must be electronic."],"cfr1306");
Q("f22-018","2.2",2,"recall","A Schedule II prescription may be faxed and serve as the original prescription for:",
 ["Hospice patients, LTCF residents, and home infusion/IV compounded narcotics","Any retail patient","Patients who are traveling","Children only"],0,
 "Otherwise a faxed C-II is only for preparation; the original must be presented before dispensing.",
 ["","Not allowed for routine retail.","Not an exception.","Not an exception."],"cfr1306");
Q("f22-019","2.2",2,"recall","The federal \"Caution: Federal law prohibits the transfer of this drug to any person other than the patient for whom it was prescribed\" label is required for:",
 ["C-II, C-III and C-IV drugs","Only C-V drugs","All antibiotics","Only OTC drugs"],0,
 "21 CFR 290.5 requires this warning on C-II–IV dispensed containers.",
 ["","Not required for C-V.","Not required.","Not required."],"cfr1306");
Q("f22-020","2.2",3,"recall","A pharmacist may dispense a C-V product without a prescription (where state law allows) if, among other things:",
 ["The purchaser is at least 18, shows ID, and limits are met (e.g., ≤ 240 mL of an opium-containing product per 48 hours), with a bound record kept","The purchaser is any age","A technician completes the sale alone","Unlimited quantity is allowed"],0,
 "21 CFR 1306.26 sets these conditions; the pharmacist must make or supervise the sale.",
 ["","Must be 18+.","The pharmacist must handle it.","Quantities are limited."],"cfr1306");
Q("f22-021","2.2",2,"recall","Which schedule contains drugs with the LOWEST abuse potential among controlled substances?",
 ["Schedule V","Schedule I","Schedule II","Schedule III"],0,
 "C-V examples: pregabalin, low-dose codeine cough preparations, lacosamide.",
 ["","Highest abuse, no accepted use.","High abuse potential.","Moderate."],"cfr1308");
Q("f22-022","2.2",2,"recall","Which drug is C-III?",
 ["Buprenorphine","Oxycodone","Lorazepam","Lacosamide"],0,
 "Others in C-III include anabolic steroids (testosterone), ketamine and codeine combinations (≤ 90 mg/dose unit).",
 ["","C-II.","C-IV.","C-V."],"cfr1308");
Q("f22-023","2.2",2,"recall","Which drug is C-IV?",
 ["Carisoprodol (Soma)","Cyclobenzaprine (Flexeril)","Methocarbamol (Robaxin)","Baclofen"],0,
 "Carisoprodol became C-IV in 2012. The other muscle relaxants are not controlled.",
 ["","Not controlled.","Not controlled.","Not controlled."],"cfr1308");
Q("f22-024","2.2",3,"scenario","A Schedule II prescription for oxycodone shows the date written, but the patient's address is missing. Federally, the pharmacist:",
 ["May add the patient's address after verifying it","Must refuse the prescription","May change the drug name","May add a signature for the prescriber"],0,
 "DEA guidance allows the pharmacist to add or change the patient's address after verification. Some elements (e.g., prescriber signature, drug name — except generic substitution) may never be changed.",
 ["","Not required.","Never allowed (except generic substitution allowed by law).","Never allowed."],"dea");
Q("f22-025","2.2",3,"recall","Which statement about electronic prescriptions for controlled substances (EPCS) is TRUE?",
 ["DEA permits EPCS for C-II–V if the prescriber's and pharmacy's software meet DEA security requirements","EPCS is never allowed for C-II","Emails count as EPCS","EPCS doesn't require two-factor authentication"],0,
 "EPCS requires certified software and two-factor authentication for prescribers.",
 ["","Allowed for C-II.","Email is not compliant.","Two-factor authentication is required."],"cfr1306");
Q("f22-026","2.2",2,"recall","Which is a valid method of transmitting a C-III–V prescription to a pharmacy under federal law?",
 ["Written, oral (phone), fax, or electronic","Text message only","Email","Social media message"],0,
 "C-III–V may be oral, written, faxed or EPCS. Text messages and email are not valid.",
 ["","Not valid.","Not valid.","Not valid."],"cfr1306");
Q("f22-027","2.2",3,"recall","How long must controlled-substance prescription records be kept under FEDERAL law?",
 ["2 years","1 year","5 years","10 years"],0,
 "Federal minimum is 2 years. Many states require longer.",
 ["","Too short.","State law may require longer.","Too long for federal."],"cfr1304");
Q("f22-028","2.2",2,"recall","Which drug is a C-II stimulant?",
 ["Amphetamine/dextroamphetamine (Adderall)","Atomoxetine (Strattera)","Guanfacine ER (Intuniv)","Bupropion"],0,
 "Amphetamines and methylphenidate products are C-II.",
 ["","Not controlled.","Not controlled.","Not controlled."],"cfr1308");
Q("f22-029","2.2",3,"application","A Tylenol #3 Rx dated March 1 with 2 refills: the first fill was March 1, first refill April 1. The second refill is requested September 5. Can it be filled?",
 ["No — 6 months from the date written have passed (ended September 1)","Yes — 1 refill remains","Yes, but only half","Only with the patient's ID"],0,
 "C-III refills expire 6 months after the date issued.",
 ["","Time limit applies.","Not relevant.","ID doesn't override the time limit."],"cfr1306");
Q("f22-030","2.2",3,"recall","Under federal law, how many days' supply may a prescriber issue across multiple C-II prescriptions written on the same day (with earliest fill dates)?",
 ["Up to 90 days total","30 days total","No limit","Exactly 60 days"],0,
 "21 CFR 1306.12(b) — each Rx must state the earliest fill date.",
 ["","Federal law allows 90 days.","Limited to 90.","Not the rule."],"cfr1306");
})();
