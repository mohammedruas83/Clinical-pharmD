import { ChapterMcqItem } from '../components/ChapterMcqPractice';
import { DiseaseTopic, DrugMonograph } from '../types';
import { DetailedChapterData } from './detailedNotesA';
import { ChapterExtras } from './chapterExtras';
import { PHARMA_DETAILED } from './pharmaDetailed';

// High-yield curated clinical vignette MCQs mapped directly to disease & pharmacology chapter IDs.
const CURATED_MCQS: Record<string, ChapterMcqItem[]> = {
  hypertension: [
    {
      id: 'htn-q1',
      topicTag: 'First-Line Therapy',
      difficulty: 'Easy',
      question: 'A 52-year-old man with newly diagnosed Stage 2 HTN (BP 152/94 mmHg) and diabetic albuminuria (UACR 180 mg/g) needs first-line therapy. Which class is MOST appropriate to protect his kidneys?',
      options: ['ACE inhibitor (e.g., lisinopril)', 'Loop diuretic (furosemide)', 'Beta-blocker (atenolol)', 'Alpha-1 blocker (doxazosin)'],
      correctIndex: 0,
      explanation: 'ACE inhibitors (or ARBs) dilate the efferent glomerular arteriole, lowering intraglomerular pressure and slowing albuminuric CKD progression while lowering BP.',
      wrongExplanations: ['Correct answer.', 'Loop diuretics are reserved for edema/volume overload, not first-line uncomplicated HTN.', 'Beta-blockers are not first-line for HTN without a compelling cardiac indication.', 'Alpha-1 blockers cause orthostasis and are not first-line HTN agents.'],
    },
    {
      id: 'htn-q2',
      topicTag: 'ADR / Safety',
      difficulty: 'Moderate',
      question: 'A 29-year-old woman taking lisinopril 20 mg daily for hypertension reports a positive pregnancy test. What is the MOST urgent pharmacist action?',
      options: ['Stop lisinopril immediately and switch to labetalol or nifedipine ER', 'Reduce lisinopril dose to 5 mg daily', 'Add amlodipine and continue lisinopril', 'Switch lisinopril to losartan'],
      correctIndex: 0,
      explanation: 'ALL RAAS blockers (ACEi, ARBs, ARNIs, aliskiren) are strictly teratogenic (fetal renal dysplasia, oligohydramnios) and must be stopped immediately upon pregnancy.',
      wrongExplanations: ['Correct answer.', 'Even low-dose ACE inhibitors are teratogenic throughout pregnancy.', 'Lisinopril must be discontinued immediately.', 'ARBs carry the exact same pregnancy boxed warning as ACE inhibitors.'],
    },
    {
      id: 'htn-q3',
      topicTag: 'Dosing & PK',
      difficulty: 'Moderate',
      question: 'Which thiazide-like diuretic is preferred over hydrochlorothiazide (HCTZ) for chronic hypertension due to longer half-life and stronger cardiovascular outcome data?',
      options: ['Chlorthalidone 12.5–25 mg PO daily', 'Furosemide 40 mg PO daily', 'Spironolactone 12.5 mg PO daily', 'Triamterene 50 mg PO daily'],
      correctIndex: 0,
      explanation: 'Chlorthalidone (t1/2 ~40–60 h) provides smoother 24-hour BP control and stronger CV event reduction than HCTZ.',
      wrongExplanations: ['Correct answer.', 'Furosemide is a short-acting loop diuretic, not first-line HTN.', 'Spironolactone is reserved as 4th-line for resistant HTN.', 'Triamterene is a weak K+-sparing diuretic rarely used alone.'],
    },
  ],
  'heart-failure': [
    {
      id: 'hf-q1',
      topicTag: 'Drug Interaction',
      difficulty: 'Moderate',
      question: 'A 62-year-old man with HFrEF (LVEF 30%) on lisinopril 20 mg daily is switching to sacubitril/valsartan. Which rule is MANDATORY?',
      options: ['Stop lisinopril and wait 36 hours before starting sacubitril/valsartan', 'Overlap lisinopril and sacubitril/valsartan for 3 days', 'Stop carvedilol 24 hours before switching', 'Double furosemide dose on day 1'],
      correctIndex: 0,
      explanation: 'A strict 36-hour washout is mandatory between an ACEi and ARNI to prevent overlapping bradykinin surge and fatal angioedema.',
      wrongExplanations: ['Correct answer.', 'Overlapping ACEi and ARNI is strictly contraindicated.', 'Never stop evidence-based beta-blockers unnecessarily.', 'Routine loop doubling is not required during switching.'],
    },
    {
      id: 'hf-q2',
      topicTag: 'First-Line Therapy',
      difficulty: 'Easy',
      question: 'Which beta-blocker formulation does NOT have proven mortality reduction in chronic HFrEF?',
      options: ['Metoprolol tartrate (immediate-release)', 'Metoprolol succinate (extended-release)', 'Carvedilol', 'Bisoprolol'],
      correctIndex: 0,
      explanation: 'Only carvedilol, metoprolol succinate XL, and bisoprolol have proven mortality benefit in HFrEF randomized trials.',
      wrongExplanations: ['Correct answer. Tartrate IR lacks mortality trial proof.', 'Metoprolol succinate XL reduces mortality in HFrEF.', 'Carvedilol reduces mortality in HFrEF.', 'Bisoprolol reduces mortality in HFrEF.'],
    },
    {
      id: 'hf-q3',
      topicTag: 'Emergency / Red Flag',
      difficulty: 'Moderate',
      question: 'A patient with stable HFrEF takes dapagliflozin 10 mg daily, spironolactone 25 mg daily, carvedilol 12.5 mg BID, and sacubitril/valsartan. Which drug relieves acute congestion ONLY without proven mortality benefit?',
      options: ['Furosemide', 'Dapagliflozin', 'Spironolactone', 'Carvedilol'],
      correctIndex: 0,
      explanation: 'Loop diuretics (furosemide, torsemide, bumetanide) are essential for symptom relief and euvolemia, yet do NOT reduce all-cause mortality.',
      wrongExplanations: ['Correct answer.', 'SGLT2i reduces HF hospitalization and CV death.', 'MRAs reduce mortality in HFrEF.', 'Carvedilol reduces mortality in HFrEF.'],
    },
  ],
  'acute-coronary-syndrome': [
    {
      id: 'acs-q1',
      topicTag: 'Dosing & PK',
      difficulty: 'Moderate',
      question: 'A 58-year-old male receives a drug-eluting stent for NSTEMI and is discharged on ticagrelor 90 mg BID. What is the MAXIMUM daily maintenance aspirin dose?',
      options: ['81–100 mg PO daily', '162 mg PO daily', '325 mg PO daily', 'Aspirin must be stopped completely'],
      correctIndex: 0,
      explanation: 'Maintenance aspirin >100 mg/day reduces ticagrelor efficacy (boxed warning) while raising bleeding risk.',
      wrongExplanations: ['Correct answer.', '162 mg exceeds the 100 mg ceiling.', '325 mg carries a boxed warning with ticagrelor.', 'DAPT requires low-dose aspirin plus P2Y12 inhibitor.'],
    },
    {
      id: 'acs-q2',
      topicTag: 'ADR / Safety',
      difficulty: 'Moderate',
      question: 'Which P2Y12 antiplatelet inhibitor is CONTRAINDICATED in a patient with prior ischemic stroke or TIA?',
      options: ['Prasugrel', 'Clopidogrel', 'Ticagrelor', 'Low-dose aspirin'],
      correctIndex: 0,
      explanation: 'Prasugrel carries a boxed warning contraindication in prior stroke/TIA due to fatal intracranial hemorrhage risk.',
      wrongExplanations: ['Correct answer.', 'Clopidogrel is safe and widely used post-stroke.', 'Ticagrelor does not carry a prior-stroke contraindication.', 'Aspirin is first-line post-ischemic stroke.'],
    },
  ],
  'type-2-diabetes': [
    {
      id: 'dm2-q1',
      topicTag: 'First-Line Therapy',
      difficulty: 'Moderate',
      question: 'A 61-year-old woman with T2DM (HbA1c 7.9%), HFrEF (EF 35%), and eGFR 48 mL/min takes metformin 1,000 mg BID. Which drug should be ADDED regardless of HbA1c?',
      options: ['Empagliflozin 10 mg PO daily', 'Glyburide 5 mg PO daily', 'Pioglitazone 30 mg PO daily', 'Saxagliptin 5 mg PO daily'],
      correctIndex: 0,
      explanation: 'SGLT2 inhibitors (empagliflozin/dapagliflozin) strongly reduce HF hospitalizations and slow CKD progression independent of HbA1c.',
      wrongExplanations: ['Correct answer.', 'Glyburide raises hypoglycemia risk with zero HF/CKD benefit.', 'Pioglitazone causes fluid retention and is CONTRAINDICATED in symptomatic HF!', 'Saxagliptin (DPP-4i) actually increases HF hospitalization signal!'],
    },
    {
      id: 'dm2-q2',
      topicTag: 'ADR / Safety',
      difficulty: 'Moderate',
      question: 'A patient taking dapagliflozin 10 mg daily for T2DM is scheduled for major abdominal surgery next week. What is the BEST perioperative pharmacy advice?',
      options: ['Hold dapagliflozin 3–4 days prior to surgery to prevent euglycemic DKA', 'Double dapagliflozin the night before surgery', 'Continue dapagliflozin through morning of surgery', 'Switch to glyburide the morning of surgery'],
      correctIndex: 0,
      explanation: 'Surgical stress and fasting paired with SGLT2 inhibition precipitate euglycemic diabetic ketoacidosis (often with normal blood glucose!).',
      wrongExplanations: ['Correct answer.', 'Doubling raises severe ketoacidosis and hypovolemia risk.', 'Guidelines recommend holding 3–4 days pre-operatively.', 'Sulfonylureas risk severe fasting hypoglycemia pre-op.'],
    },
  ],
  'diabetic-ketoacidosis': [
    {
      id: 'dka-q1',
      topicTag: 'Emergency / Red Flag',
      difficulty: 'Hard',
      question: 'A 22-year-old with DKA has BG 480 mg/dL, pH 7.18, anion gap 24, and serum K+ 2.9 mEq/L. What is the FIRST pharmacological step AFTER isotonic fluids?',
      options: ['Replete potassium IV BEFORE starting the regular insulin drip', 'Start IV regular insulin bolus 0.1 U/kg immediately', 'Give IV sodium bicarbonate push immediately', 'Start subcutaneous insulin glargine immediately'],
      correctIndex: 0,
      explanation: 'If serum K+ is <3.3 mEq/L, HOLD insulin and replete potassium first — insulin drives K+ intracellularly and can trigger fatal ventricular arrhythmias!',
      wrongExplanations: ['Correct answer.', 'Giving insulin with K+ <3.3 mEq/L risks cardiac arrest.', 'Bicarbonate is only considered for severe pH <6.9.', 'Basal SC insulin is used only once the anion gap closes.'],
    },
    {
      id: 'dka-q2',
      topicTag: 'Monitoring',
      difficulty: 'Moderate',
      question: 'After DKA resolves (anion gap closed, HCO3− ≥15, pH >7.3), how long MUST subcutaneous basal insulin overlap before turning off the IV insulin drip?',
      options: ['2 hours', 'Stop IV drip immediately before giving basal', '24 hours', '10 minutes'],
      correctIndex: 0,
      explanation: 'IV regular insulin has a ~5–10 min half-life; overlapping SC basal insulin by 2 hours prevents rebound ketoacidosis!',
      wrongExplanations: ['Correct answer.', 'Stopping immediately causes rapid rebound DKA.', '24 hours causes unnecessary hypoglycemia.', '10 minutes is insufficient for SC basal absorption.'],
    },
  ],
  'community-acquired-pneumonia': [
    {
      id: 'cap-q1',
      topicTag: 'First-Line Therapy',
      difficulty: 'Moderate',
      question: 'An otherwise healthy 34-year-old with mild outpatient CAP (no comorbidities, no recent antibiotics) needs empiric oral therapy. Which option is appropriate?',
      options: ['Amoxicillin 1 g PO TID (or doxycycline)', 'Vancomycin IV plus cefepime IV', 'Ciprofloxacin 500 mg PO BID', 'Nitrofurantoin 100 mg PO BID'],
      correctIndex: 0,
      explanation: 'IDSA/ATS recommends high-dose amoxicillin (1 g TID) or doxycycline for healthy outpatients without comorbidities.',
      wrongExplanations: ['Correct answer.', 'Reserve MRSA/Pseudomonas coverage for severe/risk-factor cases.', 'Ciprofloxacin lacks reliable S. pneumoniae activity!', 'Nitrofurantoin achieves therapeutic levels in bladder ONLY.'],
    },
  ],
  sepsis: [
    {
      id: 'sep-q1',
      topicTag: 'First-Line Therapy',
      difficulty: 'Easy',
      question: 'A patient with septic shock remains hypotensive (MAP 54 mmHg) despite 30 mL/kg IV Lactated Ringer. Which vasopressor is FIRST-LINE?',
      options: ['Norepinephrine', 'Phenylephrine', 'Dopamine', 'Midodrine PO'],
      correctIndex: 0,
      explanation: 'Norepinephrine (α1 > β1) is the undisputed first-line vasopressor in septic shock (lower arrhythmia risk than dopamine).',
      wrongExplanations: ['Correct answer.', 'Phenylephrine is reserved as salvage or tachycardia-specific.', 'Dopamine raises tachyarrhythmia and mortality risk vs norepinephrine.', 'Oral midodrine has no role in acute refractory septic shock.'],
    },
  ],
  tuberculosis: [
    {
      id: 'tb-q1',
      topicTag: 'ADR / Safety',
      difficulty: 'Easy',
      question: 'Which vitamin MUST be co-prescribed with isoniazid (INH) to prevent peripheral neuropathy, especially in pregnancy, diabetes, HIV, or malnutrition?',
      options: ['Pyridoxine (Vitamin B6) 25–50 mg daily', 'Cyanocobalamin (Vitamin B12)', 'Folic acid (Vitamin B9)', 'Ascorbic acid (Vitamin C)'],
      correctIndex: 0,
      explanation: 'Isoniazid interferes with pyridoxine (Vitamin B6) metabolism, depleting GABA and causing stocking-glove peripheral neuropathy.',
      wrongExplanations: ['Correct answer.', 'B12 deficiency is linked to metformin/PPIs.', 'Folate rescue is paired with methotrexate.', 'Vitamin C does not prevent INH neuropathy.'],
    },
  ],
  'acute-kidney-injury': [
    {
      id: 'aki-q1',
      topicTag: 'Drug Interaction',
      difficulty: 'Moderate',
      question: 'Which inpatient antibiotic combination carries the HIGHEST synergistic risk of acute kidney injury (AKI)?',
      options: ['Vancomycin + piperacillin-tazobactam', 'Vancomycin + ceftriaxone', 'Amoxicillin + azithromycin', 'Doxycycline + metronidazole'],
      correctIndex: 0,
      explanation: 'Vancomycin plus piperacillin-tazobactam sharply elevates AKI incidence compared with vancomycin plus cefepime or meropenem.',
      wrongExplanations: ['Correct answer.', 'Ceftriaxone does not show synergistic pip-tazo AKI.', 'Low nephrotoxicity risk.', 'Minimal renal toxicity.'],
    },
  ],
  epilepsy: [
    {
      id: 'epi-q1',
      topicTag: 'First-Line Therapy',
      difficulty: 'Easy',
      question: 'Which antiseizure medication is FIRST-LINE for a 7-year-old with isolated absence seizures (staring spells, 3-Hz spike-wave)?',
      options: ['Ethosuximide', 'Carbamazepine', 'Phenytoin', 'Gabapentin'],
      correctIndex: 0,
      explanation: 'Ethosuximide blocks thalamic T-type Ca2+ channels and is first-line for isolated absence seizures. Na+ blockers like carbamazepine can WORSEN absence seizures!',
      wrongExplanations: ['Correct answer.', 'Carbamazepine exacerbates absence and myoclonic seizures!', 'Phenytoin worsens absence seizures.', 'Gabapentin is ineffective for absence seizures.'],
    },
  ],
  schizophrenia: [
    {
      id: 'scz-q1',
      topicTag: 'ADR / Safety',
      difficulty: 'Moderate',
      question: 'A patient taking clozapine for treatment-resistant schizophrenia presents with fever (38.9°C) and severe sore throat. What is the IMMEDIATE action?',
      options: ['Check STAT CBC with ANC immediately for agranulocytosis', 'Double the clozapine dose at bedtime', 'Start ibuprofen and reassure patient', 'Add haloperidol immediately'],
      correctIndex: 0,
      explanation: 'Clozapine carries a REMS boxed warning for life-threatening agranulocytosis (severe neutropenia) — any fever or sore throat requires STAT ANC!',
      wrongExplanations: ['Correct answer.', 'Never increase clozapine before ruling out neutropenia.', 'Masking fever can be fatal if ANC is critically low.', 'Adding another antipsychotic does not address agranulocytosis.'],
    },
  ],
  'ans-pharmacology': [
    {
      id: 'ans-q1',
      topicTag: 'Emergency / Red Flag',
      difficulty: 'Moderate',
      question: 'A patient with pheochromocytoma is scheduled for surgery. Which medication rule is MANDATORY before giving a beta-blocker?',
      options: ['Administer an alpha-blocker FIRST to prevent unopposed α1 hypertensive crisis', 'Give propranolol alone for 7 days first', 'Start atropine prior to beta-blockade', 'Avoid all adrenergic antagonists'],
      correctIndex: 0,
      explanation: 'Blocking β2 vasodilation while α1 remains unopposed causes catastrophic hypertensive crisis in pheochromocytoma.',
      wrongExplanations: ['Correct answer.', 'Beta-blocker first is strictly contraindicated!', 'Atropine worsens tachycardia.', 'Alpha-blockade followed by beta-blockade is essential.'],
    },
  ],
  'antimicrobial-pharmacology': [
    {
      id: 'abx-q1',
      topicTag: 'Spectrum / Exception',
      difficulty: 'Easy',
      question: 'Which carbapenem does NOT cover Pseudomonas aeruginosa?',
      options: ['Ertapenem', 'Meropenem', 'Imipenem-cilastatin', 'Doripenem'],
      correctIndex: 0,
      explanation: 'Ertapenem is the ONLY carbapenem lacking activity against Pseudomonas aeruginosa and Acinetobacter.',
      wrongExplanations: ['Correct answer.', 'Meropenem covers Pseudomonas.', 'Imipenem covers Pseudomonas.', 'Doripenem covers Pseudomonas.'],
    },
    {
      id: 'abx-q2',
      topicTag: 'ADR / Safety',
      difficulty: 'Easy',
      question: 'Which cephalosporin requires NO renal dose adjustment and covers biliary excretion uniquely?',
      options: ['Ceftriaxone', 'Cefepime', 'Cefazolin', 'Ceftaroline'],
      correctIndex: 0,
      explanation: 'Ceftriaxone is dual-excreted via bile and urine, requiring NO renal adjustment (avoid IV calcium co-administration in neonates!).',
      wrongExplanations: ['Correct answer.', 'Cefepime requires strict renal adjustment (neurotoxicity/seizures!).', 'Cefazolin requires renal adjustment.', 'Ceftaroline requires renal adjustment.'],
    },
  ],
};

