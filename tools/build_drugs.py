#!/usr/bin/env python3
"""Build data/drugs.js from the professor's 240-drug list (_drugs_extract.json).

The professor's generic / brand / category text is kept exactly as given ("prof").
We ADD: indications ("ind"), adverse effects ("ae", "aeSerious") from tools/drug_clinical.py,
pharmacologic class ("cls"), federal DEA schedule ("sched"), look-alike/
sound-alike partners from the list ("lasa"), and a correction note ("note") where
the professor's entry contains a factual error or a misspelling.

Sources for the added fields: FDA labeling (DailyMed), DEA controlled-substance
schedules (21 CFR 1308), ISMP List of Confused Drug Names.
Run:  python3 -I tools/build_drugs.py
"""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from drug_clinical import CLIN

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = json.load(open(os.path.join(ROOT, "_drugs_extract.json")))

# num -> pharmacologic / therapeutic class (concise, exam-style)
CLS = {
 1:"Atypical (2nd-gen) antipsychotic",2:"ACE inhibitor",3:"Antiviral (nucleoside analog)",4:"TNF-alpha inhibitor (biologic)",
 5:"Short-acting beta-2 agonist (SABA)",6:"SABA + short-acting anticholinergic (SAMA)",7:"Bisphosphonate",8:"Alpha-1 blocker",
 9:"Xanthine oxidase inhibitor",10:"Benzodiazepine",11:"Class III antiarrhythmic",12:"Tricyclic antidepressant (TCA)",
 13:"Calcium channel blocker (dihydropyridine)",14:"Penicillin antibiotic",15:"Penicillin + beta-lactamase inhibitor",16:"CNS stimulant (amphetamine)",
 17:"Factor Xa inhibitor (DOAC)",18:"Beta blocker (cardioselective)",19:"Selective norepinephrine reuptake inhibitor",20:"HMG-CoA reductase inhibitor (statin)",
 21:"Angiotensin II receptor blocker (ARB)",22:"Macrolide antibiotic",23:"Skeletal muscle relaxant (GABA-B agonist)",24:"ACE inhibitor",
 25:"Anticholinergic (antiparkinson)",26:"Non-opioid antitussive",27:"Beta blocker (cardioselective)",28:"Corticosteroid",
 29:"Partial opioid agonist (with naloxone in Suboxone)",30:"Aminoketone antidepressant (NDRI)",31:"Anxiolytic (azapirone)",32:"Barbiturate + analgesic + caffeine combination",
 33:"ACE inhibitor",34:"Anticonvulsant",35:"Skeletal muscle relaxant",36:"Beta blocker (non-selective) + alpha-1 blocker",
 37:"3rd-generation cephalosporin",38:"NSAID (COX-2 selective)",39:"1st-generation cephalosporin",40:"2nd-generation antihistamine (H1)",
 41:"Antiseptic oral rinse",42:"Antihistamine + opioid antitussive",43:"Fluoroquinolone antibiotic",44:"SSRI",
 45:"Macrolide antibiotic",46:"Lincosamide antibiotic",47:"Topical corticosteroid (super-high potency)",48:"Benzodiazepine",
 49:"Central alpha-2 agonist",50:"P2Y12 inhibitor (antiplatelet)",51:"Opioid analgesic + acetaminophen",52:"Antigout (anti-inflammatory)",
 53:"Skeletal muscle relaxant",54:"Direct thrombin inhibitor (DOAC)",55:"SNRI",56:"Proton pump inhibitor (PPI)",
 57:"CNS stimulant (methylphenidate-type)",58:"Benzodiazepine",59:"NSAID",60:"Anticholinergic / antispasmodic",
 61:"Cardiac glycoside",62:"Calcium channel blocker (non-dihydropyridine)",63:"Anticonvulsant (valproate)",64:"Cholinesterase inhibitor",
 65:"Alpha-1 blocker",66:"Tetracycline antibiotic",67:"Antiarrhythmic",68:"GLP-1 receptor agonist (injection)",
 69:"SNRI",70:"5-alpha reductase inhibitor",71:"Factor Xa inhibitor (DOAC)",72:"SGLT2 inhibitor",
 73:"ACE inhibitor",74:"Low-molecular-weight heparin",75:"Angiotensin II receptor blocker (ARB)",76:"SSRI",
 77:"Proton pump inhibitor (PPI)",78:"Non-benzodiazepine sedative-hypnotic",79:"TNF-alpha inhibitor (biologic)",80:"Combined oral contraceptive",
 81:"Combined oral contraceptive",82:"Cholesterol absorption inhibitor",83:"H2 receptor antagonist",84:"Xanthine oxidase inhibitor",
 85:"Calcium channel blocker (dihydropyridine)",86:"Fibrate",87:"Opioid analgesic (transdermal)",88:"Iron supplement",
 89:"5-alpha reductase inhibitor",90:"Azole antifungal",91:"SSRI",92:"Intranasal corticosteroid",
 93:"Inhaled corticosteroid + LABA",94:"Vitamin (B9)",95:"Loop diuretic",96:"Anticonvulsant (gabapentinoid)",
 97:"Fibrate",98:"Sulfonylurea",99:"Sulfonylurea",100:"Expectorant",
 101:"Central alpha-2A agonist",102:"Direct vasodilator",103:"Thiazide diuretic",104:"Opioid analgesic + acetaminophen",
 105:"Antimalarial / DMARD",106:"1st-generation antihistamine",107:"Bisphosphonate",108:"NSAID",
 109:"Rapid-acting insulin",110:"Ultra-long-acting insulin",111:"Long-acting insulin",112:"Long-acting insulin",
 113:"Rapid-acting insulin",114:"Angiotensin II receptor blocker (ARB)",115:"ARB + thiazide diuretic",116:"Nitrate",
 117:"Azole antifungal",118:"Beta blocker (non-selective) + alpha-1 blocker",119:"Anticonvulsant",120:"Proton pump inhibitor (PPI)",
 121:"Prostaglandin analog (ophthalmic)",122:"Anticonvulsant",123:"2nd-generation antihistamine (H1)",124:"Fluoroquinolone antibiotic",
 125:"Thyroid hormone (T4)",126:"Thyroid hormone (T4)",127:"Local anesthetic (topical patch)",128:"GLP-1 receptor agonist (injection)",
 129:"CNS stimulant (amphetamine prodrug)",130:"ACE inhibitor",131:"ACE inhibitor + thiazide diuretic",132:"MTP inhibitor",
 133:"Benzodiazepine",134:"Angiotensin II receptor blocker (ARB)",135:"ARB + thiazide diuretic",136:"HMG-CoA reductase inhibitor (statin)",
 137:"Atypical (2nd-gen) antipsychotic",138:"Antihistamine (antivertigo)",139:"NSAID",140:"NMDA receptor antagonist",
 141:"Biguanide",142:"Biguanide + DPP-4 inhibitor",143:"Antithyroid agent",144:"Skeletal muscle relaxant",
 145:"Antimetabolite / DMARD",146:"CNS stimulant (methylphenidate)",147:"Corticosteroid",148:"Dopamine antagonist / prokinetic",
 149:"Beta blocker (cardioselective) — tartrate",150:"Beta blocker (cardioselective) — extended-release succinate",151:"Nitroimidazole antimicrobial",152:"Tetracycline antibiotic",
 153:"Beta-3 agonist",154:"Tetracyclic antidepressant",155:"ACE inhibitor",156:"Leukotriene receptor antagonist",
 157:"Fluoroquinolone antibiotic",158:"Topical antibiotic",159:"NSAID",160:"NSAID",
 161:"Beta blocker (cardioselective)",162:"Vitamin B3 (antilipemic)",163:"Calcium channel blocker (dihydropyridine)",164:"Urinary anti-infective",
 165:"Nitrate",166:"Tricyclic antidepressant (TCA)",167:"Atypical (2nd-gen) antipsychotic",168:"Angiotensin II receptor blocker (ARB)",
 169:"ARB + thiazide diuretic",170:"Ophthalmic antihistamine / mast-cell stabilizer",171:"Omega-3 fatty acid (antilipemic)",172:"Proton pump inhibitor (PPI)",
 173:"5-HT3 receptor antagonist",174:"Neuraminidase inhibitor",175:"Anticonvulsant",176:"Antimuscarinic (bladder)",
 177:"Opioid analgesic",178:"Opioid analgesic + acetaminophen",179:"Proton pump inhibitor (PPI)",180:"SSRI",
 181:"Urinary analgesic",182:"Sympathomimetic anorexiant",183:"Anticonvulsant (hydantoin)",184:"Thiazolidinedione (TZD)",
 185:"Osmotic laxative",186:"Potassium supplement",187:"Dopamine agonist",188:"P2Y12 inhibitor (antiplatelet)",
 189:"HMG-CoA reductase inhibitor (statin)",190:"Alpha-1 blocker",191:"Corticosteroid",192:"Anticonvulsant (gabapentinoid)",
 193:"Phenothiazine antihistamine / antiemetic",194:"Beta blocker (non-selective)",195:"Atypical (2nd-gen) antipsychotic",196:"Proton pump inhibitor (PPI)",
 197:"Selective estrogen receptor modulator (SERM)",198:"ACE inhibitor",199:"Bisphosphonate",200:"Atypical (2nd-gen) antipsychotic",
 201:"Factor Xa inhibitor (DOAC)",202:"Cholinesterase inhibitor",203:"Triptan (5-HT1B/1D agonist)",204:"PDE-4 inhibitor",
 205:"Dopamine agonist",206:"HMG-CoA reductase inhibitor (statin)",207:"DPP-4 inhibitor",208:"SSRI",
 209:"PDE-5 inhibitor",210:"HMG-CoA reductase inhibitor (statin)",211:"DPP-4 inhibitor",212:"Antimuscarinic (bladder)",
 213:"Potassium-sparing diuretic (aldosterone antagonist)",214:"Sulfonamide + folate antagonist antibiotic",215:"Triptan (5-HT1B/1D agonist)",216:"PDE-5 inhibitor",
 217:"Alpha-1 blocker (uroselective)",218:"Angiotensin II receptor blocker (ARB)",219:"Benzodiazepine (hypnotic)",220:"Alpha-1 blocker",
 221:"P2Y12 inhibitor (antiplatelet)",222:"Long-acting anticholinergic (LAMA)",223:"Central alpha-2 agonist (muscle relaxant)",224:"Antimuscarinic (bladder)",
 225:"Anticonvulsant",226:"Opioid analgesic (atypical)",227:"Prostaglandin analog (ophthalmic)",228:"Serotonin modulator antidepressant",
 229:"Corticosteroid",230:"Potassium-sparing diuretic",231:"Potassium-sparing + thiazide diuretic",232:"Antiviral (nucleoside analog)",
 233:"Angiotensin II receptor blocker (ARB)",234:"PDE-5 inhibitor",235:"Nicotinic receptor partial agonist",236:"SNRI",
 237:"Calcium channel blocker (non-dihydropyridine)",238:"Vitamin K antagonist",239:"Non-benzodiazepine sedative-hypnotic",240:"Live attenuated zoster vaccine",
}

