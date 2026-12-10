/* Domain 1 · Medications — 1.1 names & classes, 1.2 therapeutic duplications. Original items. */
(function () {
var Q = window.Q;

/* ---------- 1.1 Generic / brand names & classifications ---------- */
Q("m11-001","1.1",1,"recall","Which generic drug is sold under the brand name Zestril?",
 ["Losartan","Lisinopril","Lovastatin","Lamotrigine"],1,
 "Zestril (also Prinivil) is lisinopril, an ACE inhibitor.",
 ["Losartan is Cozaar (an ARB).","","Lovastatin is Mevacor (a statin).","Lamotrigine is Lamictal (an anticonvulsant)."],"dailymed");
Q("m11-002","1.1",2,"application","A prescriber orders \"Toprol XL 50 mg daily.\" Which product should be selected?",
 ["Metoprolol tartrate 50 mg tablet","Metoprolol succinate ER 50 mg tablet","Atenolol 50 mg tablet","Carvedilol 50 mg tablet"],1,
 "Toprol XL is metoprolol SUCCINATE extended-release. Lopressor is metoprolol TARTRATE (immediate release). They are not interchangeable mg-for-mg as written orders.",
 ["Tartrate is Lopressor, the immediate-release salt.","","Atenolol is Tenormin.","Carvedilol is Coreg and has no 50 mg ER tablet."],"dailymed");
Q("m11-003","1.1",1,"recall","Which drug class does the suffix \"-sartan\" identify?",
 ["ACE inhibitors","Angiotensin II receptor blockers (ARBs)","Calcium channel blockers","Beta blockers"],1,
 "-sartan = ARB (losartan, valsartan, olmesartan, irbesartan, telmisartan).",
 ["ACE inhibitors end in -pril.","","Many CCBs end in -dipine.","Beta blockers end in -olol (or -alol/-ilol)."],"dailymed");
Q("m11-004","1.1",1,"recall","Eliquis is the brand name of which anticoagulant?",
 ["Rivaroxaban","Dabigatran","Apixaban","Edoxaban"],2,
 "Eliquis = apixaban, a factor Xa inhibitor.",
 ["Rivaroxaban is Xarelto.","Dabigatran is Pradaxa (a direct thrombin inhibitor).","","Edoxaban is Savaysa."],"dailymed");
Q("m11-005","1.1",2,"recall","Which pair correctly matches a brand to its generic AND class?",
 ["Singulair — montelukast — leukotriene receptor antagonist","Spiriva — salmeterol — LABA","Flonase — fluticasone — antihistamine","Zyrtec — loratadine — H1 antihistamine"],0,
 "Singulair is montelukast, a leukotriene receptor antagonist used for asthma and allergic rhinitis.",
 ["","Spiriva is tiotropium, a long-acting anticholinergic (LAMA).","Flonase is fluticasone, an intranasal corticosteroid.","Zyrtec is cetirizine; loratadine is Claritin."],"dailymed");
Q("m11-006","1.1",2,"recall","Which of these drugs is a proton pump inhibitor?",
 ["Famotidine","Rabeprazole","Ondansetron","Sucralfate"],1,
 "-prazole = PPI (omeprazole, esomeprazole, lansoprazole, pantoprazole, rabeprazole, dexlansoprazole).",
 ["Famotidine (Pepcid) is an H2 blocker.","","Ondansetron (Zofran) is a 5-HT3 antagonist antiemetic.","Sucralfate is a mucosal protectant."],"dailymed");
Q("m11-007","1.1",1,"recall","Lexapro is the brand name for:",
 ["Citalopram","Escitalopram","Sertraline","Paroxetine"],1,
 "Lexapro = escitalopram (SSRI). Citalopram is Celexa.",
 ["Citalopram is Celexa — easily confused with escitalopram.","","Sertraline is Zoloft.","Paroxetine is Paxil."],"dailymed");
Q("m11-008","1.1",2,"application","A patient brings in an Rx for \"Coreg 6.25 mg BID.\" What is the generic and class?",
 ["Carvedilol — non-selective beta blocker with alpha-1 blocking activity","Clonidine — central alpha-2 agonist","Carvedilol — calcium channel blocker","Captopril — ACE inhibitor"],0,
 "Coreg = carvedilol, which blocks beta-1, beta-2 and alpha-1 receptors; used for heart failure and hypertension.",
 ["","Clonidine is Catapres.","Carvedilol is not a CCB.","Captopril is Capoten."],"dailymed");
Q("m11-009","1.1",1,"recall","Which drug is a 5-alpha reductase inhibitor used for BPH?",
 ["Tamsulosin","Finasteride","Terazosin","Oxybutynin"],1,
 "Finasteride (Proscar) and dutasteride (Avodart) are 5-alpha reductase inhibitors; they shrink the prostate over months.",
 ["Tamsulosin (Flomax) is an alpha-1 blocker — relaxes smooth muscle rather than shrinking the gland.","","Terazosin (Hytrin) is an alpha-1 blocker.","Oxybutynin is an antimuscarinic for overactive bladder."],"dailymed");
Q("m11-010","1.1",2,"recall","Which drug is a DPP-4 inhibitor?",
 ["Sitagliptin","Empagliflozin","Pioglitazone","Liraglutide"],0,
 "-gliptin = DPP-4 inhibitor (sitagliptin/Januvia, saxagliptin/Onglyza).",
 ["","Empagliflozin (Jardiance) is an SGLT2 inhibitor (-gliflozin).","Pioglitazone (Actos) is a thiazolidinedione.","Liraglutide (Victoza) is a GLP-1 receptor agonist."],"dailymed");
Q("m11-011","1.1",2,"recall","Which medication is a SNRI (serotonin-norepinephrine reuptake inhibitor)?",
 ["Duloxetine","Bupropion","Mirtazapine","Fluoxetine"],0,
 "SNRIs: duloxetine (Cymbalta), venlafaxine (Effexor), desvenlafaxine (Pristiq).",
 ["","Bupropion is an NDRI (norepinephrine-dopamine).","Mirtazapine is a tetracyclic (alpha-2 antagonist).","Fluoxetine (Prozac) is an SSRI."],"dailymed");
Q("m11-012","1.1",1,"recall","Which suffix identifies an HMG-CoA reductase inhibitor (statin)?",
 ["-olol","-statin","-fibrate","-pril"],1,
 "Statins: atorvastatin, rosuvastatin, simvastatin, pravastatin, lovastatin.",
 ["-olol = beta blocker.","","Fibrates (fenofibrate, gemfibrozil) lower triglycerides by a different mechanism.","-pril = ACE inhibitor."],"dailymed");
Q("m11-013","1.1",2,"recall","Plavix (clopidogrel) belongs to which class?",
 ["Factor Xa inhibitor","P2Y12 inhibitor (antiplatelet)","Vitamin K antagonist","Low-molecular-weight heparin"],1,
 "Clopidogrel, prasugrel (Effient) and ticagrelor (Brilinta) block the P2Y12 platelet receptor — they are antiplatelets, not anticoagulants.",
 ["Factor Xa inhibitors: apixaban, rivaroxaban, edoxaban.","","Warfarin is the vitamin K antagonist.","Enoxaparin (Lovenox) is the LMWH."],"dailymed");
Q("m11-014","1.1",2,"recall","Which drug is the brand Vyvanse, and what is its DEA schedule?",
 ["Lisdexamfetamine — C-II","Dexmethylphenidate — C-II","Atomoxetine — not controlled","Lisdexamfetamine — C-IV"],0,
 "Vyvanse = lisdexamfetamine, an amphetamine prodrug, Schedule II.",
 ["","Dexmethylphenidate is Focalin.","Atomoxetine (Strattera) is the non-controlled ADHD drug.","Amphetamines are C-II, not C-IV."],"cfr1308");
Q("m11-015","1.1",1,"recall","Which is the generic name for Neurontin?",
 ["Pregabalin","Gabapentin","Topiramate","Levetiracetam"],1,
 "Neurontin = gabapentin. Pregabalin is Lyrica (C-V).",
 ["Pregabalin is Lyrica.","","Topiramate is Topamax.","Levetiracetam is Keppra."],"dailymed");
Q("m11-016","1.1",2,"recall","Which of the following is a loop diuretic?",
 ["Hydrochlorothiazide","Spironolactone","Furosemide","Triamterene"],2,
 "Furosemide (Lasix) is a loop diuretic — the most potent class.",
 ["HCTZ is a thiazide.","Spironolactone is a potassium-sparing aldosterone antagonist.","","Triamterene is potassium-sparing."],"dailymed");
Q("m11-017","1.1",2,"recall","Advair contains which two ingredients?",
 ["Budesonide + formoterol","Fluticasone + salmeterol","Albuterol + ipratropium","Fluticasone + vilanterol"],1,
 "Advair = fluticasone propionate (inhaled corticosteroid) + salmeterol (LABA).",
 ["Budesonide/formoterol is Symbicort.","","Albuterol/ipratropium is Combivent.","Fluticasone furoate/vilanterol is Breo."],"dailymed");
Q("m11-018","1.1",1,"recall","Which generic matches Synthroid?",
 ["Liothyronine","Levothyroxine","Methimazole","Propylthiouracil"],1,
 "Synthroid (and Levoxyl) = levothyroxine (T4).",
 ["Liothyronine (Cytomel) is T3.","","Methimazole (Tapazole) treats HYPERthyroidism.","PTU also treats hyperthyroidism."],"dailymed");
Q("m11-019","1.1",2,"recall","Which drug is a non-benzodiazepine sedative-hypnotic (\"Z-drug\")?",
 ["Temazepam","Eszopiclone","Buspirone","Trazodone"],1,
 "Z-drugs: zolpidem (Ambien), eszopiclone (Lunesta), zaleplon. All are C-IV.",
 ["Temazepam (Restoril) is a benzodiazepine.","","Buspirone (BuSpar) is a non-controlled anxiolytic.","Trazodone is an antidepressant often used off-label for sleep."],"dailymed");
Q("m11-020","1.1",2,"application","\"Augmentin 875 mg BID\" — what is being dispensed?",
 ["Amoxicillin 875 mg alone","Amoxicillin 875 mg + clavulanate 125 mg","Ampicillin + sulbactam","Cefuroxime 875 mg"],1,
 "Augmentin is amoxicillin + clavulanate (a beta-lactamase inhibitor). The 875 mg tablet contains 125 mg clavulanate.",
 ["Plain amoxicillin is Amoxil.","","Ampicillin/sulbactam is Unasyn (IV).","Cefuroxime is Ceftin."],"dailymed");
Q("m11-021","1.1",2,"recall","Which brand is the anticonvulsant levetiracetam?",
 ["Lamictal","Keppra","Topamax","Trileptal"],1,
 "Keppra = levetiracetam.",
 ["Lamictal is lamotrigine.","","Topamax is topiramate.","Trileptal is oxcarbazepine."],"dailymed");
Q("m11-022","1.1",3,"recall","Which statement about Lopressor vs. Toprol XL is TRUE?",
 ["Both are metoprolol, but Lopressor is the tartrate salt (IR) and Toprol XL is the succinate salt (ER)","Lopressor is atenolol and Toprol XL is metoprolol","Both are the same salt; XL only means a larger tablet","Toprol XL is dosed four times daily"],0,
 "Metoprolol tartrate (Lopressor) is usually dosed twice daily; metoprolol succinate ER (Toprol XL) once daily.",
 ["","Atenolol is Tenormin.","The salts differ — substituting one for the other is a dispensing error.","XL products are given once daily."],"dailymed");
Q("m11-023","1.1",2,"recall","Which class does aripiprazole (Abilify) belong to?",
 ["Typical (1st-generation) antipsychotic","Atypical (2nd-generation) antipsychotic","SSRI","Benzodiazepine"],1,
 "Aripiprazole is an atypical antipsychotic, also used as add-on therapy for depression.",
 ["Typicals include haloperidol and chlorpromazine.","","SSRIs are antidepressants such as sertraline.","Benzodiazepines end in -azepam/-azolam."],"dailymed");
Q("m11-024","1.1",1,"recall","Humalog is:",
 ["Insulin glargine","Insulin lispro","Insulin aspart","Insulin detemir"],1,
 "Humalog = insulin lispro (rapid-acting). NovoLog = insulin aspart. Lantus = glargine. Levemir = detemir.",
 ["Glargine is Lantus.","","Aspart is NovoLog — a common Humalog/NovoLog mix-up.","Detemir is Levemir."],"dailymed");
Q("m11-025","1.1",2,"recall","Which of these is a long-acting (basal) insulin?",
 ["Insulin aspart (NovoLog)","Insulin lispro (Humalog)","Insulin degludec (Tresiba)","Regular insulin"],2,
 "Basal insulins: glargine (Lantus), detemir (Levemir), degludec (Tresiba, ultra-long).",
 ["Aspart is rapid-acting (mealtime).","Lispro is rapid-acting (mealtime).","","Regular insulin is short-acting."],"dailymed");
Q("m11-026","1.1",2,"recall","Which drug is a GLP-1 receptor agonist given by once-WEEKLY injection?",
 ["Liraglutide (Victoza)","Dulaglutide (Trulicity)","Sitagliptin (Januvia)","Insulin degludec (Tresiba)"],1,
 "Trulicity is dosed once weekly; Victoza is once daily.",
 ["Victoza is once DAILY.","","Januvia is an oral DPP-4 inhibitor.","Tresiba is a basal insulin."],"dailymed");
Q("m11-027","1.1",2,"recall","Which drug is a xanthine oxidase inhibitor?",
 ["Colchicine","Febuxostat","Probenecid","Indomethacin"],1,
 "Allopurinol (Zyloprim) and febuxostat (Uloric) lower uric acid by inhibiting xanthine oxidase.",
 ["Colchicine reduces gout inflammation; it doesn't lower uric acid.","","Probenecid increases uric acid excretion (uricosuric).","Indomethacin is an NSAID."],"dailymed");
Q("m11-028","1.1",1,"recall","Which drug is a bisphosphonate?",
 ["Raloxifene","Risedronate","Ropinirole","Ranitidine"],1,
 "-dronate = bisphosphonate (alendronate, risedronate, ibandronate).",
 ["Raloxifene (Evista) is a SERM.","","Ropinirole (Requip) is a dopamine agonist.","Ranitidine was an H2 blocker (withdrawn from the US market in 2020)."],"dailymed");
Q("m11-029","1.1",2,"recall","Which drug is an alpha-1 blocker used for BOTH hypertension and BPH?",
 ["Tamsulosin","Doxazosin","Finasteride","Mirabegron"],1,
 "Doxazosin, terazosin and prazosin lower BP and relax the prostate. Tamsulosin is uroselective and is used for BPH, not hypertension.",
 ["Tamsulosin is uroselective — BPH only.","","Finasteride shrinks the prostate; no BP effect.","Mirabegron (Myrbetriq) treats overactive bladder."],"dailymed");
Q("m11-030","1.1",2,"recall","Which medication is an H1 antihistamine with significant sedation (1st-generation)?",
 ["Cetirizine","Levocetirizine","Hydroxyzine","Fexofenadine"],2,
 "Hydroxyzine (Vistaril) is a sedating 1st-generation antihistamine also used for anxiety and itching.",
 ["Cetirizine is 2nd-generation (mild sedation possible).","Levocetirizine is 2nd-generation.","","Fexofenadine is non-sedating 2nd-generation."],"dailymed");
Q("m11-031","1.1",2,"recall","What is the generic for Xarelto?",
 ["Rivaroxaban","Ramipril","Risperidone","Rizatriptan"],0,
 "Xarelto = rivaroxaban, a factor Xa inhibitor.",
 ["","Ramipril is Altace.","Risperidone is Risperdal.","Rizatriptan is Maxalt."],"dailymed");
Q("m11-032","1.1",2,"recall","Which pair is MISMATCHED?",
 ["Norvasc — amlodipine","Cozaar — losartan","Zocor — pravastatin","Lasix — furosemide"],2,
 "Zocor is simvastatin; pravastatin is Pravachol.",
 ["Correct match.","Correct match.","","Correct match."],"dailymed");
Q("m11-033","1.1",3,"application","A patient filling Percocet also asks where to find Tylenol. Which ingredient is duplicated?",
 ["Ibuprofen","Acetaminophen","Aspirin","Naproxen"],1,
 "Percocet = oxycodone + acetaminophen (APAP). Adding OTC Tylenol stacks acetaminophen — a pharmacist DUR issue (max generally 4 g/day in adults).",
 ["Percocet has no ibuprofen.","","Percocet has no aspirin (Percodan did).","Percocet has no naproxen."],"dailymed");
Q("m11-034","1.1",1,"recall","Which drug is a cholinesterase inhibitor for Alzheimer's disease?",
 ["Memantine","Donepezil","Benztropine","Ropinirole"],1,
 "Donepezil (Aricept) and rivastigmine (Exelon) are cholinesterase inhibitors.",
 ["Memantine (Namenda) is an NMDA antagonist.","","Benztropine (Cogentin) is an anticholinergic — the opposite effect.","Ropinirole treats Parkinson's and restless legs."],"dailymed");
Q("m11-035","1.1",2,"recall","Which drug class does nebivolol belong to?",
 ["ACE inhibitor","Beta blocker","Calcium channel blocker","Alpha-2 agonist"],1,
 "Nebivolol (Bystolic) is a beta-1 selective beta blocker.",
 ["ACE inhibitors end in -pril.","","CCBs include -dipines, diltiazem and verapamil.","Clonidine and guanfacine are alpha-2 agonists."],"dailymed");
Q("m11-036","1.1",2,"recall","Which is NOT a benzodiazepine?",
 ["Clonazepam","Lorazepam","Buspirone","Diazepam"],2,
 "Buspirone (BuSpar) is an azapirone anxiolytic — not a benzodiazepine and not controlled.",
 ["Clonazepam (Klonopin) is a benzodiazepine, C-IV.","Lorazepam (Ativan) is a benzodiazepine, C-IV.","","Diazepam (Valium) is a benzodiazepine, C-IV."],"cfr1308");
Q("m11-037","1.1",2,"recall","Which antibiotic is a fluoroquinolone?",
 ["Azithromycin","Levofloxacin","Doxycycline","Cefdinir"],1,
 "-floxacin = fluoroquinolone (ciprofloxacin, levofloxacin, moxifloxacin).",
 ["Azithromycin is a macrolide.","","Doxycycline is a tetracycline.","Cefdinir is a 3rd-generation cephalosporin."],"dailymed");
Q("m11-038","1.1",2,"recall","Which drug is a cephalosporin?",
 ["Cephalexin","Clindamycin","Clarithromycin","Ciprofloxacin"],0,
 "Cephalexin (Keflex) is a 1st-generation cephalosporin. Most cephalosporins start with ceph- or cef-.",
 ["","Clindamycin is a lincosamide.","Clarithromycin is a macrolide.","Ciprofloxacin is a fluoroquinolone."],"dailymed");
Q("m11-039","1.1",3,"recall","Which drug is the brand Pristiq, and how is it related to Effexor?",
 ["Desvenlafaxine — the active metabolite of venlafaxine","Duloxetine — the same drug as venlafaxine","Escitalopram — the S-isomer of citalopram","Desvenlafaxine — an SSRI unrelated to venlafaxine"],0,
 "Pristiq is desvenlafaxine, the active metabolite of venlafaxine (Effexor). Both are SNRIs.",
 ["","Duloxetine (Cymbalta) is a different SNRI.","That describes Lexapro/Celexa, not Pristiq.","Desvenlafaxine is an SNRI derived from venlafaxine."],"dailymed");
Q("m11-040","1.1",2,"recall","Which drug is a muscarinic antagonist used for overactive bladder?",
 ["Tamsulosin","Solifenacin","Phenazopyridine","Finasteride"],1,
 "Oxybutynin (Ditropan), tolterodine (Detrol) and solifenacin (Vesicare) are bladder antimuscarinics.",
 ["Tamsulosin is an alpha-1 blocker for BPH.","","Phenazopyridine (Pyridium) is a urinary analgesic.","Finasteride is a 5-alpha reductase inhibitor."],"dailymed");
Q("m11-041","1.1",2,"recall","Which drug is a triptan used to stop a migraine attack?",
 ["Topiramate","Sumatriptan","Propranolol","Butalbital"],1,
 "Triptans (sumatriptan/Imitrex, rizatriptan/Maxalt) treat acute migraine.",
 ["Topiramate is used to PREVENT migraines.","","Propranolol is a migraine PREVENTIVE.","Butalbital combinations (Fioricet) are for tension headache."],"dailymed");
Q("m11-042","1.1",2,"recall","Which drug is an inhaled long-acting muscarinic antagonist (LAMA)?",
 ["Albuterol","Tiotropium","Montelukast","Salmeterol"],1,
 "Tiotropium (Spiriva) is a once-daily LAMA for COPD.",
 ["Albuterol is a short-acting beta-2 agonist (rescue).","","Montelukast is an oral leukotriene antagonist.","Salmeterol is a LABA."],"dailymed");
Q("m11-043","1.1",1,"recall","Valtrex is the brand name for:",
 ["Acyclovir","Valacyclovir","Valsartan","Oseltamivir"],1,
 "Valtrex = valacyclovir, a prodrug of acyclovir (Zovirax).",
 ["Acyclovir is Zovirax.","","Valsartan is Diovan.","Oseltamivir is Tamiflu."],"dailymed");
Q("m11-044","1.1",2,"recall","Which drug treats hypothyroidism vs. hyperthyroidism correctly?",
 ["Levothyroxine — hypothyroidism; methimazole — hyperthyroidism","Methimazole — hypothyroidism; levothyroxine — hyperthyroidism","Both treat hypothyroidism","Both treat hyperthyroidism"],0,
 "Levothyroxine replaces thyroid hormone. Methimazole blocks thyroid hormone production.",
 ["","Reversed.","Methimazole lowers thyroid hormone.","Levothyroxine raises thyroid hormone."],"dailymed");
Q("m11-045","1.1",2,"recall","Which drug is a selective estrogen receptor modulator (SERM)?",
 ["Raloxifene","Alendronate","Estradiol","Finasteride"],0,
 "Raloxifene (Evista) is a SERM for osteoporosis prevention in postmenopausal women.",
 ["","Alendronate is a bisphosphonate.","Estradiol is an estrogen.","Finasteride is a 5-alpha reductase inhibitor."],"dailymed");
Q("m11-046","1.1",2,"recall","Which drug is an NMDA receptor antagonist?",
 ["Memantine","Donepezil","Rivastigmine","Pramipexole"],0,
 "Memantine (Namenda) blocks NMDA receptors; used for moderate–severe Alzheimer's.",
 ["","Donepezil is a cholinesterase inhibitor.","Rivastigmine is a cholinesterase inhibitor.","Pramipexole is a dopamine agonist."],"dailymed");
Q("m11-047","1.1",2,"recall","Which medication combination is Hyzaar?",
 ["Lisinopril + HCTZ","Losartan + HCTZ","Valsartan + amlodipine","Irbesartan + HCTZ"],1,
 "Hyzaar = losartan + hydrochlorothiazide. Zestoretic = lisinopril + HCTZ. Avalide = irbesartan + HCTZ.",
 ["That's Zestoretic.","","That's Exforge.","That's Avalide."],"dailymed");
Q("m11-048","1.1",3,"recall","Which of the following is a dopamine agonist used for Parkinson's disease AND restless legs syndrome?",
 ["Ropinirole","Risperidone","Benztropine","Metoclopramide"],0,
 "Ropinirole (Requip) and pramipexole (Mirapex) stimulate dopamine receptors.",
 ["","Risperidone BLOCKS dopamine (antipsychotic) — a classic LASA pair with ropinirole.","Benztropine is an anticholinergic.","Metoclopramide is a dopamine ANTAGONIST and can worsen Parkinson's."],"ismpLasa");
Q("m11-049","1.1",2,"recall","Which medication is a PDE-5 inhibitor?",
 ["Tadalafil","Tamsulosin","Terazosin","Tolterodine"],0,
 "Sildenafil (Viagra), tadalafil (Cialis) and vardenafil (Levitra) are PDE-5 inhibitors.",
 ["","Tamsulosin is an alpha-1 blocker.","Terazosin is an alpha-1 blocker.","Tolterodine is a bladder antimuscarinic."],"dailymed");
Q("m11-050","1.1",2,"recall","Which smoking-cessation drug is a nicotinic receptor partial agonist?",
 ["Bupropion","Varenicline","Nicotine patch","Naltrexone"],1,
 "Varenicline (Chantix) partially stimulates nicotinic receptors to reduce craving and withdrawal.",
 ["Bupropion (Zyban/Wellbutrin) is an NDRI also used for smoking cessation.","","Nicotine replacement is a full agonist.","Naltrexone is an opioid antagonist."],"dailymed");
Q("m11-051","1.1",3,"recall","Suboxone contains which ingredients?",
 ["Buprenorphine only","Buprenorphine + naloxone","Methadone + naloxone","Naltrexone + bupropion"],1,
 "Suboxone = buprenorphine (partial opioid agonist) + naloxone (antagonist added to deter injection). It is C-III.",
 ["Buprenorphine alone is sold as generic sublingual tablets.","","Methadone is not in Suboxone.","Naltrexone/bupropion is Contrave (weight loss)."],"dailymed");
Q("m11-052","1.1",2,"recall","Which is an SGLT2 inhibitor?",
 ["Glipizide","Empagliflozin","Metformin","Saxagliptin"],1,
 "Empagliflozin (Jardiance) makes the kidneys excrete glucose.",
 ["Glipizide is a sulfonylurea.","","Metformin is a biguanide.","Saxagliptin is a DPP-4 inhibitor."],"dailymed");
Q("m11-053","1.1",1,"recall","Which generic is Celebrex?",
 ["Celecoxib","Citalopram","Cetirizine","Cefdinir"],0,
 "Celebrex = celecoxib, a COX-2 selective NSAID. Celebrex/Celexa/Cerebyx are on ISMP's confused-names list.",
 ["","Citalopram is Celexa.","Cetirizine is Zyrtec.","Cefdinir is Omnicef."],"ismpLasa");
Q("m11-054","1.1",2,"recall","Which drug is a sulfonylurea?",
 ["Glimepiride","Pioglitazone","Sitagliptin","Dulaglutide"],0,
 "Sulfonylureas: glipizide, glimepiride, glyburide. They increase insulin release and can cause hypoglycemia.",
 ["","Pioglitazone is a TZD.","Sitagliptin is a DPP-4 inhibitor.","Dulaglutide is a GLP-1 agonist."],"dailymed");
Q("m11-055","1.1",2,"recall","Which of these drugs is a central alpha-2 agonist used for ADHD?",
 ["Guanfacine","Atomoxetine","Methylphenidate","Bupropion"],0,
 "Guanfacine (Tenex IR; Intuniv ER) and clonidine are alpha-2 agonists; ER forms are approved for ADHD.",
 ["","Atomoxetine is a norepinephrine reuptake inhibitor.","Methylphenidate is a CNS stimulant.","Bupropion is an NDRI antidepressant."],"dailymed");

/* ---------- 1.2 Therapeutic duplications ---------- */
Q("m12-001","1.2",2,"scenario","A patient's profile shows lisinopril 20 mg daily. A new Rx arrives for losartan 50 mg daily from a different prescriber. What should the technician do?",
 ["Fill both — they are different drugs","Flag it for the pharmacist: an ACE inhibitor plus an ARB is a therapeutic duplication","Replace lisinopril with losartan on the profile","Call the patient to ask which one they prefer"],1,
 "Both block the renin–angiotensin system; combining them raises the risk of hyperkalemia, low BP and kidney injury. DUR alerts go to the pharmacist.",
 ["Different drugs can still duplicate therapy.","","Technicians can't discontinue therapy on their own.","Clinical decisions belong to the pharmacist and prescriber."],"dailymed");
Q("m12-002","1.2",2,"scenario","Which combination is a therapeutic duplication that should be flagged?",
 ["Sertraline + escitalopram","Metformin + sitagliptin","Atorvastatin + ezetimibe","Lisinopril + hydrochlorothiazide"],0,
 "Two SSRIs together duplicate therapy and raise serotonin syndrome risk.",
 ["","Metformin + a DPP-4 inhibitor is an intentional combination (Janumet).","Statin + ezetimibe is an intentional combination (Vytorin).","ACE inhibitor + thiazide is intentional (Zestoretic)."],"dailymed");
Q("m12-003","1.2",3,"scenario","A patient fills Percocet 5/325 and buys OTC \"PM\" pain relievers containing acetaminophen. What is the duplication concern?",
 ["Two opioids","Two sources of acetaminophen risking liver toxicity","Two NSAIDs","None — OTCs don't interact"],1,
 "Hidden acetaminophen in combination products is a leading cause of liver injury. Total daily APAP must be tracked.",
 ["Only one opioid is involved.","","Acetaminophen is not an NSAID.","OTC products absolutely can duplicate."],"dailymed");
Q("m12-004","1.2",2,"application","Which pair represents a duplication of the same drug under two names?",
 ["Zyloprim and allopurinol","Zyloprim and colchicine","Zyloprim and febuxostat","Zyloprim and prednisone"],0,
 "Zyloprim IS allopurinol — filling both would double the dose.",
 ["","Different drugs (colchicine treats flares).","Same class (xanthine oxidase inhibitors) — also a duplication, but different drugs.","Different drugs."],"dailymed");
Q("m12-005","1.2",3,"scenario","A patient takes Toprol XL. A new Rx arrives for atenolol from a cardiologist. Best action?",
 ["Fill it — atenolol and metoprolol are different classes","Refer to the pharmacist — both are beta blockers (duplication)","Fill it but give half doses","Hold both until the patient picks a doctor"],1,
 "Metoprolol and atenolol are both cardioselective beta blockers. Two at once risks bradycardia and hypotension.",
 ["Both are beta blockers.","","Technicians cannot adjust doses.","The pharmacist resolves it with the prescriber."],"dailymed");
Q("m12-006","1.2",2,"application","Which combination duplicates the same mechanism?",
 ["Omeprazole + pantoprazole","Omeprazole + ondansetron","Pantoprazole + metoclopramide","Famotidine + simethicone"],0,
 "Two proton pump inhibitors provide no added benefit.",
 ["","PPI + antiemetic — different mechanisms.","PPI + prokinetic — different mechanisms.","H2 blocker + antigas — different mechanisms."],"dailymed");
Q("m12-007","1.2",3,"scenario","A profile lists Lovenox 40 mg subQ daily and Eliquis 5 mg BID started the same day after discharge. What is the concern?",
 ["No concern","Two anticoagulants at once — major bleeding risk; pharmacist must verify the transition plan","Eliquis must be refrigerated","Lovenox is an antiplatelet"],1,
 "Enoxaparin and apixaban are both anticoagulants. They are not normally given together except during a short, planned switch.",
 ["Duplicate anticoagulants are a serious DUR issue.","","Eliquis is stored at room temperature.","Enoxaparin is a LMWH anticoagulant."],"ismpHigh");
Q("m12-008","1.2",2,"recall","Taking ibuprofen and naproxen together on a regular schedule is a concern because:",
 ["They are both NSAIDs — additive GI bleeding and kidney risk","Naproxen cancels ibuprofen","Both are opioids","They form a precipitate"],0,
 "Two NSAIDs duplicate therapy and stack GI, kidney and cardiovascular risks.",
 ["","They don't cancel each other.","Neither is an opioid.","Not a compatibility issue."],"dailymed");
Q("m12-009","1.2",3,"scenario","A patient on Norco (hydrocodone/APAP) receives a new Rx for Tylenol #3 from an urgent care. What should happen?",
 ["Fill both; they're different opioids","Pharmacist review: duplicate opioids AND duplicate acetaminophen","Fill only the Tylenol #3 since it's C-III","Fill the Norco early"],1,
 "Two opioid–acetaminophen combinations stack opioid effects (respiratory depression) and acetaminophen dose.",
 ["Different opioids still duplicate.","","The technician cannot choose which therapy continues.","Early fills raise misuse concerns."],"dailymed");
Q("m12-010","1.2",2,"application","Which of these is NOT a therapeutic duplication?",
 ["Albuterol inhaler + montelukast tablet","Fluoxetine + paroxetine","Simvastatin + rosuvastatin","Lisinopril + enalapril"],0,
 "Albuterol (rescue bronchodilator) and montelukast (leukotriene blocker) work by different mechanisms and are often used together.",
 ["","Two SSRIs.","Two statins.","Two ACE inhibitors."],"dailymed");
Q("m12-011","1.2",3,"scenario","Wellbutrin XL is on the profile. A new Rx for Zyban arrives for smoking cessation. Why must the pharmacist see this?",
 ["Zyban is bupropion — same drug, doubling the dose and raising seizure risk","Zyban is nicotine replacement","Zyban interacts with nicotine","Zyban is a benzodiazepine"],0,
 "Zyban and Wellbutrin are both bupropion. Higher bupropion doses increase seizure risk.",
 ["","Zyban is bupropion, not nicotine.","The issue is duplication, not nicotine.","Bupropion is not a benzodiazepine."],"dailymed");
Q("m12-012","1.2",2,"application","A patient has prescriptions for both Prinivil and Zestril. What is the problem?",
 ["They are the same drug (lisinopril) under two brands","They are two different ARBs","They are incompatible salts","There is no problem"],0,
 "Prinivil and Zestril are both lisinopril.",
 ["","They're ACE inhibitors, and the same one.","Same drug.","Filling both doubles the dose."],"dailymed");
Q("m12-013","1.2",3,"scenario","Which duplication is MOST likely to cause serotonin syndrome?",
 ["Sertraline + tramadol","Metformin + glipizide","Lisinopril + amlodipine","Levothyroxine + calcium"],0,
 "Tramadol has serotonergic activity; with an SSRI it can cause serotonin syndrome.",
 ["","Different diabetes mechanisms — intentional.","Common intended BP combination.","That's an absorption interaction, not serotonin."],"dailymed");
Q("m12-014","1.2",2,"scenario","Two benzodiazepines — clonazepam and alprazolam — are both on a patient's profile from two prescribers. The technician should:",
 ["Fill both as written","Bring it to the pharmacist for DUR (duplication and controlled-substance concern)","Fill the one with fewer refills","Tell the patient to stop one"],1,
 "Duplicate benzodiazepines increase sedation and respiratory risk and may signal doctor shopping.",
 ["Needs pharmacist review.","","Not the technician's decision.","Technicians cannot give clinical advice."],"dailymed");
Q("m12-015","1.2",2,"application","Which pair contains two drugs from the SAME class?",
 ["Glipizide and glimepiride","Glipizide and metformin","Metformin and empagliflozin","Insulin glargine and sitagliptin"],0,
 "Both are sulfonylureas — duplication.",
 ["","Different classes.","Different classes.","Different classes."],"dailymed");
})();
