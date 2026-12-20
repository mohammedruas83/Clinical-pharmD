export interface VideoLectureLink {
  channel:
    | 'Ninja Nerd'
    | 'Dr. Najeeb Lectures'
    | 'Osmosis'
    | 'Armando Hasudungan'
    | 'Speed Pharmacology'
    | 'Medicosis Perfectionalis';
  title: string;
  url: string;
  type: 'direct' | 'search';
  focus: string;
}

const ytSearch = (query: string) =>
  `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;

// STRICTLY verified direct YouTube watch?v= IDs where Ninja Nerd or Dr. Najeeb Sir
// actually taught that specific chapter/topic.
// Zero auto-generated search/playlist filler links for Ninja Nerd or Dr. Najeeb Sir.
// Max 2 distinct verified direct videos per instructor per chapter (no unnecessary repeats).
const VERIFIED_PRIMARY_LECTURES: Record<string, VideoLectureLink[]> = {
  // Cardiovascular
  hypertension: [
    {
      channel: 'Ninja Nerd',
      title: 'Hypertension | Clinical Medicine',
      url: 'https://www.youtube.com/watch?v=sNCtvsY3TS8',
      type: 'direct',
      focus: 'Primary & secondary etiology, pathophysiology, staging, drugs & hypertensive crisis',
    },
    {
      channel: 'Dr. Najeeb Lectures',
      title: 'Hypertension & Blood Pressure Regulation (Part 1)',
      url: 'https://www.youtube.com/watch?v=7nR3wEoncRs',
      type: 'direct',
      focus: 'Foundational CO × TPR hemodynamics and short/long-term BP control',
    },
  ],
  'heart-failure': [
    {
      channel: 'Ninja Nerd',
      title: 'Congestive Heart Failure | Clinical Medicine',
      url: 'https://www.youtube.com/watch?v=Gsu8NT1yYes',
      type: 'direct',
      focus: 'Left/right HF, systolic vs diastolic pathophysiology, complications & diagnostics',
    },
    {
      channel: 'Ninja Nerd',
      title: 'Drugs for Heart Failure | Pharmacology',
      url: 'https://www.youtube.com/watch?v=tRWHm33ZXNw',
      type: 'direct',
      focus: 'ARNI, ACEi, beta-blockers, MRAs, SGLT2i, loop diuretics & inotropes',
    },
    {
      channel: 'Dr. Najeeb Lectures',
      title: 'Heart Failure Pathophysiology & Management',
      url: 'https://www.youtube.com/watch?v=Xi39GGJA16E',
      type: 'direct',
      focus: 'Detailed conceptual breakdown of CHF types and clinical signs',
    },
    {
      channel: 'Dr. Najeeb Lectures',
      title: 'Pharmacological Management of Heart Failure',
      url: 'https://www.youtube.com/watch?v=k-L7LA_KL0c',
      type: 'direct',
      focus: 'ACEi, ARBs, beta-blockers & diuretic mechanisms in CHF',
    },
  ],
  'acute-coronary-syndrome': [
    {
      channel: 'Ninja Nerd',
      title: 'Coronary Artery Disease & ACS | Clinical Medicine',
      url: 'https://www.youtube.com/watch?v=67tUtS3y_GA',
      type: 'direct',
      focus: 'Unstable angina, NSTEMI, STEMI, ECG localization, troponins & reperfusion',
    },
  ],
  'myocardial-infarction': [
    {
      channel: 'Ninja Nerd',
      title: 'Coronary Artery Disease & MI | Clinical Medicine',
      url: 'https://www.youtube.com/watch?v=67tUtS3y_GA',
      type: 'direct',
      focus: 'Plaque rupture, STEMI vs NSTEMI, post-MI complications & pharmacotherapy',
    },
  ],
  arrhythmias: [
    {
      channel: 'Ninja Nerd',
      title: 'Arrhythmias | Clinical Medicine',
      url: 'https://www.youtube.com/watch?v=-n_ciSV3oDE',
      type: 'direct',
      focus: 'AF, flutter, SVT, VT/VF pathophysiology, ECG strips & management',
    },
    {
      channel: 'Ninja Nerd',
      title: 'Antiarrhythmic Drugs | Pharmacology',
      url: 'https://www.youtube.com/watch?v=VgqbICq8ZZk',
      type: 'direct',
      focus: 'Vaughan-Williams Class I–IV action potential mechanisms & ADRs',
    },
  ],
  dyslipidemia: [
    {
      channel: 'Ninja Nerd',
      title: 'Hyperlipidemia | Clinical Medicine',
      url: 'https://www.youtube.com/watch?v=gE9cIQ9vz0k',
      type: 'direct',
      focus: 'Inherited vs acquired dyslipidemia, complications, labs & therapy',
    },
    {
      channel: 'Ninja Nerd',
      title: 'Drugs for Hyperlipidemia | Pharmacology',
      url: 'https://www.youtube.com/watch?v=t5BODWgysAY',
      type: 'direct',
      focus: 'Statins, ezetimibe, fibrates, PCSK9 inhibitors & bile acid sequestrants',
    },
  ],
  'deep-vein-thrombosis': [
    {
      channel: 'Ninja Nerd',
      title: 'Antiplatelet, Anticoagulant & Thrombolytic Agents',
      url: 'https://www.youtube.com/watch?v=aSRI6BGXX70',
      type: 'direct',
      focus: 'Coagulation cascade, heparin, LMWH, warfarin, DOACs & reversals',
    },
    {
      channel: 'Ninja Nerd',
      title: 'Direct-Acting Oral Anticoagulants (DOACs)',
      url: 'https://www.youtube.com/watch?v=iMqtoqoKn2U',
      type: 'direct',
      focus: 'Apixaban, rivaroxaban, edoxaban, dabigatran MOA, dosing & bleeding',
    },
  ],
  stroke: [
    {
      channel: 'Ninja Nerd',
      title: 'Ischemic and Hemorrhagic Strokes | High Yield',
      url: 'https://www.youtube.com/watch?v=PW5MZtX5scw',
      type: 'direct',
      focus: 'Etiologies, penumbra pathophysiology, CT diagnosis & thrombolysis/management',
    },
  ],

  // Endocrine
  'type-1-diabetes': [
    {
      channel: 'Ninja Nerd',
      title: 'Diabetes Mellitus | Clinical Medicine',
      url: 'https://www.youtube.com/watch?v=rh8ycjPCj18',
      type: 'direct',
      focus: 'T1DM vs T2DM pathophysiology, insulin deficiency, diagnosis & management',
    },
    {
      channel: 'Dr. Najeeb Lectures',
      title: 'Insulin Function, Synthesis, Secretion & Regulation',
      url: 'https://www.youtube.com/watch?v=OF0UPWIVQC8',
      type: 'direct',
      focus: 'Foundational beta-cell secretion & systemic insulin actions',
    },
  ],
  'type-2-diabetes': [
    {
      channel: 'Ninja Nerd',
      title: 'Diabetes Mellitus | Clinical Medicine',
      url: 'https://www.youtube.com/watch?v=rh8ycjPCj18',
      type: 'direct',
      focus: 'Insulin resistance, incretins, SGLT2i, complications & clinical goals',
    },
    {
      channel: 'Dr. Najeeb Lectures',
      title: 'Insulin Signal Transduction Pathway',
      url: 'https://www.youtube.com/watch?v=FQljDeYm3N2',
      type: 'direct',
      focus: 'Receptor tyrosine kinase signaling & resistance mechanisms',
    },
  ],
  'diabetic-ketoacidosis': [
    {
      channel: 'Ninja Nerd',
      title: 'Diabetic Ketoacidosis (DKA) & HHS | Clinical Medicine',
      url: 'https://www.youtube.com/watch?v=-axOMKLkLLQ',
      type: 'direct',
      focus: 'Ketogenesis, anion gap acidosis, K+ shifts, fluids & IV insulin protocol',
    },
  ],
  hypothyroidism: [
    {
      channel: 'Ninja Nerd',
      title: 'Hypothyroidism | Clinical Medicine',
      url: 'https://www.youtube.com/watch?v=hLNXJWLsjAE',
      type: 'direct',
      focus: 'Hashimoto’s, iatrogenic causes, myxedema coma, diagnostics & levothyroxine',
    },
    {
      channel: 'Ninja Nerd',
      title: 'Endocrinology | Thyroid Overview',
      url: 'https://www.youtube.com/watch?v=5aq_rxTbtws',
      type: 'direct',
      focus: 'HPT axis regulation, T3/T4 physiology & clinical thyroid disorders',
    },
  ],
  hyperthyroidism: [
    {
      channel: 'Ninja Nerd',
      title: 'Hyperthyroidism | Clinical Medicine',
      url: 'https://www.youtube.com/watch?v=epWJ2v5qy5E',
      type: 'direct',
      focus: 'Graves’ disease, thyroid storm, diagnostics & antithyroid therapy',
    },
    {
      channel: 'Ninja Nerd',
      title: 'Synthesis of Thyroid Hormone & Drug Targets',
      url: 'https://www.youtube.com/watch?v=BeI0-xw_cSQ',
      type: 'direct',
      focus: 'Iodide uptake, TPO organification, coupling & thioamide action sites',
    },
  ],

  // Renal
  'acute-kidney-injury': [
    {
      channel: 'Ninja Nerd',
      title: 'Acute Kidney Injury (AKI) | Clinical Medicine',
      url: 'https://www.youtube.com/watch?v=EgGOwekD1O8',
      type: 'direct',
      focus: 'Prerenal, intrinsic ATN & postrenal causes, FENa, KDIGO & management',
    },
  ],
  'chronic-kidney-disease': [
    {
      channel: 'Ninja Nerd',
      title: 'Chronic Kidney Disease (CKD) | Clinical Medicine',
      url: 'https://www.youtube.com/watch?v=Ywe5jjiJJJo',
      type: 'direct',
      focus: 'Staging, complications (anemia, CKD-MBD, hyperkalemia) & renoprotection',
    },
  ],
  'nephrotic-syndrome': [
    {
      channel: 'Ninja Nerd',
      title: 'Nephrotic Syndrome | Clinical Medicine',
      url: 'https://www.youtube.com/watch?v=I1hoGGWx_Hk',
      type: 'direct',
      focus: 'Glomerular barrier defect, proteinuria, edema, lipids & VTE complications',
    },
  ],
  'electrolyte-disorders': [
    {
      channel: 'Ninja Nerd',
      title: 'Sodium Disorders | Clinical Medicine',
      url: 'https://www.youtube.com/watch?v=WkCAia2Jxnk',
      type: 'direct',
      focus: 'Hypo/hypernatremia pathophysiology, workup & safe correction rates',
    },
  ],

  // Infectious Diseases
  'community-acquired-pneumonia': [
    {
      channel: 'Ninja Nerd',
      title: 'Pneumonia: Part 1 | Clinical Medicine',
      url: 'https://www.youtube.com/watch?v=uTOFL7l0zjY',
      type: 'direct',
      focus: 'Pathophysiology, typical vs atypical organisms, complications & sepsis',
    },
    {
      channel: 'Ninja Nerd',
      title: 'Pneumonia | Complete Clinical Overview',
      url: 'https://www.youtube.com/watch?v=lzyUVVOqyS0',
      type: 'direct',
      focus: 'Chest imaging, CURB-65/PSI severity, empiric antibiotics & cases',
    },
  ],
  'urinary-tract-infection': [
    {
      channel: 'Ninja Nerd',
      title: 'Urinary Tract Infection (UTI) | Clinical Medicine',
      url: 'https://www.youtube.com/watch?v=S3-HtGWJh5Q',
      type: 'direct',
      focus: 'Cystitis vs pyelonephritis, organisms, urinalysis & antibiotic choices',
    },
    {
      channel: 'Ninja Nerd',
      title: 'UTI Clinical Case Walkthrough',
      url: 'https://www.youtube.com/watch?v=Ggkoaxb7NA0',
      type: 'direct',
      focus: 'Applied clinical reasoning and regimen selection',
    },
  ],
  meningitis: [
    {
      channel: 'Ninja Nerd',
      title: 'CNS Infections: Meningitis, Encephalitis & Brain Abscess',
      url: 'https://www.youtube.com/watch?v=Tg76jhm8KPI',
      type: 'direct',
      focus: 'Pathogens by age, CSF analysis, empiric meningeal dosing & dexamethasone',
    },
  ],

  // GI
  gerd: [
    {
      channel: 'Ninja Nerd',
      title: 'GERD | Clinical Medicine',
      url: 'https://www.youtube.com/watch?v=DZuvYkxWLq8',
      type: 'direct',
      focus: 'LES dysfunction, reflux pathophysiology, alarm features, PPIs & H2RAs',
    },
  ],
  'peptic-ulcer-disease': [
    {
      channel: 'Ninja Nerd',
      title: 'Stomach Disorders (PUD, Gastritis & GERD)',
      url: 'https://www.youtube.com/watch?v=mFOz0C6sI_I',
      type: 'direct',
      focus: 'H. pylori vs NSAIDs, gastric vs duodenal ulcers, bleeding & regimens',
    },
  ],

  // Neurology
  epilepsy: [
    {
      channel: 'Ninja Nerd',
      title: 'Seizures & Status Epilepticus | Clinical Medicine',
      url: 'https://www.youtube.com/watch?v=YMOjfxfzEO4',
      type: 'direct',
      focus: 'Focal vs generalized classification, pathophysiology & status epilepticus',
    },
    {
      channel: 'Ninja Nerd',
      title: 'Drugs for Epilepsy | Pharmacology',
      url: 'https://www.youtube.com/watch?v=rWSkwNfG2bc',
      type: 'direct',
      focus: 'Na+, Ca2+, SV2A & GABA antiepileptic mechanisms & ADRs',
    },
  ],
  'parkinsons-disease': [
    {
      channel: 'Ninja Nerd',
      title: "Parkinson's Disease — Clinical Presentation (Part 1)",
      url: 'https://www.youtube.com/watch?v=KWVJBg6SCoY',
      type: 'direct',
      focus: 'Cardinal TRAP motor features, non-motor symptoms & clinical exam',
    },
    {
      channel: 'Ninja Nerd',
      title: "Parkinson's Disease — Causes & Pathophysiology (Part 2)",
      url: 'https://www.youtube.com/watch?v=rFoc4ACFehQ',
      type: 'direct',
      focus: 'Substantia nigra loss, direct/indirect basal ganglia pathways & drug targets',
    },
    {
      channel: 'Dr. Najeeb Lectures',
      title: "Parkinson's & Alzheimer's Disease (Part 1)",
      url: 'https://www.youtube.com/watch?v=JqwwiO-6atE',
      type: 'direct',
      focus: 'Foundational neuropathology & dopamine circuitry breakdown',
    },
  ],
  'alzheimers-disease': [
    {
      channel: 'Dr. Najeeb Lectures',
      title: "Alzheimer's & Parkinson's Disease (Part 1 — Dr. Najeeb)",
      url: 'https://www.youtube.com/watch?v=JqwwiO-6atE',
      type: 'direct',
      focus: 'Amyloid plaques, tau tangles & basal forebrain cholinergic loss',
    },
    {
      channel: 'Dr. Najeeb Lectures',
      title: "Alzheimer's & Parkinson's Disease (Part 2 — Dr. Najeeb)",
      url: 'https://www.youtube.com/watch?v=TTNfJKKJDfw',
      type: 'direct',
      focus: 'Progression, clinical features & pharmacological rationale',
    },
  ],
  migraine: [
    {
      channel: 'Ninja Nerd',
      title: 'Migraine Medications | Pharmacology',
      url: 'https://www.youtube.com/watch?v=Vsh99sirx60',
      type: 'direct',
      focus: 'Triptans, CGRP antagonists/mAbs, NSAIDs & preventive therapies',
    },
  ],
  'stroke-neuro': [
    {
      channel: 'Ninja Nerd',
      title: 'Ischemic and Hemorrhagic Strokes | High Yield',
      url: 'https://www.youtube.com/watch?v=PW5MZtX5scw',
      type: 'direct',
      focus: 'Neurovascular localization, CT imaging, reperfusion & complications',
    },
  ],

  // Psychiatry
  schizophrenia: [
    {
      channel: 'Dr. Najeeb Lectures',
      title: 'Antipsychotic Drugs | Typical vs Atypical & Schizophrenia',
      url: 'https://www.youtube.com/watch?v=OtMMSRT6PbI',
      type: 'direct',
      focus: 'Positive/negative symptoms, dopamine tracts, FGAs vs SGAs & EPS/ADRs',
    },
  ],
  depression: [
    {
      channel: 'Dr. Najeeb Lectures',
      title: 'Mood Disorders: Depression, Mania & Bipolar (Dr. Najeeb)',
      url: 'https://www.youtube.com/watch?v=GhILp8TLhyw',
      type: 'direct',
      focus: 'Major depressive disorder, dysthymia, neurobiology & clinical criteria',
    },
  ],
  'bipolar-disorder': [
    {
      channel: 'Dr. Najeeb Lectures',
      title: 'Mood Disorders: Bipolar, Mania, Hypomania & Depression',
      url: 'https://www.youtube.com/watch?v=GhILp8TLhyw',
      type: 'direct',
      focus: 'Differentiating Bipolar I vs II, cyclothymia & clinical phases',
    },
  ],

  // Oncology
  'breast-cancer': [
    {
      channel: 'Ninja Nerd',
      title: 'Breast Cancer | Clinical Medicine',
      url: 'https://www.youtube.com/watch?v=a1Ttvmt-NG8',
      type: 'direct',
      focus: 'BRCA, ER/PR/HER2 subtypes, staging, endocrine & targeted therapies',
    },
  ],
  'lung-cancer': [
    {
      channel: 'Ninja Nerd',
      title: 'Lung Cancer | Clinical Medicine',
      url: 'https://www.youtube.com/watch?v=41rLAXnlVq4',
      type: 'direct',
      focus: 'NSCLC vs SCLC, driver mutations, paraneoplastic syndromes & treatment',
    },
  ],
  'colorectal-cancer': [
    {
      channel: 'Ninja Nerd',
      title: 'Colorectal Cancer | Clinical Medicine',
      url: 'https://www.youtube.com/watch?v=HjIQy8FycKA',
      type: 'direct',
      focus: 'Adenoma-carcinoma sequence, Lynch/FAP, screening & chemo/biologics',
    },
  ],

  // Pharmacology Modules (max 2 distinct verified direct videos per instructor per module)
  'ans-pharmacology': [
    {
      channel: 'Ninja Nerd',
      title: 'Autonomic Pharmacology | Cholinergic Agonists',
      url: 'https://www.youtube.com/watch?v=lCJke5YtZZo',
      type: 'direct',
      focus: 'Direct muscarinic & indirect AChE inhibitor mechanisms and toxicities',
    },
    {
      channel: 'Ninja Nerd',
      title: 'Autonomic Pharmacology | Adrenergic Agonists & Antagonists',
      url: 'https://www.youtube.com/watch?v=cL5KSzAvB64',
      type: 'direct',
      focus: 'α1, α2, β1, β2 receptor profiles, vasopressors & bronchodilators',
    },
    {
      channel: 'Dr. Najeeb Lectures',
      title: 'Autonomic Nervous System | Neuroanatomy (Dr. Najeeb)',
      url: 'https://www.youtube.com/watch?v=TDgD2ZE7_S4',
      type: 'direct',
      focus: 'Sympathetic vs parasympathetic outflows & organ responses',
    },
  ],
  'cardiovascular-pharmacology': [
    {
      channel: 'Ninja Nerd',
      title: 'Drugs for Heart Failure | Pharmacology',
      url: 'https://www.youtube.com/watch?v=tRWHm33ZXNw',
      type: 'direct',
      focus: 'RAAS blockade, beta-blockers, ARNI, MRAs, diuretics & inotropes',
    },
    {
      channel: 'Ninja Nerd',
      title: 'Antiarrhythmic Drugs | Pharmacology',
      url: 'https://www.youtube.com/watch?v=VgqbICq8ZZk',
      type: 'direct',
      focus: 'Action potential phases & Vaughan-Williams antiarrhythmic classes',
    },
    {
      channel: 'Dr. Najeeb Lectures',
      title: 'Hypertension & Blood Pressure Regulation (Part 1)',
      url: 'https://www.youtube.com/watch?v=7nR3wEoncRs',
      type: 'direct',
      focus: 'CO × TPR hemodynamics, RAAS & short/long-term BP control',
    },
    {
      channel: 'Dr. Najeeb Lectures',
      title: 'Pharmacological Management of Heart Failure',
      url: 'https://www.youtube.com/watch?v=k-L7LA_KL0c',
      type: 'direct',
      focus: 'ACEi, ARBs, beta-blockers & diuretic mechanisms in CHF',
    },
  ],
  'endocrine-pharmacology': [
    {
      channel: 'Dr. Najeeb Lectures',
      title: 'Insulin Function, Synthesis & Regulation (Dr. Najeeb)',
      url: 'https://www.youtube.com/watch?v=OF0UPWIVQC8',
      type: 'direct',
      focus: 'Endogenous insulin physiology & glucose homeostasis',
    },
    {
      channel: 'Dr. Najeeb Lectures',
      title: 'Insulin Signal Transduction Pathway (Dr. Najeeb)',
      url: 'https://www.youtube.com/watch?v=FQljDeYm3N2',
      type: 'direct',
      focus: 'Tyrosine kinase receptor cascade & GLUT-4 translocation',
    },
    {
      channel: 'Ninja Nerd',
      title: 'Synthesis of Thyroid Hormone & Drug Targets',
      url: 'https://www.youtube.com/watch?v=BeI0-xw_cSQ',
      type: 'direct',
      focus: 'Thyroid hormone biochemistry & antithyroid drug targets',
    },
    {
      channel: 'Ninja Nerd',
      title: 'Hyperthyroidism | Clinical Medicine',
      url: 'https://www.youtube.com/watch?v=epWJ2v5qy5E',
      type: 'direct',
      focus: 'Graves’ disease, thyroid storm & antithyroid pharmacology',
    },
  ],
  'cns-pharmacology': [
    {
      channel: 'Ninja Nerd',
      title: 'Drugs for Epilepsy | Pharmacology',
      url: 'https://www.youtube.com/watch?v=rWSkwNfG2bc',
      type: 'direct',
      focus: 'Antiseizure mechanisms (Na+, Ca2+, SV2A, GABA) & toxicities',
    },
    {
      channel: 'Ninja Nerd',
      title: 'Migraine Medications | Pharmacology',
      url: 'https://www.youtube.com/watch?v=Vsh99sirx60',
      type: 'direct',
      focus: 'Triptans, CGRP antagonists/mAbs, NSAIDs & preventive therapy',
    },
    {
      channel: 'Dr. Najeeb Lectures',
      title: 'Antipsychotic Drugs | Typical vs Atypical (Dr. Najeeb)',
      url: 'https://www.youtube.com/watch?v=OtMMSRT6PbI',
      type: 'direct',
      focus: 'FGAs vs SGAs, D2/5-HT2A pathways, EPS & metabolic ADRs',
    },
    {
      channel: 'Dr. Najeeb Lectures',
      title: 'Mood Disorders: Depression, Mania & Bipolar (Dr. Najeeb)',
      url: 'https://www.youtube.com/watch?v=GhILp8TLhyw',
      type: 'direct',
      focus: 'Neurobiology of depression, mania & mood-stabilizing drugs',
    },
  ],
  'antimicrobial-pharmacology': [
    {
      channel: 'Ninja Nerd',
      title: 'Antibiotics | Complete Pharmacology Lecture',
      url: 'https://www.youtube.com/watch?v=GGtwJ-SGXTA',
      type: 'direct',
      focus: 'Cell wall, 30S/50S protein, DNA synthesis inhibitors, coverage & ADRs',
    },
    {
      channel: 'Ninja Nerd',
      title: 'CNS Infections & Empiric Antimicrobial Therapy',
      url: 'https://www.youtube.com/watch?v=Tg76jhm8KPI',
      type: 'direct',
      focus: 'Meningeal penetration, age-based regimens & adjunct dexamethasone',
    },
  ],
};

// Deduplicates by URL and caps at max 2 distinct direct videos per instructor.
function sanitizeDirectLectures(list: VideoLectureLink[] | undefined): VideoLectureLink[] {
  if (!list || list.length === 0) return [];
  const seenUrls = new Set<string>();
  const channelCounts = new Map<string, number>();
  const clean: VideoLectureLink[] = [];

  for (const item of list) {
    if (item.type !== 'direct') continue;
    if (seenUrls.has(item.url)) continue;
    const count = channelCounts.get(item.channel) ?? 0;
    if (count >= 2) continue;
    seenUrls.add(item.url);
    channelCounts.set(item.channel, count + 1);
    clean.push(item);
  }
  return clean;
}

export function getDiseaseVideoResources(diseaseId: string, diseaseTitle: string): {
  ninjaNerd: VideoLectureLink[];
  additionalLectures: VideoLectureLink[];
} {
  const ninjaNerd = sanitizeDirectLectures(VERIFIED_PRIMARY_LECTURES[diseaseId]);

  const additionalLectures: VideoLectureLink[] = [
    {
      channel: 'Osmosis',
      title: `${diseaseTitle} — Visual Summary`,
      url: ytSearch(`Osmosis ${diseaseTitle} causes symptoms diagnosis treatment`),
      type: 'search',
      focus: 'Concise visual pathophysiology, signs, symptoms & treatment overview',
    },
    {
      channel: 'Speed Pharmacology',
      title: `${diseaseTitle} — Drug Review`,
      url: ytSearch(`Speed Pharmacology ${diseaseTitle} drugs`),
      type: 'search',
      focus: 'Rapid pharmacology recap of drug classes, mechanisms & ADRs',
    },
  ];

  return { ninjaNerd, additionalLectures };
}

export function getPharmaVideoResources(moduleId: string, moduleTitle: string): {
  ninjaNerd: VideoLectureLink[];
  additionalLectures: VideoLectureLink[];
} {
  const ninjaNerd = sanitizeDirectLectures(VERIFIED_PRIMARY_LECTURES[moduleId]);

  const additionalLectures: VideoLectureLink[] = [
    {
      channel: 'Speed Pharmacology',
      title: `${moduleTitle} — High-Yield Review`,
      url: ytSearch(`Speed Pharmacology ${moduleTitle}`),
      type: 'search',
      focus: 'Fast animated recap of classifications, prototypes, MOAs & toxicities',
    },
    {
      channel: 'Medicosis Perfectionalis',
      title: `${moduleTitle} — Board Deep Dive`,
      url: ytSearch(`Medicosis Perfectionalis ${moduleTitle}`),
      type: 'search',
      focus: 'Mnemonic-rich breakdown for Pharm.D / NAPLEX / SPLE / OPRA exams',
    },
  ];

  return { ninjaNerd, additionalLectures };
}
