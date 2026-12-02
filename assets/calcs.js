// ===== PTCE Prep — Calculations data =====
// Every pharmacy technician formula, conversion, and dosage unit table.

// ---------- 1. DOSAGE FORMULAS ----------
window.CALC_FORMULAS = [
  { name: "Dosage (from concentration)", formula: "Dose = (Strength per unit) \u00D7 (Units per dose)", example: "Strength 500 mg/5 mL, units 15 mL \u2192 Dose = (500/5) \u00D7 15 = 1,500 mg" },
  { name: "Dilution (C\u2081V\u2081 = C\u2082V\u2082)", formula: "C\u2081 \u00D7 V\u2081 = C\u2082 \u00D7 V\u2082", example: "Dilute 10% to 4%: 10 \u00D7 V = 4 \u00D7 200 \u2192 V = 80 mL of stock" },
  { name: "Alligation (mixing two strengths)", formula: "Alligation: units of A = (C_target \u2212 C_low)/(C_high \u2212 C_low)", example: "Mix 2% and 10% to make 6%: A (2%) = (6\u22122)/(10\u22122) = 1/2, B (10%) = 1/2" },
  { name: "IV flow rate (mL/hr)", formula: "mL/hr = Volume (mL) \u00F7 Time (hr)", example: "1,000 mL over 8 hr \u2192 125 mL/hr" },
  { name: "IV drip rate (gtt/min)", formula: "gtt/min = (Volume mL \u00D7 Drip factor) / (Time min \u00D7 60)", example: "250 mL, 20 gtt/mL over 4 hr \u2192 (250\u00D720)/(240\u00D760) = 3.5 gtt/min \u2248 4 gtt/min" },
  { name: "IV push rate (mL/min)", formula: "mL/min = Volume (mL) / Time (min)", example: "20 mL over 2 min \u2192 10 mL/min" },
  { name: "Weight-based dosing (mg/kg)", formula: "Dose (mg) = Weight (kg) \u00D7 Dose (mg/kg)", example: "Patient 70 kg, 5 mg/kg \u2192 350 mg" },
  { name: "Pediatric dosing (mg/kg/day)", formula: "Single dose = (Weight kg \u00D7 mg/kg/day) / Frequency", example: "20 kg, 10 mg/kg/day, BID \u2192 (20\u00D710)/2 = 100 mg each dose" },
  { name: "Percentage strength", formula: "Concentration (%) = (grams \u00F7 mL) \u00D7 100", example: "5 g in 250 mL \u2192 (5/250)\u00D7100 = 2%" },
  { name: "Ratio strength", formula: "Concentration (g) = grams \u00F7 total mL", example: "1:200 = 1 g per 200 mL" },
  { name: "Proportions (A:B = C:x)", formula: "x = (A \u00D7 x) / B \u2192 x = (C \u00D7 B) / A", example: "500 mg : 5 mL = 2,000 mg : x \u2192 x = (2000\u00D75)/500 = 20 mL" },
  { name: "Body surface area (Mosteller)", formula: "BSA (m\u00B2) = \u221A (height cm \u00D7 weight kg / 3600)", example: "170 cm, 70 kg \u2192 \u221A(11900/3600) = 1.82 m\u00B2" },
  { name: "Clearance (CrCl)", formula: "CrCl = ((140 \u2212 age) \u00D7 weight kg) / (72 \u00D7 Scr)", example: "60 yr, 70 kg, Scr 1.4 \u2192 (80\u00D770)/(72\u00D71.4) = 53.7 mL/min" },
  { name: "Half-life (t\u00BD)", formula: "t\u00BD = 0.693 \u00D7 Vd / Cl", example: "Vd 50 L, Cl 0.02 L/hr \u2192 t\u00BD = 173 hr" },
  { name: "Time to steady state", formula: "t_ss \u2248 4 \u00D7 t\u00BD (83%) to 5 \u00D7 t\u00BD (94%)", example: "t\u00BD 12 hr \u2192 48\u201360 hr to steady state" }
];