// Safely pick 3 distinct distractor strings from a small pool
function pickDistractors(correct: string, pool: string[], fallback: string[]): string[] {
  const unique = new Set<string>();
  const norm = correct.trim().toLowerCase();
  for (const item of [...pool, ...fallback]) {
    const clean = item.trim();
    if (!clean || clean.toLowerCase() === norm || clean.length < 3) continue;
    if (!unique.has(clean.toLowerCase())) unique.add(clean);
    if (unique.size === 3) break;
  }
  return Array.from(unique);
}

// Deterministic shuffle so option letters aren't always "A"
function arrangeOptions(
  correct: string,
  distractors: string[],
  seed: number
): { options: string[]; correctIndex: number } {
  const cleanDistractors = distractors.slice(0, 3);
  const idx = seed % (cleanDistractors.length + 1);
  const options = [...cleanDistractors];
  options.splice(idx, 0, correct);
  return { options, correctIndex: idx };
}

function hashSeed(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) % 997;
  return h;
}

export function getDiseaseChapterMcqs(
  disease: DiseaseTopic,
  detailed: DetailedChapterData,
  extras: ChapterExtras,
  allDiseases: DiseaseTopic[]
): ChapterMcqItem[] {
  const curated = CURATED_MCQS[disease.id] || [];
  const generated: ChapterMcqItem[] = [];
  const otherSameCat = allDiseases.filter((d) => d.category === disease.category && d.id !== disease.id);

  // Q-A: First-Line Treatment / Management
  if (!curated.some((q) => q.topicTag === 'First-Line Therapy')) {
    const firstDrug = detailed.dosingTable[0];
    if (firstDrug) {
      const distractors = pickDistractors(
        `${firstDrug.drug} (${firstDrug.drugClass})`,
        otherSameCat.map((d) => d.firstLineTreatment.split(/[.;]/)[0].slice(0, 68)),
        ['Loop diuretic monotherapy alone', 'Immediate high-dose opioid monotherapy', 'Routine broad-spectrum carbapenem alone']
      );
      const { options, correctIndex } = arrangeOptions(
        `${firstDrug.drug} (${firstDrug.drugClass})`,
        distractors,
        hashSeed(disease.id + '1l')
      );
      generated.push({
        id: `${disease.id}-auto-1l`,
        topicTag: 'First-Line Therapy',
        difficulty: 'Easy',
        question: `Which medication is a core recommended agent in the management of ${disease.title}?`,
        options,
        correctIndex,
        explanation: `${firstDrug.drug} (${firstDrug.drugClass}) is highlighted in first-line/core therapy for ${disease.title}. ${firstDrug.keyNote}.`,
      });
    }
  }

  // Q-B: Dosing & Administration
  if (!curated.some((q) => q.topicTag === 'Dosing & PK') && detailed.dosingTable[0]) {
    const d = detailed.dosingTable[0];
    const correctDose = `${d.initialDose} (${d.routeFreq})`;
    const distractors = pickDistractors(
      correctDose,
      [
        `${d.initialDose.replace(/\d+/, (n) => String(Math.max(1, Number(n) * 4)))} (every 2 hours STAT)`,
        'Single lifetime dose only without follow-up',
        'Topical cream applied weekly only',
      ],
      ['1,000 mg IV push every 1 hour', 'Sublingual lozenge once monthly', 'High-dose depot IM daily']
    );
    const { options, correctIndex } = arrangeOptions(
      correctDose,
      distractors,
      hashSeed(disease.id + 'dose')
    );
    generated.push({
      id: `${disease.id}-auto-dose`,
      topicTag: 'Dosing & PK',
      difficulty: 'Moderate',
      question: `For an adult patient being initiated on ${d.drug} for ${disease.title}, which initial regimen and route best matches chapter guidance?`,
      options,
      correctIndex,
      explanation: `Recommended initial dosing for ${d.drug} is ${d.initialDose} (${d.routeFreq}), targeting ${d.targetMaxDose}. Pearl: ${d.keyNote}.`,
    });
  }

  // Q-C: Mechanism of Action
  if (extras.moaFlow[0]) {
    const m = extras.moaFlow[0];
    const distractors = pickDistractors(
      m.target,
      otherSameCat.map((d) => d.mechanismOfAction.split(/[.;]/)[0].slice(0, 65)),
      ['Direct inhibition of bone marrow DNA topoisomerase', 'Non-specific histamine H1 mast cell antagonism', 'Competitive antagonism of NMDA glutamate receptors']
    );
    const { options, correctIndex } = arrangeOptions(
      m.target,
      distractors,
      hashSeed(disease.id + 'moa')
    );
    generated.push({
      id: `${disease.id}-auto-moa`,
      topicTag: 'Mechanism / MOA',
      difficulty: 'Moderate',
      question: `Which primary molecular target is modulated by ${m.drugClass} when treating ${disease.title}?`,
      options,
      correctIndex,
      explanation: `${m.drugClass} acts on ${m.target}: ${m.pathway}. Result: ${m.effect}.`,
    });
  }

  // Q-D: ADR / Safety Alert
  if (!curated.some((q) => q.topicTag === 'ADR / Safety') && extras.adrTable[0]) {
    const a = extras.adrTable[0];
    const distractors = pickDistractors(
      a.seriousOrBoxed,
      [
        'Benign transient green discoloration of hair only',
        'Guaranteed complete immunity from all drug interactions',
        'Permanent increase in baseline glomerular filtration rate',
      ],
      ['Mild harmless cosmetic freckling', 'No adverse effects at any dose', 'Immediate reversal of renal scarring']
    );
    const { options, correctIndex } = arrangeOptions(
      a.seriousOrBoxed,
      distractors,
      hashSeed(disease.id + 'adr')
    );
    generated.push({
      id: `${disease.id}-auto-adr`,
      topicTag: 'ADR / Safety',
      difficulty: 'Hard',
      question: `Which serious adverse drug reaction or warning MUST a clinical pharmacist monitor closely for ${a.drug} in ${disease.title}?`,
      options,
      correctIndex,
      explanation: `Serious/boxed safety concern for ${a.drug}: ${a.seriousOrBoxed}. Management: ${a.management}.`,
    });
  }

  // Q-E: Diagnosis / Clinical Manifestation
  if (detailed.diagnosticThresholds[0]) {
    const diag = detailed.diagnosticThresholds[0];
    const distractors = pickDistractors(
      diag,
      otherSameCat.map((d) => d.diagnosisAndCriteria.split(/[.;]/)[0].slice(0, 100)),
      [
        'Diagnosis requires solely a routine finger-stick vitamin D screen',
        'Diagnosis is excluded if blood pressure is measured twice',
        'Diagnosis relies only on hair follicle mineral analysis',
      ]
    );
    const { options, correctIndex } = arrangeOptions(
      diag,
      distractors,
      hashSeed(disease.id + 'diag')
    );
    generated.push({
      id: `${disease.id}-auto-diag`,
      topicTag: 'Diagnosis',
      difficulty: 'Moderate',
      question: `Which statement BEST reflects a key diagnostic criterion or clinical cutoff for ${disease.title}?`,
      options,
      correctIndex,
      explanation: `Diagnostic guideline anchor for ${disease.title}: ${diag}`,
    });
  }

  return [...curated, ...generated].slice(0, 6);
}

