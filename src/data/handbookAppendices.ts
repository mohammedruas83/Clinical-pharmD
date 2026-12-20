import { HandbookAppendix } from './handbookTypes';

/**
 * Original, paraphrased point-by-point clinical summaries covering the 9 core
 * clinical appendices plus Drug–Nutrient & Feeding-Tube Interactions.
 */
export const HANDBOOK_APPENDICES: HandbookAppendix[] = [
  {
    id: 'pediatric-neonatal',
    number: 'App 1',
    shortTitle: 'Pediatrics',
    title: 'Pediatric & Neonatal Critical Care',
    summary:
      'Weight-based dosing, developmental pharmacokinetics, WHO oral rehydration, neonatal sepsis, and age-specific safety traps.',
    keyRules: [
      '**Developmental PK**: Neonates have reduced gastric acid, higher total body water (~75–80%), lower albumin binding, immature CYP/glucuronidation, and lower GFR — always calculate mg/kg/dose and verify postmenstrual age.',
      '**Oral rehydration (WHO-ORS)**: Reduced-osmolarity solution **245 mOsm/L** (Na⁺ 75 mEq/L, glucose 75 mmol/L, K⁺ 20 mEq/L) is FIRST-LINE for mild-to-moderate dehydration; add zinc 10–20 mg/day × 10–14 days in acute diarrhea.',
      '**Avoid in infants/children**: **Ceftriaxone** in hyperbilirubinemic/calcium-receiving neonates (kernicterus & precipitates); **aspirin** in viral illness (Reye syndrome); **codeine/tramadol** <12 yr (respiratory depression); **fluoroquinolones** & **tetracyclines** <8 yr unless no alternative.',
      '**Neonatal fever red flag**: Rectal temp ≥38.0°C (100.4°F) in infants ≤28 days is an EMERGENCY — full sepsis workup + empiric IV **ampicillin + gentamicin** (or cefotaxime/ceftazidime if meningitis suspected).',
      '**Patent ductus arteriosus (PDA)**: Pharmacologic closure uses IV **indomethacin**, **ibuprofen**, or **acetaminophen**; keep PDA open in ductal-dependent lesions with IV **alprostadil (PGE₁)**.',
    ],
    tables: [
      {
        title: 'Common Pediatric Analgesic & Antipyretic Reference',
        columns: ['Drug', 'Standard Dose', 'Max Daily', 'Key Caution'],
        rows: [
          ['Acetaminophen', '10–15 mg/kg PO/PR q4–6h', '75 mg/kg/day (max 4 g)', 'Verify concentration (160 mg/5 mL); hepatotoxicity in overdose'],
          ['Ibuprofen (≥6 mo)', '5–10 mg/kg PO q6–8h', '40 mg/kg/day', 'AVOID in dehydration, AKI, varicella, or <6 mo'],
          ['Morphine (neonatal)', '0.05–0.1 mg/kg IV q4–6h', 'Titrate to pain score', 'Monitor RR/SpO₂; naloxone rescue 0.1 mg/kg'],
          ['Ampicillin + Gentamicin', 'Empiric early-onset sepsis', 'Adjust by gestational age', 'Add ceftazidime/cefotaxime if CSF pleocytosis'],
        ],
      },
    ],
  },
  {
    id: 'geriatric-beers',
    number: 'App 2',
    shortTitle: 'Geriatrics / Beers',
    title: 'Geriatric Assessment, Beers Criteria & MAI',
    summary:
      'Age-related physiologic changes, potentially inappropriate medications (PIMs), atypical presentations, and the 10-question Medication Appropriateness Index.',
    keyRules: [
      '**Aging PK shift**: Increased body fat (prolongs t½ of **lipophilic** drugs like diazepam), decreased lean mass/water, reduced hepatic Phase I clearance, and lower GFR even with "normal" SCr due to sarcopenia.',
      '**Core rule**: **"Start low, go slow, and deprescribe regularly."** Reassess indication whenever a new symptom appears (rule out prescribing cascade before adding another drug).',
      '**Atypical presentations**: Infections, MI, or toxicity often present as **delirium, falls, anorexia, or urinary incontinence** rather than classic fever or chest pain.',
      '**Anticholinergic burden**: AVOID first-gen antihistamines (diphenhydramine), **TCAs**, skeletal muscle relaxants, and strong bladder antimuscarinics — cause confusion, dry mouth, constipation, retention, and falls.',
      '**STOPP/START & MAI**: Apply the **10-question MAI** (indication, effectiveness, dosage, correct/practical directions, DDIs, drug-disease, duplication, duration, cost) at every transitions-of-care review.',
    ],
    tables: [
      {
        title: 'High-Yield Potentially Inappropriate Medications (Beers Overview)',
        columns: ['Drug / Class', 'Primary Risk in ≥65 yr', 'Preferred Action / Alternative'],
        rows: [
          ['First-gen antihistamines', 'Delirium, falls, urinary retention', 'Switch to cetirizine, loratadine, or intranasal steroid'],
          ['Benzodiazepines / Z-drugs', 'Cognitive decline, hip fracture, delirium', 'Taper gradually; CBT-I or low-dose melatonin for sleep'],
          ['Sulfonylureas (glyburide)', 'Prolonged severe hypoglycemia', 'Prefer DPP-4i, SGLT2i, or GLP-1 agonist as indicated'],
          ['Chronic NSAIDs', 'GI bleed, AKI, HF flare, HTN', 'Topical diclofenac, acetaminophen, or short course + PPI'],
          ['Sliding-scale insulin alone', 'Hypoglycemia without glycemic control', 'Use basal ± prandial or simplified oral regimen'],
          ['Digoxin >0.125 mg/day', 'Toxicity due to reduced renal clearance', 'Keep ≤0.125 mg/day and target 0.5–0.9 ng/mL in HF'],
        ],
      },
    ],
  },
  {
    id: 'critical-care',
    number: 'App 3',
    shortTitle: 'Critical Care',
    title: 'Critical Care: FAST HUGS BID & PADIS',
    summary:
      'Daily ICU rounding bundle, altered critical-illness pharmacokinetics, analgesia-first sedation, and delirium management.',
    keyRules: [
      '**Critically ill PK**: Capillary leak + aggressive fluid resuscitation **↑Vd** (hydrophilic drugs like β-lactams/aminoglycosides need full loading doses!). Augmented renal clearance (ARC) may under-dose renally cleared antibiotics.',
      '**PADIS principle**: Treat **Pain FIRST** (analgosedation with IV fentanyl/hydromorphone) before adding sedatives; target light sedation (**RASS 0 to −2**).',
      '**Avoid deep/benzodiazepine sedation**: **Propofol** or **dexmedetomidine** are PREFERRED over midazolam/lorazepam (which lengthen mechanical ventilation and trigger delirium).',
      '**Delirium prevention**: Screen qShift with **CAM-ICU**; prioritize early mobility, sleep-wake lighting, hearing/vision aids, and minimizing deliriogenic drugs before reserving low-dose antipsychotics for dangerous agitation.',
      '**Prophylaxis balance**: Give **stress ulcer prophylaxis** (PPI/H2RA) only with coagulopathy, mechanical ventilation >48 h, or prior GI bleed; give **VTE prophylaxis** (enoxaparin/UFH/mechanical) to nearly all ICU adults.',
    ],
    tables: [
      {
        title: 'FAST HUGS BID Daily ICU Pharmacist Checklist',
        columns: ['Letter', 'Domain', 'Bedside Verification'],
        rows: [
          ['F', 'Feeding', 'Early enteral nutrition within 24–48 h; adjust for tube holds'],
          ['A', 'Analgesia', 'CPOT/BPS pain score; IV opioid before sedative escalation'],
          ['S', 'Sedation', 'Daily awakening trial; target RASS 0 to −2; avoid benzos'],
          ['T', 'Thromboembolism', 'LMWH/UFH adjusted for CrCl & weight, or SCDs if bleeding'],
          ['H', 'Head of bed', 'Elevate 30–45° to reduce ventilator-associated pneumonia'],
          ['U', 'Ulcer prophylaxis', 'PPI/H2RA only when major risk factor present; stop on ICU exit'],
          ['G', 'Glucose control', 'Target 140–180 mg/dL via insulin infusion; prevent hypoglycemia'],
          ['S', 'Spontaneous breathing', 'Coordinate daily SBT with sedation interruption'],
          ['B', 'Bowel regimen', 'Standing stimulant + osmotic laxative on opioids'],
          ['I', 'Indwelling lines', 'Remove unnecessary central/urinary catheters daily'],
          ['D', 'De-escalation', 'Narrow/stop antimicrobials based on cultures & duration'],
        ],
      },
    ],
  },
  {
    id: 'drug-allergy',
    number: 'App 4',
    shortTitle: 'Allergy / Anaphylaxis',
    title: 'Drug Allergy, Anaphylaxis & Penicillin Testing',
    summary:
      'Gell & Coombs hypersensitivity types, step-by-step acute anaphylaxis treatment, β-lactam cross-reactivity, and desensitization vs graded challenge.',
    keyRules: [
      '**ANAPHYLAXIS emergency drug**: **IM Epinephrine 0.3–0.5 mg** (1 mg/mL; pediatric 0.01 mg/kg) into **mid-outer thigh (vastus lateralis)** immediately! Repeat q5–15 min as needed. Antihistamines & steroids are **ADJUNCTS ONLY** — never delay epinephrine.',
      '**Refractory anaphylaxis on β-blockers**: Give **IV glucagon 1–5 mg** over 5 min followed by infusion to bypass blocked β-receptors.',
      '**Biphasic reaction watch**: Observe high-risk patients **4–6 h** (longer if severe/hypotensive) after complete symptom resolution.',
      '**Penicillin skin testing (PST)**: Over 90% of labeled "penicillin-allergic" patients are not truly IgE-allergic; negative skin test + oral amoxicillin challenge safely de-labels allergy and improves antibiotic stewardship.',
      '**Desensitization vs Graded Challenge**: **Desensitization** induces temporary tolerance (lost once stopped >2 half-lives) for true IgE allergy when no alternative exists. **Graded challenge** verifies tolerance when true allergy probability is low. NEVER desensitize for **SJS/TEN, DRESS, or AGEP**.',
    ],
    tables: [
      {
        title: 'Gell & Coombs Hypersensitivity Classification',
        columns: ['Type', 'Mechanism / Timing', 'Clinical Example', 'Action'],
        rows: [
          ['Type I', 'IgE-mediated (min–1 h)', 'Anaphylaxis, urticaria, angioedema', 'IM Epinephrine; avoid or desensitize'],
          ['Type II', 'IgG/IgM cytotoxic (days)', 'Hemolytic anemia, HIT, thrombocytopenia', 'Stop culprit immediately; never rechallenge'],
          ['Type III', 'Immune complex (1–3 wk)', 'Serum sickness (cefaclor, TMP-SMX)', 'Stop drug; supportive NSAID/steroid'],
          ['Type IVa–d', 'T-cell delayed (48 h–wk)', 'Contact derm, SJS/TEN, DRESS, AGEP', 'STOP immediately; absolute contraindication to re-exposure'],
        ],
      },
    ],
  },
  {
    id: 'drug-hematologic',
    number: 'App 5',
    shortTitle: 'Heme Toxicity',
    title: 'Drug-Induced Hematologic Disorders',
    summary:
      'High-yield culprits, mechanisms, and urgent stop rules for aplastic anemia, agranulocytosis, hemolytic anemias, megaloblastic anemia, and thrombocytopenia.',
    keyRules: [
      '**Agranulocytosis (ANC <500/μL)**: Fever + sore throat demands immediate CBC & stop culprit (**clozapine**, methimazole/PTU, TMP-SMX, carbamazepine, ticlopidine, β-lactams). Treat febrile neutropenia emergently.',
      '**G6PD hemolytic anemia**: Oxidant drugs (**dapsone, primaquine, rasburicase, nitrofurantoin, sulfonamides, methylene blue**) precipitate intravascular hemolysis & Heinz bodies — screen G6PD before rasburicase/primaquine!',
      '**HIT (Type II)**: ≥50% platelet drop **5–10 days** after heparin (or <24 h if recent exposure); calculate **4Ts score**, STOP all heparin (including flushes!), and switch to **argatroban, bivalirudin, or fondaparinux**.',
      '**Megaloblastic anemia**: Folate/B₁₂ antagonism from **methotrexate, TMP-SMX, phenytoin, hydroxyurea, metformin (B₁₂), PPIs (B₁₂)**. Supplement **leucovorin** for high-dose MTX rescue.',
    ],
    tables: [
      {
        title: 'Quick Matrix: Drug-Induced Cytopenias',
        columns: ['Disorder', 'Key Culprit Drugs', 'Diagnostic Clue', 'Immediate Action'],
        rows: [
          ['Aplastic anemia', 'Chloramphenicol, carbamazepine, gold, NSAIDs, benzene', 'Pancytopenia + hypocellular marrow', 'Stop drug; hematology consult'],
          ['Agranulocytosis', 'Clozapine, methimazole, PTU, sulfasalazine, β-lactams', 'ANC <500/μL + fever/pharyngitis', 'Stop drug; broad-spectrum Abx'],
          ['Immune hemolytic', 'Penicillins, cephalosporins (ceftriaxone), methyldopa', 'Positive Coombs (DAT), ↑LDH, ↓haptoglobin', 'Stop drug; steroids if severe'],
          ['Thrombocytopenia', 'Heparin (HIT), quinine, vancomycin, linezolid, valproate', 'Platelets <100k or ≥50% drop', 'Stop drug; avoid platelet transfusion in HIT'],
        ],
      },
    ],
  },
  {
    id: 'drug-liver',
    number: 'App 6',
    shortTitle: 'Liver (DILI)',
    title: 'Drug-Induced Liver Disease (DILI)',
    summary:
      'Differentiating hepatocellular, cholestatic, and mixed injury using the R-value, Hy’s Law mortality warning, and antidote rules.',
    keyRules: [
      '**R-value formula**: `R = (ALT / ULN) ÷ (ALP / ULN)`. **R ≥5** = Hepatocellular; **R ≤2** = Cholestatic; **2 < R < 5** = Mixed injury.',
      '**Hy’s Law (FATAL warning)**: **ALT/AST >3× ULN + Total Bilirubin >2× ULN** (without cholestasis/obstruction) predicts **~10% mortality** — STOP culprit drug promptly!',
      '**Acetaminophen (intrinsic, dose-dependent)**: Toxic ≥7.5–10 g (or 150 mg/kg) acute; use Rumack-Matthew nomogram (at 4 h). **ANTIDOTE: N-acetylcysteine (NAC)** most effective within 8 h.',
      '**Idiosyncratic hepatotoxins**: **Isoniazid** (risk ↑ with age/alcohol), **amoxicillin-clavulanate** (cholestatic/mixed), **valproate** (avoid <2 yr), **rifampin, ketoconazole, fluconazole, nitrofurantoin, allopurinol, minocycline**.',
      '**Statins**: Mild transient ALT elevation <3× ULN is common and benign; stop only if **persistent >3× ULN** or symptomatic liver injury.',
    ],
    tables: [
      {
        title: 'Hepatotoxicity Patterns & Classic Culprits',
        columns: ['Pattern', 'Lab Signature', 'Representative Drugs'],
        rows: [
          ['Hepatocellular (R ≥5)', '↑↑ALT/AST > ↑ALP', 'Acetaminophen, INH, valproate, methotrexate, phenytoin, kava'],
          ['Cholestatic (R ≤2)', '↑↑ALP + ↑bilirubin', 'Amoxicillin-clavulanate, chlorpromazine, erythromycin, anabolic steroids'],
          ['Mixed (2 < R < 5)', 'Both ALT & ALP elevated', 'Sulfonamides, carbamazepine, phenobarbital, NSAIDs, azathioprine'],
          ['Microvesicular steatosis', 'Lactic acidosis + ↑NH₃', 'Valproate, nucleoside analogs (ddI/d4T), high-dose IV tetracycline'],
        ],
      },
    ],
  },
  {
    id: 'drug-pulmonary',
    number: 'App 7',
    shortTitle: 'Pulmonary Toxicity',
    title: 'Drug-Induced Pulmonary Disease',
    summary:
      'Airway, parenchymal, and pleural toxicities including aspirin-exacerbated respiratory disease, non-cardiogenic edema, and drug-induced fibrosis.',
    keyRules: [
      '**NSAID/Aspirin cross-reactivity**: COX-1 inhibition shunts arachidonic acid to leukotrienes — triggers severe **bronchospasm** in patients with asthma + nasal polyps (**AERD / Samter triad**). Selective **COX-2 (celecoxib)** is usually tolerated.',
      '**Non-selective β-blockers**: AVOID propranolol/nadolol/timolol (including ophthalmic drops!) in brittle asthma due to β₂-mediated bronchoconstriction.',
      '**Amiodarone pulmonary toxicity**: Presents 6–12 mo into therapy with dry cough, dyspnea, and bilateral infiltrates (incidence 2–10%, higher if ≥400 mg/d). Baseline + serial **PFTs/DLCO & CXR**; treat severe cases with drug stop + systemic corticosteroids.',
      '**Classic fibrogenic drugs**: **Bleomycin** (limit O₂ FiO₂ to avoid oxygen-augmented toxicity!), **nitrofurantoin** (acute eosinophilic vs chronic fibrosis), **methotrexate**, and **busulfan**.',
      '**ACEi cough**: Dry, persistent, bradykinin-mediated cough (5–20%); NOT dose-dependent — **switch to ARB**.',
    ],
    tables: [
      {
        title: 'Key Drug-Induced Lung Syndromes',
        columns: ['Syndrome', 'Top Culprits', 'Key Management Pearl'],
        rows: [
          ['Bronchospasm / Apnea', 'NSAIDs, non-selective β-blockers, opioids, adenosine', 'Avoid culprits; use cardioselective β₁ or COX-2; naloxone for apnea'],
          ['Pulmonary fibrosis', 'Bleomycin, amiodarone, nitrofurantoin, MTX, busulfan', 'Monitor DLCO/CXR; STOP drug; systemic steroids if severe'],
          ['Eosinophilic (Löffler)', 'Nitrofurantoin, sulfonamides, minocycline, daptomycin', 'Stop daptomycin (inactivated by surfactant — never use for pneumonia!)'],
          ['Pulmonary edema', 'Opioids, salicylates, hydrochlorothiazide, IL-2', 'Supportive oxygenation, diuretics only if fluid overloaded'],
        ],
      },
    ],
  },
  {
    id: 'drug-kidney',
    number: 'App 8',
    shortTitle: 'Kidney (DIKD)',
    title: 'Drug-Induced Kidney Disease & Prevention',
    summary:
      'Mechanisms of nephrotoxicity (hemodynamic, ATN, crystal, AIN), risk reduction for aminoglycosides/contrast/vancomycin, and sick-day rules.',
    keyRules: [
      '**Triple whammy (AVOID)**: **ACEi/ARB + Diuretic + NSAID** simultaneously causes afferent vasoconstriction + efferent dilation → sharp drop in GFR and acute kidney injury.',
      '**Sick-day rules**: Temporarily HOLD **ACEi/ARB, SGLT2i, diuretics, NSAIDs, and metformin** during severe vomiting, diarrhea, fever, or dehydration to prevent AKI and lactic/ketoacidosis.',
      '**Aminoglycoside ATN**: Risk minimized with **extended-interval (once-daily) dosing**, short course (<5–7 days), keeping troughs low (<1 mcg/mL), and avoiding concurrent vancomycin/amphotericin/loop diuretics.',
      '**Contrast-associated AKI**: **Isotonic IV 0.9% NaCl** pre- and post-procedure (1 mL/kg/h) is the GOLD STANDARD preventive intervention; minimize contrast volume and hold metformin 48 h if eGFR <30 or AKI develops.',
      '**Crystal nephropathy**: Prevent with **aggressive IV hydration + urine alkalinization** for high-dose **methotrexate** and **sulfonamides**; slow infusion + hydration for IV **acyclovir**.',
    ],
    tables: [
      {
        title: 'Renal Injury Mechanisms & Prototype Drugs',
        columns: ['Mechanism', 'Prototype Drugs', 'Preventive / Reversal Strategy'],
        rows: [
          ['Hemodynamic (↓GFR)', 'ACEi/ARB, NSAIDs, calcineurin inhibitors (tacrolimus)', 'Monitor SCr/K⁺ in 1–2 wk; accept ≤30% SCr rise with ACEi/ARB'],
          ['Acute Tubular Necrosis (ATN)', 'Aminoglycosides, amphotericin B, cisplatin, contrast', 'Hydration, lipid amphotericin, extended-interval dosing'],
          ['Acute Interstitial Nephritis (AIN)', 'β-lactams, PPIs, NSAIDs, rifampin, TMP-SMX, ICIs', 'Fever/rash/eosinophiluria; STOP drug ± short steroid taper'],
          ['Crystal Nephropathy', 'IV acyclovir, MTX, indinavir, sulfadiazine', 'Hydration, alkalinize urine (MTX), slow IV infusion'],
          ['Vancomycin nephrotoxicity', 'Vancomycin (+ piperacillin-tazobactam!)', 'Use AUC/MIC 400–600 monitoring rather than high troughs'],
        ],
      },
    ],
  },
  {
    id: 'drug-ophthalmic',
    number: 'App 9',
    shortTitle: 'Ophthalmic',
    title: 'Drug-Induced Ophthalmic Disorders',
    summary:
      'Screening rules and ocular toxicities across systemic corticosteroids, ethambutol, hydroxychloroquine, tamsulosin, and amiodarone.',
    keyRules: [
      '**Hydroxychloroquine retinopathy**: Bull’s-eye maculopathy (irreversible!). Cap dose at **≤5 mg/kg actual body weight/day**; baseline fundus exam + annual screening starting at **5 years** (sooner if renal disease/tamoxifen).',
      '**Ethambutol optic neuropathy**: Dose-dependent **red-green color loss** & decreased visual acuity (esp. >15 mg/kg/day or renal impairment). Perform baseline + monthly **Ishihara color vision** & Snellen acuity tests.',
      '**Systemic/topical corticosteroids**: Cause **posterior subcapsular cataracts** and **elevated IOP / open-angle glaucoma** — monitor IOP in prolonged therapy.',
      '**Intraoperative Floppy Iris Syndrome (IFIS)**: Strongly linked to **tamsulosin** (α₁A-blocker); always alert the ophthalmologist before cataract surgery even if stopped months prior!',
      '**Amiodarone / Vigabatrin**: Amiodarone → benign corneal microdeposits (rarely optic neuropathy); **vigabatrin** → permanent bilateral visual-field constriction (boxed warning).',
    ],
    tables: [
      {
        title: 'Quick Screening Guide for Oculotoxic Drugs',
        columns: ['Ocular Effect', 'Classic Culprits', 'Screening / Action'],
        rows: [
          ['Retinopathy', 'Hydroxychloroquine, chloroquine, thioridazine, tamoxifen', 'OCT + visual field at baseline & yr 5+ (HCQ)'],
          ['Optic neuropathy', 'Ethambutol, amiodarone, linezolid (>28 d), sildenafil', 'Monthly acuity + red-green color check (ethambutol)'],
          ['Glaucoma / ↑IOP', 'Steroids, anticholinergics (angle closure), topiramate', 'AVOID anticholinergics in narrow-angle glaucoma'],
          ['Cataracts / Dry eye', 'Corticosteroids; antihistamines, TCAs, isotretinoin', 'Lowest effective steroid dose; preservative-free tears'],
          ['IFIS (cataract risk)', 'Tamsulosin, silodosin, alfuzosin (α₁-blockers)', 'Disclose prior use before eye surgery'],
        ],
      },
    ],
  },
  {
    id: 'drug-nutrient',
    number: 'Bonus · Ch 59',
    shortTitle: 'Drug–Nutrient / Tubes',
    title: 'Drug–Nutrient & Feeding-Tube Interactions',
    summary:
      'Essential food-drug timing, grapefruit/tyramine/vitamin K precautions, and enteral feeding-tube hold rules from Nutrition Support.',
    keyRules: [
      '**Feeding-tube HOLD 1–2 h before & after**: **Phenytoin suspension** (binds enteral protein → up to 70% drop in absorption!), **fluoroquinolones** (divalent cations), **levothyroxine**, and **warfarin** (vitamin K in formula).',
      '**Do NOT crush / open**: Extended-release (ER/XL/SR/CR), enteric-coated (EC), sublingual, hazardous/chemo, and **dabigatran** capsules (75% ↑ bioavailability & bleeding risk if opened!).',
      '**Empty stomach rule**: Take **bisphosphonates** (water only, upright 30–60 min), **levothyroxine** (30–60 min pre-breakfast, separate Ca²⁺/Fe²⁺ by **4 h**), and **sucralfate** (1 h before meals).',
      '**Grapefruit juice (CYP3A4 inhibitor)**: AVOID with **simvastatin, lovastatin, atorvastatin (excess), felodipine/nifedipine, cyclosporine/tacrolimus, carbamazepine, amiodarone, midazolam**.',
    ],
    tables: [
      {
        title: 'High-Yield Drug–Nutrient Interaction Reference',
        columns: ['Drug', 'Food / Nutrient', 'Mechanism & Clinical Advice'],
        rows: [
          ['Warfarin', 'Leafy greens (Vit K)', 'Antagonizes clotting factor synthesis; keep Vitamin K intake CONSISTENT'],
          ['MAOIs (phenelzine)', 'Aged cheese, wine, cured meats', 'Tyramine → hypertensive crisis; strictly AVOID aged/fermented foods'],
          ['Tetracyclines / FQs', 'Dairy, Ca²⁺, Fe²⁺, Mg²⁺, Zn²⁺', 'Chelation cuts absorption >50%; separate by 2 h before or 4–6 h after'],
          ['Levodopa / carbidopa', 'High-protein meals', 'Large neutral amino acids compete at BBB; dose 30–60 min before meals'],
          ['ACEi / ARB / Spironolactone', 'Salt substitutes (KCl)', 'Additive risk of dangerous HYPERKALEMIA; avoid K⁺-based substitutes'],
          ['Isoniazid', 'Vitamin B₆ (pyridoxine)', 'INH depletes B₆ → neuropathy; supplement 25–50 mg/day'],
        ],
      },
    ],
  },
  {
    id: 'pregnancy-safety',
    number: 'App 10',
    shortTitle: 'Pregnancy Safety',
    title: 'Prescribing in Pregnancy — Safe vs Avoid Guide',
    summary:
      'Core obstetric prescribing principles and class-by-class comparison of preferred safer choices versus agents to avoid or strictly restrict during pregnancy.',
    keyRules: [
      '**First rule**: Prefer **non-drug therapy** whenever effective; treat only when maternal benefit clearly outweighs potential fetal risk.',
      '**Timing & dose**: Avoid non-essential medicines during the **first 10 weeks** (peak organogenesis); always prescribe the **lowest effective dose** for the **shortest duration**.',
      '**Established track record**: Favor older drugs with extensive human pregnancy safety data over newly launched agents whose fetal profile is still unproven.',
      '**Physiologic PK shifts**: Pregnancy causes **↑GFR (+50%)**, **↑plasma volume**, ↓albumin, and altered hepatic enzyme activity — drugs like **lamotrigine, lithium, and levothyroxine** frequently require upward dose adjustment.',
      '**Counsel before stopping chronic therapy**: Uncontrolled maternal **epilepsy, asthma, diabetes, hypertension, or severe infection** often harms the fetus more than carefully chosen drug therapy.',
      '**Absolute "NO" classes**: **ACEi/ARB**, **warfarin** (esp. wk 6–12 & near term), **isotretinoin**, **thalidomide**, **methotrexate**, **valproate**, **statins**, **radioiodine (¹³¹I)**, **fluoroquinolones**, **tetracyclines**, and **streptomycin**.',
    ],
    tables: [
      {
        title: 'Class-by-Class Pregnancy Prescribing Quick Table',
        columns: ['Indication / Class', 'Preferred / Safer Options', 'Avoid / Contraindicated'],
        rows: [
          ['Nausea / Emesis', 'Doxylamine + pyridoxine, promethazine, meclizine; metoclopramide / ondansetron if refractory', 'Domperidone, prochlorperazine in 1st trimester unless essential'],
          ['GERD / Peptic Ulcer', 'Antacids (Ca²⁺/Al³⁺), sucralfate, famotidine, omeprazole / pantoprazole', 'Misoprostol (CONTRAINDICATED — uterotonic/abortifacient)'],
          ['Analgesics / Fever', 'Paracetamol (FIRST-LINE across all trimesters)', 'NSAIDs & COX-2i (esp. ≥20 wk oligohydramnios & ≥30 wk ductus closure); high-dose aspirin; chronic opioids'],
          ['Antibacterials', 'Penicillins, cephalosporins, erythromycin, azithromycin, nitrofurantoin (avoid at term)', 'Fluoroquinolones, tetracyclines, chloramphenicol, aminoglycosides (ototoxicity), TMP-SMX (1st tri & near term)'],
          ['Tuberculosis (TB)', 'Isoniazid (+ pyridoxine), rifampin, ethambutol, pyrazinamide', 'Streptomycin (CONTRAINDICATED — fetal CN VIII deafness)'],
          ['Malaria', 'Chloroquine (sensitive), mefloquine, quinine (1st tri), ACT (2nd–3rd tri)', 'Primaquine (CONTRAINDICATED — fetal G6PD hemolysis)'],
          ['Hypertension', 'Methyldopa, labetalol, extended-release nifedipine, IV hydralazine (acute)', 'ACEi, ARBs, direct renin inhibitors, nitroprusside, routine thiazides'],
          ['Diabetes Mellitus', 'Human insulin (PREFERRED across pregnancy); metformin (selected cases)', 'Sulfonylureas (neonatal hypoglycemia), pioglitazone, acarbose, SGLT2i'],
          ['Thyroid Disease', 'Levothyroxine (safe — ↑dose ~30%); PTU preferred in 1st tri, carbimazole/MMI 2nd–3rd tri', 'Radioiodine ¹³¹I (CONTRAINDICATED — destroys fetal thyroid)'],
          ['Anticoagulation', 'UFH and LMWH (do NOT cross placenta — PREFERRED)', 'Warfarin (embryopathy & fetal hemorrhage — avoid in 1st tri & near term)'],
          ['Asthma', 'Inhaled SABA (salbutamol), ICS (budesonide), ipratropium, cromolyn', 'Avoid poorly controlled asthma; avoid chronic high-dose oral steroids if preventable'],
          ['Antiepileptics', 'Lamotrigine or levetiracetam + high-dose folic acid 4–5 mg/day', 'Valproate (highest neural tube defect & neurocognitive risk); minimize polytherapy'],
        ],
      },
    ],
  },
  {
    id: 'breastfeeding-safety',
    number: 'App 11',
    shortTitle: 'Breastfeeding',
    title: 'Drugs in Breastfeeding & Lactation Safety',
    summary:
      'Practical rules for minimizing infant milk exposure plus quick grouping of safe, monitor-closely, and contraindicated maternal medicines.',
    keyRules: [
      '**Milk transfer rule**: Most drugs enter breast milk at **<1–2% of the maternal weight-adjusted dose**; **low-molecular-weight, weak bases, lipophilic, and poorly protein-bound** drugs transfer more readily.',
      '**Timing trick**: Take short-acting medicines **immediately AFTER breastfeeding** (or before the infant’s longest sleep window) so peak maternal plasma levels do not coincide with feeds.',
      '**High-risk infants**: Extra vigilance in **preterm infants, neonates <1 mo, and infants with G6PD deficiency, jaundice, or renal/hepatic immaturity**.',
      '**Single-dose metronidazole / tinidazole**: For single high-dose **metronidazole** (2 g), consider pumping and discarding milk for **12–24 h**; for **tinidazole**, suspend nursing for **3 days**.',
      '**Always verify before advising weaning**: True breastfeeding contraindications are rare — most routine infections, hypertension, asthma, diabetes, and depression therapies are compatible with nursing.',
    ],
    tables: [
      {
        title: 'Maternal Medication Safety During Lactation',
        columns: ['Safety Tier', 'Representative Drugs', 'Clinical Action / Monitoring'],
        rows: [
          ['Safe (Ordinary Doses)', 'Paracetamol, ibuprofen, penicillins, cephalosporins, erythromycin, insulin, heparin, warfarin, digoxin, methyldopa, levothyroxine, inhaled salbutamol/budesonide, iron, folate, albendazole, permethrin', 'Continue nursing normally; watch infant for rare rash, diarrhea, or drowsiness'],
          ['Caution / Monitor Infant', 'ACEi (captopril/enalapril preferred in term), β-blockers (labetalol/propranolol preferred), carbimazole, short-acting BZDs, phenytoin, carbamazepine, isoniazid (+B₆), rifampin, sulfonamides/TMP-SMX', 'Use lowest effective dose; monitor infant weight gain, sedation, jaundice, or thyroid/CBC if prolonged; AVOID sulfonamides in G6PD/icteric neonates'],
          ['Avoid / Suspend Nursing', 'Anticancer cytotoxics, radioiodine (¹³¹I), lithium, chloramphenicol, tetracyclines (prolonged), fluoroquinolones (avoid if safer option), ergotamine, amphetamines, methotrexate, azathioprine, cyclosporine, indomethacin, vigabatrin', 'Choose compatible alternative or pump-and-discard temporarily (e.g., 12–24 h metronidazole, 3 d tinidazole) until drug clears'],
        ],
      },
    ],
  },
  {
    id: 'human-teratogens',
    number: 'Bonus · Ch 6',
    shortTitle: 'Teratogens',
    title: 'Developmental Windows & Classic Human Teratogens',
    summary:
      'High-yield embryology timing rules and exam-favorite structural defects linked to known human teratogenic drugs.',
    keyRules: [
      '**Days 0–17 (All-or-None Period)**: Fertilization & implantation — severe chemical insult typically causes **embryonic loss** rather than isolated organ malformation.',
      '**Days 18–55 (Organogenesis — CRITICAL Window)**: Heart, neural tube, limbs, face, eyes, and palate form rapidly — **highest vulnerability** to major structural teratogenesis.',
      '**Day 56+ (Fetal Growth & Maturation)**: Organs mainly grow and mature; drug injury causes **growth restriction, functional CNS/renal defects, tooth staining, or premature ductus closure** rather than gross limb defects.',
      '**Preconception folate protection**: Supplement **folic acid 0.4–0.8 mg/day** (or **4–5 mg/day** in prior NTD or antiepileptic use) at least 1 month before conception through week 12.',
    ],
    tables: [
      {
        title: 'Classic Proven Human Teratogens & Characteristic Defects',
        columns: ['Drug / Exposure', 'Primary Defect / Syndrome', 'Key Window / Prevention Note'],
        rows: [
          ['Thalidomide', 'Phocomelia (seal-limb defects), amelia, ear/cardiac anomalies', 'Days 20–36; strict pregnancy prevention program'],
          ['Isotretinoin (Vit A analog)', 'Craniofacial, cardiac & CNS defects (~25% exposed risk!)', 'Dual contraception; stop ≥1 month before conception'],
          ['Methotrexate', 'Cleft palate, hydrocephalus, cranial dysostosis, fetal loss', 'Stop 1–3 months pre-conception (both partners advised)'],
          ['Valproate / Carbamazepine', 'Neural tube defects (spina bifida), craniofacial, ↓IQ (valproate)', 'AVOID valproate in reproductive-age females; folate 4–5 mg/day'],
          ['Phenytoin', 'Fetal hydantoin syndrome (cleft lip/palate, hypoplastic nails, microcephaly)', 'Switch preconception when safe; give vit K at term'],
          ['Warfarin', 'Nasal hypoplasia, stippled epiphyses, CNS/eye defects; fetal bleeding', 'Switch to LMWH/UFH before week 6 and before delivery'],
          ['ACEi / ARB', 'Oligohydramnios, renal dysplasia/anuria, lung hypoplasia, skull defects', 'STOP immediately on positive pregnancy test; switch to labetalol/methyldopa'],
          ['Lithium', 'Ebstein anomaly (tricuspid valve malformation)', 'Fetal echocardiogram at 18–20 wk if continuation is required'],
          ['Tetracyclines', 'Discolored enamel, retarded fetal bone/tooth growth', 'Avoid after week 15 and in children <8 yr'],
          ['NSAIDs / Indomethacin', 'Premature ductus arteriosus closure → persistent pulmonary HTN; ↓amniotic fluid', 'AVOID ≥20 wk (monitor fluid) and strictly ≥30 wk'],
          ['Alcohol (heavy)', 'Fetal Alcohol Syndrome (growth restriction, smooth philtrum, microcephaly, ID)', 'NO safe threshold — complete abstinence advised'],
          ['Antithyroids (MMI / PTU)', 'Fetal goiter; aplasia cutis (MMI); rare maternal hepatotoxicity (PTU)', 'Use lowest dose maintaining maternal FT4 at upper normal'],
          ['Diethylstilbestrol (DES)', 'Clear-cell vaginal adenocarcinoma & uterine anomalies in daughters', 'Historical classic; transplacental carcinogenesis'],
        ],
      },
    ],
  },
];