// ---------- 2. UNIT CONVERSIONS ----------
window.CALC_CONVERSIONS = [
  { cat: "Mass / Weight", rows: [
    { from: "1 kilogram (kg)", to: "1,000 grams (g)" },
    { from: "1 gram (g)", to: "1,000 milligrams (mg)" },
    { from: "1 milligram (mg)", to: "1,000 micrograms (mcg / \u00B5g)" },
    { from: "1 pound (lb)", to: "453.59 grams (g)" },
    { from: "1 ounce (oz)", to: "28.35 grams (g)" },
    { from: "1 grain (gr)", to: "64.8 mg" },
    { from: "1 kilogram (kg)", to: "2.2 pounds (lb)" }
  ]},
  { cat: "Volume / Liquid", rows: [
    { from: "1 liter (L)", to: "1,000 milliliters (mL)" },
    { from: "1 milliliter (mL)", to: "1 cubic centimeter (cc / cm\u00B3)" },
    { from: "1 fluid ounce (fl oz)", to: "29.57 mL" },
    { from: "1 tablespoon (Tbsp)", to: "14.79 mL" },
    { from: "1 teaspoon (tsp)", to: "4.93 mL" },
    { from: "1 fluid dram (dr)", to: "3.7 mL" },
    { from: "1 pint (pt)", to: "473 mL" },
    { from: "1 quart (qt)", to: "946 mL" },
    { from: "1 gallon (gal)", to: "3,785 mL" },
    { from: "1 ounce (fluid oz)", to: "29.57 mL \u2248 30 mL (pharmacy rounding)" }
  ]},
  { cat: "Length", rows: [
    { from: "1 inch (in)", to: "2.54 centimeters (cm)" },
    { from: "1 centimeter (cm)", to: "10 millimeters (mm)" },
    { from: "1 meter (m)", to: "100 centimeters (cm)" }
  ]},
  { cat: "Temperature", rows: [
    { from: "Fahrenheit \u2192 Celsius", to: "C = (F \u2212 32) \u00D7 5/9" },
    { from: "Celsius \u2192 Fahrenheit", to: "F = (C \u00D7 9/5) + 32" }
  ]},
  { cat: "Weight (Imperial \u2192 Metric)", rows: [
    { from: "1 pound (lb)", to: "0.4536 kg" },
    { from: "1 kilogram (kg)", to: "2.2046 lb" },
    { from: "1 stone (st)", to: "6.35 kg" }
  ]},
  { cat: "Concentration / Strength", rows: [
    { from: "1%", to: "10 mg/mL (for solids)" },
    { from: "5%", to: "50 mg/mL" },
    { from: "10%", to: "100 mg/mL" },
    { from: "1 mg/mL", to: "0.1%" },
    { from: "1 g", to: "1,000 mg" }
  ]}
];

