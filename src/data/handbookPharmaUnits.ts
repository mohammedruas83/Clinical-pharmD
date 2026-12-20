import { HandbookEssential } from './handbookTypes';

export const HANDBOOK_PHARMA_UNITS: Record<string, HandbookEssential> = {
  'unit-01-general': {
    id: 'unit-01-general',
    focusLine: 'PPCP Framework, PK Formulas & CYP450 Clinical Rules',
    keyMetrics: [
      { label: 'Steady State (Css)', value: '4–5 Half-Lives', detail: 'Same for washout (~94–97%)' },
      { label: 'First-Order Half-Life', value: '0.693 × Vd / CL', detail: 'Independent of dose!' },
      { label: 'Loading Dose (LD)', value: 'Vd × Css / F', detail: 'Same LD even in AKI/CKD!' },
      { label: 'Zero-Order Traps', value: 'Phenytoin / EtOH', detail: 'Saturable CL → steep toxicity' },
    ],
    ppcp: {
      collect: 'Age, weight (TBW/IBW/ABW), CrCl/eGFR, Child-Pugh, allergies, OTC/herbals, pregnancy, pharmacogenomics (**HLA-B*1502, TPMT, CYP2C19**).',
      assess: 'Identify **PQA Medication Therapy Problems**: Indication, Effectiveness, Safety (DDIs/ADRs), and Adherence.',
      plan: 'Adjust **Loading Dose by Vd** (normal in CKD unless volume shift) and **Maintenance Dose by CL** (reduced in CKD/hepatic failure!).',
      followUp: 'Evaluate response after **4–5 half-lives** (or peak/trough for narrow therapeutic index drugs).',
    },
    pointToPoint: [
      '**Pharmacists’ Patient Care Process (PPCP)**: **Collect → Assess → Plan → Implement → Follow-up (Monitor & Evaluate)** — standardized care across all settings.',
      '**Major CYP Inducers (CRAP GPS)**: **Carbamazepine, Rifampin, Alcohol (chronic), Phenytoin, Griseofulvin, Phenobarbital, St. John’s Wort** — take **1–2 wk** to peak effect.',
      '**Major CYP Inhibitors (SICKFACES.COM)**: **Ketoconazole, Itraconazole, Clarithromycin, Erythromycin, Ritonavir, Amiodarone, Ciprofloxacin, Grapefruit** — **immediate** onset!',
      '**High-yield Beers rule**: Older adults have ↑fat (**↑t½ lipophilic drugs**) & ↓GFR even with normal SCr (**always estimate CrCl!**).',
    ],
    monitoring: [
      'Therapeutic Drug Monitoring (TDM) for narrow TI drugs: **digoxin, lithium, phenytoin, vancomycin, aminoglycosides, warfarin, theophylline**.',
    ],
  },
  'unit-02-ans': {
    id: 'unit-02-ans',
    focusLine: 'Cholinergic Toxicity, Antidotes & Adrenergic Receptor Guide',
    keyMetrics: [
      { label: 'Organophosphate Tx', value: 'Atropine + 2-PAM', detail: 'Titrate atropine to dry secretions!' },
      { label: 'Anaphylaxis 1st-Line', value: 'Epi 0.3–0.5 mg IM', detail: 'Mid-outer thigh; repeat q5–15 m' },
      { label: 'β-Blocker Overdose', value: 'IV Glucagon', detail: '1–5 mg bolus (bypasses β₁)' },
      { label: 'Glaucoma M₃ Agonist', value: 'Pilocarpine', detail: 'Contracts ciliary muscle → drainage' },
    ],
    ppcp: {
      collect: 'HR, BP, pupil size, secretions, bladder/bowel tone, asthma/COPD history, narrow-angle glaucoma, cataract surgery (**IFIS!**).',
      assess: 'Recognize toxidromes: **Cholinergic (DUMBBELSS)** vs **Anticholinergic** ("mad as a hatter, dry as a bone, red as a beet").',
      plan: 'Choose selective agents (**β₁** metoprolol/bisoprolol, **α₁A** tamsulosin) to minimize off-target bronchospasm or orthostasis.',
      followUp: 'Monitor orthostatic BP, HR, dry mouth/confusion (elderly!), and intraocular pressure.',
    },
    pointToPoint: [
      '**SLUDGEM / DUMBBELSS** (cholinergic crisis): Give **atropine** (blocks muscarinic lungs/secretions) + **pralidoxime (2-PAM)** early (regenerates AChE before "aging"!).',
      '**Physostigmine**: Tertiary amine crosses BBB — **ANTIDOTE for central anticholinergic delirium** (avoid in TCA overdose!).',
      '**β-Blocker pearls**: **Non-selective** (propranolol/timolol) mask hypoglycemia tachycardia (sweating stays!) & worsen asthma; **carvedilol/labetalol** add α₁ block.',
      '**α₁-Blockers**: **Tamsulosin/silodosin** spare BP (BPH preferred) — **alert eye surgeon (IFIS risk!)**.',
    ],
    monitoring: [
      'HR/BP, bronchospasm, urinary retention, falls/delirium (Beers — avoid strong anticholinergics ≥65 yr).',
    ],
  },
  'unit-03-autacoids': {
    id: 'unit-03-autacoids',
    focusLine: 'NSAID Risk Stratification, Gout ULT & Rheumatoid DMARDs',
    keyMetrics: [
      { label: 'Acute Colchicine', value: '1.2 mg → 0.6 mg', detail: '1 h later (start ≤36 h of flare)' },
      { label: 'Gout Target Urate', value: '<6 mg/dL', detail: '<5 mg/dL if tophi present' },
      { label: 'Allopurinol Start', value: '≤100 mg/day', detail: '≤50 mg if CKD Stage 4+!' },
      { label: 'RA MTX + Folate', value: '7.5–20 mg/wk', detail: '+ Folic acid 1–5 mg/d (TERATOGEN)' },
    ],
    ppcp: {
      collect: 'Renal/GI/CV risk (NSAIDs!), **HLA-B*58:01** (Asian/Black before allopurinol), TB/Hep B (before biologics), baseline CBC/LFTs.',
      assess: 'Avoid **"Triple Whammy" (ACEi/ARB + Diuretic + NSAID)** and never stop ULT during an acute gout flare!',
      plan: 'Acute gout → **NSAID, colchicine, or prednisone**; Chronic gout → **allopurinol** FIRST-LINE + **6-mo flare prophylaxis**. RA → **MTX** anchor + treat-to-target.',
      followUp: 'Serum urate q2–5 wk until <6 mg/dL; **MTX** CBC/LFTs q4–12 wk; **HCQ** ≤5 mg/kg/d + retinal exam.',
    },
    pointToPoint: [
      '**NSAIDs**: High **CV + GI + AKI** risk (ketorolac **MAX 5 days!**; naproxen lowest CV risk; **celecoxib** ↓GI but retains CV/renal risk!). **Topical diclofenac** preferred in OA ≥75 yr.',
      '**Febuxostat Boxed Warning**: Higher **CV mortality** vs allopurinol — reserve for intolerance.',
      '**Colchicine**: **AVOID with strong CYP3A4/P-gp inhibitors** (clarithromycin, cyclosporine) in renal/hepatic impairment (**fatal pancytopenia/rhabdo**!).',
      '**RA Biologics**: Screen **latent TB & Hep B** BEFORE starting TNFi, abatacept, tocilizumab, rituximab, or JAKi; **NO live vaccines**!',
    ],
    monitoring: [
      'Urate (gout), DAS28/CBC/LFTs (RA), SCr/K⁺/BP (NSAIDs), annual eye exam (HCQ yr 5+).',
    ],
  },
  'unit-04-respiratory': {
    id: 'unit-04-respiratory',
    focusLine: 'GINA Asthma Tracks, GOLD COPD & Inhaler Technique',
    keyMetrics: [
      { label: 'GINA Preferred Relief', value: 'ICS-Formoterol', detail: 'NEVER SABA alone in adults!' },
      { label: 'COPD Gold Standard', value: 'LAMA / LABA', detail: 'Add ICS if eos ≥300 or frequent flares' },
      { label: 'Acute Asthma Rescue', value: 'SABA + Ipratropium', detail: '+ Systemic steroid (pred 40–60 mg)' },
      { label: 'Theophylline Range', value: '5–15 mcg/mL', detail: 'Narrow TI; CYP1A2/3A4 toxicity' },
    ],
    ppcp: {
      collect: 'Symptom frequency (ACT/CAT/mMRC), **exacerbations/yr**, blood eosinophils, inhaler technique & spacer use, triggers/smoking.',
      assess: 'Separate **Asthma** (reversible, ICS foundation!) vs **COPD** (fixed obstruction, bronchodilator foundation!).',
      plan: 'Asthma → **ICS-formoterol** MART/PRN preferred; COPD → **LAMA/LABA**; reserve **ICS** for frequent exacerbations/eos ≥300 (**↑pneumonia risk!**).',
      followUp: 'Verify **inhaler technique at every visit**; rinse & spit after ICS to prevent **oral candidiasis**.',
    },
    pointToPoint: [
      '**COPD Acute Exacerbation (Anthonisen)**: **SABA/SAMA + prednisone 40 mg/d ×5 days** + antibiotics if ↑dyspnea + ↑sputum volume + ↑purulence (≥2 w/ purulence or MV).',
      '**Roflumilast (PDE-4i)**: Only for **severe COPD w/ chronic bronchitis + prior exacerbations** — watch **weight loss & depression**.',
      '**Montelukast Boxed Warning**: **Neuropsychiatric events** (agitation, vivid dreams, suicidal ideation) — reserve for refractory/AERD.',
      '**Severe acute asthma**: O₂ (SpO₂ 93–95%), neb albuterol + ipratropium, systemic steroid, **IV MgSO₄ 2 g** if refractory.',
    ],
    monitoring: [
      'Rescue canister use (>2×/wk = uncontrolled!), ACT/CAT score, bone density on high-dose ICS, vaccines (flu/pneumo/RSV/COVID).',
    ],
  },
  'unit-05-endocrine': {
    id: 'unit-05-endocrine',
    focusLine: 'Diabetes Organ Protection, Thyroid & Bone Health Rules',
    keyMetrics: [
      { label: 'Bisphosphonate Hold', value: '5 yr PO / 3 yr IV', detail: 'Drug holiday if low-mod risk' },
      { label: 'Ca²⁺ Max / Dose', value: '500–600 mg', detail: 'Carbonate w/ food · Citrate anytime' },
      { label: 'Osteoporosis DXA', value: 'T-score ≤ −2.5', detail: 'Or fragility hip/spine fracture' },
      { label: 'Denosumab Rebound', value: 'q6 mo Strict', detail: 'Delay = rapid vertebral fractures!' },
    ],
    ppcp: {
      collect: 'HbA1c/eGFR/UACR, TSH/FT4, **DXA T-score & FRAX**, calcium/Vit D, dental status, pregnancy/contraception (**US MEC**).',
      assess: 'Check steroid exposure (GIO risk!), absorption interactions (bisphosphonate, LT4), and CV/VTE risks for **combined OCPs**.',
      plan: 'Use **cardiorenal-first DM drugs** (SGLT2i/GLP-1 RA); **bisphosphonates** first-line for osteoporosis; **US MEC Cat 4** bans estrogen OCPs in **age ≥35 + smoking ≥15/d, migraine w/ aura, VTE, uncontrolled HTN**.',
      followUp: 'TSH 6–8 wk, HbA1c q3 mo, DXA q2 yr, **denosumab q6 mo** strictly on schedule.',
    },
    pointToPoint: [
      '**Bisphosphonates (alendronate/risedronate)**: Take **first thing AM, plain water, upright 30–60 min**; AVOID if **eGFR <30–35 mL/min**; rare **ONJ & atypical femur fracture**.',
      '**Teriparatide / Abaloparatide**: Anabolic PTH analogs (**max 2 yr lifetime**); follow with antiresorptive!',
      '**Romosozumab (Boxed Warning)**: Max **12 mo**; **AVOID if MI/stroke within past year**!',
      '**OCPs ACHES warning**: **A**bdominal pain, **C**hest pain, **H**eadache, **E**ye changes, **S**evere leg pain (stop & evaluate VTE!).',
    ],
    monitoring: [
      'Ca²⁺/25-OH Vit D, serum creatinine (bisphosphonates), HbA1c, TSH, BP before every estrogen refill.',
    ],
  },
  'unit-06-peripheral': {
    id: 'unit-06-peripheral',
    focusLine: 'Local Anesthetic Max Doses, LAST Rescue & NMJ Blockers',
    keyMetrics: [
      { label: 'Lidocaine Max (plain)', value: '4.5 mg/kg', detail: '7 mg/kg WITH epinephrine (max 500)' },
      { label: 'Bupivacaine Max', value: '2.5 mg/kg', detail: '3 mg/kg w/ epi (MOST cardiotoxic!)' },
      { label: 'LAST Antidote', value: '20% Lipid Emulsion', detail: '1.5 mL/kg IV bolus immediately' },
      { label: 'MH Emergency Tx', value: 'IV Dantrolene', detail: '2.5 mg/kg repeat until resolved' },
    ],
    ppcp: {
      collect: 'Weight, allergy (ester/PABA vs amide), cardiac conduction history, hepatic function (amides), **hyperkalemia/burns** (succinylcholine!).',
      assess: 'Separate **ester** (procaine/tetracaine/benzocaine — PABA allergy!) vs **amide** (lidocaine/bupivacaine — rare allergy).',
      plan: 'Use **rocuronium** (reverse w/ **sugammadex**!) instead of succinylcholine when K⁺ high, burns, crush injury, or **malignant hyperthermia (MH)** risk.',
      followUp: 'Monitor **TOF (train-of-four)**, capnography, temp, K⁺, and early CNS signs of **LAST** (metallic taste, tinnitus, circumoral numbness!).',
    },
    pointToPoint: [
      '**Infected tissue Trap**: Low pH ionizes weak-base local anesthetics → **poor nerve penetration & failed block**.',
      '**Benzocaine / Prilocaine**: Risk of **METHEMOGLOBINEMIA** (chocolate blood, low SpO₂ — treat w/ **IV methylene blue**!).',
      '**Succinylcholine CONTRAINDICATIONS**: **Burns >24 h, crush/denervation, K⁺ ≥5.5, myopathies, MH history** (fatal hyperkalemic arrest!).',
      '**Reversal**: **Neostigmine (+ glycopyrrolate!)** for non-depolarizing blockers; **sugammadex** selectively chelates **rocuronium/vecuronium** (counsel backup contraception ×7 d!).',
    ],
    monitoring: [
      'ECG/SpO₂/ETCO₂, core temperature, Train-of-Four twitch monitor, signs of LAST.',
    ],
  },
  'unit-07-cns': {
    id: 'unit-07-cns',
    focusLine: 'Opioid Safety, Antidotes & Alcohol Withdrawal Protocols',
    keyMetrics: [
      { label: 'Naloxone Overdose', value: '0.4–2 mg IV/IN', detail: 'Repeat q2–3 min (short t½ 30–90 m!)' },
      { label: 'Alcohol Withdrawal', value: 'CIWA-Ar ≥8–10', detail: 'Symptom-triggered benzodiazepine' },
      { label: 'Buprenorphine Start', value: 'COWS ≥8–12', detail: 'Avoid precipitated withdrawal!' },
      { label: 'Acetaminophen Max', value: '4 g/day', detail: '≤2–3 g/d if chronic EtOH/cirrhosis' },
    ],
    ppcp: {
      collect: 'Pain scale (functional goal), **COWS / CIWA-Ar**, liver/renal labs, concurrent benzos/CNS depressants, suicide/overdose risk, **thiamine** status.',
      assess: 'Screen **OUD**, respiratory depression risk, **CYP** interactions, and **elderly Beers CNS burden**.',
      plan: 'Always pair **thiamine 100 mg IV/PO BEFORE glucose** in AUD (prevent **Wernicke encephalopathy**!); prescribe **naloxone** rescue with high-risk opioids.',
      followUp: 'Monitor sedation, RR, bowel regimen on opioids, **rebound overdose** post-naloxone (observe ≥2 h!), and mood/sleep.',
    },
    pointToPoint: [
      '**AUD withdrawal**: **Lorazepam/oxazepam** preferred in **cirrhosis** (no active metabolites — LOT mnemonic!); **chlordiazepoxide/diazepam** standard otherwise. **Give thiamine FIRST!**',
      '**Flumazenil**: Benzo reversal — **AVOID in chronic benzo use or TCA co-ingestion** (precipitates fatal refractory seizures!).',
      '**Opioid safety**: **Tramadol** lowers seizure threshold + **serotonin syndrome**; **avoid codeine/tramadol <12 yr** (**CYP2D6** ultra-rapid metabolizer arrest!).',
      '**Insomnia (older adults)**: CBT-I FIRST-LINE; AVOID chronic benzos/Z-drugs (falls, delirium, complex sleep behaviors).',
    ],
    monitoring: [
      'Respiratory rate/sedation, CIWA-Ar q1–4 h, COWS, PDMP prescription checks, AST/ALT (naltrexone/acetaminophen).',
    ],
  },
  'unit-08-cardiovascular': {
    id: 'unit-08-cardiovascular',
    focusLine: 'GDMT, Hypertensive Crises, Antianginals & Pressor Safety',
    keyMetrics: [
      { label: 'HTN Goal', value: '<130/80 mmHg', detail: 'Never pair ACEi + ARB' },
      { label: 'Nitrate-Free Gap', value: '10–14 h / day', detail: 'Prevents nitrate tolerance!' },
      { label: 'Ranolazine Limit', value: 'QTc / CYP3A4', detail: 'Neutral HR/BP (great add-on!)' },
      { label: 'Nitroprusside Trap', value: 'Cyanide Toxicity', detail: 'Avoid >2–3 d or severe CKD/liver' },
    ],
    ppcp: {
      collect: 'BP, HR, LVEF, lipids, ECG (PR/QRS/QTc), ischemic symptoms, renal/K⁺, PDE-5i use, pregnancy status.',
      assess: 'Separate **HFrEF**, **SIHD**, **ACS**, **AFib**, and **emergent vs urgent HTN**.',
      plan: 'Match mortality-benefit agents first (**ARNI/ACEi, β-blocker, MRA, SGLT2i, statin, ASA**) before symptom-only add-ons.',
      followUp: 'Monitor K⁺/SCr 1–2 wk post-RAAS/MRA, orthostasis, lipids 4–12 wk, nitrate-free interval.',
    },
    pointToPoint: [
      '**SIHD Antianginals**: **β-blocker** (1st-line; avoid in Prinzmetal vasospastic!) → **CCB** (DHP or non-DHP) → **long-acting nitrate** (10–14 h patch-off/free gap!) → **ranolazine** (no ↓HR/BP).',
      '**Nitrates + PDE-5i**: **CONTRAINDICATED** — hold ≥**24 h** after sildenafil/vardenafil, **48 h** after tadalafil (**fatal hypotension**!).',
      '**Nitroprusside toxicity**: Prolonged/high-dose → **cyanide** (metabolic acidosis, confusion; antidote **hydroxocobalamin**) & **thiocyanate** in CKD.',
      '**Digoxin toxicity**: N/V, xanthopsia (yellow halos), **bidirectional VT**; precipitated by **hypokalemia, hypomagnesemia, hypercalcemia, amiodarone, verapamil**. Antidote: **Digoxin Immune Fab**.',
    ],
    monitoring: [
      'BP/HR, K⁺/SCr, lipids, ECG/QTc, signs of peripheral edema (DHP-CCBs — add ACEi/ARB to offset!).',
    ],
  },
  'unit-09-renal': {
    id: 'unit-09-renal',
    focusLine: 'Nephron Sites of Action, Diuretic Resistance & Electrolyte Shifts',
    keyMetrics: [
      { label: 'Loop:Furosemide PO→IV', value: '2 : 1 Ratio', detail: '40 mg PO ≈ 20 mg IV' },
      { label: 'Loop Bioavailability', value: 'Torsemide 80–90%', detail: 'Bumetanide 80% · Furosemide ~50%' },
      { label: 'Thiazide Cutoff', value: 'CrCl <30 mL/min', detail: 'Chlorthalidone/metolazone still work' },
      { label: 'Amiloride Pearl', value: 'Li-Induced DI', detail: 'Blocks ENaC Li⁺ entry in CD' },
    ],
    ppcp: {
      collect: 'Weight/I&Os, edema/JVP, **BMP (Na⁺, K⁺, Cl⁻, HCO₃⁻, SCr, BUN)**, uric acid, sulfa allergy, gout/DM history.',
      assess: 'Identify **diuretic resistance** (poor absorption in gut edema → switch PO furosemide to **torsemide/IV**, or add **metolazone**!).',
      plan: 'Target exact nephron site: PCT (**acetazolamide**), Loop (**furosemide/torsemide**), DCT (**chlorthalidone/HCTZ**), CD (**spironolactone/eplerenone/amiloride**).',
      followUp: 'Monitor daily weight (goal ↓0.5–1 kg/d!), **K⁺/Mg²⁺/SCr**, uric acid, and orthostatic BP.',
    },
    pointToPoint: [
      '**Loop ototoxicity**: Reversible/irreversible hearing loss — esp. rapid IV push (>4 mg/min furosemide), high-dose, or **+ aminoglycosides**!',
      '**Sulfa-allergic loop choice**: Use **ethacrynic acid** (ONLY non-sulfa loop diuretic — ↑ototoxicity!).',
      '**Acid-base rule**: **Acetazolamide** → metabolic acidosis (hypokalemic); **Loops/Thiazides** → metabolic alkalosis (**contraction**, ↓K⁺/↓Mg²⁺); **K⁺-sparing** → acidosis + **HYPERKALEMIA**!',
      '**Mannitol (osmotic)**: **CONTRAINDICATED** in **anuria & pulmonary edema** (shifts fluid intravascularly!).',
    ],
    monitoring: [
      'BMP q1–2 wk post-start/titration; uric acid if gout; gynecomastia check on spironolactone (switch to **eplerenone**).',
    ],
    compareTable: {
      title: 'Diuretic Nephron Site, Potency & Key Electrolyte Signature',
      columns: ['Class', 'Nephron Site', 'K⁺ / pH Effect', 'Signature Pearls'],
      rows: [
        ['Acetazolamide', 'PCT (CA inh.)', '↓K⁺ · Acidosis', 'Glaucoma, altitude sickness, met. alkalosis'],
        ['Loop Diuretics', 'Thick Asc. Loop (NKCC2)', '↓↓K⁺, ↓Ca²⁺ · Alkalosis', 'Most potent; works in CKD; ototoxic'],
        ['Thiazides', 'DCT (NCC)', '↓K⁺, ↑Ca²⁺ · Alkalosis', 'HTN 1st-line; ↓kidney stones; ↑uric acid/glucose'],
        ['K⁺-Sparing (MRA/ENaC)', 'Collecting Duct', '↑↑K⁺ · Acidosis', 'HFrEF mortality benefit (spiro/eplerenone)'],
      ],
    },
  },
  'unit-10-blood': {
    id: 'unit-10-blood',
    focusLine: 'Coagulation Cascade Targets, Antidotes & Antiplatelet Rules',
    keyMetrics: [
      { label: 'Warfarin Half-Life', value: '36–42 h', detail: 'Factor II slowest (takes 4–5 d!)' },
      { label: 'Protamine (UFH)', value: '1 mg / 100 U', detail: 'Max 50 mg over 10 min' },
      { label: 'Clopidogrel Prodrug', value: 'CYP2C19', detail: 'AVOID omeprazole/esomeprazole!' },
      { label: 'Vitamin K (Warfarin)', value: 'INR >10 no bleed', detail: 'Give 2.5–5 mg PO Vit K₁' },
    ],
    ppcp: {
      collect: 'CBC/platelets, INR/aPTT/anti-Xa, CrCl, weight, **CYP** interactions, **4Ts score** (if heparin), bleeding/stroke history.',
      assess: 'Separate **active bleeding** (4F-PCC/andexanet/idarucizumab!) vs supratherapeutic INR without bleeding.',
      plan: 'Match cascade target to drug: **IIa** (dabigatran/argatroban), **Xa** (apixaban/rivaroxaban/edoxaban/fondaparinux), **AT-III** (UFH/LMWH), **VKORC1** (warfarin).',
      followUp: 'Monitor Hgb/platelets/bleeding, INR (warfarin), and **peri-op hold times**.',
    },
    pointToPoint: [
      '**Protein C/S early drop**: Warfarin causes transient **hypercoagulability** (days 1–5) → **warfarin skin necrosis**! **ALWAYS bridge** acute VTE ×≥5 days!',
      '**4F-PCC + IV Vitamin K₁ (10 mg)**: **GOLD STANDARD reversal** for **major warfarin bleeding** (works in minutes vs FFP!).',
      '**HIT reversal / management**: **Argatroban** (hepatic — safe in AKI!) or **bivalirudin/fondaparinux**; do **NOT** start warfarin until **platelets ≥150,000/μL**!',
      '**Oral iron**: Take on empty stomach w/ **Vit C** (if tolerated) for best absorption; **alternate-day** dosing reduces GI side effects.',
    ],
    monitoring: [
      'INR q1–4 wk stable warfarin; CBC & CrCl q6–12 mo DOACs; daily platelets on heparin (HIT watch days 5–10).',
    ],
  },
  'unit-11-gi': {
    id: 'unit-11-gi',
    focusLine: 'Acid Suppression, Antiemetic Pathways & Laxative Hierarchy',
    keyMetrics: [
      { label: 'WHO-ORS Osmolality', value: '245 mOsm/L', detail: '1st-line acute infectious diarrhea' },
      { label: 'Ondansetron Max', value: '16 mg IV', detail: 'Higher single IV → QT prolongation!' },
      { label: 'OIC First-Line', value: 'Senna + PEG 3350', detail: 'NOT docusate alone!' },
      { label: 'C. diff Mild–Severe', value: 'Fidaxomicin / Vanco', detail: 'PO only (IV vanco misses lumen!)' },
    ],
    ppcp: {
      collect: 'Alarm GI symptoms, **hydration/electrolytes**, travel/recent Abx (*C. diff!*), pregnancy, QTc, opioid use.',
      assess: 'Rule out **bloody diarrhea / fever** (AVOID loperamide in invasive *C. diff*/Shigella/EHEC!) before antimotility agents.',
      plan: 'Match antiemetic receptor to trigger: **Motion** → scopolamine/H₁; **CINV/PONV** → 5-HT₃/NK-1/dex; **Migraine/gastroparesis** → metoclopramide.',
      followUp: 'Hydration status, bowel pattern, and deprescribing PPIs once 8-wk healing complete.',
    },
    pointToPoint: [
      '**C. difficile (IDSA update)**: **PO Fidaxomicin 200 mg BID ×10 d** (preferred!) or **PO Vancomycin 125 mg QID ×10 d** (metronidazole NO longer first-line!). Recurrence → **bezlotoxumab** or FMT.',
      '**Oral rehydration + zinc**: Add **zinc 10–20 mg/d ×10–14 d** in pediatric acute diarrhea.',
      '**Laxative onset**: Osmotic (**PEG 3350**, 1–3 d) safest chronic; Stimulant (**senna/bisacodyl**, 6–12 h); Saline (**Mg(OH)₂**, AVOID in CKD!).',
      '**Lactulose in HE**: Acidifies colon (`NH₃ → NH₄⁺` trapped & excreted!) — target **2–3 soft stools/day**.',
    ],
    monitoring: [
      'Electrolytes/hydration in diarrhea; QTc on 5-HT₃/metoclopramide; **TD** on metoclopramide (>12 wk boxed warning!).',
    ],
  },
  'unit-12-antimicrobials': {
    id: 'unit-12-antimicrobials',
    focusLine: 'PK/PD Kill Modes, Bugs & Drugs & Stewardship Rules',
    keyMetrics: [
      { label: 'Vancomycin Target', value: 'AUC/MIC 400–600', detail: 'Preferred over trough 15–20!' },
      { label: 'Surgical Prophy Time', value: '≤60 min pre-cut', detail: '120 min for vanco/FQs; stop ≤24 h' },
      { label: 'Extended-Interval AG', value: 'Once Daily', detail: 'Concentration-dependent + PAE!' },
      { label: 'Daptomycin Trap', value: 'No Pneumonia', detail: 'Inactivated by lung surfactant' },
    ],
    ppcp: {
      collect: 'Site of infection, cultures BEFORE Abx, local antibiogram, true **IgE allergy vs intolerance**, weight/CrCl, **QTc/CYP/warfarin**.',
      assess: 'Identify **PK/PD optimization** (time-dependent β-lactams → extended infusion; concentration-dependent AG/FQ → high peak!).',
      plan: 'Match empiric bug coverage → **de-escalate at 48–72 h** based on culture & susceptibilities (**stewardship**!).',
      followUp: 'Fever/WBC trend, IV-to-PO switch, renal/hepatic dose adjustments, and shortest evidence-based duration.',
    },
    pointToPoint: [
      '**Anaerobes ("Below the Diaphragm")**: **Metronidazole**, **pip/tazo**, **amp/sulbactam**, **carbapenems**, **clindamycin** (rising *B. fragilis* resistance!), **moxifloxacin**.',
      '**MRSA actives**: **Vancomycin, daptomycin, linezolid, ceftaroline, TMP-SMX, doxycycline, clindamycin** (zero activity from standard cephalosporins/pip-tazo/meropenem!).',
      '**Pseudomonas actives**: **Pip/tazo, cefepime, ceftazidime, meropenem/imipenem, aztreonam, cipro/levo, aminoglycosides** (**ertapenem** MISSES Pseudomonas!).',
      '**Azole CYP + QT warning**: **Voriconazole** (first-line *Aspergillus*; **visual changes + photosensitivity + TDM**); **amphotericin B** (pre-hydrate 0.9% NaCl; **↓K⁺/↓Mg²⁺/AKI**).',
      '**HIV ART backbone**: **2 NRTIs + INSTI (bictegravir/dolutegravir)**; **abacavir** → test **HLA-B*5701** FIRST!',
    ],
    monitoring: [
      'Vancomycin AUC/SCr, AG troughs/auditory, voriconazole trough (1–5.5 mcg/mL), HIV viral load/CD4 (**OI prophy: TMP-SMX if CD4 <200 [PJP]!**).',
    ],
    compareTable: {
      title: 'Antimicrobial PK/PD Optimization Quick Matrix',
      columns: ['PK/PD Driver', 'Target Parameter', 'Classic Drug Classes', 'Bedside Strategy'],
      rows: [
        ['Time-dependent', 'fT > MIC', 'β-lactams, carbapenems, linezolid', 'Frequent / extended infusions (3–4 h)'],
        ['Concentration-dependent', 'Cmax / MIC', 'Aminoglycosides, daptomycin', 'Once-daily high peak; ↑trough-free time'],
        ['Exposure-dependent', 'AUC / MIC', 'Vancomycin, FQs, azithromycin', 'AUC/MIC 400–600 (vanco) to cut AKI'],
      ],
    },
  },
  'unit-13-oncology-tox': {
    id: 'unit-13-oncology-tox',
    focusLine: 'Antidotes, Chemo Emergencies & Essential Vitamins',
    keyMetrics: [
      { label: 'APAP Antidote', value: 'N-Acetylcysteine', detail: 'Most effective ≤8 h post-ingest' },
      { label: 'Opioid Antidote', value: 'Naloxone', detail: '0.4–2 mg IV/IN q2–3 min PRN' },
      { label: 'Methanol/EG Antidote', value: 'Fomepizole', detail: 'Blocks alcohol dehydrogenase' },
      { label: 'Digoxin Overdose', value: 'Digoxin Fab', detail: 'Correct K⁺ (avoid IV Ca²⁺ if unsure)' },
    ],
    ppcp: {
      collect: 'Exact toxin/dose/time, **vital signs/toxidrome**, BMP (anion gap & osmolal gap!), APAP/salicylate levels, ECG (QRS/QTc), pregnancy test.',
      assess: 'Stabilize **ABCDE FIRST**, rule out co-ingestions (always draw APAP!), and calculate **osmolar gap** (>10 → toxic alcohol!).',
      plan: 'Decontaminate selectively (**activated charcoal ≤1 h** if airway safe — useless for metals/alcohols/lithium!) + administer **specific antidote**.',
      followUp: 'Monitor end-organ injury (ALT/INR for APAP, pH/lactate/CK, serial ECG for TCA **QRS >100 ms → IV NaHCO₃!**).',
    },
    pointToPoint: [
      '**Acetaminophen (APAP)**: Toxic >150 mg/kg or 7.5–10 g; plot **4-h Rumack-Matthew nomogram** → **NAC** (IV/PO).',
      '**High-yield antidotes**: **BZs** → flumazenil (caution!); **Heparin** → protamine; **Warfarin** → Vit K + 4F-PCC; **CN⁻** → hydroxocobalamin; **Fe** → deferoxamine; **Pb/Hg/As** → EDTA/dimercaprol/succimer; **TCA** → **IV NaHCO₃** (QRS >100 ms!).',
      '**Fat-soluble vitamins (A, D, E, K)**: Toxicity possible! **Vit A/isotretinoin** = **SEVERE TERATOGEN** (iPLEDGE — 2 contraceptives!).',
      '**Water-soluble vitamin traps**: **Thiamine (B₁)** deficiency → Wernicke-Korsakoff; **Niacin (B₃)** → flushing (pretreat ASA); **B₁₂** → metformin/PPI/pernicious anemia.',
    ],
    monitoring: [
      'Serial ECG (TCA/antipsychotics/β-blockers), ABG/anion gap (salicylates/alcohols), ALT/INR (APAP).',
    ],
    compareTable: {
      title: 'Essential Toxicology Antidote Quick-Reference',
      columns: ['Toxin / Overdose', 'Specific Antidote', 'Key Timing / Caveat'],
      rows: [
        ['Acetaminophen', 'N-acetylcysteine (NAC)', 'Use 4 h nomogram; best ≤8 h'],
        ['TCA (QRS >100 ms)', 'IV Sodium Bicarbonate', 'Target serum pH 7.45–7.55'],
        ['Beta-Blocker', 'IV Glucagon + high-dose insulin', 'Bypasses blocked β₁ receptor'],
        ['Cyanide', 'Hydroxocobalamin', 'Harmless red urine/skin'],
        ['Methemoglobinemia', 'IV Methylene Blue', 'AVOID in G6PD deficiency!'],
        ['Methanol / Ethylene Glycol', 'Fomepizole (+ dialysis)', 'Stops toxic formic/oxalic acid'],
      ],
    },
  },
};
