/* Domain 4 · Order Entry — calculations, sigs, terminology (4.1). Original items. */
(function () {
var Q = window.Q;

Q("o41-201","4.1",1,"calc","Sig: \"1 cap PO q8h x 10 days.\" How many capsules are dispensed?",
 ["30","10","20","24"],0,
 "q8h = 3 times a day. 3 × 10 = 30.",
 ["","Once a day.","Twice a day.","Wrong math."],"calc");
Q("o41-202","4.1",2,"calc","120 tablets, sig: \"1–2 tabs PO q6h prn pain.\" What days' supply is billed (using the maximum dose)?",
 ["15 days","30 days","60 days","20 days"],0,
 "Maximum: 2 tabs × 4 doses = 8 a day. 120 ÷ 8 = 15 days.",
 ["","Uses the minimum.","Wrong math.","Wrong math."],"calc");
Q("o41-203","4.1",2,"calc","A fluticasone HFA inhaler has 120 puffs. Sig: \"2 puffs BID.\" What's the days' supply?",
 ["30 days","60 days","15 days","120 days"],0,
 "2 × 2 = 4 puffs a day. 120 ÷ 4 = 30 days.",
 ["","Counts 2 a day.","Counts 8 a day.","Counts 1 a day."],"calc");
Q("o41-204","4.1",2,"calc","10 mL eye drops (20 drops/mL). Sig: \"1 gtt OU BID.\" What's the days' supply?",
 ["50 days","100 days","25 days","200 days"],0,
 "10 × 20 = 200 drops. 1 drop × 2 eyes × 2 times = 4 drops a day. 200 ÷ 4 = 50 days.",
 ["","Counts one eye.","Counts 8 a day.","Counts 1 a day."],"calc");
Q("o41-205","4.1",2,"calc","A box of 5 insulin pens (3 mL each, U-100). Sig: \"25 units subcut BID.\" Ignoring in-use limits, what's the days' supply?",
 ["30 days","60 days","15 days","20 days"],0,
 "5 × 3 mL × 100 = 1,500 units. 25 × 2 = 50 a day. 1,500 ÷ 50 = 30 days.",
 ["","Counts 25 a day.","Wrong math.","Wrong math."],"calc");
Q("o41-206","4.1",2,"calc","Amoxicillin 250 mg/5 mL. Sig: \"500 mg PO TID x 10 days.\" How many mL are needed?",
 ["300 mL","150 mL","100 mL","500 mL"],0,
 "500 mg = 10 mL a dose. 10 × 3 × 10 = 300 mL.",
 ["","Uses 5 mL a dose.","Wrong math.","Wrong math."],"calc");
Q("o41-207","4.1",1,"calc","A patient weighs 176 lb. What's their weight in kg?",
 ["80 kg","387 kg","70 kg","88 kg"],0,
 "176 ÷ 2.2 = 80 kg.",
 ["","Multiplied instead of dividing.","Wrong math.","Wrong math."],"calc");
Q("o41-208","4.1",1,"calc","How many mL are in 8 fluid ounces?",
 ["240 mL","80 mL","480 mL","120 mL"],0,
 "1 fl oz ≈ 30 mL. 8 × 30 = 240 mL.",
 ["","Wrong factor.","That's 16 oz.","That's 4 oz."],"calc");
Q("o41-209","4.1",2,"calc","An older Rx says \"aspirin gr v.\" About how many mg is that? (1 grain ≈ 65 mg)",
 ["325 mg","500 mg","81 mg","650 mg"],0,
 "gr v = 5 grains. 5 × 65 = 325 mg.",
 ["","Wrong factor.","Low-dose aspirin.","That's 10 grains."],"calc");
Q("o41-210","4.1",2,"calc","How many mg of lidocaine are in 1 mL of a 1% solution?",
 ["10 mg","1 mg","100 mg","0.1 mg"],0,
 "1% = 1 g/100 mL = 1,000 mg/100 mL = 10 mg/mL.",
 ["","Off by 10×.","Off by 10×.","Off by 100×."],"calc");
Q("o41-211","4.1",3,"calc","What concentration is epinephrine 1:10,000?",
 ["0.1 mg/mL","1 mg/mL","10 mg/mL","0.01 mg/mL"],0,
 "1 g/10,000 mL = 1,000 mg/10,000 mL = 0.1 mg/mL.",
 ["","That's 1:1,000.","Off by 100×.","That's 1:100,000."],"calc");
Q("o41-212","4.1",2,"calc","Infuse 250 mL over 30 minutes. What's the rate in mL/hr?",
 ["500 mL/hr","250 mL/hr","125 mL/hr","8.3 mL/hr"],0,
 "250 mL ÷ 0.5 hr = 500 mL/hr.",
 ["","That's over 1 hour.","That's over 2 hours.","That's mL per minute."],"calc");
Q("o41-213","4.1",3,"calc","1,000 mL over 10 hours with a 15 gtt/mL set. What's the drip rate?",
 ["25 gtt/min","100 gtt/min","15 gtt/min","40 gtt/min"],0,
 "100 mL/hr × 15 gtt/mL ÷ 60 min = 25 gtt/min.",
 ["","That's mL/hr.","That's the drop factor.","Wrong math."],"calc");
Q("o41-214","4.1",3,"calc","How many mL of 20% stock are needed to make 100 mL of a 5% solution?",
 ["25 mL","20 mL","5 mL","40 mL"],0,
 "C1V1 = C2V2: 20% × V1 = 5% × 100 mL → V1 = 25 mL.",
 ["","Wrong math.","Wrong math.","Wrong math."],"calc");
Q("o41-215","4.1",2,"calc","A 25 kg child needs 10 mg/kg per dose. The suspension is 125 mg/5 mL. How many mL per dose?",
 ["10 mL","5 mL","25 mL","2 mL"],0,
 "25 × 10 = 250 mg. 250 ÷ 25 mg/mL = 10 mL.",
 ["","That's 125 mg.","Wrong math.","Wrong math."],"calc");
Q("o41-216","4.1",2,"calc","Order: heparin 7,500 units subcut. Available: 5,000 units/mL. How many mL?",
 ["1.5 mL","0.67 mL","7.5 mL","2 mL"],0,
 "7,500 ÷ 5,000 = 1.5 mL.",
 ["","Inverted.","Wrong math.","Wrong math."],"calc");
Q("o41-217","4.1",2,"calc","Convert 25 °C to °F.",
 ["77 °F","45 °F","57 °F","98.6 °F"],0,
 "°F = (°C × 9/5) + 32 = 45 + 32 = 77 °F.",
 ["","Forgot +32.","Wrong math.","Body temperature."],"calc");
Q("o41-218","4.1",2,"calc","An Rx says \"Disp #LX.\" How many tablets?",
 ["60","40","110","15"],0,
 "L = 50, X = 10. LX = 60.",
 ["","That's XL.","Wrong conversion.","Wrong conversion."],"calc");
Q("o41-219","4.1",1,"application","Translate: \"1 cap PO QID ac & hs.\"",
 ["Take 1 capsule by mouth four times a day, before meals and at bedtime","Take 1 capsule four times a day after meals","Take 1 capsule every 4 hours","Take 1 capsule at bedtime only"],0,
 "ac = before meals. hs = at bedtime (error-prone; \"at bedtime\" is preferred).",
 ["","pc means after meals.","q4h is every 4 hours.","Not the full sig."],"ismpAbbr");
Q("o41-220","4.1",1,"recall","\"ad lib\" on a prescription means:",
 ["As desired (freely)","As directed","Before meals","At bedtime"],0,
 "ad libitum = as much as wanted.",
 ["","ut dict.","ac.","hs."],"ismpAbbr");
Q("o41-221","4.1",1,"recall","\"UD\" or \"ut dict\" means:",
 ["As directed","Every day","Up to the dose","Under the tongue"],0,
 "\"As directed\" alone is vague; pharmacists may ask for clearer directions.",
 ["","Not daily.","Not a meaning.","That's SL."],"ismpAbbr");
Q("o41-222","4.1",1,"recall","\"Emesis\" means:",
 ["Vomiting","Bleeding","Sweating","Fever"],0,
 "Antiemetics prevent vomiting.",
 ["","Hemorrhage.","Diaphoresis.","Pyrexia."],"ismpAbbr");
Q("o41-223","4.1",1,"recall","\"Pruritus\" means:",
 ["Itching","Pain","Swelling","Redness"],0,
 "Antipruritics (like hydroxyzine) relieve itching.",
 ["","Not pruritus.","That's edema.","That's erythema."],"ismpAbbr");
Q("o41-224","4.1",1,"recall","\"Arthralgia\" means:",
 ["Joint pain","Muscle pain","Headache","Stomach pain"],0,
 "arthr- = joint, -algia = pain.",
 ["","That's myalgia.","That's cephalgia.","That's gastralgia."],"ismpAbbr");
Q("o41-225","4.1",1,"recall","An \"antipyretic\" drug:",
 ["Reduces fever","Reduces itching","Prevents seizures","Prevents clots"],0,
 "Acetaminophen and ibuprofen are antipyretics.",
 ["","Antipruritic.","Anticonvulsant.","Anticoagulant."],"ismpAbbr");
Q("o41-226","4.1",1,"recall","\"Tachycardia\" means:",
 ["Fast heart rate","Slow heart rate","Irregular breathing","High blood pressure"],0,
 "tachy- = fast. brady- = slow.",
 ["","Bradycardia.","Not it.","Hypertension."],"ismpAbbr");
Q("o41-227","4.1",1,"recall","\"Prophylaxis\" means:",
 ["Prevention","Treatment of an active disease","Diagnosis","Side effect"],0,
 "Prophylactic drugs prevent disease (e.g., antibiotics before dental work for some patients).",
 ["","Not prevention.","Not it.","Not it."],"ismpAbbr");
Q("o41-228","4.1",2,"calc","Prednisone 10 mg: \"3 tabs daily x 2 days, 2 tabs daily x 2 days, then 1 tab daily x 2 days.\" How many tablets?",
 ["12","6","18","10"],0,
 "(3 × 2) + (2 × 2) + (1 × 2) = 6 + 4 + 2 = 12.",
 ["","Counts each step once.","Wrong math.","Wrong math."],"calc");
Q("o41-229","4.1",2,"calc","Methotrexate 2.5 mg: \"6 tabs PO once weekly.\" How many tablets for 28 days?",
 ["24","168","6","12"],0,
 "28 days = 4 weeks. 6 × 4 = 24.",
 ["","That's daily dosing: dangerous.","One week.","Two weeks."],"calc");
Q("o41-230","4.1",1,"calc","A buprenorphine patch is changed every 7 days. How many patches for 28 days?",
 ["4","7","28","2"],0,
 "28 ÷ 7 = 4.",
 ["","Wrong.","Daily.","Two weeks."],"calc");
Q("o41-231","4.1",2,"calc","How many grams of NaCl are in 500 mL of 0.45% sodium chloride?",
 ["2.25 g","4.5 g","0.45 g","22.5 g"],0,
 "0.45 g/100 mL × 500 mL = 2.25 g.",
 ["","That's 0.9%.","Per 100 mL.","Off by 10×."],"calc");
Q("o41-232","4.1",2,"calc","How many grams of dextrose are in 250 mL of D10W?",
 ["25 g","10 g","2.5 g","50 g"],0,
 "10 g/100 mL × 250 mL = 25 g.",
 ["","Per 100 mL.","Off by 10×.","Double."],"calc");
Q("o41-233","4.1",2,"calc","Potassium chloride oral solution is 20 mEq/15 mL. How many mL for a 40 mEq dose?",
 ["30 mL","15 mL","20 mL","40 mL"],0,
 "40 ÷ 20 = 2 × 15 mL = 30 mL.",
 ["","Only 20 mEq.","Wrong.","Wrong."],"calc");
Q("o41-234","4.1",2,"calc","A 150 mL bottle. Sig: \"7.5 mL PO BID.\" What's the days' supply?",
 ["10 days","20 days","5 days","15 days"],0,
 "7.5 × 2 = 15 mL a day. 150 ÷ 15 = 10 days.",
 ["","Counts once a day.","Wrong.","Wrong."],"calc");
Q("o41-235","4.1",1,"calc","A digoxin Rx is written for 250 mcg. How many mg is that?",
 ["0.25 mg","2.5 mg","25 mg","0.025 mg"],0,
 "250 ÷ 1,000 = 0.25 mg.",
 ["","Off by 10×.","Off by 100×.","Off by 10×."],"calc");
Q("o41-236","4.1",1,"application","In hospital orders, what time is \"1400\"?",
 ["2:00 PM","4:00 PM","2:00 AM","12:00 PM"],0,
 "Subtract 1200 from hours after noon: 1400 − 1200 = 2 PM.",
 ["","That's 1600.","That's 0200.","That's 1200."],"calc");
Q("o41-237","4.1",3,"calc","Heparin 25,000 units in 500 mL runs at 20 mL/hr. How many units per hour?",
 ["1,000 units/hr","500 units/hr","2,000 units/hr","50 units/hr"],0,
 "25,000 ÷ 500 = 50 units/mL × 20 = 1,000 units/hr.",
 ["","Wrong math.","Wrong math.","That's per mL."],"calc");
Q("o41-238","4.1",2,"calc","750 mL runs at 125 mL/hr. How long will it take?",
 ["6 hours","8 hours","5 hours","4 hours"],0,
 "750 ÷ 125 = 6 hours.",
 ["","That's 1,000 mL.","Wrong math.","Wrong math."],"calc");
Q("o41-239","4.1",1,"calc","How many mg are in 0.5 g?",
 ["500 mg","50 mg","5 mg","5,000 mg"],0,
 "1 g = 1,000 mg.",
 ["","Off by 10×.","Off by 100×.","Off by 10×."],"calc");
Q("o41-240","4.1",2,"calc","How many mg of epinephrine are in 2 mL of 1:1,000 solution?",
 ["2 mg","0.2 mg","20 mg","1 mg"],0,
 "1:1,000 = 1 mg/mL. 2 mL = 2 mg.",
 ["","That's 1:10,000.","Off by 10×.","That's 1 mL."],"calc");
Q("o41-241","4.1",1,"application","Translate: \"ii gtts AD tid x 7d.\" (AD is error-prone.)",
 ["2 drops in the right ear three times a day for 7 days","2 drops in the right eye three times daily","2 drops in the left ear three times a day","2 drops in both ears daily"],0,
 "AD = right ear (auris dextra). The label should spell it out.",
 ["","OD is the right eye.","AS is the left ear.","AU is both ears."],"ismpAbbr");
Q("o41-242","4.1",2,"calc","Sig: \"1 tab PO BID.\" How many tablets for a 90-day supply?",
 ["180","90","270","60"],0,
 "2 × 90 = 180.",
 ["","Once daily.","TID.","30 days."],"calc");
})();