// ---------- 3. COMMON DRUG UNIT DOSAGES ----------
window.CALC_UNITS = [
  { cat: "Tablets / Capsules", rows: [
    { item: "Acetaminophen (Tylenol)", units: "325 mg, 500 mg, 650 mg, 1,000 mg" },
    { item: "Ibuprofen (Advil)", units: "200 mg, 400 mg, 600 mg" },
    { item: "Lisinopril (Zestril)", units: "2.5 mg, 5 mg, 10 mg, 20 mg, 40 mg" },
    { item: "Amlodipine (Norvasc)", units: "2.5 mg, 5 mg, 10 mg" },
    { item: "Metformin (Glucophage)", units: "500 mg, 850 mg, 1,000 mg" },
    { item: "Atorvastatin (Lipitor)", units: "10 mg, 20 mg, 40 mg, 80 mg" },
    { item: "Simvastatin (Zocor)", units: "5 mg, 10 mg, 20 mg, 40 mg" },
    { item: "Omeprazole (Prilosec)", units: "10 mg, 20 mg, 40 mg" },
    { item: "Amoxicillin (Amoxil)", units: "250 mg, 500 mg, 875 mg" },
    { item: "Ciprofloxacin (Cipro)", units: "250 mg, 500 mg" },
    { item: "Azithromycin (Zithromax)", units: "250 mg, 500 mg" },
    { item: "Doxycycline (Vibramycin)", units: "100 mg" },
    { item: "Cephalexin (Keflex)", units: "250 mg, 500 mg" },
    { item: "Furosemide (Lasix)", units: "20 mg, 40 mg, 80 mg" },
    { item: "HCTZ (Hydrochlorothiazide)", units: "12.5 mg, 25 mg, 50 mg" },
    { item: "Spironolactone (Aldactone)", units: "25 mg, 50 mg, 100 mg" },
    { item: "Warfarin (Coumadin)", units: "1 mg, 2.5 mg, 4 mg, 5 mg, 10 mg" },
    { item: "Aspirin", units: "81 mg, 325 mg, 500 mg" },
    { item: "Albuterol Sulfate (Ventolin)", units: "2 mg, 4 mg (extended)" },
    { item: "Metoprolol (Lopressor)", units: "25 mg, 50 mg, 100 mg (IR), 50\u2013200 mg (XL)" },
    { item: "Carvedilol (Coreg)", units: "6.25 mg, 12.5 mg, 25 mg, 50 mg" },
    { item: "Labetalol (Trandate)", units: "100 mg, 200 mg, 400 mg" },
    { item: "Propranolol (Inderal)", units: "10 mg, 40 mg, 80 mg" },
    { item: "Enalapril (Vasotec)", units: "2.5 mg, 5 mg, 10 mg, 20 mg" },
    { item: "Losartan (Cozaar)", units: "25 mg, 50 mg, 100 mg" },
    { item: "Valsartan (Diovan)", units: "40 mg, 80 mg, 160 mg" },
    { item: "Ramipril (Altace)", units: "2.5 mg, 5 mg, 10 mg" },
    { item: "Verapamil (Calan)", units: "80 mg, 120 mg, 240 mg" },
    { item: "Diltiazem (Cardizem)", units: "60 mg, 120 mg, 180 mg, 360 mg" },
    { item: "Docusate (Colace)", units: "100 mg, 200 mg" },
    { item: "Senna (Sennosides)", units: "5 mg, 8.6 mg (Senna S.C.)" },
    { item: "Diphenhydramine (Benadryl)", units: "25 mg, 50 mg" },
    { item: "Dextroamphetamine (Dexedrine)", units: "5 mg, 10 mg, 15 mg, 30 mg" },
    { item: "Methylphenidate (Ritalin)", units: "5 mg, 10 mg, 20 mg, 30 mg, 36 mg" },
    { item: "Modafinil (Provigil)", units: "100 mg, 200 mg" },
    { item: "Alprazolam (Xanax)", units: "0.25 mg, 0.5 mg, 1 mg, 2 mg" },
    { item: "Lorazepam (Ativan)", units: "0.5 mg, 1 mg, 2 mg" },
    { item: "Clonazepam (Klonopin)", units: "0.5 mg, 1 mg, 2 mg" },
    { item: "Temazepam (Restoril)", units: "7.5 mg, 15 mg" },
    { item: "Zolpidem (Ambien)", units: "5 mg, 10 mg" },
    { item: "Lorazepam", units: "0.5 mg, 1 mg, 2 mg" },
    { item: "Buspirone (Buspar)", units: "5 mg, 10 mg, 30 mg" },
    { item: "Amitriptyline (Elavil)", units: "25 mg, 50 mg, 75 mg, 100 mg, 150 mg" },
    { item: "Sertraline (Zoloft)", units: "25 mg, 50 mg, 100 mg" },
    { item: "Escitalopram (Lexapro)", units: "5 mg, 10 mg, 20 mg" },
    { item: "Fluoxetine (Prozac)", units: "10 mg, 20 mg, 40 mg" },
    { item: "Paroxetine (Paxil)", units: "10 mg, 20 mg, 30 mg, 40 mg" },
    { item: "Venlafaxine (Effexor)", units: "37.5 mg, 75 mg, 150 mg, 225 mg" },
    { item: "Bupropion (Wellbutrin)", units: "75 mg, 100 mg, 150 mg, 300 mg" },
    { item: "Trazodone (Deseril)", units: "50 mg, 100 mg, 150 mg" },
    { item: "Risperidone (Risperdal)", units: "0.25 mg, 0.5 mg, 1 mg, 2 mg, 3 mg, 4 mg" },
    { item: "Olanzapine (Zyprexa)", units: "2.5 mg, 5 mg, 10 mg, 15 mg, 20 mg" },
    { item: "Quetiapine (Seroquel)", units: "25 mg, 50 mg, 100 mg, 200 mg, 300 mg, 400 mg" },
    { item: "Aripiprazole (Abilify)", units: "2 mg, 5 mg, 10 mg, 15 mg, 20 mg" },
    { item: "Ziprasidone (Geodon)", units: "20 mg, 40 mg, 60 mg, 80 mg" },
    { item: "Lithium (Lithobid)", units: "150 mg, 300 mg" },
    { item: "Gabapentin (Neurontin)", units: "100 mg, 300 mg, 400 mg, 600 mg, 800 mg" },
    { item: "Carbamazepine (Tegretol)", units: "100 mg, 200 mg" },
    { item: "Phenytoin (Dilantin)", units: "50 mg, 100 mg" },
    { item: "Valproic Acid (Depakote)", units: "125 mg, 250 mg, 500 mg" },
    { item: "Topiramate (Topamax)", units: "25 mg, 50 mg, 100 mg, 200 mg" },
    { item: "Levetiracetam (Keppra)", units: "250 mg, 500 mg, 750 mg, 1,000 mg" },
    { item: "Oxcarbazepine (Trileptal)", units: "150 mg, 300 mg" },
    { item: "Zonisamide (Zonegran)", units: "50 mg, 100 mg" },
    { item: "Pregabalin (Lyrica)", units: "25 mg, 50 mg, 75 mg, 100 mg, 150 mg, 200 mg" },
    { item: "Lamotrigine (Lamictal)", units: "25 mg, 50 mg, 100 mg, 200 mg" },
    { item: "Clonazepam", units: "0.5 mg, 1 mg, 2 mg" },
    { item: "Levetiracetam XR", units: "500 mg, 750 mg, 1,000 mg, 1,500 mg" }
  ]},
  { cat: "Liquid / Suspension", rows: [
    { item: "Acetaminophen (Children\u2019s Tylenol)", units: "160 mg/5 mL, 300 mg/5 mL" },
    { item: "Ibuprofen (Advil Liqui-Gel)", units: "100 mg/5 mL, 200 mg/5 mL" },
    { item: "Amoxicillin (Suspension)", units: "125 mg/5 mL, 250 mg/5 mL, 400 mg/5 mL, 500 mg/5 mL" },
    { item: "Cephalexin (Keflex Suspension)", units: "125 mg/5 mL, 250 mg/5 mL" },
    { item: "Azithromycin (Zithromax)", units: "100 mg/5 mL, 200 mg/5 mL" },
    { item: "Ciprofloxacin (Cipro)", units: "500 mg/5 mL" },
    { item: "Metoclopramide (Reglan)", units: "5 mg/mL" },
    { item: "Diphenhydramine (Benadryl Syrup)", units: "12.5 mg/5 mL" },
    { item: "Furosemide (IV)", units: "10 mg/mL" },
    { item: "Heparin (IV)", units: "100 units/mL" },
    { item: "Insulin (Regular)", units: "100 units/mL" },
    { item: "Insulin NPH", units: "100 units/mL" },
    { item: "Potassium Chloride (KCl)", units: "1 mEq/mL (20% = 2 mEq/mL)" },
    { item: "Magnesium Sulfate", units: "50% = 400 mg/mL, 10% = 100 mg/mL" },
    { item: "Dextrose (D5W)", units: "5% = 50 mg/mL" },
    { item: "Dextrose (D10W)", units: "10% = 100 mg/mL" },
    { item: "Dextrose (D50W)", units: "50% = 500 mg/mL" },
    { item: "Normal Saline (0.9% NaCl)", units: "9 mg/mL Na" },
    { item: "Lactated Ringer\u2019s", units: "3 mEq/L Na, 4 mEq/L K" },
    { item: "Vancomycin", units: "500 mg/10 mL (50 mg/mL)" },
    { item: "Vancomycin (Concentrated)", units: "1 g/10 mL (100 mg/mL)" },
    { item: "Ceftriaxone (Rocephin)", units: "100 mg/mL, 200 mg/mL" },
    { item: "Cefepime (Maxipime)", units: "100 mg/mL, 200 mg/mL, 400 mg/mL" },
    { item: "Azithromycin (IV)", units: "50 mg/mL" },
    { item: "Ciprofloxacin (IV)", units: "200 mg/100 mL (2 mg/mL)" },
    { item: "Metronidazole (Flagyl IV)", units: "50 mg/mL" },
    { item: "Levofloxacin (Levaquin IV)", units: "5 mg/mL" },
    { item: "Moxifloxacin (Avelox IV)", units: "0.5 g/250 mL (2 mg/mL)" },
    { item: "Gentamicin (Garamycin)", units: "40 mg/mL" },
    { item: "Tobramycin (Nebbi-Tob)", units: "30 mg/2 mL" },
    { item: "Amphotericin B", units: "50 mg/10 mL (5 mg/mL)" },
    { item: "Fluconazole (Diflucan IV)", units: "20 mg/mL" },
    { item: "Fluconazole (IV 40 mg/mL)", units: "40 mg/mL" },
    { item: "Voriconazole (Vfend IV)", units: "10 mg/mL, 20 mg/mL" },
    { item: "Methylprednisolone (Solu-Medrol)", units: "40 mg/2 mL, 200 mg/mL" },
    { item: "Hydrocortisone (Solu-Cortef)", units: "100 mg/2 mL (50 mg/mL)" },
    { item: "Dexamethasone (Decadron)", units: "2 mg/mL, 4 mg/mL, 8 mg/mL" },
    { item: "Cefepime (IV)", units: "100 mg/mL, 200 mg/mL" },
    { item: "Meropenem (Merrem)", units: "500 mg/5 mL (100 mg/mL)" },
    { item: "Imipenem (Trovan)", units: "500 mg/5 mL (100 mg/mL)" },
    { item: "Piperacillin (Pip-Tazo)", units: "100 mg/mL (1 g/10 mL)" },
    { item: "Piperacillin-Tazobactam (Zosyn)", units: "100 mg/mL (1 g/10 mL)" },
    { item: "Ertapenem (Invanz)", units: "500 mg/5 mL" },
    { item: "Tigecycline (Tygacil)", units: "100 mg/100 mL (1 mg/mL)" },
    { item: "Tobramycin (IV)", units: "40 mg/mL" },
    { item: "Vancomycin (IV)", units: "500 mg/10 mL" },
    { item: "Vancomycin (Concentrated IV)", units: "1 g/10 mL" },
    { item: "Gentamicin (IV)", units: "40 mg/mL" },
    { item: "Amikacin (Amikin)", units: "500 mg/10 mL (50 mg/mL)" },
    { item: "Tobramycin (Nebulizer)", units: "30 mg/2 mL (15 mg/mL)" },
    { item: "Albuterol (Nebulizer)", units: "0.5 mg/mL (1 mg/2 mL)" },
    { item: "Budesonide (Pulmicort)", units: "0.5 mg/mL" },
    { item: "Levobuterol (Nebulizer)", units: "0.63 mg/2 mL (0.315 mg/mL)" },
    { item: "Ipratropium (Atrovent HFA)", units: "0.025 mg/puff" },
    { item: "Omalizumab (Xolair)", units: "15 mg/mL, 30 mg/mL, 75 mg/mL, 150 mg/mL" },
    { item: "Meprobamate (Miltown)", units: "100 mg, 200 mg" },
    { item: "Flurazepam (Dalmane)", units: "15 mg" },
    { item: "Temazepam", units: "7.5 mg, 15 mg" },
    { item: "Estazolam (ProSom)", units: "1 mg" },
    { item: "Haloperidol (Haldol)", units: "2 mg, 5 mg, 10 mg" },
    { item: "Chlorpromazine (Thorazine)", units: "25 mg, 100 mg" },
    { item: "Perphenazine (Triaf)", units: "2 mg, 4 mg" },
    { item: "Fluphenazine (Modecate)", units: "2.5 mg, 5 mg, 12.5 mg" },
    { item: "Loxapine (Loxitane)", units: "5 mg, 10 mg, 20 mg" },
    { item: "Trifluoperazine (Stelazine)", units: "5 mg, 10 mg" },
    { item: "Pimozide (Orap)", units: "1 mg, 2 mg, 4 mg" },
    { item: "Olanzapine (IV)", units: "10 mg/mL, 20 mg/mL" },
    { item: "Zuclopenthixol", units: "100 mg/mL" }
  ]},
  { cat: "Topical / Ophthalmic", rows: [
    { item: "Mometasone (Nasacort)", units: "0.05% (500 mcg/spray)" },
    { item: "Fluticasone (Flonase)", units: "0.05% (50 mcg/puff)" },
    { item: "Budesonide (Rhinocort)", units: "0.056% (32 mcg/puff)" },
    { item: "Triamcinolone (Nasarel)", units: "0.055% (55 mcg/puff)" },
    { item: "Betamethasone (Rhinocort Aqua)", units: "0.056%" },
    { item: "Flunisolide (Fluticasone HFA)", units: "0.05% (44 mcg/puff)" },
    { item: "Dexamethasone (ophthalmic)", units: "0.1% ointment" },
    { item: "Ketorolac (Acular)", units: "0.5%" },
    { item: "Brimonidine (Lumigan)", units: "0.15%" },
    { item: "Timolol (Timoptic)", units: "0.25%" },
    { item: "Dorzolamide (Trusopt)", units: "2%" },
    { item: "Brinzolamide (Azopt)", units: "2%" },
    { item: "Latanoprost (Xalatan)", units: "0.005%" },
    { item: "Bimatoprost (Lumetes)", units: "0.004%" },
    { item: "Travoprost (Zioptan)", units: "0.004%" },
    { item: "Latanoprost/Travoprost (Ganfort)", units: "0.005%/0.004%" }
  ]},
  { cat: "Injection / IV (Unit Strengths)", rows: [
    { item: "Insulin (Regular)", units: "100 units/mL" },
    { item: "Insulin NPH", units: "100 units/mL" },
    { item: "Insulin Glargine (Lantus)", units: "100 units/mL" },
    { item: "Insulin Aspart (NovoLog)", units: "100 units/mL" },
    { item: "Insulin Lispro (Humalog)", units: "100 units/mL" },
    { item: "Insulin Detemir (Levemir)", units: "100 units/mL" },
    { item: "Insulin Glulisine (Apidra)", units: "100 units/mL" },
    { item: "Heparin (Injection)", units: "100 units/mL, 1,000 units/mL" },
    { item: "Enoxaparin (Lovenox)", units: "30 mg/mL, 40 mg/mL, 60 mg/mL, 80 mg/mL, 100 mg/mL" },
    { item: "Potassium Chloride (IV)", units: "1 mEq/mL (20%) = 2 mEq/mL" },
    { item: "Magnesium Sulfate", units: "50% = 400 mg/mL" },
    { item: "Dextrose 5% (D5W)", units: "50 mg/mL" },
    { item: "Dextrose 10% (D10W)", units: "100 mg/mL" },
    { item: "Dextrose 50% (D50W)", units: "500 mg/mL" },
    { item: "Normal Saline (0.9% NS)", units: "9 mg/mL Na" },
    { item: "Vancomycin (IV)", units: "500 mg/10 mL (50 mg/mL)" },
    { item: "Vancomycin (Concentrated)", units: "1 g/10 mL (100 mg/mL)" },
    { item: "Ceftriaxone (Rocephin)", units: "100 mg/mL, 200 mg/mL" },
    { item: "Cefepime (Maxipime)", units: "100 mg/mL, 200 mg/mL, 400 mg/mL" },
    { item: "Azithromycin (IV)", units: "50 mg/mL" },
    { item: "Ciprofloxacin (IV)", units: "200 mg/100 mL" },
    { item: "Metronidazole (Flagyl IV)", units: "50 mg/mL" },
    { item: "Levofloxacin (IV)", units: "5 mg/mL" },
    { item: "Moxifloxacin (IV)", units: "0.5 g/250 mL" },
    { item: "Gentamicin (IV)", units: "40 mg/mL" },
    { item: "Amikacin (IV)", units: "500 mg/10 mL (50 mg/mL)" },
    { item: "Tobramycin (IV)", units: "40 mg/mL" },
    { item: "Amphotericin B", units: "50 mg/10 mL (5 mg/mL)" },
    { item: "Fluconazole (IV)", units: "20 mg/mL, 40 mg/mL" },
    { item: "Voriconazole (IV)", units: "10 mg/mL, 20 mg/mL" },
    { item: "Methylprednisolone (IV)", units: "40 mg/2 mL (20 mg/mL), 200 mg/mL" },
    { item: "Hydrocortisone (IV)", units: "100 mg/2 mL (50 mg/mL)" },
    { item: "Dexamethasone (IV)", units: "2 mg/mL, 4 mg/mL, 8 mg/mL" },
    { item: "Cefepime (IV)", units: "100 mg/mL, 200 mg/mL" },
    { item: "Meropenem (Merrem)", units: "500 mg/5 mL (100 mg/mL)" },
    { item: "Imipenem (Trovan)", units: "500 mg/5 mL (100 mg/mL)" },
    { item: "Piperacillin-Tazobactam (Zosyn)", units: "100 mg/mL (1 g/10 mL)" },
    { item: "Ertapenem (Invanz)", units: "500 mg/mL (100 mg/mL)" },
    { item: "Tigecycline (Tygacil)", units: "100 mg/100 mL (1 mg/mL)" },
    { item: "Omalizumab (Xolair)", units: "15 mg/mL, 30 mg/mL, 75 mg/mL, 150 mg/mL" },
    { item: "Meprobamate (IM)", units: "100 mg/mL" }
  ]}
];

