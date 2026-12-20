import { ClinicalCaseScenario } from '../types';

export const BUILTIN_CASES: ClinicalCaseScenario[] = [
  {
    id: 'case-hfref-washout',
    title: 'HFrEF Transition & Triple-Whammy Risk',
    category: 'Cardiovascular Disorders',
    difficulty: 'Intermediate',
    patientAgeSex: '66-year-old Male (Fictional Educational Scenario)',
    chiefComplaint: 'Increasing shortness of breath on exertion, sleeping on 3 pillows, and 6 lb weight gain over 4 days.',
    presentMedicalHistory: 'Patient with chronic HFrEF (LVEF 28%) presents to the outpatient clinical pharmacy clinic after self-treating knee pain for 10 days with OTC ibuprofen 400 mg TID. He reports ankle swelling and orthopnea.',
    pastMedicalHistory: 'HFrEF (LVEF 28%), Hypertension, Type 2 Diabetes Mellitus, Osteoarthritis, CKD Stage 3a.',
    currentMedications: [
      'Lisinopril 20 mg PO daily',
      'Metoprolol tartrate 50 mg PO BID',
      'Furosemide 40 mg PO daily',
      'Metformin 1,000 mg PO BID',
      'Ibuprofen 400 mg PO TID (OTC, started 10 days ago)',
      'Potassium chloride 20 mEq PO daily'
    ],
    vitalSigns: [
      { label: 'BP', value: '148/90 mmHg' },
      { label: 'HR', value: '86 bpm' },
      { label: 'RR', value: '20 /min' },
      { label: 'SpO2', value: '94% RA' },
      { label: 'Weight', value: '87.4 kg (baseline 84.6 kg)' }
    ],
    laboratoryInvestigations: [
      { test: 'Serum Creatinine', result: '1.78 mg/dL (baseline 1.25)', reference: '0.70–1.30 mg/dL' },
      { test: 'eGFR', result: '40 mL/min/1.73m2', reference: '≥60' },
      { test: 'Potassium', result: '5.5 mEq/L', reference: '3.5–5.0 mEq/L' },
      { test: 'Sodium', result: '136 mEq/L', reference: '135–145 mEq/L' },
      { test: 'NT-proBNP', result: '2,450 pg/mL', reference: '<125 pg/mL' },
      { test: 'HbA1c', result: '7.9%', reference: '<7.0% target' }
    ],
    diagnosis: 'Acute-on-Chronic HFrEF Decompensation with NSAID-Precipitated Acute Kidney Injury & Hyperkalemia',
    answerKey: {
      drugRelatedProblems: '1) NSAID-induced HF exacerbation and AKI. 2) Suboptimal non-evidence-based beta-blocker (metoprolol tartrate instead of succinate XL). 3) Missing SGLT2 inhibitor pillar. 4) Unnecessary oral potassium supplementation during hyperkalemia.',
      adverseDrugReactions: 'NSAID-induced fluid retention, worsening BP, acute rise in SCr (+0.53 mg/dL meeting KDIGO AKI Stage 1), and hyperkalemia (K+ 5.5 mEq/L).',
      drugInteractions: '"Triple Whammy": Lisinopril (ACEi) + Furosemide (diuretic) + Ibuprofen (NSAID) severely reduces glomerular filtration pressure causing AKI. ACEi + KCl supplement compounds hyperkalemia.',
      incorrectDoses: 'Metformin 2,000 mg/day exceeds recommended caution cap if eGFR falls further (max 1,000 mg/day if eGFR 30–45). Oral KCl 20 mEq daily is inappropriate with K+ 5.5 mEq/L.',
      contraindications: 'NSAIDs are contraindicated/strongly avoided in HFrEF and CKD. Never start sacubitril/valsartan immediately without a strict 36-hour washout from lisinopril.',
      renalHepaticAdjustments: 'Hold/stop ibuprofen immediately; temporarily reduce metformin to 500 mg BID (or hold if AKI worsens); hold KCl; recheck BMP before intensifying RAAS therapy.',
      pharmacistInterventions: 'Discontinue OTC ibuprofen (suggest topical diclofenac cautious/acetaminophen); hold KCl; transiently increase furosemide to restore euvolemia; switch metoprolol tartrate to metoprolol succinate XL; add dapagliflozin 10 mg or empagliflozin 10 mg once euvolemic/stable; later transition lisinopril → sacubitril/valsartan after a 36-hour washout when K+ <5.0.',
      patientCounselling: 'Strictly avoid OTC ibuprofen/naproxen; weigh every morning and report >2 lb/day or >5 lb/week gain; limit dietary sodium and potassium-based salt substitutes.',
      summaryExplanation: 'Stopping the OTC NSAID resolves the primary trigger behind both the volume overload and the AKI/hyperkalemia, while optimizing HFrEF GDMT (metoprolol succinate, SGLT2i, and eventual ARNI after 36-hour washout) reduces long-term mortality.'
    },
    published: true
  },
  {
    id: 'case-af-apixaban-amiodarone',
    title: 'Atrial Fibrillation Dosing & P-gp Interaction',
    category: 'Cardiovascular Disorders',
    difficulty: 'Advanced',
    patientAgeSex: '83-year-old Female (Fictional Educational Scenario)',
    chiefComplaint: 'Routine anticoagulation follow-up; reports easy bruising and mild nosebleeds.',
    presentMedicalHistory: 'Patient with persistent non-valvular atrial fibrillation and prior ischemic stroke takes warfarin and digoxin. She recently started amiodarone for rhythm stability.',
    pastMedicalHistory: 'Non-valvular AF, prior ischemic stroke, Hypertension, CKD Stage 3b.',
    currentMedications: [
      'Warfarin 5 mg PO daily',
      'Amiodarone 200 mg PO daily (initiated 3 weeks ago)',
      'Digoxin 0.25 mg PO daily',
      'Amlodipine 5 mg PO daily',
      'Atorvastatin 40 mg PO daily'
    ],
    vitalSigns: [
      { label: 'BP', value: '126/74 mmHg' },
      { label: 'HR', value: '50 bpm' },
      { label: 'RR', value: '16 /min' },
      { label: 'Weight', value: '54 kg' }
    ],
    laboratoryInvestigations: [
      { test: 'INR', result: '4.7 (prior 2.4)', reference: '2.0–3.0 target' },
      { test: 'Digoxin Trough', result: '2.1 ng/mL', reference: '0.5–0.9 ng/mL' },
      { test: 'Serum Creatinine', result: '1.6 mg/dL', reference: '0.6–1.1 mg/dL' },
      { test: 'Potassium', result: '3.9 mEq/L', reference: '3.5–5.0 mEq/L' },
      { test: 'Hemoglobin', result: '11.4 g/dL (baseline 12.6)', reference: '12.0–15.5 g/dL' }
    ],
    diagnosis: 'Supratherapeutic Warfarin & Digoxin Toxicity Secondary to Newly Initiated Amiodarone',
    answerKey: {
      drugRelatedProblems: 'Unadjusted warfarin and digoxin doses after initiating amiodarone; excessive digoxin dose for elderly patient with CKD.',
      adverseDrugReactions: 'Epistaxis/bruising with Hgb drop 1.2 g/dL (bleeding risk), bradycardia (HR 50 bpm) from digoxin toxicity.',
      drugInteractions: 'Amiodarone strongly inhibits CYP2C9 (warfarin → INR 4.7) and P-gp (digoxin → trough 2.1 ng/mL!).',
      incorrectDoses: 'Digoxin 0.25 mg daily is far too high for an 83-year-old weighing 54 kg with SCr 1.6 mg/dL on amiodarone. Warfarin requires 30–50% empiric reduction upon amiodarone start.',
      contraindications: 'Avoid non-indicated high-dose digoxin; verify no mechanical valve before considering DOAC switch.',
      renalHepaticAdjustments: 'If transitioning from warfarin to apixaban (non-valvular AF), she meets ALL THREE reduction criteria (age ≥80, weight ≤60 kg, SCr ≥1.5) → apixaban 2.5 mg PO BID!',
      pharmacistInterventions: 'Hold warfarin for 1–2 doses until INR returns <3.0, then restart at ~30–50% lower dose (OR switch to apixaban 2.5 mg BID once INR <2.0); hold digoxin until asymptomatic/level normalized, reassess need or restart ≤0.0625–0.125 mg q48h; order baseline TSH, LFTs, PFTs for amiodarone.',
      patientCounselling: 'Watch for black stools, severe headache, nausea, or yellow vision halos; use sunscreen on amiodarone; monitor pulse regularly.',
      summaryExplanation: 'Amiodarone requires preemptive 30–50% reductions in both warfarin and digoxin; furthermore, this patient illustrates classic apixaban ABC dose-reduction criteria (age 83, weight 54 kg, SCr 1.6).'
    },
    published: true
  },
  {
    id: 'case-cap-allergy-qt',
    title: 'Inpatient CAP, Chelation & QTc Risk',
    category: 'Infectious Diseases',
    difficulty: 'Intermediate',
    patientAgeSex: '71-year-old Female (Fictional Educational Scenario)',
    chiefComplaint: 'Fever 38.9 C, productive cough, and dyspnea for 3 days.',
    presentMedicalHistory: 'Admitted with right lower lobe infiltrate on chest X-ray consistent with non-severe community-acquired pneumonia. No recent hospitalization or IV antibiotics.',
    pastMedicalHistory: 'COPD, Hypertension, Osteoporosis, Depression, Atrial Fibrillation.',
    currentMedications: [
      'Citalopram 40 mg PO daily',
      'Calcium carbonate + Vitamin D 600 mg PO BID',
      'Ferrous sulfate 325 mg PO daily',
      'Metoprolol succinate 50 mg PO daily',
      'Proposed order: Moxifloxacin 400 mg PO daily (given with breakfast supplements)'
    ],
    vitalSigns: [
      { label: 'Temp', value: '38.9 C' },
      { label: 'BP', value: '128/76 mmHg' },
      { label: 'HR', value: '98 bpm' },
      { label: 'RR', value: '22 /min' },
      { label: 'SpO2', value: '91% on 2 L NC' }
    ],
    laboratoryInvestigations: [
      { test: 'WBC', result: '15.4 ×10^3/uL', reference: '4.5–11.0' },
      { test: 'SCr', result: '0.9 mg/dL', reference: '0.6–1.1 mg/dL' },
      { test: 'Potassium', result: '3.2 mEq/L', reference: '3.5–5.0 mEq/L' },
      { test: 'Magnesium', result: '1.6 mg/dL', reference: '1.7–2.2 mg/dL' },
      { test: 'ECG QTc', result: '496 ms', reference: '<460 ms (female)' }
    ],
    diagnosis: 'Non-Severe Inpatient Community-Acquired Pneumonia with High Torsades Risk & Citalopram Overdose',
    answerKey: {
      drugRelatedProblems: '1) Citalopram 40 mg exceeds max 20 mg/day for age >60. 2) Uncorrected hypokalemia & hypomagnesemia with prolonged QTc 496 ms. 3) Fluoroquinolone chelation with morning calcium and iron.',
      adverseDrugReactions: 'Marked QTc prolongation (496 ms) placing patient at high risk for Torsades de Pointes if moxifloxacin or azithromycin is added.',
      drugInteractions: 'Citalopram + moxifloxacin (or azithromycin) = severe additive QTc prolongation. Calcium/iron strongly chelate oral fluoroquinolones reducing antimicrobial bioavailability.',
      incorrectDoses: 'Citalopram MUST be capped at 20 mg/day in adults >60 years old.',
      contraindications: 'Avoid moxifloxacin and azithromycin while QTc is ~500 ms and K+/Mg2+ are low.',
      renalHepaticAdjustments: 'No renal adjustment needed for ceftriaxone or doxycycline.',
      pharmacistInterventions: 'Replace proposed moxifloxacin with ceftriaxone 1 g IV daily + doxycycline 100 mg PO/IV BID (avoids QTc prolongation!); separate oral doxycycline from calcium/iron by ≥2–4 hours; reduce citalopram to 20 mg/day (or switch to sertraline); urgently replete potassium (target ≥4.0) and magnesium (target ≥2.0).',
      patientCounselling: 'Take doxycycline upright with full glass of water, separated from calcium/iron tablets; use sun protection; complete 5-day course.',
      summaryExplanation: 'Selecting ceftriaxone + doxycycline instead of a fluoroquinolone or macrolide immediately mitigates lethal Torsades risk while maintaining guideline-concordant inpatient CAP coverage.'
    },
    published: true
  },
  {
    id: 'case-t2dm-dka-sglt2',
    title: 'Euglycemic DKA Post-Surgery on SGLT2i',
    category: 'Endocrine Disorders',
    difficulty: 'Advanced',
    patientAgeSex: '54-year-old Male (Fictional Educational Scenario)',
    chiefComplaint: 'Severe nausea, vomiting, abdominal pain, and deep rapid breathing 24 hours after elective knee replacement.',
    presentMedicalHistory: 'Patient continued all oral diabetes medications through morning of surgery and received minimal perioperative oral intake.',
    pastMedicalHistory: 'T2DM, Hypertension, Dyslipidemia.',
    currentMedications: [
      'Empagliflozin 25 mg PO daily',
      'Metformin ER 1,000 mg PO daily',
      'Lisinopril 20 mg PO daily',
      'Atorvastatin 40 mg PO daily'
    ],
    vitalSigns: [
      { label: 'BP', value: '98/62 mmHg' },
      { label: 'HR', value: '116 bpm' },
      { label: 'RR', value: '28 /min (Kussmaul)' },
      { label: 'Temp', value: '37.1 C' }
    ],
    laboratoryInvestigations: [
      { test: 'Serum Glucose', result: '192 mg/dL', reference: '70–140 mg/dL' },
      { test: 'Venous pH', result: '7.18', reference: '7.35–7.45' },
      { test: 'Bicarbonate', result: '10 mEq/L', reference: '22–28 mEq/L' },
      { test: 'Anion Gap', result: '24', reference: '8–12' },
      { test: 'Beta-hydroxybutyrate', result: '6.2 mmol/L', reference: '<0.6 mmol/L' },
      { test: 'Potassium', result: '3.1 mEq/L', reference: '3.5–5.0 mEq/L' }
    ],
    diagnosis: 'SGLT2 Inhibitor-Associated Euglycemic Diabetic Ketoacidosis (euDKA) with Hypokalemia',
    answerKey: {
      drugRelatedProblems: 'Failure to hold empagliflozin 3 days prior to scheduled surgery; risk of starting insulin before correcting K+ 3.1 mEq/L.',
      adverseDrugReactions: 'Severe high anion-gap ketoacidosis despite deceptive near-normal blood glucose (192 mg/dL).',
      drugInteractions: 'Surgical stress + fasting + ongoing SGLT2i glucosuria precipitate absolute/relative insulin deficiency.',
      incorrectDoses: 'N/A — medication required preoperative hold.',
      contraindications: 'HOLD IV insulin when serum potassium is <3.3 mEq/L (life-threatening arrhythmia risk!). Hold metformin and lisinopril during acute dehydration/acidosis.',
      renalHepaticAdjustments: 'Monitor SCr/eGFR closely during fluid resuscitation.',
      pharmacistInterventions: '1) Start isotonic IV crystalloid resuscitation immediately. 2) HOLD IV insulin and replete potassium (20–40 mEq/h) until K+ ≥3.3 mEq/L. 3) Start IV regular insulin PLUS dextrose-containing fluids immediately because BG is already <200–250 mg/dL! 4) Continue until anion gap closes and transition with 1–2 h SC basal overlap.',
      patientCounselling: 'Stop SGLT2 inhibitors 3–4 days prior to any scheduled major surgery and during acute vomiting/poor intake ("sick day" rule).',
      summaryExplanation: 'Do NOT be fooled by glucose 192 mg/dL! High anion gap (24), pH 7.18, and beta-hydroxybutyrate 6.2 mmol/L confirm euDKA. Always replete K+ <3.3 before starting IV insulin, and run dextrose alongside insulin to clear ketones.'
    },
    published: true
  },
  {
    id: 'case-bipolar-lithium-nsaid',
    title: 'Acute Lithium Toxicity After OTC Analgesic',
    category: 'Psychiatric Disorders',
    difficulty: 'Introductory',
    patientAgeSex: '39-year-old Female (Fictional Educational Scenario)',
    chiefComplaint: 'Coarse hand tremor, slurred speech, staggering gait, and vomiting over 2 days.',
    presentMedicalHistory: 'Patient stable on lithium for 4 years took OTC naproxen for menstrual cramps and had viral gastroenteritis with decreased oral intake.',
    pastMedicalHistory: 'Bipolar I Disorder, Hypothyroidism.',
    currentMedications: [
      'Lithium carbonate ER 450 mg PO BID',
      'Levothyroxine 75 mcg PO daily',
      'Naproxen sodium 440 mg PO BID (OTC, 4 days)'
    ],
    vitalSigns: [
      { label: 'BP', value: '104/68 mmHg' },
      { label: 'HR', value: '96 bpm' },
      { label: 'Temp', value: '37.0 C' }
    ],
    laboratoryInvestigations: [
      { test: 'Serum Lithium (12 h trough)', result: '2.3 mEq/L', reference: '0.6–0.8 mEq/L maint.' },
      { test: 'Serum Creatinine', result: '1.5 mg/dL (baseline 0.8)', reference: '0.6–1.1 mg/dL' },
      { test: 'Sodium', result: '132 mEq/L', reference: '135–145 mEq/L' },
      { test: 'TSH', result: '2.4 mIU/L', reference: '0.4–4.0 mIU/L' }
    ],
    diagnosis: 'Moderate-to-Severe Acute-on-Chronic Lithium Toxicity',
    answerKey: {
      drugRelatedProblems: 'Naproxen-induced reduction in renal lithium clearance compounded by volume depletion/hyponatremia.',
      adverseDrugReactions: 'Classic neurotoxicity (coarse tremor, dysarthria, ataxia) and GI distress with lithium >2.0 mEq/L.',
      drugInteractions: 'NSAIDs (naproxen, ibuprofen) strongly reduce renal prostaglandin-mediated blood flow and increase proximal tubular lithium reabsorption.',
      incorrectDoses: 'Hold lithium completely during toxicity.',
      contraindications: 'Avoid NSAIDs, ACEi/ARBs, and thiazides whenever possible in lithium-treated patients.',
      renalHepaticAdjustments: 'Lithium is 100% renally excreted; aggressive IV 0.9% NaCl restores GFR and promotes renal clearance; consider nephrology consult for hemodialysis if severe/refractory.',
      pharmacistInterventions: 'Hold lithium and naproxen immediately; initiate 0.9% NaCl IV infusion; monitor serial lithium levels q4–6h and telemetry; consult nephrology for dialysis threshold (>2.5–4.0 or severe neuro symptoms).',
      patientCounselling: 'Use acetaminophen instead of OTC NSAIDs; maintain steady fluid and salt intake; seek emergency care during vomiting/diarrhea illness.',
      summaryExplanation: 'Dehydration + hyponatremia + naproxen triggered proximal tubular reabsorption of lithium, tripling serum levels from maintenance range.'
    },
    published: true
  },
  {
    id: 'case-tamoxifen-cyp2d6',
    title: 'Oncology Supportive Care & CYP2D6 Blockade',
    category: 'Oncology',
    difficulty: 'Intermediate',
    patientAgeSex: '47-year-old Premenopausal Female (Fictional Educational Scenario)',
    chiefComplaint: 'Depressed mood, insomnia, and distressing hot flashes during adjuvant breast cancer therapy.',
    presentMedicalHistory: 'Patient underwent lumpectomy for ER+/PR+/HER2- invasive ductal carcinoma and started adjuvant tamoxifen 6 months ago.',
    pastMedicalHistory: 'HR+ Breast Cancer, Major Depressive Disorder (recurrent).',
    currentMedications: [
      'Tamoxifen 20 mg PO daily',
      'Paroxetine 20 mg PO daily (started 3 weeks ago for depression/hot flashes)',
      'Calcium + Vitamin D daily'
    ],
    vitalSigns: [
      { label: 'BP', value: '118/74 mmHg' },
      { label: 'HR', value: '72 bpm' }
    ],
    laboratoryInvestigations: [
      { test: 'CBC', result: 'Within normal limits', reference: 'Normal' },
      { test: 'LFTs', result: 'AST 20 / ALT 18', reference: '<40 U/L' },
      { test: 'PHQ-9', result: '13 (moderate)', reference: '<5 remission' }
    ],
    diagnosis: 'CYP2D6 Drug Interaction Compromising Tamoxifen Bioactivation',
    answerKey: {
      drugRelatedProblems: 'Paroxetine strongly inhibits CYP2D6, preventing conversion of tamoxifen prodrug into its active metabolite endoxifen.',
      adverseDrugReactions: 'Abruptly stopping paroxetine risks SSRI discontinuation syndrome (dizziness, "brain zaps", nausea).',
      drugInteractions: 'Major: Paroxetine (strong CYP2D6 inhibitor) + Tamoxifen (CYP2D6 prodrug) → potential loss of cancer recurrence protection!',
      incorrectDoses: 'N/A — drug class member substitution required.',
      contraindications: 'Do NOT switch to fluoxetine or bupropion (also strong CYP2D6 inhibitors!). Do NOT switch premenopausal woman to letrozole monotherapy.',
      renalHepaticAdjustments: 'No renal/hepatic adjustments needed.',
      pharmacistInterventions: 'Cross-taper off paroxetine gradually and initiate venlafaxine ER (weak/minimal CYP2D6 inhibitor—also proven for hot flashes!) OR escitalopram/sertraline.',
      patientCounselling: 'Explain why switching protects breast cancer treatment effectiveness; never stop paroxetine cold turkey; report abnormal vaginal bleeding or leg swelling on tamoxifen.',
      summaryExplanation: 'Venlafaxine ER treats both depression and tamoxifen-induced hot flashes simultaneously without impairing CYP2D6 conversion of tamoxifen to active endoxifen.'
    },
    published: true
  }
];
