export interface ChapterSupplement {
  differentialDiagnosis: string[];
  specialPopulations: {
    pregnancy: string;
    elderly: string;
    pediatrics: string;
  };
  mnemonics: string[];
  guidelineUpdates: string[];
}

const SPECIFIC_SUPPLEMENTS: Record<string, ChapterSupplement> = {
  hypertension: {
    differentialDiagnosis: [
      'White-coat hypertension (confirm with ambulatory/home BP monitoring before lifelong drugs!)',
      'Secondary HTN: renal artery stenosis, primary aldosteronism, obstructive sleep apnea, pheochromocytoma, Cushing syndrome',
      'Drug-induced elevation: NSAIDs, oral contraceptives, steroids, SNRIs, pseudoephedrine, cyclosporine',
    ],
    specialPopulations: {
      pregnancy: 'PREFERRED: Labetalol, extended-release nifedipine, methyldopa. STRICTLY CONTRAINDICATED: ACEi, ARBs, direct renin inhibitors, MRAs!',
      elderly: 'Start low, monitor orthostatic BP and fall risk carefully; target SBP <130 mmHg if tolerated in community-dwelling older adults.',
      pediatrics: 'Diagnose using age/sex/height percentiles; evaluate for secondary renal/cardiac causes first before starting pharmacotherapy.',
    },
    mnemonics: [
      '"ABCD" First-Line Classes: ACEi/ARB · Beta-blocker (compelling indication only) · CCB · Diuretic (thiazide-like).',
      '"C-A-P-T-O-P-R-I-L" ACEi ADRs: Cough · Angioedema · Potassium↑ · Teratogenic · Orthostasis · Proteinuria↓ · Renal failure (bilateral RAS) · Itching · Leukopenia.',
    ],
    guidelineUpdates: [
      'Target BP <130/80 mmHg for most adults with Stage 1 (ASCVD ≥10%) or Stage 2 HTN (ACC/AHA).',
      'Chlorthalidone or indapamide preferred over HCTZ due to longer half-life and stronger cardiovascular outcome data.',
    ],
  },
  'heart-failure': {
    differentialDiagnosis: [
      'COPD / asthma exacerbation (wheezing, smoking history, normal BNP)',
      'Acute pulmonary embolism (sudden pleuritic pain, hypoxia, normal lung fields)',
      'Nephrotic syndrome, cirrhosis, or bilateral venous insufficiency (edema without pulmonary congestion)',
    ],
    specialPopulations: {
      pregnancy: 'Peripartum cardiomyopathy: use hydralazine + nitrates, beta-1 blocker (metoprolol), loop diuretics. AVOID ACEi/ARB/ARNI/MRA/SGLT2i!',
      elderly: 'Higher orthostasis, AKI & hyperkalemia sensitivity — titrate GDMT gently while prioritizing mortality-reducing 4 pillars.',
      pediatrics: 'Most commonly secondary to congenital heart disease or myocarditis; weight-based diuretic/ACEi dosing with specialist oversight.',
    },
    mnemonics: [
      '"4 PILLARS of HFrEF": ARNI (or ACEi/ARB) · Evidence-based Beta-blocker (Carvedilol/Metoprolol Succinate/Bisoprolol) · MRA · SGLT2i.',
      '"FAILURE" Triggers of ADHF: Forgotten meds · Arrhythmia · Ischemia · Lifestyle (salt) · Upregulated thyroid/infection · Renal/NSAIDs · Embolism.',
    ],
    guidelineUpdates: [
      'SGLT2 inhibitors (empagliflozin, dapagliflozin) now hold Class 1 recommendation in HFrEF AND Class 2a in HFmrEF/HFpEF regardless of diabetes.',
      'Initiate all 4 GDMT pillars early at low doses rather than delaying months to max out one drug first.',
    ],
  },
  'type-2-diabetes': {
    differentialDiagnosis: [
      'Type 1 Diabetes / LADA (check GAD65/IA-2 autoantibodies & C-peptide in lean/rapid-onset adults)',
      'Secondary diabetes: chronic pancreatitis, corticosteroid-induced, Cushing syndrome, hemochromatosis',
      'MODY (monogenic diabetes in young lean patients with strong autosomal-dominant family history)',
    ],
    specialPopulations: {
      pregnancy: 'PREFERRED: Insulin (gold standard!). Discontinue SGLT2i & GLP-1 RAs immediately prior to conception/during pregnancy.',
      elderly: 'Relax HbA1c target (<7.5–8.0% if frail) to prevent dangerous hypoglycemia, falls, and cognitive events; avoid glyburide (long t1/2!).',
      pediatrics: 'Lifestyle + metformin first-line if HbA1c <8.5% without ketosis; add insulin if ketosis/severe hyperglycemia; GLP-1 RAs approved ≥10 y.',
    },
    mnemonics: [
      '"3 Ps" Classic Symptoms: Polyuria · Polydipsia · Polyphagia (+ weight loss if catabolic).',
      'Cardiorenal Organ Protection: ASCVD → GLP-1 RA / SGLT2i · HF → SGLT2i · CKD → SGLT2i (eGFR ≥20) + Finerenone.',
    ],
    guidelineUpdates: [
      'ADA now prioritizes cardiorenal risk protection (SGLT2i / GLP-1 RA) INDEPENDENT of baseline HbA1c or metformin background.',
      'Hold SGLT2 inhibitors 3–4 days before scheduled major surgery to prevent euglycemic DKA!',
    ],
  },
  'diabetic-ketoacidosis': {
    differentialDiagnosis: [
      'Hyperosmolar Hyperglycemic State (HHS: BG >600 mg/dL, minimal ketones, normal pH >7.30, serum osmolality >320)',
      'Alcoholic ketoacidosis (normal/low BG, heavy alcohol history, high beta-hydroxybutyrate)',
      'Starvation ketosis or toxic alcohol ingestion (methanol/ethylene glycol high-anion-gap acidosis)',
    ],
    specialPopulations: {
      pregnancy: 'Pregnant patients develop euglycemic DKA much faster at LOWER glucose (<200–250 mg/dL!) — fetal monitoring is mandatory.',
      elderly: 'Assess cardiac reserve carefully during aggressive IV fluid boluses to avoid pulmonary edema.',
      pediatrics: 'HIGHER cerebral edema risk! Avoid excessive rapid fluid boluses & avoid IV insulin bolus in children; monitor neuro status hourly!',
    },
    mnemonics: [
      '"F-I-K-A-B" Order of DKA Care: Fluids (0.9% NaCl) → Check Potassium (K+!) → Insulin drip → Dextrose (when BG ≤200–250) → Anion gap closure.',
      'DKA Resolution Criteria: BG <200 mg/dL + ≥2 of: HCO3− ≥15 · pH >7.3 · Anion Gap ≤12.',
    ],
    guidelineUpdates: [
      'Balanced crystalloids (Lactated Ringer) increasingly favored over large-volume 0.9% NaCl to prevent hyperchloremic acidosis.',
      'ALWAYS overlap SC basal insulin 2 hours BEFORE stopping IV regular insulin drip after anion gap closes!',
    ],
  },
  sepsis: {
    differentialDiagnosis: [
      'Non-infectious distributive shock: anaphylaxis, adrenal crisis, neurogenic shock',
      'Cardiogenic, hypovolemic, or obstructive shock (PE, tamponade, tension pneumothorax)',
      'Severe pancreatitis, burns, or drug-induced cytokine release / serotonin syndrome / NMS',
    ],
    specialPopulations: {
      pregnancy: 'Physiologic baseline BP is lower & HR higher; use pregnancy-adjusted SOFA; favor beta-lactams (avoid fluoroquinolones/tetracyclines).',
      elderly: 'May present WITHOUT fever (hypothermia or acute delirium only!) — keep low threshold for blood cultures & lactate.',
      pediatrics: 'Hypotension is a LATE ominous sign in children; use weight-based fluid boluses (10–20 mL/kg) and early IV antibiotics.',
    },
    mnemonics: [
      '"Hour-1 Bundle": Measure Lactate · Draw Blood Cultures (2 sets) · Broad-Spectrum IV Abx · 30 mL/kg Crystalloid · Vasopressors (Norepinephrine!) for MAP ≥65.',
      'Vasopressor Ladder: 1st = Norepinephrine → 2nd = Vasopressin (0.03 U/min fixed) → 3rd = Epinephrine.',
    ],
    guidelineUpdates: [
      'Surviving Sepsis Campaign recommends Balanced Crystalloids (LR / Plasma-Lyte) OVER 0.9% NaCl for resuscitation.',
      'qSOFA is NO longer recommended as a standalone sepsis screening tool; use NEWS2, SIRS, or clinical judgment + lactate.',
    ],
  },
  tuberculosis: {
    differentialDiagnosis: [
      'Community-acquired / fungal pneumonia (histoplasmosis, coccidioidomycosis) or lung abscess',
      'Lung malignancy (weight loss, hemoptysis, apical cavitation, night sweats)',
      'Non-tuberculous mycobacterial (NTM / MAC) pulmonary disease or sarcoidosis',
    ],
    specialPopulations: {
      pregnancy: 'SAFE FIRST-LINE: Rifampin + Isoniazid + Ethambutol (9 mo). AVOID pyrazinamide (US routine) & streptomycin (fetal ototoxicity!). ALWAYS give Vitamin B6!',
      elderly: 'Higher INH/PZA hepatotoxicity risk — monitor baseline and monthly LFTs closely + check extensive CYP450 interactions w/ rifampin.',
      pediatrics: 'Use weight-based dosing; ethambutol color vision is hard to monitor in young children (<5 y) — verify specialist guidance.',
    },
    mnemonics: [
      '"R-I-P-E" Side Effects: Rifampin (Red-orange fluids, CYP inducer) · Isoniazid (INH = Injures Neurons/liver → B6!) · Pyrazinamide (PZA = uric acid/Gout) · Ethambutol (Eyes = optic neuritis!).',
    ],
    guidelineUpdates: [
      'Latent TB preferred short regimens: 3HP (weekly INH + rifapentine × 12 wk), 4R (rifampin × 4 mo), or 3HR over outdated 9-month INH.',
      '4-month rifapentine-moxifloxacin regimen is an approved shorter option for select drug-susceptible pulmonary TB.',
    ],
  },
  'acute-kidney-injury': {
    differentialDiagnosis: [
      'Chronic kidney disease (CKD: small shrunken kidneys on ultrasound, chronic anemia/hyperphosphatemia)',
      'Post-renal obstruction (BPH, stones, pelvic mass — ALWAYS rule out with bladder scan/ultrasound!)',
      'Glomerulonephritis / AIN (RBC casts, eosinophiluria, rash, fever post-beta-lactam/PPI/NSAID)',
    ],
    specialPopulations: {
      pregnancy: 'Evaluate preeclampsia/HELLP, acute fatty liver of pregnancy, or hyperemesis hypovolemia; avoid ACEi/ARB/NSAIDs.',
      elderly: 'Lower baseline muscle mass masks true GFR drop — even "normal" SCr 1.2 mg/dL can represent severe AKI in frail older adults!',
      pediatrics: 'Use pediatric Schwartz equation for eGFR; avoid nephrotoxic combos (vancomycin + pip-tazo, aminoglycosides, NSAIDs).',
    },
    mnemonics: [
      '"AEIOU" Emergent Dialysis Criteria: Acidosis (pH <7.1) · Electrolytes (refractory K+) · Intoxications (methanol/lithium) · Overload (pulmonary edema) · Uremia (pericarditis/encephalopathy).',
      'Triple Whammy AKI: ACEi/ARB + Diuretic + NSAID!',
    ],
    guidelineUpdates: [
      'Use cefepime or meropenem instead of piperacillin-tazobactam when paired with vancomycin to lower synergistic nephrotoxicity.',
      'Dynamic vancomycin AUC/MIC (400–600) monitoring is now standard over legacy trough-only dosing.',
    ],
  },
};

