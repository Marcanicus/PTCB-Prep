/* Domain 1 · Medications — application/scenario set B (1.5–1.8). Original items. */
(function () {
var Q = window.Q;

/* 1.5 Side effects, adverse effects, allergies */
Q("m15-201","1.5",3,"scenario","A patient who has taken lisinopril for two years calls to say her lips and tongue are swelling. What should she be told?",
 ["Seek emergency care now: this may be angioedema","It's a minor side effect; take Benadryl and keep taking lisinopril","Side effects only happen in the first month, so it's something else","Skip one dose and see if it improves"],0,
 "ACE-inhibitor angioedema can appear even after years of therapy and can block the airway. The technician gets the pharmacist and the patient needs emergency care.",
 ["","Angioedema can be life-threatening.","It can occur at any time.","Delaying care is dangerous."],"dailymed");
Q("m15-202","1.5",2,"scenario","A patient on atorvastatin mentions unexplained muscle pain and tea-colored urine. What should the technician do?",
 ["Get the pharmacist right away: this may be rhabdomyolysis","Suggest ibuprofen","Tell them it's normal","Suggest doubling water intake and waiting"],0,
 "Statin labeling warns that unexplained muscle pain with dark urine needs prompt medical evaluation.",
 ["","Technicians don't recommend treatment.","It isn't normal.","Delays care."],"dailymed");
Q("m15-203","1.5",1,"application","A new metformin patient complains of stomach upset and diarrhea. What's typically advised?",
 ["These GI effects are common at first; taking it with meals helps. The pharmacist can counsel.","It's an allergy; stop immediately","It means the dose is too low","It only happens with the ER form"],0,
 "GI effects are metformin's most common side effects and often fade. Taking it with meals and slow titration help.",
 ["","Not an allergy.","Not related to low dose.","More common with IR."],"dailymed");
Q("m15-204","1.5",2,"scenario","A patient says she's \"allergic to codeine\" because it made her nauseated. How should this be recorded?",
 ["As an intolerance (side effect), with the reaction described, so the pharmacist can judge","As a severe anaphylactic allergy","Not at all","As an allergy to all pain relievers"],0,
 "Nausea is a common side effect, not an immune reaction. Recording the actual reaction helps prescribers choose therapy.",
 ["","Overstates the reaction.","Should still be documented.","Too broad."],"dailymed");
Q("m15-205","1.5",2,"scenario","A profile lists a penicillin allergy (hives). A new Rx for cephalexin arrives. What should the technician do?",
 ["Flag it for the pharmacist to assess cross-sensitivity","Fill it; cephalosporins never cross-react","Refuse the Rx","Change it to amoxicillin"],0,
 "Cross-reactivity between penicillins and cephalosporins is low but possible. The pharmacist reviews the reaction history and may contact the prescriber.",
 ["","Cross-reactivity is possible.","Not the technician's call.","Amoxicillin is a penicillin."],"dailymed");
Q("m15-206","1.5",2,"application","A man starting tamsulosin should be warned about which effect, especially with the first doses?",
 ["Dizziness on standing (orthostatic hypotension)","Hair loss","Weight gain","Hyperkalemia"],0,
 "Alpha-1 blockers can cause dizziness or fainting when standing up quickly.",
 ["","Not an effect.","Not typical.","Not typical."],"dailymed");
Q("m15-207","1.5",2,"recall","Which set of effects is typical of anticholinergic drugs such as oxybutynin?",
 ["Dry mouth, constipation, urinary retention, blurred vision","Diarrhea, sweating, drooling","Cough and angioedema","Hyperkalemia and gynecomastia"],0,
 "Remember \"can't see, can't pee, can't spit, can't poop.\"",
 ["","Those are cholinergic effects.","ACE-inhibitor effects.","Spironolactone effects."],"dailymed");
Q("m15-208","1.5",2,"recall","Which opioid side effect usually does NOT improve over time with continued use?",
 ["Constipation","Nausea","Sedation","Euphoria"],0,
 "Tolerance develops to most opioid effects, but not to constipation. Patients often need a bowel regimen.",
 ["","Tolerance develops.","Tolerance develops.","Tolerance develops."],"dailymed");
Q("m15-209","1.5",2,"application","A patient with diabetes starts a prednisone burst. Which effect should they watch for?",
 ["Higher blood glucose","Lower blood glucose","Hair loss","Low blood pressure"],0,
 "Corticosteroids raise blood glucose. Patients may need to check sugars more often.",
 ["","The opposite.","Not typical.","Steroids can raise pressure."],"dailymed");
Q("m15-210","1.5",2,"recall","Breast enlargement in men (gynecomastia) is a known side effect of:",
 ["Spironolactone","Furosemide","Lisinopril","Amlodipine"],0,
 "Spironolactone has anti-androgen effects. Eplerenone causes this less often.",
 ["","Not typical.","Not typical.","Not typical."],"dailymed");
Q("m15-211","1.5",3,"scenario","A patient on lithium reports a coarse tremor, vomiting, diarrhea and confusion. What could this be?",
 ["Possible lithium toxicity: urgent medical evaluation","Normal adjustment","An allergic reaction","Low blood sugar"],0,
 "These are classic signs of lithium toxicity, which needs urgent care.",
 ["","Not normal.","Not allergic.","Doesn't fit."],"dailymed");
Q("m15-212","1.5",2,"application","Which sign in a warfarin patient should be reported right away?",
 ["Black, tarry stools","Mild dry skin","Increased appetite","Better sleep"],0,
 "Black stools may mean GI bleeding. Others: blood in urine, unusual bruising, coughing or vomiting blood.",
 ["","Not a bleeding sign.","Not related.","Not related."],"dailymed");
Q("m15-213","1.5",3,"recall","Carbamazepine has a boxed warning that serious skin reactions (SJS/TEN) are more likely in patients with:",
 ["The HLA-B*1502 gene, found mostly in people of Asian ancestry","Penicillin allergy","Type 2 diabetes","Asthma"],0,
 "Labeling recommends genetic screening for HLA-B*1502 in at-risk patients before starting.",
 ["","Not related.","Not related.","Not related."],"dailymed");
Q("m15-214","1.5",3,"recall","Clozapine's boxed warnings include:",
 ["Severe neutropenia (low white blood cells)","Hearing loss","Hyperkalemia","Tendon rupture"],0,
 "Clozapine can cause severe neutropenia, so ANC is monitored. Other boxed warnings include seizures and myocarditis.",
 ["","Not a clozapine warning.","Not a clozapine warning.","Fluoroquinolone warning."],"dailymed");
Q("m15-215","1.5",2,"recall","The most common side effect of varenicline (Chantix) is:",
 ["Nausea","Hair loss","Constipation only","Weight loss"],0,
 "Nausea is the most common. Taking it after eating with water helps. Vivid dreams are also common.",
 ["","Not typical.","Nausea is most common.","Not typical."],"dailymed");
Q("m15-216","1.5",3,"application","Why might hydrochlorothiazide worsen gout?",
 ["Thiazides raise uric acid levels","Thiazides lower uric acid","Thiazides cause hyperkalemia","It doesn't affect gout"],0,
 "Thiazide and loop diuretics reduce uric acid excretion and can trigger gout flares.",
 ["","The opposite.","Thiazides lower potassium.","It can."],"dailymed");
Q("m15-217","1.5",2,"recall","Which antibiotic carries a boxed warning for C. difficile–associated diarrhea, which can be severe?",
 ["Clindamycin","Nitrofurantoin","Amoxicillin","Penicillin VK"],0,
 "All antibiotics can cause C. difficile, but clindamycin's label has it as a boxed warning.",
 ["","No boxed warning for this.","No boxed warning for this.","No boxed warning for this."],"dailymed");
Q("m15-218","1.5",2,"application","A patient stops lisinopril because of a dry cough. Which drug is often chosen instead because it rarely causes cough?",
 ["Losartan","Enalapril","Ramipril","Benazepril"],0,
 "ARBs don't raise bradykinin the way ACE inhibitors do, so cough is uncommon.",
 ["","Another ACE inhibitor.","Another ACE inhibitor.","Another ACE inhibitor."],"dailymed");
Q("m15-219","1.5",3,"scenario","A child on amoxicillin develops a flat, non-itchy rash on day 7 with no breathing problems. A parent calls. Who decides whether it's an allergy?",
 ["The pharmacist and prescriber, who assess the rash and document the reaction","The technician, by looking at a photo","Nobody; just stop and record \"penicillin allergy\"","The insurance company"],0,
 "Not every rash is an allergy, but a labeling decision affects future care. Clinical assessment isn't a technician task.",
 ["","Outside scope.","Unassessed labels follow patients for life.","Not their role."],"dailymed");

/* 1.6 Indications */
Q("m16-201","1.6",2,"application","Finasteride 1 mg (Propecia) and finasteride 5 mg (Proscar) are the same drug. What is each used for?",
 ["1 mg for male-pattern hair loss; 5 mg for BPH","1 mg for BPH; 5 mg for hair loss","Both for high blood pressure","Both for overactive bladder"],0,
 "Same 5-alpha reductase inhibitor, different strengths and indications.",
 ["","Reversed.","Not an antihypertensive.","Not for OAB."],"dailymed");
Q("m16-202","1.6",2,"recall","Gabapentin (Neurontin) is FDA-approved for:",
 ["Postherpetic neuralgia and as add-on therapy for partial seizures","Fibromyalgia only","Depression","Hypertension"],0,
 "Gabapentin's labeled uses are PHN and adjunctive treatment of partial-onset seizures. Many other uses are off-label.",
 ["","Pregabalin, not gabapentin, is approved for fibromyalgia.","Not approved.","Not approved."],"dailymed");
Q("m16-203","1.6",3,"recall","Which drug is FDA-approved for fibromyalgia?",
 ["Pregabalin","Gabapentin","Cyclobenzaprine","Tramadol"],0,
 "Pregabalin (Lyrica), duloxetine (Cymbalta) and milnacipran (Savella) carry the fibromyalgia indication.",
 ["","Off-label.","Approved for muscle spasm.","Approved for pain generally."],"dailymed");
Q("m16-204","1.6",2,"recall","Spironolactone is indicated for:",
 ["Heart failure, hypertension, edema and primary hyperaldosteronism","Hypothyroidism","Gout","Asthma"],0,
 "Spironolactone is an aldosterone antagonist. Acne and hirsutism uses are off-label.",
 ["","Not indicated.","Not indicated.","Not indicated."],"dailymed");
Q("m16-205","1.6",2,"recall","Sucralfate (Carafate) is used for:",
 ["Duodenal ulcers","Constipation","Nausea","Heartburn prevention before meals only"],0,
 "Sucralfate forms a protective barrier over ulcers. It is taken on an empty stomach.",
 ["","Not indicated.","Not indicated.","Not its labeled use."],"dailymed");
Q("m16-206","1.6",2,"application","A Rx for nitrofurantoin (Macrobid) is most likely treating:",
 ["A bladder infection (UTI)","Pneumonia","Strep throat","Skin infection"],0,
 "Nitrofurantoin concentrates in urine and is used for lower UTIs only.",
 ["","Doesn't reach lung tissue.","Not used.","Not used."],"dailymed");
Q("m16-207","1.6",2,"recall","Metronidazole (Flagyl) is commonly used for:",
 ["Bacterial vaginosis and trichomoniasis","Viral flu","Fungal nail infection","Hypertension"],0,
 "Metronidazole covers anaerobes and protozoa. No alcohol during and for 3 days after.",
 ["","Antiviral needed.","Antifungal needed.","Not indicated."],"dailymed");
Q("m16-208","1.6",2,"recall","Valacyclovir (Valtrex) is indicated for:",
 ["Shingles (herpes zoster), cold sores and genital herpes","Influenza","HIV","Strep throat"],0,
 "Valacyclovir treats herpes virus infections.",
 ["","Oseltamivir treats flu.","HIV needs antiretrovirals.","Bacterial; needs an antibiotic."],"dailymed");
Q("m16-209","1.6",1,"recall","Cyclobenzaprine (Flexeril) is used for:",
 ["Muscle spasm from acute musculoskeletal conditions","Seizures","Blood pressure","Depression"],0,
 "Cyclobenzaprine is a short-term muscle relaxant (2–3 weeks).",
 ["","Not indicated.","Not indicated.","Not indicated."],"dailymed");
Q("m16-210","1.6",3,"recall","Which beta blocker is commonly used for migraine prevention and essential tremor?",
 ["Propranolol","Atenolol","Metoprolol succinate","Carvedilol"],0,
 "Propranolol is labeled for migraine prophylaxis and essential tremor in addition to blood pressure.",
 ["","Mainly hypertension and angina.","Mainly hypertension and heart failure.","Mainly heart failure and hypertension."],"dailymed");
Q("m16-211","1.6",2,"application","Clonidine is used mainly for hypertension. Which extended-release form is approved for ADHD?",
 ["Clonidine ER (Kapvay)","Catapres-TTS patch","Clonidine IR 0.1 mg","Clonazepam"],0,
 "Clonidine ER (Kapvay) and guanfacine ER (Intuniv) are non-stimulant ADHD options.",
 ["","Labeled for hypertension.","Labeled for hypertension.","A benzodiazepine, not clonidine."],"dailymed");
Q("m16-212","1.6",2,"recall","Montelukast (Singulair) is indicated for:",
 ["Asthma maintenance and allergic rhinitis","Acute asthma attacks","COPD rescue","Hypertension"],0,
 "Montelukast is a leukotriene receptor antagonist for long-term control. It is NOT a rescue drug.",
 ["","Not for acute attacks.","Not a rescue drug.","Not indicated."],"dailymed");
Q("m16-213","1.6",2,"scenario","A patient with asthma asks which inhaler to use for a sudden attack. They have albuterol, Advair, Flovent and Spiriva. Which is the rescue inhaler?",
 ["Albuterol","Advair","Flovent","Spiriva"],0,
 "Albuterol is a short-acting beta-agonist that works in minutes. The others are maintenance drugs. The pharmacist does the counseling.",
 ["","Maintenance ICS/LABA.","Maintenance steroid.","Maintenance LAMA."],"dailymed");
Q("m16-214","1.6",1,"recall","Naloxone (Narcan) nasal spray is used to:",
 ["Reverse an opioid overdose","Treat allergies","Prevent seizures","Treat nasal congestion"],0,
 "Naloxone is an opioid antagonist. Narcan 4 mg nasal spray is sold OTC.",
 ["","Not indicated.","Not indicated.","Not a decongestant."],"dailymed");
Q("m16-215","1.6",1,"recall","An epinephrine auto-injector (EpiPen) is for:",
 ["Emergency treatment of anaphylaxis","Asthma maintenance","Low blood sugar","Heart failure"],0,
 "Epinephrine is first-line for severe allergic reactions. Patients then seek emergency care.",
 ["","Not maintenance.","Glucagon treats severe lows.","Not indicated."],"dailymed");
Q("m16-216","1.6",1,"recall","Glucagon (injection or Baqsimi nasal) is used for:",
 ["Severe hypoglycemia","High blood sugar","Opioid overdose","Anaphylaxis"],0,
 "Glucagon raises blood glucose when a patient can't take sugar by mouth.",
 ["","The opposite.","That's naloxone.","That's epinephrine."],"dailymed");
Q("m16-217","1.6",2,"application","A patient has isosorbide mononitrate ER daily and nitroglycerin SL tablets. What is each for?",
 ["Imdur prevents angina; SL nitroglycerin relieves an acute attack","Both are for acute attacks","Both prevent attacks only","Imdur relieves attacks; nitroglycerin prevents them"],0,
 "Long-acting nitrates prevent episodes. SL nitroglycerin works within minutes for chest pain.",
 ["","Imdur is too slow for acute relief.","SL NTG is for acute relief.","Reversed."],"dailymed");
Q("m16-218","1.6",1,"recall","Mupirocin ointment (Bactroban) is commonly prescribed for:",
 ["Impetigo","Acne","Psoriasis","Fungal athlete's foot"],0,
 "Mupirocin is a topical antibiotic for impetigo caused by staph or strep.",
 ["","Different products.","Not indicated.","Needs an antifungal."],"dailymed");
Q("m16-219","1.6",2,"recall","Nystatin oral suspension \"swish and swallow\" treats:",
 ["Oral thrush (candidiasis)","Strep throat","Cold sores","Mouth ulcers from aspirin"],0,
 "Nystatin is an antifungal for Candida infections of the mouth.",
 ["","Bacterial.","Viral.","Not indicated."],"dailymed");
Q("m16-220","1.6",2,"recall","Paxlovid (nirmatrelvir/ritonavir) is used for:",
 ["Mild to moderate COVID-19 in adults at high risk of severe illness","Influenza","HIV maintenance","Bacterial pneumonia"],0,
 "Started within 5 days of symptom onset. Ritonavir causes many drug interactions.",
 ["","Oseltamivir treats flu.","Not used this way.","Not antibacterial."],"dailymed");
Q("m16-221","1.6",2,"recall","Colchicine is indicated for:",
 ["Preventing and treating gout flares","Lowering uric acid long-term","Rheumatoid arthritis","Osteoporosis"],0,
 "Colchicine treats the inflammation of gout. Allopurinol and febuxostat lower uric acid.",
 ["","That's allopurinol/febuxostat.","Not indicated.","Not indicated."],"dailymed");
Q("m16-222","1.6",2,"application","A new Rx for tamsulosin arrives for a woman. Why might the pharmacist check the indication?",
 ["Tamsulosin is FDA-approved only for BPH; other uses (like kidney stones) are off-label","It's contraindicated in women","It's a controlled substance","Tamsulosin is only for children"],0,
 "Off-label use isn't illegal, but checking indication helps catch name errors (e.g., tamsulosin vs. tamoxifen).",
 ["","Not contraindicated in women.","Not controlled.","Not true."],"dailymed");

/* 1.7 Drug stability */
Q("m17-201","1.7",2,"recall","After reconstitution, azithromycin oral suspension (Zithromax) is stored:",
 ["At room temperature; discard after 10 days","In the refrigerator; discard after 14 days","Frozen","At room temperature; good for 30 days"],0,
 "Labeling lists 5–30 °C and use within 10 days.",
 ["","That's cephalexin.","Never frozen.","Too long."],"dailymed");
Q("m17-202","1.7",2,"recall","Reconstituted cephalexin oral suspension should be:",
 ["Refrigerated and discarded after 14 days","Kept at room temperature for 30 days","Frozen","Used within 24 hours"],0,
 "Cephalexin suspension: refrigerate, discard unused portion after 14 days.",
 ["","Too warm and too long.","Not frozen.","Too short."],"dailymed");
Q("m17-203","1.7",3,"application","A parent asks if they should refrigerate clindamycin oral solution (Cleocin Pediatric). What's correct?",
 ["Do not refrigerate; it thickens and is hard to pour. Keep at room temperature, 2 weeks.","Refrigerate for 14 days","Freeze it","Refrigerate for 30 days"],0,
 "Clindamycin labeling says do not refrigerate the reconstituted solution.",
 ["","Refrigeration makes it thick.","Not frozen.","Wrong."],"dailymed");
Q("m17-204","1.7",2,"recall","Reconstituted penicillin VK oral solution should be:",
 ["Refrigerated and discarded after 14 days","Kept at room temperature for 30 days","Kept in the freezer","Used within 48 hours"],0,
 "Penicillin VK solution needs refrigeration and is good for 14 days.",
 ["","Too warm and too long.","Not frozen.","Too short."],"dailymed");
Q("m17-205","1.7",3,"recall","Once in use, insulin detemir (Levemir) pens may be used for up to:",
 ["42 days","28 days","56 days","14 days"],0,
 "Levemir is 42 days. Most other insulins are 28 days; Tresiba is 56.",
 ["","Most insulins.","Tresiba.","Too short."],"dailymed");
Q("m17-206","1.7",2,"recall","After first use, an Ozempic pen can be used for up to:",
 ["56 days","28 days","14 days","90 days"],0,
 "Semaglutide pens: 56 days at room temperature or in the refrigerator after first use.",
 ["","Too short.","Too short.","Too long."],"dailymed");
Q("m17-207","1.7",2,"calc","An antibiotic suspension with a 10-day beyond-use date is mixed on March 3. What date goes on the label?",
 ["March 13","March 10","March 14","March 23"],0,
 "March 3 + 10 days = March 13.",
 ["","Counts 7 days.","Counts 11 days.","Counts 20 days."],"calc");
Q("m17-208","1.7",2,"calc","A patient opens an insulin vial (28-day in-use limit) on January 5. When should it be discarded?",
 ["February 2","February 5","January 28","January 31"],0,
 "January has 31 days. January 5 + 28 days = February 2.",
 ["","That's a month, not 28 days.","Counts from Jan 1.","Too early."],"calc");
Q("m17-209","1.7",3,"calc","Latanoprost is good for 6 weeks at room temperature once opened. A bottle is opened April 1. When should it be discarded?",
 ["May 13","May 1","April 29","May 15"],0,
 "6 weeks = 42 days. April has 30 days: April 1 + 29 = April 30, plus 13 more = May 13.",
 ["","About 4 weeks.","4 weeks.","Too late."],"calc");
Q("m17-210","1.7",2,"application","A bottle of aspirin smells strongly of vinegar. What does that mean?",
 ["The aspirin has broken down (hydrolysis) and should be discarded","It's normal","It's a sign of potency","It was stored in the refrigerator"],0,
 "Moisture breaks aspirin into salicylic acid and acetic acid (vinegar).",
 ["","A sign of degradation.","The opposite.","The issue is moisture."],"dailymed");
Q("m17-211","1.7",2,"application","Before dispensing, a technician notices an epinephrine auto-injector's solution is pinkish-brown. What's correct?",
 ["Don't dispense: discoloration means it has degraded","Dispense; color doesn't matter","Shake it to fix","Refrigerate to restore"],0,
 "Labeling says to replace if the solution is discolored or has particles. Epinephrine oxidizes with light and heat.",
 ["","Color matters.","Doesn't fix it.","Doesn't restore it."],"dailymed");
Q("m17-212","1.7",1,"application","A box of insulin was found frozen in a shipment. What should be done?",
 ["Do not use it; frozen insulin must be discarded or returned per policy","Thaw and dispense","Use only if it looks clear","Dispense with a warning"],0,
 "Insulin labeling: do not use if it has been frozen.",
 ["","Unsafe.","Appearance isn't enough.","Unsafe."],"dailymed");
Q("m17-213","1.7",3,"recall","Under USP <795>, the default beyond-use date for a non-preserved aqueous oral compounded preparation is:",
 ["14 days, refrigerated","35 days at room temperature","90 days","180 days"],0,
 "USP <795> (2023): non-preserved aqueous 14 days refrigerated; preserved aqueous 35 days; non-aqueous 90 days; solids 180 days.",
 ["","That's preserved aqueous.","That's non-aqueous.","That's solid forms."],"usp");
Q("m17-214","1.7",2,"recall","Per CDC, once MMR vaccine is reconstituted, it must be used within:",
 ["8 hours","30 days","24 hours","1 hour"],0,
 "Reconstituted MMR stays cold and protected from light, and is discarded if not used within 8 hours.",
 ["","Too long.","Too long.","Too short."],"cdcVax");
Q("m17-215","1.7",2,"recall","Ventolin HFA should be discarded:",
 ["12 months after the foil pouch is opened, or when the counter reads 000","After 30 days","After 6 months","Only when it stops spraying"],0,
 "The pouch protects from moisture. The counter tracks remaining puffs.",
 ["","Too short.","Too short.","It may spray only propellant at the end."],"dailymed");
Q("m17-216","1.7",1,"application","Why do some medication bottles come with a desiccant packet?",
 ["To absorb moisture that could degrade the drug","To add flavor","To keep tablets cold","To mark the lot number"],0,
 "Desiccants protect moisture-sensitive products. Some must stay in the original bottle.",
 ["","No.","No.","No."],"dailymed");

/* 1.8 Proper storage */
Q("m18-201","1.8",3,"scenario","The vaccine refrigerator's data logger reads 1 °C at the morning check. What should happen?",
 ["Label the vaccines \"Do not use,\" keep them refrigerated, notify the supervisor and contact the manufacturer or health department","Move them to the freezer","Dispense them right away","Do nothing; colder is better"],0,
 "CDC guidance: below 2 °C is a temperature excursion. Freezing can destroy many vaccines. Keep them in proper storage until guidance arrives.",
 ["","Freezing can destroy them.","Unknown potency.","Too cold is harmful."],"cdcVax");
Q("m18-202","1.8",2,"application","Where should vaccines be kept inside the refrigerator?",
 ["In the middle of the unit, away from walls, vents and the door","In the door shelves","On the floor of the unit","Against the cooling vent"],0,
 "CDC: the middle gives the most stable temperature. Don't store vaccines in the door or crisper drawers.",
 ["","Door temperatures swing.","Not stable.","Can freeze."],"cdcVax");
Q("m18-203","1.8",2,"recall","CDC recommends which device for monitoring vaccine storage temperatures?",
 ["A digital data logger with a buffered probe","A household thermometer","A mercury thermometer only","No device is needed"],0,
 "A data logger records temperatures continuously and stores the data.",
 ["","Not sufficient.","Not recommended.","Required."],"cdcVax");
Q("m18-204","1.8",3,"recall","Which vaccine may be stored either in the refrigerator or the freezer?",
 ["MMR (M-M-R II)","Varicella (Varivax)","Shingrix","Influenza (inactivated)"],0,
 "M-M-R II is labeled for storage from −50 °C to +8 °C. Varivax must be frozen. Shingrix and inactivated flu are refrigerated only.",
 ["","Freezer only.","Refrigerator only.","Refrigerator only."],"cdcVax");
Q("m18-205","1.8",2,"recall","Shingrix (recombinant zoster vaccine) is stored:",
 ["In the refrigerator, 2–8 °C; do not freeze","In the freezer","At room temperature","Either fridge or freezer"],0,
 "Shingrix is refrigerated and discarded if frozen.",
 ["","Never frozen.","Must be refrigerated.","Freezing damages it."],"cdcVax");
Q("m18-206","1.8",1,"application","How should unopened insulin be handled at the pharmacy before pickup?",
 ["Kept refrigerated until dispensed","Kept on the shelf","Kept in the freezer","Kept in a warm area"],0,
 "Unopened insulin is refrigerated. Once in use, the patient may keep it at room temperature for the labeled time.",
 ["","Shortens shelf life.","Destroys it.","Degrades it."],"dailymed");
Q("m18-207","1.8",2,"recall","USP controlled room temperature allows brief excursions to:",
 ["15–30 °C (59–86 °F)","0–40 °C","2–8 °C","25–40 °C"],0,
 "CRT is 20–25 °C, with excursions permitted between 15 and 30 °C.",
 ["","Too wide.","That's refrigeration.","Too warm."],"usp");
Q("m18-208","1.8",1,"application","A patient asks if they can keep their meds in the bathroom cabinet. What's the usual advice?",
 ["No: heat and humidity from showers can degrade medicines","Yes; it's ideal","Only in summer","Only liquids"],0,
 "A cool, dry place (like a kitchen cabinet away from the stove) is better.",
 ["","Humidity is a problem.","Not the point.","All forms are affected."],"dailymed");
Q("m18-209","1.8",2,"application","A wholesaler order arrives with refrigerated items. What's the first priority?",
 ["Check in and put away refrigerated items first","Shelve the oral solids first","Leave the tote until the end of the shift","Put everything in the freezer"],0,
 "Refrigerated and frozen items are put away first to avoid temperature excursions.",
 ["","Risk to cold-chain items.","Risk of an excursion.","Freezing harms many products."],"cdcVax");
Q("m18-210","1.8",2,"application","When putting away stock, where do the products with the shortest expiration dates go?",
 ["In front, to be used first","In back","In a separate bin for returns","Anywhere"],0,
 "Stock rotation means the first to expire is the first out. It reduces waste.",
 ["","Leads to expired stock.","They aren't expired.","Rotation matters."],"usp");
Q("m18-211","1.8",2,"recall","How often should vaccine storage temperatures be checked and recorded, per CDC?",
 ["Min/max temperatures at the start of each workday","Once a week","Once a month","Only when the power goes out"],0,
 "CDC: check and record min/max temperatures at the start of each workday, even with a data logger.",
 ["","Too infrequent.","Too infrequent.","Too infrequent."],"cdcVax");
Q("m18-212","1.8",1,"application","Can staff store lunch in the vaccine refrigerator?",
 ["No: food and drinks shouldn't be stored with vaccines","Yes, on the bottom shelf","Yes, in the door","Only sealed drinks"],0,
 "CDC: don't store food or drinks in vaccine units. Opening the door often also causes temperature swings.",
 ["","Not allowed.","Not allowed.","Not allowed."],"cdcVax");
Q("m18-213","1.8",2,"recall","Per CDC, which refrigerator should NEVER be used to store vaccines, even temporarily?",
 ["A dormitory-style (bar) unit","A purpose-built pharmaceutical unit","A stand-alone household refrigerator","A stand-alone household freezer"],0,
 "Dormitory-style units can freeze vaccines and have unstable temperatures.",
 ["","Preferred.","Acceptable.","Acceptable for frozen vaccines."],"cdcVax");
Q("m18-214","1.8",2,"recall","Unopened liraglutide (Victoza) or semaglutide (Ozempic) pens are stored:",
 ["In the refrigerator, 2–8 °C","At room temperature","In the freezer","Anywhere"],0,
 "GLP-1 pens are refrigerated before first use. Don't freeze them.",
 ["","Only after first use.","Never frozen.","Temperature matters."],"dailymed");
})();