# Federal DEA schedule (21 CFR 1308). Only controlled items listed.
SCHED = {10:"C-IV",16:"C-II",29:"C-III",35:"C-IV",42:"C-II",48:"C-IV",51:"C-III",57:"C-II",58:"C-IV",78:"C-IV",
         87:"C-II",104:"C-II",129:"C-II",133:"C-IV",146:"C-II",177:"C-II",178:"C-II",182:"C-IV",192:"C-V",219:"C-IV",
         226:"C-IV",239:"C-IV"}

# Corrections to the professor's entries (shown on the card; the original is kept).
NOTE = {
 25:"Spelling: the generic is benztropine.",
 29:"Suboxone is buprenorphine + naloxone. Buprenorphine alone is sold under other names (e.g., Subutex was the original brand).",
 34:"Spelling: the brand is Tegretol.",
 42:"Hydrocodone here is a cough suppressant (antitussive), not a pain reliever. Hydrocodone combination products are C-II.",
 71:"Correction: edoxaban (Savaysa) is an anticoagulant (factor Xa inhibitor), not an ARB/antihypertensive.",
 94:"Folic acid is a vitamin (B9), not a mineral.",
 163:"Correction: nifedipine is a dihydropyridine calcium channel blocker used for hypertension and angina — it is not used as an antiarrhythmic.",
 170:"Spelling: the brand is Patanol.",
 188:"Prasugrel is an antiplatelet (P2Y12 inhibitor), not a true anticoagulant.",
 221:"Ticagrelor is an antiplatelet (P2Y12 inhibitor), not a true anticoagulant.",
 226:"Tramadol is federally Schedule IV (C-IV).",
 227:"Spelling: the generic is travoprost.",
 240:"Zostavax was discontinued in the U.S. in 2020; the current shingles vaccine is Shingrix (recombinant zoster vaccine, 2 doses).",
 78:"Eszopiclone is Schedule IV (C-IV).",
 113:"Insulin lispro is classified as rapid-acting.",
}