export function getPharmaModuleMcqs(
  moduleId: string,
  moduleTitle: string,
  moduleDrugs: DrugMonograph[]
): ChapterMcqItem[] {
  const curated = CURATED_MCQS[moduleId] || [];
  const detailed = PHARMA_DETAILED[moduleId];
  const generated: ChapterMcqItem[] = [];

  if (detailed && detailed.tableRows[0]) {
    const row = detailed.tableRows[0];
    const distractors = pickDistractors(
      row.keyFeature,
      detailed.tableRows.slice(1).map((r) => r.keyFeature),
      ['No known receptor or pharmacokinetic effect', 'Excreted unchanged solely in saliva', 'Zero dose-response relationship']
    );
    const { options, correctIndex } = arrangeOptions(
      row.keyFeature,
      distractors,
      hashSeed(moduleId + 'tbl')
    );
    generated.push({
      id: `${moduleId}-auto-tbl`,
      topicTag: 'Classification & PK',
      difficulty: 'Easy',
      question: `Within ${moduleTitle}, which hallmark property accurately describes ${row.item} (${row.targetOrClass})?`,
      options,
      correctIndex,
      explanation: `${row.item} (${row.targetOrClass}): ${row.keyFeature}. Clinical note: ${row.clinicalNote}.`,
    });
  }

  if (moduleDrugs[0]) {
    const d = moduleDrugs[0];
    const distractors = pickDistractors(
      d.mechanismOfAction,
      moduleDrugs.slice(1).map((x) => x.mechanismOfAction),
      ['Directly binds ribosomal 30S subunit blocking tRNA', 'Activates nuclear PPAR-gamma receptors in fat tissue']
    );
    const { options, correctIndex } = arrangeOptions(
      d.mechanismOfAction,
      distractors,
      hashSeed(moduleId + 'moa')
    );
    generated.push({
      id: `${moduleId}-auto-moa`,
      topicTag: 'Mechanism / MOA',
      difficulty: 'Moderate',
      question: `Which mechanism of action correctly corresponds to ${d.genericName} (${d.drugClass})?`,
      options,
      correctIndex,
      explanation: `${d.genericName}: ${d.mechanismOfAction}`,
    });

    const adrDistractors = pickDistractors(
      d.adverseDrugReactions,
      moduleDrugs.slice(1).map((x) => x.adverseDrugReactions),
      ['Completely free of organ or metabolic toxicity']
    );
    const adrArr = arrangeOptions(
      d.adverseDrugReactions,
      adrDistractors,
      hashSeed(moduleId + 'adr')
    );
    generated.push({
      id: `${moduleId}-auto-adr`,
      topicTag: 'ADR / Safety',
      difficulty: 'Moderate',
      question: `Which adverse drug reaction profile is classically associated with ${d.genericName}?`,
      options: adrArr.options,
      correctIndex: adrArr.correctIndex,
      explanation: `ADR profile for ${d.genericName}: ${d.adverseDrugReactions}. Key monitoring: ${d.monitoringParameters}.`,
    });
  }

  if (detailed && detailed.safetyHighlights[0]) {
    const rule = detailed.safetyHighlights[0];
    const distractors = [
      'Ignore renal function and drug interactions in hospitalized patients',
      'Always double the dose immediately when toxicity appears',
      'Discontinue monitoring once the first prescription is dispensed',
    ];
    const { options, correctIndex } = arrangeOptions(
      rule,
      distractors,
      hashSeed(moduleId + 'safe')
    );
    generated.push({
      id: `${moduleId}-auto-safe`,
      topicTag: 'Clinical Safety Rule',
      difficulty: 'Hard',
      question: `Which safety rule is CRITICAL to follow when applying ${moduleTitle} in clinical practice?`,
      options,
      correctIndex,
      explanation: rule,
    });
  }

  return [...curated, ...generated].slice(0, 6);
}
