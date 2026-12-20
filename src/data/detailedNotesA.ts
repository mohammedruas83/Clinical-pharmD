import { PathoStage } from '../components/ClinicalFlowcharts';

export interface DosingRow {
  drug: string;
  drugClass: string;
  initialDose: string;
  targetMaxDose: string;
  routeFreq: string;
  keyNote: string;
}

export interface DetailedChapterData {
  pathoFlowTitle: string;
  pathoStages: PathoStage[];
  detailedPathoNarrative: string;
  etiologyBullets: string[];
  signsSymptoms: {
    classic: string[];
    severeOrRedFlags: string[];
  };
  dosingTable: DosingRow[];
  diagnosticThresholds: string[];
  pharmacistSafetyAlerts: string[];
}

export const DETAILED_NOTES_A: Record<string, DetailedChapterData> = {
  hypertension: {
    pathoFlowTitle: 'Hemodynamic & Neurohormonal Pathogenesis of Essential Hypertension',
    pathoStages: [
      { stage: 'Trigger', title: 'Genetic & Environmental Predisposition', detail: 'Polygenic sodium-handling defects interact with high dietary Na+, obesity, aging, insulin resistance, alcohol excess, and sympathetic overtone.' },
      { stage: 'Renal Reset', title: 'Impaired Pressure-Natriuresis', detail: 'Kidney fails to excrete excess Na+ and water at normal perfusion pressure, expanding intravascular volume and elevating cardiac output (CO).', drugTarget: 'Thiazide / Thiazide-like diuretics (chlorthalidone, HCTZ)' },
      { stage: 'RAAS Cascade', title: 'Renin → Angiotensin II → Aldosterone', detail: 'Juxtaglomerular renin release generates angiotensin II (potent arteriolar vasoconstrictor) and aldosterone (distal Na+ retention & K+ wasting).', drugTarget: 'ACEi (lisinopril), ARBs (losartan), MRAs (spironolactone)' },
      { stage: 'Vascular Tone', title: 'Sympathetic & Endothelial Dysfunction', detail: 'Reduced endothelial nitric oxide (NO) plus excess intracellular Ca2+ sustain smooth muscle contraction, raising systemic vascular resistance (SVR).', drugTarget: 'DHP CCBs (amlodipine), Beta-blockers (compelling indications)' },
      { stage: 'End-Organ', title: 'Vascular Remodeling & Target-Organ Damage', detail: 'Chronic arterial stiffness causes LV hypertrophy, heart failure, hypertensive nephrosclerosis (albuminuria/CKD), stroke, retinopathy, and coronary disease.' }
    ],
    detailedPathoNarrative: 'Systemic arterial pressure obeys Ohm’s hemodynamic law: BP = Cardiac Output (CO) × Systemic Vascular Resistance (SVR). Early hypertension is often marked by increased CO driven by sympathetic activation and sodium-volume retention. Over time, local vascular autoregulation raises SVR while smooth muscle hypertrophy thickens arteriolar walls (increasing wall-to-lumen ratio). Angiotensin II accelerates both vasoconstriction and fibrotic remodeling in the myocardium and glomeruli, which explains why RAAS blockade protects the kidneys and heart beyond simple BP lowering.',
    etiologyBullets: [
      'Primary (Essential, ~90–95%): Polygenic inheritance, aging, high sodium / low potassium diet, obesity, sedentary habits, excess alcohol.',
      'Renal Secondary Causes: Chronic kidney disease, renal artery stenosis (fibromuscular dysplasia or atherosclerosis), polycystic kidney disease.',
      'Endocrine Secondary Causes: Primary aldosteronism, pheochromocytoma, Cushing syndrome, hyper/hypothyroidism, hyperparathyroidism.',
      'Drug-Induced Triggers: NSAIDs (ibuprofen/naproxen), combined oral contraceptives, systemic corticosteroids, SNRIs, decongestants (pseudoephedrine), cyclosporine/tacrolimus, stimulants.'
    ],
    signsSymptoms: {
      classic: ['Usually completely asymptomatic ("silent killer")', 'Mild occipital morning headache (rare, non-specific)', 'Lightheadedness or fatigue'],
      severeOrRedFlags: ['BP ≥180/120 mmHg WITH end-organ injury = Hypertensive Emergency', 'Chest pain/pressure (ACS/aortic dissection)', 'Sudden dyspnea/orthopnea (acute pulmonary edema)', 'Focal weakness, aphasia, visual changes (stroke/encephalopathy)', 'Hematuria or acute rise in serum creatinine (AKI)']
    },
    dosingTable: [
      { drug: 'Lisinopril', drugClass: 'ACE Inhibitor', initialDose: '10 mg', targetMaxDose: '20–40 mg', routeFreq: 'PO once daily', keyNote: 'Monitor SCr/K+ in 2–4 wk; cough, angioedema, teratogenic' },
      { drug: 'Losartan', drugClass: 'ARB', initialDose: '50 mg', targetMaxDose: '100 mg', routeFreq: 'PO daily or BID', keyNote: 'Preferred if ACEi cough; uricosuric benefit in gout' },
      { drug: 'Amlodipine', drugClass: 'DHP CCB', initialDose: '2.5–5 mg', targetMaxDose: '10 mg', routeFreq: 'PO once daily', keyNote: 'Dose-dependent pedal edema; safe in HFrEF & CKD' },
      { drug: 'Chlorthalidone', drugClass: 'Thiazide-like Diuretic', initialDose: '12.5 mg', targetMaxDose: '25 mg', routeFreq: 'PO once daily (AM)', keyNote: 'Longer t1/2 & stronger CV outcome data than HCTZ' },
      { drug: 'Spironolactone', drugClass: 'MRA (4th-line resistant)', initialDose: '12.5–25 mg', targetMaxDose: '50 mg', routeFreq: 'PO once daily', keyNote: 'Monitor K+ closely; gynecomastia risk in men' }
    ],
    diagnosticThresholds: [
      'Normal: SBP <120 mmHg AND DBP <80 mmHg.',
      'Elevated: SBP 120–129 mmHg AND DBP <80 mmHg.',
      'Stage 1 HTN: SBP 130–139 OR DBP 80–89 mmHg.',
      'Stage 2 HTN: SBP ≥140 OR DBP ≥90 mmHg (initiate 2-drug therapy if >20/10 above goal).'
    ],
    pharmacistSafetyAlerts: [
      'NEVER combine an ACE inhibitor with an ARB (dual RAAS blockade worsens hyperkalemia and AKI without CV benefit).',
      'Always screen pregnancy status before prescribing ACEi, ARBs, or aliskiren.',
      'Hold/question OTC NSAIDs and oral decongestants in uncontrolled hypertension.'
    ]
  },

  'heart-failure': {
    pathoFlowTitle: 'Neurohormonal Vicious Cycle & Reverse Remodeling in Heart Failure',
    pathoStages: [
      { stage: 'Index Event', title: 'Myocardial Injury or Pressure/Volume Overload', detail: 'MI, chronic hypertension, valve disease, or cardiomyopathy impairs ventricular systolic emptying (HFrEF ≤40%) or diastolic filling (HFpEF ≥50%).' },
      { stage: 'Low CO', title: 'Reduced Effective Arterial Blood Volume', detail: 'Baroreceptors detect decreased cardiac output and arterial underfilling, triggering acute compensatory activation.' },
      { stage: 'SNS Surge', title: 'Sympathetic Nervous System Hyperactivity', detail: 'Excess norepinephrine increases heart rate, afterload, myocardial O2 consumption, arrhythmias, and direct myocyte apoptosis.', drugTarget: 'Carvedilol, Metoprolol Succinate XL, Bisoprolol' },
      { stage: 'RAAS + ADH', title: 'Angiotensin II, Aldosterone & Fluid Retention', detail: 'Vasoconstriction, renal Na+/water retention, fibrosis, and increased preload worsen pulmonary and peripheral congestion.', drugTarget: 'ARNI (sacubitril/valsartan), MRAs, Loop diuretics (symptoms)' },
      { stage: 'Energetics', title: 'Maladaptive Remodeling & Ventricular Dilation', detail: 'Progressive ventricular dilation, hypertrophy, and impaired myocardial fuel efficiency accelerate hospitalization and sudden cardiac death.', drugTarget: 'SGLT2 inhibitors (dapagliflozin, empagliflozin)' }
    ],
    detailedPathoNarrative: 'Initially, neurohormonal surges (RAAS and SNS) preserve arterial perfusion. Chronically, however, sustained angiotensin II, aldosterone, and catecholamine stimulation becomes deeply cardiotoxic—promoting interstitial collagen fibrosis, spherical LV dilation, mitral regurgitation, and progressive pump failure. Natriuretic peptides (ANP/BNP) exert counter-regulatory vasodilation and natriuresis, which is why neprilysin inhibition (sacubitril) paired with valsartan amplifies beneficial endogenous signaling while blocking harmful AT1 effects.',
    etiologyBullets: [
      'Ischemic Heart Disease (~60–70%): Prior myocardial infarction or multivessel coronary artery disease.',
      'Pressure/Volume Overload: Longstanding hypertension, aortic stenosis, severe mitral/aortic regurgitation.',
      'Non-Ischemic Cardiomyopathy: Viral myocarditis, chronic alcohol excess, cardiotoxic chemo (doxorubicin, trastuzumab), tachycardia-induced.',
      'Acute Decompensation Triggers ("FAILURE"): Forgotten meds, Arrhythmias (AF), Ischemia, Lifestyle (salt/fluid), Upregulated thyroid/infection, Renal/NSAIDs, Embolism (PE).'
    ],
    signsSymptoms: {
      classic: ['Left-sided (backward): Dyspnea on exertion, orthopnea (count pillows!), paroxysmal nocturnal dyspnea (PND), dry nocturnal cough, bibasilar crackles', 'Right-sided (backward): Bilateral pitting pedal edema, jugular venous distention (JVD), hepatomegaly, ascites, early satiety, weight gain', 'Forward low output: Fatigue, exercise intolerance, cool extremities, S3 ventricular gallop'],
      severeOrRedFlags: ['Pink frothy sputum & severe hypoxia (acute pulmonary edema)', 'Resting hypotension, altered mental status, oliguria, cold clammy skin (cardiogenic shock)', 'Sudden weight gain >2 lb (0.9 kg) in 1 day or >5 lb (2.3 kg) in 1 week']
    },
    dosingTable: [
      { drug: 'Sacubitril/Valsartan', drugClass: 'ARNI', initialDose: '24/26 or 49/51 mg', targetMaxDose: '97/103 mg', routeFreq: 'PO BID', keyNote: 'MANDATORY 36-hour washout from ACEi!' },
      { drug: 'Carvedilol', drugClass: 'Beta-blocker', initialDose: '3.125 mg', targetMaxDose: '25 mg (50 mg if >85 kg)', routeFreq: 'PO BID w/ food', keyNote: 'Start only when euvolemic/stable' },
      { drug: 'Metoprolol Succinate', drugClass: 'Beta-1 blocker (XL)', initialDose: '12.5–25 mg', targetMaxDose: '200 mg', routeFreq: 'PO once daily', keyNote: 'Use SUCCINATE (XL), NEVER tartrate (IR)!' },
      { drug: 'Spironolactone', drugClass: 'MRA', initialDose: '12.5–25 mg', targetMaxDose: '25–50 mg', routeFreq: 'PO once daily', keyNote: 'Hold if K+ >5.0 mEq/L or eGFR <30' },
      { drug: 'Dapagliflozin / Empagliflozin', drugClass: 'SGLT2 Inhibitor', initialDose: '10 mg', targetMaxDose: '10 mg', routeFreq: 'PO once daily', keyNote: 'Benefit in HFrEF & HFpEF regardless of T2DM' },
      { drug: 'Furosemide', drugClass: 'Loop Diuretic', initialDose: '20–40 mg', targetMaxDose: 'Titrate to euvolemia', routeFreq: 'PO/IV daily–BID', keyNote: 'Symptom relief ONLY; no mortality benefit' }
    ],
    diagnosticThresholds: [
      'HFrEF: LVEF ≤40% | HFmrEF: LVEF 41–49% | HFpEF: LVEF ≥50%.',
      'BNP ≥35 pg/mL (ambulatory) / ≥100 pg/mL (acute); NT-proBNP ≥125 pg/mL (ambulatory) / ≥300 pg/mL (acute).',
      'NYHA Class I (no limit) → II (mild) → III (marked limit on minimal exertion) → IV (symptoms at rest).'
    ],
    pharmacistSafetyAlerts: [
      'Enforce 36-hour washout between last ACEi dose and first sacubitril/valsartan dose.',
      'Flag & discontinue NSAIDs, non-DHP CCBs (diltiazem/verapamil), and thiazolidinediones (pioglitazone) in HFrEF.',
      'Confirm beta-blocker is metoprolol SUCCINATE ER, carvedilol, or bisoprolol.'
    ]
  },

  'acute-coronary-syndrome': {
    pathoFlowTitle: 'Coronary Plaque Rupture & Atherothrombotic Cascade in ACS',
    pathoStages: [
      { stage: 'Plaque', title: 'Thin-Cap Fibroatheroma Vulnerability', detail: 'Chronic LDL oxidation, macrophage foam cells, and inflammation weaken the fibrous cap overlying a lipid-rich necrotic core.', drugTarget: 'High-intensity Statins (atorvastatin 80 mg)' },
      { stage: 'Rupture', title: 'Endothelial Disruption & Tissue Factor Exposure', detail: 'Shear stress ruptures the fibrous cap, exposing subendothelial collagen, von Willebrand factor, and tissue factor to circulating blood.' },
      { stage: 'Platelets', title: 'Platelet Adhesion, Activation & Aggregation', detail: 'TXA2 and ADP (P2Y12) recruit platelets and activate GP IIb/IIIa fibrinogen bridges forming a platelet-rich "white thrombus".', drugTarget: 'Aspirin (COX-1) + Ticagrelor / Prasugrel / Clopidogrel (P2Y12)' },
      { stage: 'Fibrin', title: 'Coagulation Cascade & Fibrin Mesh Stabilization', detail: 'Factor Xa generates thrombin (IIa), converting fibrinogen into cross-linked fibrin trapping RBCs ("red thrombus").', drugTarget: 'UFH, Enoxaparin, Bivalirudin, or Fondaparinux' },
      { stage: 'Ischemia', title: 'Subtotal (NSTEMI/UA) vs Total Occlusion (STEMI)', detail: 'Impaired myocardial O2 supply causes lactic acidosis, chest pain, ECG shifts, and necrotic troponin leakage.', drugTarget: 'Reperfusion (PCI / Fibrinolysis), Nitrates, Beta-blockers' }
    ],
    detailedPathoNarrative: 'ACS exists on a continuum defined by thrombus burden and occlusion completeness. Unstable angina features transient myocardial ischemia WITHOUT detectable troponin necrosis. NSTEMI typically arises from a partially occlusive platelet-rich thrombus causing subendocardial necrosis (ST depression/T-wave inversion). STEMI occurs from complete sustained occlusion producing transmural infarction (ST elevation ≥1 mm in contiguous leads) demanding immediate mechanical reperfusion (primary PCI door-to-balloon ≤90 min).',
    etiologyBullets: [
      'Non-Modifiable: Age (men ≥45, women ≥55), male sex, family history of premature CAD (1st-degree male <55, female <65).',
      'Modifiable: Hypertension, elevated LDL-C / low HDL-C, diabetes mellitus, tobacco smoking, visceral obesity, sedentary lifestyle.',
      'Acute Triggers: Severe emotional/physical stress, uncontrolled hypertensive surge, cocaine/amphetamines (vasospasm).'
    ],
    signsSymptoms: {
      classic: ['Retrosternal squeezing/pressure chest pain >20 min, radiating to left arm, shoulder, neck, jaw, or epigastrium', 'Diaphoresis ("cold sweat"), nausea/vomiting, dyspnea', 'Sense of impending doom, sudden fatigue'],
      severeOrRedFlags: ['Atypical presentation common in WOMEN, ELDERLY, and DIABETICS (isolated dyspnea, nausea, jaw/back pain, syncope without chest pain)', 'Hypotension, pulmonary crackles, or new systolic murmur (cardiogenic shock / papillary rupture)', 'ST elevation in ≥2 contiguous leads or new LBBB = STEMI emergency']
    },
    dosingTable: [
      { drug: 'Aspirin', drugClass: 'COX-1 Antiplatelet', initialDose: '162–325 mg chewed STAT', targetMaxDose: '81 mg daily maint.', routeFreq: 'PO daily', keyNote: 'MAX 100 mg/day when combined with ticagrelor!' },
      { drug: 'Ticagrelor', drugClass: 'Reversible P2Y12 Inhibitor', initialDose: '180 mg load', targetMaxDose: '90 mg BID', routeFreq: 'PO BID', keyNote: 'Preferred in PCI; dyspnea SE; NO aspirin >100 mg' },
      { drug: 'Prasugrel', drugClass: 'Irreversible P2Y12 Inhibitor', initialDose: '60 mg load', targetMaxDose: '10 mg daily (5 mg if <60 kg)', routeFreq: 'PO daily', keyNote: 'CONTRAINDICATED in prior stroke/TIA!' },
      { drug: 'Clopidogrel', drugClass: 'Prodrug P2Y12 Inhibitor', initialDose: '300–600 mg load', targetMaxDose: '75 mg daily', routeFreq: 'PO daily', keyNote: 'Avoid omeprazole/esomeprazole (use pantoprazole)' },
      { drug: 'Atorvastatin', drugClass: 'High-Intensity Statin', initialDose: '80 mg', targetMaxDose: '80 mg', routeFreq: 'PO once daily', keyNote: 'Start within 24 h regardless of baseline LDL' },
      { drug: 'Nitroglycerin SL', drugClass: 'Nitrate Vasodilator', initialDose: '0.4 mg q5min × 3 PRN', targetMaxDose: 'IV drip if refractory', routeFreq: 'Sublingual', keyNote: 'HOLD if PDE-5i in last 24–48 h or RV infarct!' }
    ],
    diagnosticThresholds: [
      'ECG MUST be obtained and interpreted within 10 minutes of ED arrival.',
      'Door-to-Balloon (Primary PCI): ≤90 min (≤120 min if transferred).',
      'Door-to-Needle (Fibrinolysis if PCI unavailable ≤120 min): ≤30 min.',
      'Troponin elevation >99th percentile URL with rise/fall distinguishes NSTEMI from UA.'
    ],
    pharmacistSafetyAlerts: [
      'NEVER combine nitrates with sildenafil/vardenafil (24 h) or tadalafil (48 h) → refractory shock.',
      'Verify aspirin discharge dose is 81 mg/day with ticagrelor.',
      'Switch omeprazole to pantoprazole when GI prophylaxis is needed with clopidogrel.'
    ]
  },

  'type-2-diabetes': {
    pathoFlowTitle: 'Ominous Octet & Progressive Beta-Cell Failure in Type 2 Diabetes',
    pathoStages: [
      { stage: 'Resistance', title: 'Peripheral Insulin Resistance (Muscle, Liver, Fat)', detail: 'Visceral adiposity releases free fatty acids & inflammatory cytokines that impair insulin receptor IRS-1/PI3K signaling, reducing GLUT4 glucose uptake.', drugTarget: 'Metformin (hepatic AMPK) + Pioglitazone (PPAR-gamma)' },
      { stage: 'Liver Output', title: 'Excess Hepatic Gluconeogenesis', detail: 'Inappropriate fasting glucagon elevation drives continuous nocturnal glucose export despite hyperglycemia.', drugTarget: 'Metformin & GLP-1 RAs (suppress glucagon)' },
      { stage: 'Incretin Defect', title: 'Blunted Gut GLP-1 & GIP Signaling', detail: 'Reduced postprandial incretin effect fails to stimulate glucose-dependent insulin release and impairs hypothalamic satiety.', drugTarget: 'GLP-1 RAs (semaglutide), GIP/GLP-1 (tirzepatide), DPP-4i' },
      { stage: 'Renal Threshold', title: 'Upregulated SGLT2 Glucose Reabsorption', detail: 'Proximal tubule over-reabsorbs filtered glucose, worsening both hyperglycemia and intraglomerular hyperfiltration.', drugTarget: 'SGLT2 Inhibitors (empagliflozin, dapagliflozin)' },
      { stage: 'Beta-Cell Loss', title: 'Progressive Beta-Cell Exhaustion & Micro/Macrovascular Injury', detail: 'Glucotoxicity/lipotoxicity erode beta-cell mass while chronic AGEs injure retina, glomeruli, peripheral nerves, and coronary vessels.', drugTarget: 'Basal / Prandial Insulin when catabolic or HbA1c >10%' }
    ],
    detailedPathoNarrative: 'Type 2 diabetes arises from a dual lesion: peripheral insulin resistance coupled with progressive failure of pancreatic beta cells to compensate. Because multiple organs contribute—the "ominous octet" (liver, muscle, fat, pancreas α/β cells, gut incretins, kidney, and brain)—modern guidelines favor combination therapy targeting complementary mechanisms AND prioritizing proven cardiorenal protection (SGLT2 inhibitors for HF/CKD; GLP-1 RAs for ASCVD/weight) regardless of baseline HbA1c.',
    etiologyBullets: [
      'Visceral obesity & waist circumference, physical inactivity, diets high in refined carbohydrates.',
      'Strong polygenic family history, age ≥35–45 yr, high-risk ethnic ancestry.',
      'History of gestational diabetes (GDM), polycystic ovary syndrome (PCOS), hypertension, dyslipidemia (low HDL, high TG).',
      'Diabetogenic Drugs: Systemic corticosteroids, atypical antipsychotics (olanzapine/clozapine), thiazides (high dose), calcineurin inhibitors (tacrolimus), protease inhibitors.'
    ],
    signsSymptoms: {
      classic: ['Often asymptomatic for years before diagnosis', 'Polyuria, polydipsia, polyphagia (osmotic diuresis when BG >180 mg/dL)', 'Fatigue, blurred vision, slow-healing wounds, recurrent fungal/UTI infections'],
      severeOrRedFlags: ['Symmetric "stocking-glove" numbness, burning, tingling (peripheral neuropathy)', 'Foamy urine / edema (diabetic nephropathy)', 'Profound polyuria, severe dehydration, altered sensorium, glucose >600 mg/dL (HHS emergency!)']
    },
    dosingTable: [
      { drug: 'Metformin ER', drugClass: 'Biguanide', initialDose: '500 mg daily w/ dinner', targetMaxDose: '2,000 mg/day', routeFreq: 'PO daily', keyNote: 'NO start if eGFR <45; STOP if eGFR <30; check B12!' },
      { drug: 'Empagliflozin', drugClass: 'SGLT2 Inhibitor', initialDose: '10 mg', targetMaxDose: '25 mg (10 mg HF/CKD)', routeFreq: 'PO daily AM', keyNote: 'Hold 3 days pre-op (euDKA!); start down to eGFR 20' },
      { drug: 'Semaglutide (SC)', drugClass: 'GLP-1 RA', initialDose: '0.25 mg weekly × 4 wk', targetMaxDose: '1–2 mg weekly', routeFreq: 'SC weekly', keyNote: 'MTC/MEN2 boxed warning; slow titration cuts nausea' },
      { drug: 'Tirzepatide', drugClass: 'Dual GIP/GLP-1 RA', initialDose: '2.5 mg weekly × 4 wk', targetMaxDose: '15 mg weekly', routeFreq: 'SC weekly', keyNote: 'Highest HbA1c & weight reduction potency' },
      { drug: 'Sitagliptin', drugClass: 'DPP-4 Inhibitor', initialDose: '100 mg (renally adjust)', targetMaxDose: '100 mg', routeFreq: 'PO daily', keyNote: 'Weight neutral, low hypo risk; do NOT combine w/ GLP-1' },
      { drug: 'Insulin Glargine', drugClass: 'Basal Analog', initialDose: '10 units or 0.1–0.2 U/kg', targetMaxDose: 'Titrate +2 U q3d to FBG', routeFreq: 'SC daily', keyNote: 'NEVER mix in same syringe with other insulins' }
    ],
    diagnosticThresholds: [
      'Diabetes diagnosis (confirm on 2 tests unless classic symptoms): HbA1c ≥6.5% | FPG ≥126 mg/dL | 2-hr OGTT ≥200 mg/dL | Random ≥200 mg/dL w/ symptoms.',
      'Prediabetes: HbA1c 5.7–6.4% | FPG 100–125 mg/dL.',
      'General adult target: HbA1c <7.0%, Preprandial 80–130 mg/dL, Peak postprandial <180 mg/dL.'
    ],
    pharmacistSafetyAlerts: [
      'Hold SGLT2 inhibitors 3–4 days prior to scheduled major surgery to prevent euglycemic DKA.',
      'Monitor vitamin B12 annually on chronic metformin therapy (especially with neuropathy).',
      'Never combine GLP-1 receptor agonists with DPP-4 inhibitors.'
    ]
  },

  'diabetic-ketoacidosis': {
    pathoFlowTitle: 'Insulin Deficiency & Ketogenic Acidosis Cascade in DKA',
    pathoStages: [
      { stage: 'Trigger', title: 'Absolute/Relative Insulin Deficiency + Stress Hormones', detail: 'Missed insulin, sepsis, MI, pancreatitis, or SGLT2i excess surge glucagon, epinephrine, cortisol, and growth hormone.' },
      { stage: 'Hyperglycemia', title: 'Unchecked Gluconeogenesis & Glycogenolysis', detail: 'Liver produces massive glucose while muscle/adipose cannot take it up → severe osmotic diuresis and 5–8 L fluid deficit.', drugTarget: 'Isotonic IV Crystalloids (0.9% NaCl / LR) FIRST' },
      { stage: 'Lipolysis', title: 'Adipose Breakdown → Free Fatty Acids (FFAs)', detail: 'Absence of insulin disinhibits hormone-sensitive lipase, flooding hepatocytes with FFAs converted to acetyl-CoA and ketone bodies (beta-hydroxybutyrate, acetoacetate).', drugTarget: 'IV Regular Insulin (ONLY after verifying K+ ≥3.3!)' },
      { stage: 'Acidosis', title: 'High Anion-Gap Metabolic Acidosis', detail: 'Accumulated ketoacids consume serum bicarbonate (pH <7.3, AG >12), driving deep rapid Kussmaul compensatory respiration.' },
      { stage: 'K+ Paradox', title: 'Total-Body Potassium Depletion Despite Normal/High Serum K+', detail: 'Acidosis shifts intracellular K+ out into serum while osmotic diuresis wastes K+ in urine; insulin rapidly pulls K+ back inside cells.', drugTarget: 'Aggressive Potassium Repletion (maintain 4.0–5.0 mEq/L)' }
    ],
    detailedPathoNarrative: 'DKA is fundamentally a disorder of KETOSIS and ACIDEMIA, not merely elevated glucose. Even with euglycemic DKA from SGLT2 inhibitors (BG <200–250 mg/dL), severe insulin lack drives lipolysis and high anion-gap ketoacidosis. Always fix fluids and serum potassium BEFORE starting IV regular insulin—administering insulin into hypokalemia (K+ <3.3 mEq/L) drives potassium rapidly into cells and precipitates lethal ventricular arrhythmias.',
    etiologyBullets: [
      'Insulin omission or pump malfunction (most frequent cause in known T1DM).',
      'Infections ("I" — pneumonia, UTI, sepsis — precipitate ~30–50% of cases).',
      'Acute physiologic stressors: MI, stroke, pancreatitis, trauma, high-dose corticosteroids, pregnancy.',
      'SGLT2 inhibitors (can cause deceptive euglycemic DKA with BG 150–240 mg/dL).'
    ],
    signsSymptoms: {
      classic: ['Polyuria, polydipsia, profound weakness & dry mucous membranes', 'Diffuse abdominal pain, nausea & persistent vomiting', 'Fruity (acetone) breath odor'],
      severeOrRedFlags: ['Kussmaul respirations (deep, rapid sighing breaths compensating acidosis)', 'Tachycardia, orthostatic hypotension, sunken eyes (shock)', 'Lethargy, confusion, stupor, coma (severe acidemia / cerebral edema in children)']
    },
    dosingTable: [
      { drug: '0.9% NaCl or LR', drugClass: 'Isotonic Crystalloid', initialDose: '15–20 mL/kg/h (1st hr)', targetMaxDose: '250–500 mL/h then adjust', routeFreq: 'IV continuous', keyNote: 'Switch to 0.45% NaCl if corrected Na+ normal/high' },
      { drug: 'Potassium Chloride', drugClass: 'Electrolyte Repletion', initialDose: '20–40 mEq/h if K+ <3.3', targetMaxDose: 'Maintain K+ 4.0–5.0 mEq/L', routeFreq: 'IV (telemetry if >10/h)', keyNote: 'HOLD insulin until serum K+ ≥3.3 mEq/L!' },
      { drug: 'Regular Insulin', drugClass: 'Short-Acting Insulin', initialDose: '0.1 units/kg/h IV', targetMaxDose: 'Add dextrose when BG ≤200', routeFreq: 'IV infusion ONLY', keyNote: 'Continue drip until ANION GAP closes (≤12)' },
      { drug: 'Basal SC Insulin', drugClass: 'Transition Overlap', initialDose: 'Home dose / 0.25 U/kg', targetMaxDose: 'Individualized TDD', routeFreq: 'SC once daily', keyNote: 'MUST overlap IV drip by 1–2 hours before stopping!' }
    ],
    diagnosticThresholds: [
      'Mild: pH 7.25–7.30 | HCO3- 15–18 | Alert.',
      'Moderate: pH 7.00–7.24 | HCO3- 10–14 | Drowsy.',
      'Severe: pH <7.00 | HCO3- <10 | Stupor/coma.',
      'Resolution: BG <200 + ≥2 of: HCO3- ≥15, venous pH >7.30, Anion Gap ≤12.'
    ],
    pharmacistSafetyAlerts: [
      'Corrected Na+ = Measured Na+ + [1.6 × (BG - 100) / 100].',
      'NEVER stop the IV insulin drip until SC basal insulin has been administered 1–2 hours earlier.',
      'Avoid routine sodium bicarbonate unless arterial/venous pH <6.9.'
    ]
  },

  'community-acquired-pneumonia': {
    pathoFlowTitle: 'Alveolar Invasion & Inflammatory Consolidation in CAP',
    pathoStages: [
      { stage: 'Entry', title: 'Microaspiration or Inhalation of Respiratory Pathogens', detail: 'S. pneumoniae, H. influenzae, or atypicals (Mycoplasma, Legionella) bypass upper airway clearance into terminal bronchioles and alveoli.' },
      { stage: 'Defense Failure', title: 'Impaired Mucociliary & Macrophage Clearance', detail: 'Smoking, age ≥65, COPD, viral co-infection, or alcohol dull alveolar macrophage phagocytosis.' },
      { stage: 'Replication', title: 'Bacterial Multiplication & Exotoxin Release', detail: 'Typical extracellular pathogens multiply in alveoli while atypicals adhere intracellularly/interstitially.', drugTarget: 'Beta-lactam (typical) + Macrolide/Doxycycline (atypical) OR Resp FQ' },
      { stage: 'Exudate', title: 'Neutrophil Recruitment & Fibrinous Consolidation', detail: 'Cytokine release (IL-1, IL-6, TNF-α) floods alveoli with edema fluid, RBCs, and PMNs → visible lobar infiltrate on chest X-ray.' },
      { stage: 'V/Q Mismatch', title: 'Hypoxemia & Systemic Sepsis Risk', detail: 'Perfused but unventilated consolidated alveoli cause shunting, tachypnea, pleuritic pain, and potential bacteremia/sepsis.', drugTarget: 'Oxygen support + early IV-to-PO switch once afebrile' }
    ],
    detailedPathoNarrative: 'Differentiating typical bacterial organisms (S. pneumoniae, H. influenzae, M. catarrhalis) from atypical organisms (Mycoplasma, Chlamydophila, Legionella) governs empiric antibiotic selection because atypicals lack cell walls (Mycoplasma) or replicate intracellularly (Legionella/Chlamydophila), making beta-lactams inherently ineffective against them. That is why hospitalized non-severe CAP mandates beta-lactam PLUS macrolide/doxycycline OR a respiratory fluoroquinolone monotherapy.',
    etiologyBullets: [
      'Typical Bacteria: Streptococcus pneumoniae (#1 overall), Haemophilus influenzae, Moraxella catarrhalis.',
      'Atypical Pathogens: Mycoplasma pneumoniae, Chlamydophila pneumoniae, Legionella pneumophila (hyponatremia, diarrhea, GI/CNS signs!).',
      'Multidrug-Resistant Risk Factors (prior IV antibiotics within 90 days or prior isolation): MRSA or Pseudomonas aeruginosa.'
    ],
    signsSymptoms: {
      classic: ['Acute productive cough (rust-colored sputum = S. pneumoniae), fever & rigors', 'Pleuritic sharp chest pain, tachypnea, focal crackles/egophony on auscultation', 'Atypicals: dry hacking cough, headache, myalgias, diarrhea (Legionella)'],
      severeOrRedFlags: ['CURB-65 ≥2–3: Confusion, Urea >19–20 mg/dL, RR ≥30, BP <90/60, Age ≥65', 'SpO2 <90% on room air, multilobar infiltrates, septic shock requiring vasopressors']
    },
    dosingTable: [
      { drug: 'Amoxicillin', drugClass: 'Aminopenicillin', initialDose: '1 g', targetMaxDose: '1 g', routeFreq: 'PO TID × 5 d', keyNote: 'Healthy outpatient first-line' },
      { drug: 'Doxycycline', drugClass: 'Tetracycline', initialDose: '100 mg', targetMaxDose: '100 mg', routeFreq: 'PO BID × 5 d', keyNote: 'Separate from Ca2+/Fe2+; take upright w/ water' },
      { drug: 'Ceftriaxone', drugClass: '3rd-Gen Cephalosporin', initialDose: '1–2 g', targetMaxDose: '2 g', routeFreq: 'IV q24h', keyNote: 'NO renal adjustment; pair w/ azithromycin inpatient' },
      { drug: 'Azithromycin', drugClass: 'Macrolide', initialDose: '500 mg', targetMaxDose: '500 mg (or 250 mg d2–5)', routeFreq: 'PO/IV daily × 3–5 d', keyNote: 'Monitor QTc; minimal CYP3A4 interaction' },
      { drug: 'Levofloxacin', drugClass: 'Respiratory FQ', initialDose: '750 mg', targetMaxDose: '750 mg', routeFreq: 'PO/IV daily × 5 d', keyNote: 'Tendon rupture/QTc warnings; adjust if CrCl <50' }
    ],
    diagnosticThresholds: [
      'CURB-65 Score: 0–1 (outpatient) | 2 (consider inpatient) | ≥3 (ICU consideration).',
      'Minimum antibiotic duration: 5 days (must be afebrile ≥48 h with ≤1 instability sign before stopping).',
      'Obtain blood/sputum cultures ONLY in severe CAP or when treating empirically for MRSA/Pseudomonas.'
    ],
    pharmacistSafetyAlerts: [
      'Avoid macrolide monotherapy in outpatient areas where S. pneumoniae resistance ≥25%.',
      'Screen QTc and electrolytes before prescribing azithromycin or fluoroquinolones.',
      'Convert IV antibiotics to oral equivalents once afebrile, hemodynamically stable, and able to tolerate PO.'
    ]
  },

  sepsis: {
    pathoFlowTitle: 'Dysregulated Host Response & Distributive Shock Cascade in Sepsis',
    pathoStages: [
      { stage: 'Infection', title: 'Local Pathogen Invasion & PAMP/DAMP Recognition', detail: 'Endotoxins (LPS) or Gram+ components bind macrophage Toll-like receptors (TLRs), initiating massive systemic inflammatory signaling.', drugTarget: 'Empiric IV Broad-Spectrum Antibiotics within 1 HOUR' },
      { stage: 'Cytokine Storm', title: 'TNF-α, IL-1, IL-6 & Complement Surge', detail: 'Widespread endothelial activation triggers inducible nitric oxide synthase (iNOS), causing profound systemic vasodilation (low SVR).' },
      { stage: 'Capillary Leak', title: 'Endothelial Barrier Failure & Third-Spacing', detail: 'Intravascular fluid leaks into interstitium causing relative hypovolemia, hypotension, and tissue edema.', drugTarget: 'Balanced Crystalloids (LR / Plasma-Lyte) 30 mL/kg IV' },
      { stage: 'Microthrombi', title: 'Coagulopathy, DIC & Impaired O2 Extraction', detail: 'Microvascular fibrin clots shunt blood away from organs, forcing anaerobic metabolism and sharply rising serum lactate.' },
      { stage: 'Organ Failure', title: 'Refractory Shock, AKI, ARDS & MODS', detail: 'Persistent MAP <65 mmHg + lactate >2 mmol/L despite fluids defines septic shock with high mortality.', drugTarget: 'Norepinephrine (1st line) → Vasopressin → IV Hydrocortisone' }
    ],
    detailedPathoNarrative: 'Sepsis is NO longer defined simply as infection with SIRS; Sepsis-3 emphasizes life-threatening ORGAN DYSFUNCTION (SOFA rise ≥2). Every 1-hour delay in effective antimicrobial therapy during septic shock measurably elevates mortality. Pharmacokinetic changes matter dramatically: aggressive 30 mL/kg fluid resuscitation expands Volume of Distribution (Vd) for hydrophilic drugs (beta-lactams, vancomycin, aminoglycosides), meaning FULL initial loading doses are mandatory even in acute kidney injury!',
    etiologyBullets: [
      'Most Common Primary Sources: Pulmonary (pneumonia #1), Genitourinary (urosepsis), Intra-abdominal (perforation, cholangitis), Skin/soft tissue, Central-line catheters.',
      'High-Risk Hosts: Elderly, neutropenia/immunosuppression, cirrhosis, CKD/ESRD, diabetes, indwelling devices.'
    ],
    signsSymptoms: {
      classic: ['Fever (>38.3 C) or hypothermia (<36.0 C)', 'Tachycardia (>90 bpm), tachypnea (>20/min), rigors', 'Warm flushed skin early → mottled cold extremities late'],
      severeOrRedFlags: ['Septic Shock: MAP <65 mmHg requiring vasopressors + lactate >2 mmol/L', 'Acute encephalopathy/delirium, oliguria (<0.5 mL/kg/h), thrombocytopenia/DIC petechiae', 'Lactate ≥4 mmol/L signifies critical cellular hypoperfusion']
    },
    dosingTable: [
      { drug: 'Balanced Crystalloid (LR)', drugClass: 'IV Resuscitation Fluid', initialDose: '30 mL/kg IV', targetMaxDose: 'Complete within 3 hours', routeFreq: 'IV bolus', keyNote: 'Preferred over 0.9% NaCl (less acidosis/AKI)' },
      { drug: 'Norepinephrine', drugClass: 'α1 > β1 Vasopressor', initialDose: '2–5 mcg/min (0.01–0.05 mcg/kg/min)', targetMaxDose: 'Titrate to MAP ≥65 mmHg', routeFreq: 'IV continuous', keyNote: 'FIRST-LINE vasopressor; central line preferred' },
      { drug: 'Vasopressin', drugClass: 'V1 Receptor Agonist', initialDose: '0.03 units/min', targetMaxDose: 'Fixed 0.03 units/min', routeFreq: 'IV continuous', keyNote: '2nd-line adjunct sparing catecholamine dose' },
      { drug: 'Hydrocortisone', drugClass: 'Corticosteroid', initialDose: '50 mg IV q6h', targetMaxDose: '200 mg/day', routeFreq: 'IV divided/cont.', keyNote: 'ONLY for refractory shock on escalating pressors' },
      { drug: 'Vancomycin + Cefepime', drugClass: 'Empiric Broad-Spectrum', initialDose: 'FULL loading doses!', targetMaxDose: 'Tailor at 48–72 h', routeFreq: 'IV STAT (<1 h)', keyNote: 'Give full load despite AKI due to expanded Vd' }
    ],
    diagnosticThresholds: [
      'Sepsis: Suspected/confirmed infection + SOFA score increase ≥2 points.',
      'Septic Shock: Sepsis + vasopressors needed for MAP ≥65 mmHg + lactate >2 mmol/L despite adequate fluids.',
      'Hour-1 Bundle: Measure lactate, draw 2 blood cultures, give broad-spectrum IV abx, start 30 mL/kg crystalloid, start pressor if hypotensive.'
    ],
    pharmacistSafetyAlerts: [
      'NEVER substitute dopamine as routine first-line vasopressor (higher arrhythmia & mortality risk).',
      'Always verify FULL initial antibiotic loading doses despite AKI.',
      'Re-evaluate cultures daily to de-escalate unnecessary MRSA/Pseudomonas coverage promptly.'
    ]
  },

  tuberculosis: {
    pathoFlowTitle: 'Granulomatous Containment vs Reactivation in Tuberculosis',
    pathoStages: [
      { stage: 'Inhalation', title: 'Airborne Droplet Nuclei Reach Alveoli', detail: 'Acid-fast Mycobacterium tuberculosis resists alveolar macrophage lysosomal killing via mycolic acid cell wall lipids.' },
      { stage: 'Containment', title: 'Cell-Mediated Immunity & Granuloma Formation', detail: 'CD4+ Th1 cells activate macrophages via IFN-gamma to wall off bacilli inside caseating granulomas (Latent TB — asymptomatic, non-infectious).' },
      { stage: 'Reactivation', title: 'Immunity Decline → Caseous Liquefaction & Cavitation', detail: 'HIV, TNF-α inhibitors, diabetes, or malnutrition disrupt granulomas; oxygen-rich apical cavities allow rapid extracellular multiplication.' },
      { stage: 'Multi-Drug Rx', title: 'Targeted Eradication of Active & Dormant Bacilli', detail: 'Combination therapy eliminates distinct metabolic populations (extracellular, intracellular acidic, semi-dormant) to prevent resistance.', drugTarget: 'RIPE (2 mo) → Rifampin + Isoniazid (4 mo) + B6!' }
    ],
    detailedPathoNarrative: 'Because M. tuberculosis replicates slowly and resides across distinct niches (rapidly growing extracellular, slowly replicating inside acidic macrophages, and dormant in caseous foci), single-drug therapy guarantees rapid resistance. RIPE combines four complementary mechanisms: Rifampin kills dormant persisters (RNA polymerase), Isoniazid targets rapidly dividing bacilli (mycolic acids), Pyrazinamide thrives inside acidic macrophages, and Ethambutol shields against INH resistance.',
    etiologyBullets: [
      'Airborne transmission via coughing, sneezing, or speaking from cavitary pulmonary TB.',
      'Major Reactivation Risks: HIV co-infection (highest!), anti-TNF biologics (infliximab/adalimumab), solid organ transplant, poorly controlled diabetes, silicosis, malnutrition.'
    ],
    signsSymptoms: {
      classic: ['Persistent productive cough ≥3 weeks (hallmark!)', 'Drenching night sweats, low-grade afternoon fever, unintentional weight loss, anorexia, fatigue'],
      severeOrRedFlags: ['Hemoptysis (blood-streaked sputum from cavitary erosion)', 'Extrapulmonary TB: Pott disease (spine), tuberculous meningitis, miliary dissemination']
    },
    dosingTable: [
      { drug: 'Rifampin (R)', drugClass: 'RNA Polymerase Inhibitor', initialDose: '10 mg/kg (max 600 mg)', targetMaxDose: '600 mg', routeFreq: 'PO daily × 6 mo', keyNote: 'Orange fluids; STRONGEST CYP450/P-gp inducer!' },
      { drug: 'Isoniazid (H)', drugClass: 'Mycolic Acid Inhibitor', initialDose: '5 mg/kg (max 300 mg)', targetMaxDose: '300 mg', routeFreq: 'PO daily × 6 mo', keyNote: 'ALWAYS pair w/ pyridoxine (B6) 25–50 mg/d!' },
      { drug: 'Pyrazinamide (Z)', drugClass: 'Acidic Niche Sterilizer', initialDose: '20–25 mg/kg', targetMaxDose: 'Weight-banded (1–2 g)', routeFreq: 'PO daily × 2 mo', keyNote: 'Hepatotoxicity & hyperuricemia/gout' },
      { drug: 'Ethambutol (E)', drugClass: 'Arabinosyl Transferase Inhib.', initialDose: '15–20 mg/kg', targetMaxDose: 'Weight-banded', routeFreq: 'PO daily × 2 mo', keyNote: 'Optic neuritis (red-green vision loss!)' }
    ],
    diagnosticThresholds: [
      'Active Pulmonary TB: Sputum AFB smear (3 early morning), mycobacterial culture, GeneXpert MTB/RIF rapid PCR.',
      'Latent TB Screening: IGRA (preferred if BCG-vaccinated) or TST (≥5 mm high-risk/HIV, ≥10 mm moderate, ≥15 mm low risk).'
    ],
    pharmacistSafetyAlerts: [
      'Audit EVERY patient drug for rifampin induction (warfarin, DOACs, OCPs, tacrolimus, HIV ARTs, steroids).',
      'Stop hepatotoxic TB drugs if ALT >3× ULN WITH symptoms OR >5× ULN asymptomatic.'
    ]
  },

  'chronic-kidney-disease': {
    pathoFlowTitle: 'Nephron Loss & Intraglomerular Hyperfiltration Cycle in CKD',
    pathoStages: [
      { stage: 'Injury', title: 'Progressive Loss of Functional Nephrons', detail: 'Diabetes (#1), hypertension (#2), or glomerulonephritis permanently destroy nephron units.' },
      { stage: 'Hyperfiltration', title: 'Compensatory Glomerular Hypertension', detail: 'Remaining intact nephrons dilate afferent arterioles and constrict efferent arterioles (via angiotensin II) to preserve GFR initially.', drugTarget: 'ACEi/ARB (dilate efferent) + SGLT2i (constrict afferent)' },
      { stage: 'Proteinuria', title: 'Podocyte Damage & Albumin Leakage', detail: 'High filtration pressure injures podocytes; filtered albumin directly inflames tubular cells.', drugTarget: 'Finerenone (non-steroidal MRA in T2DM w/ albuminuria)' },
      { stage: 'Fibrosis', title: 'Tubulointerstitial Scarring & Decline', detail: 'Chronic inflammation replaces nephrons with scar tissue, accelerating eGFR drop and uremic toxin retention.' },
      { stage: 'Systemic', title: 'CKD Complications (Anemia, MBD, Acidosis, CVD)', detail: 'Low EPO causes anemia; low calcitriol + high PO4 causes secondary hyperparathyroidism; CVD is #1 cause of death!', drugTarget: 'Iron + ESA (Hgb 10–11), Statin, Phosphate binders, NaHCO3' }
    ],
    detailedPathoNarrative: 'The synergy between ACEi/ARB and SGLT2 inhibitors is a cornerstone of modern nephrology: ACEi/ARBs dilate the efferent arteriole while SGLT2 inhibitors restore tubuloglomerular feedback (Na+ delivery to macula densa → adenosine → afferent arteriolar vasoconstriction). Together they dramatically lower intraglomerular pressure. An initial reversible 10–30% dip in eGFR is EXPECTED and signals protective hemodynamic unloading—do NOT discontinue therapy prematurely if the dip is ≤30%!',
    etiologyBullets: [
      'Diabetes mellitus (#1 worldwide, ~40–45% of ESRD).',
      'Hypertension (#2, hypertensive nephrosclerosis).',
      'Glomerulonephritis, polycystic kidney disease, recurrent obstruction, chronic NSAID/calcineurin exposure.'
    ],
    signsSymptoms: {
      classic: ['Asymptomatic in G1–G3a (detected via eGFR & UACR labs!)', 'Foamy urine (albuminuria), nocturia, mild ankle edema, resistant HTN'],
      severeOrRedFlags: ['Uremic syndrome (G4–G5): nausea/anorexia, pruritus, metallic taste, pericarditis friction rub, asterixis, encephalopathy', 'Hyperkalemic ECG changes, refractory volume overload, severe metabolic acidosis']
    },
    dosingTable: [
      { drug: 'Lisinopril / Losartan', drugClass: 'ACEi / ARB', initialDose: 'Low dose titrate up', targetMaxDose: 'Max tolerated dose', routeFreq: 'PO daily', keyNote: 'Accept up to 30% initial eGFR dip!' },
      { drug: 'Empagliflozin / Dapagliflozin', drugClass: 'SGLT2 Inhibitor', initialDose: '10 mg', targetMaxDose: '10 mg', routeFreq: 'PO once daily', keyNote: 'Initiate down to eGFR 20 mL/min/1.73m2' },
      { drug: 'Finerenone', drugClass: 'Non-Steroidal MRA', initialDose: '10 mg (eGFR 25–59)', targetMaxDose: '20 mg', routeFreq: 'PO daily', keyNote: 'Start only if K+ ≤4.8 mEq/L in T2DM CKD' },
      { drug: 'Atorvastatin', drugClass: 'Statin', initialDose: '20–40 mg', targetMaxDose: '80 mg', routeFreq: 'PO daily', keyNote: 'No renal dose adjustment needed' }
    ],
    diagnosticThresholds: [
      'CKD confirmed if eGFR <60 mL/min/1.73 m2 OR UACR ≥30 mg/g persisting ≥3 months.',
      'Albuminuria stages: A1 (<30 mg/g) | A2 (30–300 mg/g) | A3 (>300 mg/g).'
    ],
    pharmacistSafetyAlerts: [
      'Never discontinue ACEi/ARB or SGLT2i solely for an initial hemodynamic eGFR dip ≤30%.',
      'Audit OTC NSAIDs, Mg2+/PO4 laxatives, metformin (<45/<30), DOACs, and renally cleared antibiotics.'
    ]
  }
};