// ---------- 4. CA / PTCE SPECIFIC CONVERSIONS ----------
window.CALC_CA = [
  { cat: "California-specific dose unit rounding", rows: [
    { item: "mg \u2192 mcg", to: "\u00D7 1,000" },
    { item: "mcg \u2192 mg", to: "\u00F7 1,000" },
    { item: "kg \u2192 lb", to: "\u00D7 2.2" },
    { item: "lb \u2192 kg", to: "\u00F7 2.2" },
    { item: "mL \u2192 cc", to: "1:1 (equal)" },
    { item: "tsp \u2192 mL", to: "\u00D7 5 (approx)" },
    { item: "Tbsp \u2192 mL", to: "\u00D7 15 (approx)" },
    { item: "fl oz \u2192 mL", to: "\u00D7 30 (approx)" }
  ]}
];

// ---------- 5. INTERACTIVE CALCULATORS ----------
window.CALC_TOOLS = [
  {
    id: "drip",
    title: "IV Drip Rate (gtt/min)",
    hint: "Drop rate = (volume x drop factor) / (time x 60)",
    fields: [
      { id: "vol", label: "Volume (mL)", placeholder: "1000" },
      { id: "factor", label: "Drop factor (gtt/mL)", placeholder: "20" },
      { id: "hr", label: "Time (hours)", placeholder: "8" }
    ],
    run: function (v) {
      var vol = +v.vol, factor = +v.factor, hr = +v.hr;
      if (!(vol > 0 && factor > 0 && hr > 0)) return null;
      var rate = (vol * factor) / (hr * 60);
      return {
        lines: [
          "rate = (" + vol + " x " + factor + ") / (" + hr + " x 60)",
          "rate = " + (vol * factor) + " / " + (hr * 60) + " = " + rate.toFixed(2) + " gtt/min"
        ],
        result: Math.round(rate) + " gtt/min"
      };
    }
  },
  {
    id: "flow",
    title: "IV Flow Rate (mL/hr)",
    hint: "Flow rate = volume / time (hours)",
    fields: [
      { id: "vol", label: "Volume (mL)", placeholder: "1000" },
      { id: "hr", label: "Time (hours)", placeholder: "8" }
    ],
    run: function (v) {
      var vol = +v.vol, hr = +v.hr;
      if (!(vol > 0 && hr > 0)) return null;
      var rate = vol / hr;
      return {
        lines: ["rate = " + vol + " / " + hr + " = " + rate.toFixed(1) + " mL/hr"],
        result: rate.toFixed(1) + " mL/hr"
      };
    }
  },
  {
    id: "push",
    title: "IV Push Rate (mL/min)",
    hint: "Push rate = volume / time (minutes)",
    fields: [
      { id: "vol", label: "Volume (mL)", placeholder: "10" },
      { id: "min", label: "Time (minutes)", placeholder: "2" }
    ],
    run: function (v) {
      var vol = +v.vol, min = +v.min;
      if (!(vol > 0 && min > 0)) return null;
      var rate = vol / min;
      return {
        lines: ["rate = " + vol + " / " + min + " = " + rate.toFixed(2) + " mL/min"],
        result: rate.toFixed(2) + " mL/min"
      };
    }
  },
  {
    id: "dilute",
    title: "Dilution (C1V1 = C2V2)",
    hint: "Find the volume of concentrate needed for a target strength.",
    fields: [
      { id: "c1", label: "Stock conc. (C1)", placeholder: "1000" },
      { id: "c2", label: "Desired conc. (C2)", placeholder: "250" },
      { id: "v2", label: "Desired vol. (V2)", placeholder: "200" }
    ],
    run: function (v) {
      var c1 = +v.c1, c2 = +v.c2, v2 = +v.v2;
      if (!(c1 > 0 && c2 > 0 && v2 > 0)) return null;
      var v1 = (c2 * v2) / c1;
      var add = v2 - v1;
      return {
        lines: [
          "V1 = (C2 x V2) / C1 = (" + c2 + " x " + v2 + ") / " + c1,
          "V1 = " + v1.toFixed(2) + " mL concentrate",
          "Diluent = V2 - V1 = " + add.toFixed(2) + " mL"
        ],
        result: v1.toFixed(2) + " mL conc. + " + add.toFixed(2) + " mL diluent"
      };
    }
  },
  {
    id: "allig",
    title: "Alligation (mix two strengths)",
    hint: "Parts of each stock = opposite strength difference.",
    fields: [
      { id: "hi", label: "Higher strength (C1)", placeholder: "50" },
      { id: "lo", label: "Lower strength (C2)", placeholder: "5" },
      { id: "want", label: "Desired strength", placeholder: "20" }
    ],
    run: function (v) {
      var hi = +v.hi, lo = +v.lo, want = +v.want;
      if (!(hi > 0 && lo > 0 && lo < want && want < hi)) return null;
      var partsHi = want - lo;
      var partsLo = hi - want;
      var total = partsHi + partsLo;
      return {
        lines: [
          "parts of " + hi + " = " + want + " - " + lo + " = " + partsHi,
          "parts of " + lo + " = " + hi + " - " + want + " = " + partsLo
        ],
        result: partsHi + " parts of " + hi + " / " + partsLo + " parts of " + lo
      };
    }
  },
  {
    id: "mgkg",
    title: "Weight-based dosing (mg/kg/day)",
    hint: "Per dose = (weight x mg/kg/day) / doses per day",
    fields: [
      { id: "wt", label: "Weight (kg)", placeholder: "70" },
      { id: "dose", label: "mg/kg/day", placeholder: "10" },
      { id: "perDay", label: "Doses per day", placeholder: "2" }
    ],
    run: function (v) {
      var wt = +v.wt, dose = +v.dose, perDay = +v.perDay;
      if (!(wt > 0 && dose > 0 && perDay > 0)) return null;
      var total = wt * dose;
      var perDose = total / perDay;
      return {
        lines: [
          "daily total = " + wt + " kg x " + dose + " mg/kg/day = " + total + " mg/day",
          "per dose = " + total + " / " + perDay + " = " + perDose.toFixed(1) + " mg"
        ],
        result: perDose.toFixed(1) + " mg per dose"
      };
    }
  },
  {
    id: "doseconc",
    title: "Dose from concentration",
    hint: "Volume = dose / concentration",
    fields: [
      { id: "dose", label: "Dose (mg)", placeholder: "500" },
      { id: "conc", label: "Concentration (mg/mL)", placeholder: "250" }
    ],
    run: function (v) {
      var dose = +v.dose, conc = +v.conc;
      if (!(dose > 0 && conc > 0)) return null;
      var vol = dose / conc;
      return {
        lines: ["volume = " + dose + " / " + conc + " = " + vol.toFixed(2) + " mL"],
        result: vol.toFixed(2) + " mL"
      };
    }
  },
  {
    id: "metric",
    title: "Metric & Weight Converter",
    hint: "Pick a category, enter a value, get every unit at once.",
    fields: [
      { id: "unit", label: "Unit", placeholder: "Select a unit", type: "select",
        options: ["kg", "g", "mg", "mcg", "lb", "oz (mass)", "gr", "L", "mL", "fl oz", "Tbsp", "tsp", "pt", "qt", "gal", "in", "cm", "mm", "m", "F", "C"]
      },
      { id: "value", label: "Value", placeholder: "70" }
    ],
    run: function (v) {
      var unit = v.unit, val = +v.value;
      if (!unit || !(val > 0)) return null;

      var fmt = function (n) {
        if (n >= 1000) return Math.round(n).toLocaleString();
        if (n < 0.001) return "<0.001";
        return String(+n.toFixed(2));
      };
      var lines = [];
      var headline = "";

      function addGroup(label, pairs) {
        lines.push(label);
        pairs.forEach(function (p) { lines.push("  " + p[0] + " = " + fmt(p[1])); });
      }

      // ---- Mass / Weight ----
      if (["kg","g","mg","mcg","lb","oz (mass)","gr"].indexOf(unit) !== -1) {
        var kgMap = { kg:1, g:1e-3, mg:1e-6, mcg:1e-9, lb:0.45359237, "oz (mass)":0.028349523125, gr:6.48e-5 };
        var kg = val * kgMap[unit];
        addGroup("Mass", [
          ["kg", kg],
          ["g", kg * 1000],
          ["mg", kg * 1e6],
          ["mcg", kg * 1e9]
        ]);
        addGroup("Weight (Imperial)", [
          ["lb", kg / 0.45359237],
          ["oz", kg / 0.028349523125],
          ["gr", kg / 6.48e-5]
        ]);
        headline = fmt(kg) + " kg  (" + fmt(kg / 0.45359237) + " lb)";
      }
      // ---- Volume / Liquid ----
      else if (["L","mL","fl oz","Tbsp","tsp","pt","qt","gal"].indexOf(unit) !== -1) {
        var mlMap = { L:1000, mL:1, "fl oz":29.5735295625, Tbsp:14.78676478125, tsp:4.92892159375, pt:473.176473, qt:946.352946, gal:3785.411784 };
        var mL = val * mlMap[unit];
        addGroup("Volume", [
          ["L", mL / 1000],
          ["mL", mL],
          ["cc", mL]
        ]);
        addGroup("Kitchen / Imperial", [
          ["fl oz", mL / 29.5735295625],
          ["Tbsp", mL / 14.78676478125],
          ["tsp", mL / 4.92892159375],
          ["pt", mL / 473.176473],
          ["qt", mL / 946.352946],
          ["gal", mL / 3785.411784]
        ]);
        headline = fmt(mL) + " mL  (" + fmt(mL / 1000) + " L)";
      }
      // ---- Length ----
      else if (["in","cm","mm","m"].indexOf(unit) !== -1) {
        var cmMap = { in:2.54, cm:1, mm:0.1, m:100 };
        var cm = val * cmMap[unit];
        addGroup("Length", [
          ["m", cm / 100],
          ["cm", cm],
          ["mm", cm * 10],
          ["in", cm / 2.54]
        ]);
        headline = fmt(cm) + " cm  (" + fmt(cm / 2.54) + " in)";
      }
      // ---- Temperature ----
      else if (unit === "F" || unit === "C") {
        var f = unit === "F" ? val : val * 9 / 5 + 32;
        var c = unit === "C" ? val : (val - 32) * 5 / 9;
        addGroup("Temperature", [
          ["F", f],
          ["C", c]
        ]);
        headline = fmt(f) + " \u00B0F  (" + fmt(c) + " \u00B0C)";
      }

      return { lines: lines, result: headline };
    }
  }
];
