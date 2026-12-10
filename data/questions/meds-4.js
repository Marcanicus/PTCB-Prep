/* Domain 1 · Medications — application/scenario set A (1.1–1.4). Original items. */
(function () {
var Q = window.Q;

/* 1.1 Generic & brand names, classifications */
Q("m11-201","1.1",2,"application","A patient's medication list shows Cozaar, Diovan and Benicar from three different prescribers. What do these three drugs have in common?",
 ["All three are angiotensin II receptor blockers (ARBs)","All three are ACE inhibitors","All three are calcium channel blockers","All three are thiazide diuretics"],0,
 "Cozaar is losartan, Diovan is valsartan and Benicar is olmesartan. The \"-sartan\" suffix marks an ARB, so this list is also a serious duplication for the pharmacist to review.",
 ["","ACE inhibitors end in \"-pril\" (lisinopril, enalapril).","CCBs include amlodipine and diltiazem.","Thiazides include hydrochlorothiazide and chlorthalidone."],"dailymed");
Q("m11-202","1.1",1,"application","A new prescription reads \"Zoloft 50 mg, 1 tab PO daily.\" Which generic and class should be entered?",
 ["Sertraline, an SSRI","Fluoxetine, an SSRI","Escitalopram, an SNRI","Bupropion, an NDRI"],0,
 "Zoloft is sertraline, a selective serotonin reuptake inhibitor.",
 ["","Fluoxetine is Prozac.","Escitalopram is Lexapro, and it is an SSRI, not an SNRI.","Bupropion is Wellbutrin."],"dailymed");
Q("m11-203","1.1",2,"recall","Which brand–generic pair is correct?",
 ["Protonix — pantoprazole","Prilosec — esomeprazole","Nexium — omeprazole","Aciphex — lansoprazole"],0,
 "Protonix is pantoprazole. Prilosec is omeprazole, Nexium is esomeprazole, Aciphex is rabeprazole and Prevacid is lansoprazole.",
 ["","Prilosec is omeprazole.","Nexium is esomeprazole.","Aciphex is rabeprazole."],"dailymed");
Q("m11-204","1.1",2,"application","A patient is switched from Lipitor to Crestor. What change was made?",
 ["Atorvastatin to rosuvastatin: one statin to another","Simvastatin to pravastatin: one statin to another","Atorvastatin to ezetimibe: a statin to a non-statin","Rosuvastatin to atorvastatin: one statin to another"],0,
 "Lipitor is atorvastatin and Crestor is rosuvastatin. Both are HMG-CoA reductase inhibitors. The old Rx should be inactivated so the two aren't filled together.",
 ["","Simvastatin is Zocor and pravastatin is Pravachol.","Ezetimibe is Zetia, not Crestor.","That's the reverse direction."],"dailymed");
Q("m11-205","1.1",1,"recall","Famotidine and cimetidine share the suffix \"-tidine.\" What class does it identify?",
 ["H2 receptor antagonists","Proton pump inhibitors","Antacids","H1 antihistamines"],0,
 "\"-tidine\" drugs block histamine-2 receptors in the stomach and reduce acid.",
 ["","PPIs end in \"-prazole.\"","Antacids neutralize acid (calcium carbonate, aluminum/magnesium hydroxide).","H1 blockers treat allergies (loratadine, cetirizine)."],"dailymed");
Q("m11-206","1.1",2,"application","A technician sees \"fluconazole\" and assumes it is an acid reducer because it ends in \"-azole.\" What is fluconazole actually?",
 ["An azole antifungal","A proton pump inhibitor","A fluoroquinolone antibiotic","An antiviral"],0,
 "Fluconazole (Diflucan) is an azole antifungal. PPIs end specifically in \"-prazole.\" Reading the whole stem matters.",
 ["","PPIs end in \"-prazole,\" not just \"-azole.\"","Fluoroquinolones end in \"-floxacin.\"","Antivirals often end in \"-vir.\""],"dailymed");
Q("m11-207","1.1",2,"recall","Adalimumab, denosumab and dupilumab all end in \"-mab.\" What does that suffix mean?",
 ["Monoclonal antibody","Kinase inhibitor","Low-molecular-weight heparin","Beta-agonist"],0,
 "\"-mab\" = monoclonal antibody. These are injected biologics, usually refrigerated.",
 ["","Kinase inhibitors end in \"-tinib.\"","LMWHs end in \"-parin\" (enoxaparin).","Beta-agonists end in \"-terol\" (albuterol, salmeterol)."],"dailymed");
Q("m11-208","1.1",2,"recall","Lyrica is the brand name of which drug, and what is its federal schedule?",
 ["Pregabalin — C-V","Gabapentin — C-V","Pregabalin — C-II","Duloxetine — not controlled"],0,
 "Lyrica is pregabalin, federally Schedule V. Gabapentin is not federally scheduled, though some states control it.",
 ["","Gabapentin is Neurontin and isn't federally scheduled.","Pregabalin is C-V, not C-II.","Duloxetine is Cymbalta."],"cfr1308");
Q("m11-209","1.1",1,"application","A prescription for \"Ambien 10 mg hs\" is presented. Which generic is it, and how is it scheduled?",
 ["Zolpidem — C-IV","Eszopiclone — C-IV","Zolpidem — C-II","Trazodone — not controlled"],0,
 "Ambien is zolpidem, a Schedule IV sedative-hypnotic.",
 ["","Eszopiclone is Lunesta.","Zolpidem is C-IV.","Trazodone isn't Ambien."],"cfr1308");
Q("m11-210","1.1",1,"recall","Xanax is the brand name for:",
 ["Alprazolam, a benzodiazepine (C-IV)","Lorazepam, a benzodiazepine (C-IV)","Buspirone, an anxiolytic (not controlled)","Clonazepam, a benzodiazepine (C-IV)"],0,
 "Xanax = alprazolam. Ativan = lorazepam. Klonopin = clonazepam. BuSpar = buspirone.",
 ["","Lorazepam is Ativan.","Buspirone was BuSpar.","Clonazepam is Klonopin."],"dailymed");
Q("m11-211","1.1",2,"application","A man fills Flomax 0.4 mg. Which describes the drug?",
 ["Tamsulosin, an alpha-1 blocker for BPH","Finasteride, a 5-alpha reductase inhibitor for BPH","Oxybutynin, an antimuscarinic for overactive bladder","Tadalafil, a PDE-5 inhibitor"],0,
 "Flomax is tamsulosin. It relaxes prostate smooth muscle to relieve urinary symptoms of BPH.",
 ["","Finasteride is Proscar.","Oxybutynin is Ditropan.","Tadalafil is Cialis."],"dailymed");
Q("m11-212","1.1",3,"application","Ozempic and Rybelsus both contain semaglutide. What is the key difference?",
 ["Ozempic is a once-weekly subcutaneous injection; Rybelsus is a once-daily oral tablet","Ozempic is insulin; Rybelsus is not","Rybelsus is for weight loss only","They are different drugs with similar names"],0,
 "Same GLP-1 receptor agonist, two dosage forms. Rybelsus must be taken with no more than 4 oz of plain water, 30 minutes before food or other meds.",
 ["","Neither is insulin.","Rybelsus is indicated for type 2 diabetes.","Both are semaglutide."],"dailymed");
Q("m11-213","1.1",1,"recall","Seroquel (quetiapine) belongs to which class?",
 ["Atypical (second-generation) antipsychotic","Benzodiazepine","Tricyclic antidepressant","Typical (first-generation) antipsychotic"],0,
 "Quetiapine is an atypical antipsychotic used for schizophrenia and bipolar disorder (and adjunct for depression, XR).",
 ["","Not a benzodiazepine.","TCAs include amitriptyline.","Typical agents include haloperidol."],"dailymed");
Q("m11-214","1.1",2,"recall","Warfarin (Jantoven) works as a(n):",
 ["Vitamin K antagonist anticoagulant","Direct factor Xa inhibitor","Direct thrombin inhibitor","P2Y12 antiplatelet"],0,
 "Warfarin blocks vitamin K–dependent clotting factors and is monitored with the INR.",
 ["","Factor Xa inhibitors: apixaban, rivaroxaban.","Dabigatran is a direct thrombin inhibitor.","Clopidogrel is a P2Y12 inhibitor."],"dailymed");
Q("m11-215","1.1",1,"recall","Glucophage is metformin. What class is it?",
 ["Biguanide","Sulfonylurea","Thiazolidinedione","DPP-4 inhibitor"],0,
 "Metformin is the only biguanide on the market.",
 ["","Sulfonylureas: glipizide, glimepiride.","TZDs: pioglitazone.","DPP-4: sitagliptin."],"dailymed");
Q("m11-216","1.1",2,"application","A patient asks for \"Flonase.\" Which product and class is that?",
 ["Fluticasone propionate nasal spray, an intranasal corticosteroid","Fluticasone/salmeterol inhaler, an ICS/LABA","Azelastine nasal spray, an antihistamine","Oxymetazoline nasal spray, a decongestant"],0,
 "Flonase is fluticasone propionate 50 mcg per spray, a nasal steroid sold OTC.",
 ["","That's Advair.","Azelastine is Astelin/Astepro.","Oxymetazoline is Afrin."],"dailymed");
Q("m11-217","1.1",2,"recall","\"Bactrim DS\" contains:",
 ["Sulfamethoxazole 800 mg + trimethoprim 160 mg","Sulfamethoxazole 400 mg + trimethoprim 80 mg","Amoxicillin 875 mg + clavulanate 125 mg","Sulfasalazine 500 mg"],0,
 "DS = double strength: 800/160. The regular-strength tablet is 400/80.",
 ["","That's single strength.","That's Augmentin 875.","Sulfasalazine is a different drug (Azulfidine)."],"dailymed");
Q("m11-218","1.1",2,"recall","Atenolol (Tenormin) is best described as:",
 ["A cardioselective (beta-1) blocker","A non-selective beta blocker","An alpha/beta blocker","A calcium channel blocker"],0,
 "Atenolol and metoprolol are beta-1 selective at usual doses. Propranolol is non-selective; carvedilol and labetalol block alpha and beta.",
 ["","Propranolol and nadolol are non-selective.","Carvedilol and labetalol are alpha/beta blockers.","Not a CCB."],"dailymed");
Q("m11-219","1.1",2,"recall","Depakote is divalproex sodium. It is used as:",
 ["An anticonvulsant and mood stabilizer","An antidepressant","A benzodiazepine","An antipsychotic"],0,
 "Divalproex treats seizures, bipolar mania and migraine prevention.",
 ["","Not an antidepressant.","Not a benzodiazepine.","Not an antipsychotic."],"dailymed");
Q("m11-220","1.1",3,"scenario","A caller requests a refill of \"Klonopin.\" Which product belongs in the vial?",
 ["Clonazepam","Clonidine","Clozapine","Lorazepam"],0,
 "Klonopin is clonazepam (C-IV). Clonidine and clozapine are classic look-alike/sound-alike traps.",
 ["","Clonidine is Catapres, a blood-pressure drug.","Clozapine is Clozaril, an antipsychotic.","Lorazepam is Ativan."],"ismpLasa");
Q("m11-221","1.1",2,"recall","Ultram (tramadol) is classified as:",
 ["An opioid agonist analgesic, Schedule IV","A non-controlled NSAID","An opioid agonist analgesic, Schedule II","A muscle relaxant, Schedule V"],0,
 "Tramadol has been federally Schedule IV since 2014.",
 ["","Tramadol is not an NSAID.","Tramadol is C-IV, not C-II.","Not a muscle relaxant."],"cfr1308");
Q("m11-222","1.1",2,"recall","Adderall contains:",
 ["Mixed amphetamine salts, Schedule II","Methylphenidate, Schedule II","Lisdexamfetamine, Schedule II","Atomoxetine, not controlled"],0,
 "Adderall is dextroamphetamine + amphetamine salts, a C-II stimulant.",
 ["","Methylphenidate is Ritalin/Concerta.","Lisdexamfetamine is Vyvanse.","Atomoxetine is Strattera."],"cfr1308");
Q("m11-223","1.1",1,"recall","Mobic (meloxicam) belongs to which class?",
 ["NSAID","Opioid","Muscle relaxant","Corticosteroid"],0,
 "Meloxicam is a once-daily NSAID with the class boxed warnings for cardiovascular and GI risk.",
 ["","Not an opioid.","Not a muscle relaxant.","Not a steroid."],"dailymed");
Q("m11-224","1.1",2,"recall","Zetia (ezetimibe) lowers LDL cholesterol by:",
 ["Blocking cholesterol absorption in the intestine","Inhibiting HMG-CoA reductase","Binding bile acids in the gut","Raising HDL through niacin receptors"],0,
 "Ezetimibe is a cholesterol absorption inhibitor, often added to a statin (Vytorin = ezetimibe + simvastatin).",
 ["","That's how statins work.","Bile acid sequestrants: colesevelam, cholestyramine.","That's niacin."],"dailymed");

/* 1.2 Therapeutic duplications */
Q("m12-201","1.2",2,"scenario","A patient on losartan 50 mg daily brings in a new Rx for Benicar 20 mg from an urgent-care doctor. What's the issue?",
 ["Two ARBs at once: refer to the pharmacist before filling","No issue: they treat different conditions","Benicar is an ACE inhibitor, so the combination is preferred","Fill it and remove losartan from the profile yourself"],0,
 "Benicar is olmesartan. Two ARBs together add risk without benefit. The pharmacist decides whether to contact the prescriber.",
 ["","Both treat blood pressure.","Benicar is an ARB.","Technicians can't discontinue therapy."],"dailymed");
Q("m12-202","1.2",2,"scenario","A profile shows atorvastatin 40 mg. A new Rx for Zocor 20 mg arrives from a different prescriber. The DUR screen flags it. What should the technician do?",
 ["Route the alert to the pharmacist; don't override it","Override the alert since the doses are different","Fill both; statins are often combined","Call the patient and tell them to stop atorvastatin"],0,
 "Zocor is simvastatin, so this is two statins. Technicians pass DUR alerts to the pharmacist and never override them.",
 ["","Dose doesn't matter; it's still a duplication.","Statins aren't combined.","Only the pharmacist or prescriber changes therapy."],"dailymed");
Q("m12-203","1.2",2,"scenario","A patient picking up omeprazole 20 mg asks where the Nexium 24HR is, \"for extra protection.\" What's the best response?",
 ["Refer the patient to the pharmacist: both are PPIs","Show them the aisle","Tell them Nexium is an antacid, so it's fine","Suggest buying Prevacid 24HR instead"],0,
 "Nexium (esomeprazole) and omeprazole are both PPIs. Recommending OTC therapy is the pharmacist's role.",
 ["","Enables a duplication.","Nexium is a PPI, not an antacid.","Prevacid (lansoprazole) is also a PPI."],"dailymed");
Q("m12-204","1.2",3,"application","Why is Lexapro + Celexa flagged as a therapeutic duplication?",
 ["Escitalopram is the active S-enantiomer of citalopram, so both are essentially the same SSRI","They interact only through grapefruit","Celexa is an SNRI and Lexapro is an SSRI","They aren't a duplication"],0,
 "Escitalopram (Lexapro) is derived from citalopram (Celexa). Taking both doubles the serotonergic effect and QT risk.",
 ["","Not a grapefruit interaction.","Both are SSRIs.","They are a duplication."],"dailymed");
Q("m12-205","1.2",3,"scenario","A COPD patient fills Advair Diskus monthly. A pulmonologist now prescribes Breo Ellipta. What should the pharmacist see?",
 ["Two ICS/LABA inhalers: a duplication to clarify, since Breo likely replaces Advair","Two rescue inhalers, which is acceptable","No duplication: one is a Diskus and one is an Ellipta","A LAMA added to an ICS, which is intended"],0,
 "Advair = fluticasone propionate/salmeterol. Breo = fluticasone furoate/vilanterol. Both are inhaled steroid + long-acting beta-agonist.",
 ["","Neither is a rescue inhaler.","The device doesn't change the drug classes.","Breo has no LAMA."],"dailymed");
Q("m12-206","1.2",3,"scenario","A patient uses Spiriva daily. A new Rx for Anoro Ellipta (umeclidinium/vilanterol) arrives. What duplication is present?",
 ["Two long-acting muscarinic antagonists (tiotropium + umeclidinium)","Two inhaled corticosteroids","Two short-acting beta-agonists","None"],0,
 "Tiotropium and umeclidinium are both LAMAs. The prescriber probably meant Anoro to replace Spiriva.",
 ["","Neither product contains a steroid.","Vilanterol is long-acting.","There is a LAMA duplication."],"dailymed");
Q("m12-207","1.2",2,"application","Which combination on a profile is an INTENDED regimen, not a therapeutic duplication?",
 ["Insulin glargine (Lantus) + insulin lispro (Humalog)","Insulin glargine (Lantus) + insulin detemir (Levemir)","Insulin lispro (Humalog) + insulin aspart (NovoLog)","Glipizide + glyburide"],0,
 "Basal-bolus therapy pairs a long-acting basal insulin with a rapid-acting mealtime insulin on purpose.",
 ["","Two basal insulins.","Two rapid-acting insulins.","Two sulfonylureas."],"dailymed");
Q("m12-208","1.2",3,"scenario","A patient takes Janumet 50/1000 BID. A new Rx for Januvia 100 mg daily arrives. What should happen?",
 ["Flag it: Janumet already contains sitagliptin, so this doubles the DPP-4 inhibitor","Fill it: Januvia is a different class","Fill it: Janumet has only metformin","Call the patient to split the Janumet"],0,
 "Janumet = sitagliptin + metformin. Combination products hide duplications, so check every ingredient.",
 ["","Same drug, sitagliptin.","Janumet includes sitagliptin.","Not the technician's decision."],"dailymed");
Q("m12-209","1.2",2,"scenario","A profile lists Hyzaar 100/25 daily. A new Rx arrives for losartan 50 mg daily. What's wrong?",
 ["Losartan is already in Hyzaar: a duplication","Nothing; losartan treats a different condition","Hyzaar contains lisinopril, so this is an ACE + ARB combo","Hyzaar contains valsartan"],0,
 "Hyzaar = losartan + hydrochlorothiazide.",
 ["","Same indication and drug.","Hyzaar has no ACE inhibitor.","Valsartan/HCTZ is Diovan HCT."],"dailymed");
Q("m12-210","1.2",2,"scenario","A customer is buying both Zyrtec and Claritin to \"double up\" for allergies. What should the technician do?",
 ["Refer the customer to the pharmacist: both are second-generation oral antihistamines","Ring them up; OTC products are always safe together","Tell them to buy Benadryl too","Advise them to take both at bedtime"],0,
 "Cetirizine and loratadine are the same class. Taking both adds side effects without clear benefit. OTC counseling belongs to the pharmacist.",
 ["","OTC products can still duplicate.","Adds a third antihistamine.","Technicians don't give clinical advice."],"dailymed");
Q("m12-211","1.2",2,"application","Which OTC product would DUPLICATE acetaminophen for a patient already taking Tylenol Extra Strength around the clock?",
 ["Excedrin Migraine","Advil","Aleve","Bayer aspirin 325 mg"],0,
 "Excedrin Migraine contains acetaminophen, aspirin and caffeine. The FDA label caps acetaminophen intake to protect the liver.",
 ["","Ibuprofen only.","Naproxen only.","Aspirin only."],"dailymed");
Q("m12-212","1.2",2,"scenario","A patient has active Rxs for Ambien 10 mg and Lunesta 3 mg from two prescribers. Why does this need pharmacist review?",
 ["Both are Z-drug sedative-hypnotics; combining them raises the risk of sedation and complex sleep behaviors","They are the same drug","One is a stimulant","Only because they're controlled"],0,
 "Zolpidem and eszopiclone are both C-IV hypnotics with the same boxed warning.",
 ["","Different drugs, same class.","Neither is a stimulant.","The duplication is the clinical issue."],"dailymed");
Q("m12-213","1.2",3,"scenario","A profile shows amlodipine 10 mg. A new Rx for nifedipine ER 30 mg arrives. What's the concern?",
 ["Two dihydropyridine calcium channel blockers: risk of low blood pressure and edema","Two ACE inhibitors","No concern: nifedipine is a diuretic","Nifedipine and amlodipine are the same drug"],0,
 "Both are dihydropyridine CCBs.",
 ["","Neither is an ACE inhibitor.","Nifedipine is a CCB.","Different drugs, same class."],"dailymed");
Q("m12-214","1.2",3,"application","After a coronary stent, a patient fills aspirin 81 mg and clopidogrel 75 mg. How should this be viewed?",
 ["Usually intended: dual antiplatelet therapy (DAPT), not an error","A duplication: both are P2Y12 inhibitors","A duplication: both are anticoagulants","A contraindicated combination"],0,
 "Aspirin and clopidogrel work by different antiplatelet mechanisms and are commonly prescribed together for a set time after a stent.",
 ["","Only clopidogrel is a P2Y12 inhibitor.","Both are antiplatelets, not anticoagulants.","Not contraindicated; it's standard therapy."],"dailymed");
Q("m12-215","1.2",2,"scenario","A profile shows Zestoretic 20/25. A new Rx for hydrochlorothiazide 25 mg daily arrives. What should the technician recognize?",
 ["Zestoretic already contains HCTZ 25 mg, so the dose would double","Zestoretic contains furosemide","No overlap","Zestoretic contains losartan"],0,
 "Zestoretic (and Prinzide) = lisinopril + hydrochlorothiazide.",
 ["","It's HCTZ, not furosemide.","There's overlap.","Losartan/HCTZ is Hyzaar."],"dailymed");
Q("m12-216","1.2",3,"scenario","A patient presents Adderall XR from one prescriber and Vyvanse from another within the same week. What should happen?",
 ["Pharmacist review: two C-II stimulants, plus a check of the state PDMP","Fill both: different brands are allowed","Fill the cheaper one only","Fill both but give partial quantities"],0,
 "Two amphetamine stimulants is a duplication, and multiple prescribers raise a diversion red flag. Pharmacists commonly check the PDMP.",
 ["","Same drug type.","Not the technician's decision.","Doesn't address the problem."],"dea");
Q("m12-217","1.2",1,"scenario","A patient has an active Synthroid 100 mcg Rx and a new levothyroxine 100 mcg Rx from the same doctor. What is this?",
 ["The same drug: clarify which Rx to keep before filling","Two different thyroid drugs","An intended loading dose","A DEA issue"],0,
 "Synthroid is levothyroxine. Inactivating the old Rx prevents a double fill.",
 ["","Same drug.","Not a loading regimen.","Levothyroxine isn't controlled."],"dailymed");
Q("m12-218","1.2",2,"scenario","A patient on meloxicam 15 mg daily asks for ibuprofen 800 mg for a sore back. What's the best technician response?",
 ["Refer to the pharmacist: two NSAIDs raise GI bleeding and kidney risk","Recommend 400 mg instead","Tell them ibuprofen is safer than meloxicam","Sell it; OTC products are safe"],0,
 "Meloxicam and ibuprofen are both NSAIDs. Ibuprofen 800 mg is also a prescription strength.",
 ["","Technicians don't recommend doses.","Not the issue.","Duplicates an NSAID."],"dailymed");
Q("m12-219","1.2",2,"scenario","A profile shows carvedilol 25 mg BID. A cardiologist sends metoprolol succinate 50 mg daily. What's the issue?",
 ["Two beta blockers: the pharmacist should confirm whether one replaces the other","Different classes, no issue","Metoprolol is a CCB","Carvedilol is a diuretic"],0,
 "Carvedilol and metoprolol are both beta blockers. Together they risk bradycardia and low blood pressure.",
 ["","Both are beta blockers.","Metoprolol is a beta blocker.","Carvedilol is an alpha/beta blocker."],"dailymed");
Q("m12-220","1.2",2,"application","During order entry a \"therapeutic duplication\" DUR alert appears. What is the technician's correct action?",
 ["Stop and route it to the pharmacist with notes","Override it with a standard reason code","Delete the older Rx","Ignore it if the patient is in a hurry"],0,
 "DUR alerts require the pharmacist's professional judgment. Technicians don't override clinical alerts.",
 ["","Overriding is a pharmacist decision.","Technicians don't discontinue therapy.","Speed never justifies skipping DUR."],"ismpHigh");

/* 1.3 Interactions & contraindications */
Q("m13-201","1.3",2,"scenario","A patient on warfarin asks for something OTC for a headache and picks up ibuprofen. What should the technician do?",
 ["Refer to the pharmacist: NSAIDs raise bleeding risk with warfarin","Ring it up","Suggest aspirin instead","Suggest naproxen instead"],0,
 "NSAIDs and aspirin add GI bleeding risk to warfarin. The pharmacist may suggest acetaminophen at limited doses.",
 ["","Misses a significant interaction.","Aspirin also raises bleeding risk.","Naproxen is also an NSAID."],"dailymed");
Q("m13-202","1.3",3,"scenario","A patient taking isosorbide mononitrate (Imdur) brings in a new Rx for tadalafil (Cialis). What's the problem?",
 ["Nitrates + PDE-5 inhibitors are contraindicated: severe drop in blood pressure","No problem: Imdur is a beta blocker","Tadalafil reduces Imdur's effect slightly","The only issue is insurance coverage"],0,
 "Any nitrate (nitroglycerin, isosorbide) with sildenafil, tadalafil or vardenafil can cause life-threatening hypotension.",
 ["","Imdur is a nitrate.","Understates a contraindication.","This is a clinical issue."],"dailymed");
Q("m13-203","1.3",3,"scenario","An inpatient on sertraline is started on linezolid for a resistant infection. What interaction should the pharmacist watch for?",
 ["Serotonin syndrome: linezolid has MAO-inhibitor activity","Hyperkalemia","Tendon rupture","Lactic acidosis"],0,
 "Linezolid is a reversible MAO inhibitor. With SSRIs, its labeling warns of serotonin syndrome.",
 ["","Not a linezolid–SSRI effect.","Fluoroquinolone warning.","Metformin warning."],"dailymed");
Q("m13-204","1.3",2,"application","A patient is taking ciprofloxacin and calcium carbonate. What does Cipro's labeling advise?",
 ["Take ciprofloxacin at least 2 hours before or 6 hours after calcium, magnesium or aluminum products","Take them together to reduce stomach upset","Separate by 15 minutes","No separation is needed"],0,
 "Polyvalent cations chelate fluoroquinolones and can cut absorption sharply.",
 ["","Taking together reduces absorption.","15 minutes is too short.","Separation is needed."],"dailymed");
Q("m13-205","1.3",2,"application","Why is doxycycline generally avoided in children under 8 years old?",
 ["It can permanently discolor developing teeth","It causes hearing loss","It causes red-orange urine","It is a controlled substance"],0,
 "Tetracycline-class labeling warns of permanent tooth discoloration during tooth development (second half of pregnancy to age 8).",
 ["","Hearing loss is linked to aminoglycosides.","That's rifampin or phenazopyridine.","Not controlled."],"dailymed");
Q("m13-206","1.3",3,"scenario","A patient stable on warfarin is prescribed fluconazole 150 mg. What might the pharmacist anticipate?",
 ["A rise in INR and bleeding risk","A fall in INR","No interaction","Hyperkalemia"],0,
 "Fluconazole inhibits CYP2C9, the main enzyme that clears warfarin. INR monitoring may be needed even with short courses.",
 ["","The opposite effect.","There is a known interaction.","Not this pair."],"dailymed");
Q("m13-207","1.3",3,"scenario","A patient on weekly methotrexate for rheumatoid arthritis receives a new Rx for sulfamethoxazole/trimethoprim. Why does this need review?",
 ["Both have antifolate effects; together they can cause serious bone-marrow suppression","SMX/TMP inactivates methotrexate","It's a duplication of antibiotics","No concern"],0,
 "Methotrexate labeling warns that trimethoprim/sulfamethoxazole can increase methotrexate toxicity.",
 ["","It increases toxicity rather than inactivating it.","Methotrexate isn't an antibiotic.","There is a significant concern."],"dailymed");
Q("m13-208","1.3",2,"scenario","A patient on losartan asks where the salt substitute is. Many salt substitutes are potassium chloride. Why might the pharmacist want to talk to them?",
 ["ARBs raise potassium; extra potassium can lead to hyperkalemia","Salt substitutes raise blood pressure","Losartan contains sodium","There's no reason"],0,
 "ACE inhibitors and ARBs reduce potassium excretion. Potassium supplements, salt substitutes or potassium-sparing diuretics add to the risk.",
 ["","Potassium is the issue, not pressure.","Not the issue.","There is a reason."],"dailymed");
Q("m13-209","1.3",1,"application","Which warning belongs on acetaminophen products?",
 ["Severe liver damage may occur with more than the maximum daily dose or with 3 or more alcoholic drinks a day","May cause drowsiness; avoid driving","Take with a full glass of milk","Avoid sunlight"],0,
 "This is the FDA-required OTC liver warning for acetaminophen.",
 ["","Plain APAP isn't sedating.","Not required.","Not a photosensitizer."],"dailymed");
Q("m13-210","1.3",2,"application","Why does lorazepam's labeling warn against alcohol?",
 ["Additive CNS and respiratory depression","Alcohol inactivates lorazepam","A disulfiram-like reaction","Alcohol raises blood pressure with benzodiazepines"],0,
 "Benzodiazepines, opioids, alcohol and other depressants add to each other's sedation and respiratory depression.",
 ["","Not inactivated.","That's metronidazole.","Not the mechanism."],"dailymed");
Q("m13-211","1.3",3,"scenario","A woman using a combined oral contraceptive is prescribed rifampin. What should she be told?",
 ["Rifampin can make the pill less effective; use a backup method","No interaction","Rifampin increases estrogen side effects","Stop the pill while on rifampin"],0,
 "Rifampin is a strong enzyme inducer. It speeds up hormone metabolism and can cause contraceptive failure.",
 ["","There's a well-known interaction.","The opposite: levels drop.","Stopping isn't the advice; a backup method is."],"dailymed");
Q("m13-212","1.3",2,"scenario","A patient with heart failure buys naproxen every week. Why is the pharmacist concerned?",
 ["NSAIDs cause sodium and fluid retention that can worsen heart failure","Naproxen lowers blood pressure too much","Naproxen is a diuretic","No concern"],0,
 "NSAID labels warn of fluid retention, edema and heart-failure exacerbation. This is a drug–disease interaction.",
 ["","They tend to raise pressure.","Not a diuretic.","There is a concern."],"dailymed");
Q("m13-213","1.3",2,"scenario","A 75-year-old man with an enlarged prostate buys diphenhydramine (Benadryl) to sleep. Which drug–disease interaction matters most?",
 ["Anticholinergic effects can cause urinary retention","It raises blood glucose","It causes hyperkalemia","It lowers seizure threshold only in children"],0,
 "First-generation antihistamines are anticholinergic and can worsen BPH symptoms. They are also on the Beers Criteria for older adults.",
 ["","Not the main issue.","Not an effect.","Not the main issue."],"dailymed");
Q("m13-214","1.3",2,"application","Per labeling, metformin is contraindicated when:",
 ["eGFR is below 30 mL/min/1.73 m²","The patient also takes a statin","The patient is over 65","The patient has hypothyroidism"],0,
 "Severe renal impairment raises the risk of lactic acidosis.",
 ["","Not a contraindication.","Age alone isn't one.","Not a contraindication."],"dailymed");
Q("m13-215","1.3",2,"recall","Which drug is contraindicated in pregnancy and has a REMS program (iPLEDGE) to prevent fetal exposure?",
 ["Isotretinoin","Amoxicillin","Levothyroxine","Prenatal vitamins"],0,
 "Isotretinoin causes severe birth defects. iPLEDGE requires negative pregnancy tests and contraception for patients who can become pregnant.",
 ["","Commonly used in pregnancy.","Continued in pregnancy.","Indicated in pregnancy."],"rems");
Q("m13-216","1.3",3,"scenario","A patient on lithium is newly prescribed hydrochlorothiazide. What should the pharmacist watch for?",
 ["Rising lithium levels and toxicity","Lower lithium levels","Hypoglycemia","No interaction"],0,
 "Thiazide diuretics reduce renal lithium clearance and can raise levels into the toxic range.",
 ["","The opposite effect.","Not this pair.","A known interaction."],"dailymed");
Q("m13-217","1.3",3,"application","Why is low potassium dangerous for a patient taking digoxin?",
 ["Hypokalemia increases the risk of digoxin toxicity and arrhythmias","Low potassium inactivates digoxin","Potassium is needed to absorb digoxin","There's no relationship"],0,
 "Loop and thiazide diuretics can lower potassium, which increases sensitivity to digoxin.",
 ["","Not inactivated.","Not the mechanism.","There is a relationship."],"dailymed");
Q("m13-218","1.3",3,"recall","In 2019 the FDA warned about serious breathing problems when gabapentin or pregabalin is combined with:",
 ["Opioids and other CNS depressants","Statins","Antibiotics","Antacids"],0,
 "Gabapentinoids with opioids, benzodiazepines or other CNS depressants (or in lung disease or older age) can cause respiratory depression.",
 ["","Not the warning.","Not the warning.","Not the warning."],"dailymed");
Q("m13-219","1.3",3,"recall","Sumatriptan's labeling lists which combination as a contraindication?",
 ["Use within 2 weeks of an MAO-A inhibitor","Use with acetaminophen","Use with an antacid","Use with oral contraceptives"],0,
 "MAO-A inhibitors raise sumatriptan levels. The label also contraindicates use within 24 h of another triptan or ergot.",
 ["","Often combined safely.","Not a contraindication.","Not a contraindication."],"dailymed");
Q("m13-220","1.3",2,"scenario","A customer buying a dextromethorphan cough syrup mentions taking phenelzine (Nardil). What should happen?",
 ["Stop and get the pharmacist: OTC labels say not to use dextromethorphan with an MAOI or within 2 weeks of stopping one","Ring it up","Suggest a double dose","Recommend a decongestant instead"],0,
 "The OTC Drug Facts for dextromethorphan carry this MAOI warning because of serotonin syndrome risk.",
 ["","Misses a labeled warning.","Dangerous.","Oral decongestants also carry an MAOI warning."],"dailymed");
Q("m13-221","1.3",3,"application","What can happen when sildenafil is taken with an alpha blocker such as doxazosin?",
 ["Symptomatic low blood pressure","High blood sugar","Hyperkalemia","Reduced sildenafil absorption"],0,
 "PDE-5 inhibitor labeling advises caution with alpha blockers because both lower blood pressure.",
 ["","Not an effect.","Not an effect.","Not the issue."],"dailymed");
Q("m13-222","1.3",3,"scenario","A patient on warfarin is started on amiodarone. What does warfarin's labeling advise?",
 ["Monitor INR closely; amiodarone raises warfarin's effect","Increase warfarin","No change","Stop warfarin"],0,
 "Amiodarone inhibits warfarin metabolism, and its effect can last for months. Warfarin doses are often reduced.",
 ["","The opposite direction.","Monitoring is needed.","Not the advice."],"dailymed");

/* 1.4 Strengths, dosage forms, routes, special handling, duration */
Q("m14-201","1.4",2,"scenario","A caregiver says the patient can't swallow tablets anymore and wants to crush her divalproex ER (Depakote ER). What's correct?",
 ["Don't crush ER tablets; ask the pharmacist about an alternative form","Crush it and mix with applesauce","Cut it in four pieces","Dissolve it in hot water"],0,
 "Crushing extended-release products can release the full dose at once. The pharmacist can work with the prescriber on a suitable alternative.",
 ["","Defeats the ER mechanism.","Also damages the ER mechanism.","Also defeats it."],"ismpHigh");
Q("m14-202","1.4",1,"recall","Which inhaler type should be shaken well before each puff?",
 ["Metered-dose inhaler (e.g., albuterol HFA)","Dry powder inhaler (e.g., Advair Diskus)","Soft mist inhaler (e.g., Spiriva Respimat)","Capsule-based DPI (e.g., Spiriva HandiHaler)"],0,
 "MDIs hold a suspension under pressure, so shaking mixes the dose. Powder devices are not shaken.",
 ["","Don't shake a DPI.","Respimat isn't shaken before each puff.","Capsule DPIs aren't shaken."],"dailymed");
Q("m14-203","1.4",2,"application","What's an important instruction for a dry powder inhaler like Advair Diskus?",
 ["Breathe out away from the device, then inhale quickly and deeply","Shake well and inhale slowly","Use with a spacer","Breathe out into the mouthpiece first"],0,
 "A DPI relies on a fast, deep inhalation. Exhaling into it adds moisture and clumps the powder.",
 ["","That's MDI technique.","Spacers are for MDIs.","Moisture ruins the powder."],"dailymed");
Q("m14-204","1.4",2,"application","How should the ear be positioned to give ear drops to a child younger than 3?",
 ["Pull the earlobe down and back","Pull the earlobe up and back","Pull the earlobe straight forward","Tilt the head back"],0,
 "A young child's ear canal points up, so pulling down and back straightens it. For adults it's up and back.",
 ["","That's for adults and older children.","Doesn't straighten the canal.","The head is tilted sideways."],"cdcAdmin");
Q("m14-205","1.4",2,"application","A patient uses two different eye drops at the same time of day. How far apart should they be given?",
 ["At least 5 minutes","No wait","1 hour","At least 30 seconds"],0,
 "Waiting about 5 minutes keeps the second drop from washing out the first.",
 ["","Washes out the first drop.","Longer than needed.","Too short."],"dailymed");
Q("m14-206","1.4",1,"application","\"Promethazine 25 mg supp, 1 PR q6h prn N/V.\" By which route is this given?",
 ["Rectal","By mouth","Under the tongue","Vaginal"],0,
 "PR = per rectum. Suppositories are inserted rectally.",
 ["","PO = by mouth.","SL = sublingual.","Vaginal is \"PV\" or written out."],"ismpAbbr");
Q("m14-207","1.4",2,"recall","Where is a buccal tablet placed?",
 ["Between the cheek and gum","Under the tongue","On top of the tongue to chew","Swallowed whole"],0,
 "Buccal = cheek. Sublingual = under the tongue.",
 ["","That's sublingual.","That's a chewable.","That's oral."],"dailymed");
Q("m14-208","1.4",2,"calc","\"Flonase 2 sprays each nostril daily.\" Each spray delivers 50 mcg. What's the total daily dose?",
 ["200 mcg","100 mcg","50 mcg","400 mcg"],0,
 "2 sprays × 2 nostrils = 4 sprays. 4 × 50 mcg = 200 mcg.",
 ["","That counts only one nostril.","That's one spray.","Double the dose."],"calc");
Q("m14-209","1.4",2,"calc","A prescriber writes \"levothyroxine 0.088 mg daily.\" Which tablet strength should be selected?",
 ["88 mcg","8.8 mcg","880 mcg","0.88 mcg"],0,
 "0.088 mg × 1000 = 88 mcg, a standard levothyroxine strength.",
 ["","Off by 10×.","Off by 10× the other way.","Off by 100×."],"calc");
Q("m14-210","1.4",2,"application","Why are warfarin tablets color-coded by strength (for example, 5 mg peach and 10 mg white)?",
 ["To help patients and staff spot the right strength and prevent dosing errors","Because each color is a different drug","To show which are generic","For marketing only"],0,
 "Warfarin has a narrow therapeutic range, and doses change often. Colors help catch a wrong-strength fill.",
 ["","All strengths are warfarin.","Brand and generics follow the same color scheme.","It has a safety purpose."],"dailymed");
Q("m14-211","1.4",2,"calc","Prednisone 10 mg tablets: \"Take 40 mg daily for 5 days.\" How many tablets are dispensed?",
 ["20","10","40","5"],0,
 "40 mg ÷ 10 mg = 4 tablets a day. 4 × 5 days = 20 tablets.",
 ["","Only 2 tabs a day.","That's 8 a day.","One tab a day."],"calc");
Q("m14-212","1.4",3,"calc","Valacyclovir for cold sores (herpes labialis) is labeled as 2 g twice daily for 1 day. How many 1 g tablets?",
 ["4","2","6","1"],0,
 "2 g = 2 tablets per dose. 2 doses = 4 tablets, taken about 12 hours apart.",
 ["","Only one dose.","Too many.","Too few."],"dailymed");
Q("m14-213","1.4",2,"recall","For uncomplicated vaginal yeast infection, fluconazole is labeled as:",
 ["A single 150 mg oral dose","150 mg daily for 14 days","50 mg vaginal suppository for 7 days","100 mg twice daily for 10 days"],0,
 "Diflucan 150 mg once is the labeled single-dose regimen for vaginal candidiasis.",
 ["","Too long.","Wrong route and drug form.","Not the label."],"dailymed");
Q("m14-214","1.4",1,"calc","How many 4 mg tablets are in a standard methylprednisolone dose pack (6-day taper: 6, 5, 4, 3, 2, 1)?",
 ["21","24","15","30"],0,
 "6 + 5 + 4 + 3 + 2 + 1 = 21 tablets.",
 ["","Sum is 21.","Sum is 21.","Sum is 21."],"calc");
Q("m14-215","1.4",2,"calc","How many units are in one 3 mL U-100 insulin pen?",
 ["300 units","100 units","30 units","1,000 units"],0,
 "U-100 = 100 units/mL. 3 mL × 100 = 300 units.",
 ["","That's 1 mL.","Off by 10×.","Off by more than 3×."],"calc");
Q("m14-216","1.4",3,"application","Humulin R U-500 is five times as concentrated as U-100. Which device should be used to measure it?",
 ["A dedicated U-500 syringe or the U-500 KwikPen","A standard U-100 insulin syringe","A tuberculin syringe","An oral syringe"],0,
 "Using a U-100 syringe for U-500 has caused severe overdoses. U-500-specific syringes and pens remove the conversion step.",
 ["","Causes fivefold dosing errors.","Not recommended; needs a conversion.","Never for injection."],"ismpHigh");
Q("m14-217","1.4",3,"application","Why are nitroglycerin patches usually removed for 10–12 hours each day?",
 ["A daily patch-free period prevents nitrate tolerance","To reduce skin irritation only","Because the patch lasts only 12 hours","To save money"],0,
 "Continuous nitrate exposure causes tolerance. Labeling calls for a 12–14 hour on, 10–12 hour off schedule.",
 ["","Tolerance is the reason.","Not the reason.","Not the reason."],"dailymed");
Q("m14-218","1.4",2,"recall","How often is a clonidine transdermal patch (Catapres-TTS) changed?",
 ["Every 7 days","Every 72 hours","Daily","Every 30 days"],0,
 "Clonidine patches are applied weekly.",
 ["","That's fentanyl.","Too often.","Too long."],"dailymed");
Q("m14-219","1.4",2,"recall","How is the contraceptive patch (Xulane) used?",
 ["One patch a week for 3 weeks, then a patch-free week","A new patch daily","One patch for a whole month","A patch every 72 hours"],0,
 "Weekly for 3 weeks, then 1 week off.",
 ["","Not daily.","Not monthly.","That's fentanyl."],"dailymed");
Q("m14-220","1.4",2,"recall","How often is the buprenorphine patch (Butrans) changed?",
 ["Every 7 days","Every 72 hours","Every 12 hours","Every 30 days"],0,
 "Butrans is a 7-day transdermal system (C-III).",
 ["","That's fentanyl.","Too often.","Too long."],"dailymed");
Q("m14-221","1.4",2,"application","When should a scopolamine patch (Transderm Scop) be applied for a cruise?",
 ["Behind the ear at least 4 hours before it's needed; it lasts up to 3 days","On the chest right before boarding","On the arm daily","On the abdomen weekly"],0,
 "Labeling: apply to hairless skin behind one ear at least 4 hours before the effect is needed. Wash hands after.",
 ["","Wrong site and timing.","Not daily.","Wrong site and duration."],"dailymed");
Q("m14-222","1.4",2,"application","How do Wellbutrin SR and Wellbutrin XL differ?",
 ["SR is usually taken twice daily; XL is once daily","SR is a different drug","XL is immediate-release","There's no difference"],0,
 "Both are bupropion. They are not interchangeable mg-for-mg on the same schedule. Release type must match the Rx.",
 ["","Both are bupropion.","XL is extended-release.","They differ in release and dosing."],"dailymed");
Q("m14-223","1.4",3,"application","Which extended-release product's labeling allows the capsule to be opened and sprinkled on applesauce?",
 ["Adderall XR","OxyContin","Concerta","Procardia XL"],0,
 "Adderall XR capsules may be opened and the beads sprinkled on applesauce, swallowed right away without chewing.",
 ["","Never crush or open; risk of overdose.","An osmotic tablet; swallow whole.","An osmotic tablet; swallow whole."],"dailymed");
Q("m14-224","1.4",2,"application","Why is a spacer recommended with a metered-dose inhaler?",
 ["It improves the amount of drug reaching the lungs and reduces deposits in the mouth","It makes the drug last longer","It's required for dry powder inhalers","It replaces the need to shake the inhaler"],0,
 "Spacers help with hand–breath coordination, especially for children and older adults.",
 ["","Doesn't change duration.","Not used with DPIs.","Still shake MDIs."],"cdcAdmin");
Q("m14-225","1.4",2,"recall","A Z-Pak's typical regimen is:",
 ["500 mg on day 1, then 250 mg daily on days 2–5","250 mg twice daily for 10 days","500 mg daily for 10 days","1 g once"],0,
 "Two 250 mg tablets on day 1, then one daily for 4 days: 6 tablets over 5 days.",
 ["","Not the Z-Pak regimen.","Too long.","A different (single-dose) regimen."],"dailymed");
})();