const CATEGORY_DEFAULT_SUPPLEMENTS: Record<string, ChapterSupplement> = {
  'Cardiovascular Disorders': {
    differentialDiagnosis: [
      'Exclude acute life-threatening mimics: ACS, aortic dissection, pulmonary embolism, tamponade, arrhythmia',
      'Assess non-cardiac contributors: thyroid disease, anemia, renal dysfunction, sleep apnea, drug triggers',
    ],
    specialPopulations: {
      pregnancy: 'AVOID ACEi, ARBs, ARNIs, MRAs, warfarin (1st trim.) & statins; prefer labetalol, nifedipine, LMWH when anticoagulation is needed.',
      elderly: 'Assess orthostasis, fall risk, polypharmacy & renal function (Cockcroft-Gault CrCl) before escalating doses.',
      pediatrics: 'Congenital/inherited etiologies predominate; consult pediatric cardiology for weight-based dosing.',
    },
    mnemonics: [
      '"MONA-B-A-S-H" Acute Cardiac Checklist: Morphine (refractory pain only) · Oxygen (only if SpO2 <90%) · Nitrates · Aspirin · Beta-blocker · Anticoagulant · Statin · Heparin/P2Y12.',
    ],
    guidelineUpdates: [
      'High-intensity statin + early GDMT optimization remain cornerstones of modern ACC/AHA & ESC cardiovascular guidelines.',
    ],
  },
  'Endocrine Disorders': {
    differentialDiagnosis: [
      'Rule out drug-induced endocrine disruption (corticosteroids, amiodarone, lithium, immune checkpoint inhibitors)',
      'Evaluate concurrent pituitary/autoimmune polyglandular syndromes when primary gland failure occurs',
    ],
    specialPopulations: {
      pregnancy: 'Monitor hormone targets more frequently (TSH q4 wk; insulin tightly titrated); avoid SGLT2i, GLP-1 RAs & RAI ablation.',
      elderly: 'Start thyroid/hormone replacement LOW and titrate slowly to prevent angina, arrhythmia, and osteoporotic fractures.',
      pediatrics: 'Protect linear growth & neurodevelopment; use weight-based endocrine dosing and family caregiver education.',
    },
    mnemonics: [
      'Steroid Equivalence: Hydrocortisone 20 = Prednisone 5 = Methylprednisolone 4 = Dexamethasone 0.75 mg.',
    ],
    guidelineUpdates: [
      'Sick-day hormone counseling & avoiding abrupt steroid withdrawal prevent fatal acute endocrine crises.',
    ],
  },
  'Renal Disorders': {
    differentialDiagnosis: [
      'Always separate Prerenal vs Intrinsic (ATN/AIN/GN) vs Postrenal obstruction using UA, FENa & renal ultrasound',
      'Distinguish acute SCr rise (AKI) from chronic parenchymal loss (CKD — small kidneys, anemia, CKD-MBD)',
    ],
    specialPopulations: {
      pregnancy: 'Avoid ACEi/ARBs/NSAIDs; screen proteinuria & BP closely for preeclampsia and gestational kidney injury.',
      elderly: 'Low muscle mass conceals reduced eGFR — recalculate CrCl with every acute illness & audit all renally cleared drugs daily.',
      pediatrics: 'Minimal change disease leads pediatric nephrotic syndrome; calculate eGFR with bedside Schwartz formula.',
    },
    mnemonics: [
      'Nephrotoxin Audit ("VANCOMYCIN + NSAIDs + AMINOGLYCOSIDES + CONTRAST"): Stop/adjust on EVERY renal ward round.',
    ],
    guidelineUpdates: [
      'KDIGO recommends SGLT2i + maximally tolerated ACEi/ARB (+ finerenone in diabetic CKD) for slowing progression.',
    ],
  },
  'Infectious Diseases': {
    differentialDiagnosis: [
      'Differentiate bacterial vs viral, fungal, mycobacterial & non-infectious fever mimics (drug fever, DVT/PE, malignancy, autoimmune)',
      'Always obtain appropriate cultures BEFORE first antibiotic dose (without delaying emergent shock/meningitis therapy!)',
    ],
    specialPopulations: {
      pregnancy: 'SAFE backbone: Penicillins, cephalosporins, fosfomycin, azithromycin. AVOID fluoroquinolones, tetracyclines & TMP-SMX near term/1st trim.',
      elderly: 'Atypical presentation (delirium/falls without fever); always verify CrCl & watch C. diff / QT prolongation risk.',
      pediatrics: 'Strict mg/kg weight-based dosing; avoid tetracyclines <8 y (teeth staining) & routine fluoroquinolones (cartilage).',
    },
    mnemonics: [
      'Antimicrobial Stewardship "4 Moments": Does patient have infection? → Cultures sent? → Narrowest effective drug? → Shortest evidence-based duration?',
    ],
    guidelineUpdates: [
      'Shorter targeted antibiotic durations (5 days CAP/cellulitis, 7 days uncomplicated bacteremia) match longer courses with fewer ADRs.',
    ],
  },
  'Gastrointestinal Disorders': {
    differentialDiagnosis: [
      'Screen ALARM features (dysphagia, GI bleed, unintentional weight loss, iron-deficiency anemia, age ≥60) for malignancy',
      'Always exclude infectious colitis (C. difficile, CMV) and drug-induced GI injury (NSAIDs, steroids, bisphosphonates)',
    ],
    specialPopulations: {
      pregnancy: 'Favor lifestyle, antacids, sucralfate; omeprazole/famotidine when needed; avoid misoprostol (ABORTIFACIENT!) & tetracyclines.',
      elderly: 'Avoid chronic unnecessary PPIs & anticholinergics (Beers Criteria: delirium, falls, C. diff, fractures, hypomagnesemia).',
      pediatrics: 'Prioritize oral rehydration, weight-based PPI/biologic dosing & avoid aspirin (Reye syndrome!).',
    },
    mnemonics: [
      'Acute GI Rule: Duodenal ulcer = pain BETTER w/ food · Gastric ulcer = pain WORSE w/ food.',
    ],
    guidelineUpdates: [
      '14-day Bismuth Quadruple Therapy replaces clarithromycin triple therapy as preferred first-line H. pylori eradication.',
    ],
  },
  'Neurological Disorders': {
    differentialDiagnosis: [
      'Rule out acute metabolic mimics immediately: hypoglycemia, hyponatremia, hypoxia, hepatic encephalopathy, drug toxicity',
      'Separate structural/vascular lesions (stroke, tumor) from degenerative, infectious, or autoimmune causes',
    ],
    specialPopulations: {
      pregnancy: 'AVOID valproate & topiramate (teratogenic!); prefer lamotrigine/levetiracetam (seizures) + high-dose folic acid!',
      elderly: 'Beers Criteria: minimize anticholinergics, benzodiazepines, sedatives & check fall/bradycardia risk closely.',
      pediatrics: 'Weight-based ASM dosing; monitor school performance, behavior & sedation carefully.',
    },
    mnemonics: [
      '"BE-FAST" Stroke: Balance · Eyes · Face · Arm · Speech · Time. · "TRAP" Parkinson: Tremor · Rigidity · Akinesia · Postural instability.',
    ],
    guidelineUpdates: [
      'Oral CGRP antagonists (gepants) & anti-CGRP mAbs provide non-vasoconstrictive migraine options safe in CAD/stroke.',
    ],
  },
  'Psychiatric Disorders': {
    differentialDiagnosis: [
      'Exclude medical/substance mimics: hyper/hypothyroidism, B12/folate deficiency, stimulants, steroids, alcohol/BZD withdrawal',
      'ALWAYS screen for bipolar history (prior mania/hypomania!) BEFORE prescribing any antidepressant!',
    ],
    specialPopulations: {
      pregnancy: 'Weigh untreated relapse risk vs fetal risk; AVOID valproate (neural tube) & paroxetine; monitor neonatal adaptation.',
      elderly: 'BOXED WARNING: Antipsychotics ↑ mortality in dementia! Avoid TCAs/BZDs/anticholinergics (Beers Criteria — falls/delirium!).',
      pediatrics: 'BOXED WARNING: Close suicidality monitoring during early antidepressant initiation (<25 y).',
    },
    mnemonics: [
      '"DIGFAST" Mania: Distractibility · Indiscretion · Grandiosity · Flight of ideas · Activity↑ · Sleep↓ · Talkativeness.',
      '"SIG E CAPS" Depression: Sleep · Interest · Guilt · Energy · Concentration · Appetite · Psychomotor · Suicidality.',
    ],
    guidelineUpdates: [
      'Never use long-term benzodiazepines as first-line anxiety therapy; anchor with SSRIs/SNRIs + CBT.',
    ],
  },
  Oncology: {
    differentialDiagnosis: [
      'Differentiate disease progression vs treatment toxicity (immune irAEs, drug pneumonitis, chemo neuropathy) vs infection/VTE',
      'Rule out oncologic emergencies immediately: Febrile Neutropenia, Tumor Lysis Syndrome, Spinal Cord Compression, Hypercalcemia',
    ],
    specialPopulations: {
      pregnancy: 'Most cytotoxic/targeted/hormonal agents are TERATOGENIC — mandatory contraception counseling & oncology-OB co-management!',
      elderly: 'Assess geriatric functional status (ECOG/frailty), renal/hepatic reserve (Carboplatin AUC!) & drug interactions.',
      pediatrics: 'Use BSA-based specialist protocols, aggressive supportive care & long-term cardiotoxicity survivorship monitoring.',
    },
    mnemonics: [
      'Chemo Antidotes: Cyclophosphamide → Mesna · Methotrexate → Leucovorin · Doxorubicin → Dexrazoxane · 5-FU OD → Uridine triacetate.',
    ],
    guidelineUpdates: [
      'Mandatory upfront biomarker testing (ER/PR/HER2, EGFR/ALK/PD-L1, MSI/MMR/KRAS/BRAF) dictates precision first-line therapy.',
    ],
  },
};

export function getChapterSupplement(diseaseId: string, category: string): ChapterSupplement {
  if (SPECIFIC_SUPPLEMENTS[diseaseId]) return SPECIFIC_SUPPLEMENTS[diseaseId];
  return (
    CATEGORY_DEFAULT_SUPPLEMENTS[category] ||
    CATEGORY_DEFAULT_SUPPLEMENTS['Cardiovascular Disorders']
  );
}