# Look-alike / sound-alike pairs where both drugs are on this list (ISMP confused-names list).
LASA_PAIRS = [(106,102),(49,48),(38,44),(167,40),(226,228),(200,205),(180,50),(16,194),(112,137),(113,109),(141,151),(99,98)]
lasa = {}
for a, b in LASA_PAIRS:
    lasa.setdefault(a, []).append(b); lasa.setdefault(b, []).append(a)

out = []
for d in src:
    n = d["num"]
    e = {"n": n, "generic": d["generic"].strip(), "brand": d["brand"].strip(), "prof": d["category"].strip(), "cls": CLS[n]}
    if n in SCHED: e["sched"] = SCHED[n]
    if n in NOTE: e["note"] = NOTE[n]
    if n in lasa: e["lasa"] = lasa[n]
    e["ind"], e["ae"], e["aeSerious"] = CLIN[n]
    out.append(e)

assert len(out) == 240 and len(CLS) == 240 and len(CLIN) == 240
with open(os.path.join(ROOT, "data", "drugs.js"), "w") as f:
    f.write("/* Generated by tools/build_drugs.py — professor's Top-240 list + added class/schedule/LASA/corrections/indications/adverse effects. */\n")
    f.write("window.DRUGS = " + json.dumps(out, indent=0, ensure_ascii=False) + ";\n")
print("wrote", len(out), "drugs;", len(SCHED), "controlled;", len(NOTE), "notes")
