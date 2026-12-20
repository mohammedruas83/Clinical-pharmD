import { DetailedChapterData } from './detailedNotesA';

export const DETAILED_NOTES_B: Record<string, DetailedChapterData> = {
  'acute-kidney-injury': {
    pathoFlowTitle: 'Prerenal, Intrinsic (ATN) & Postrenal Injury Mechanisms in AKI',
    pathoStages: [
      { stage: 'Prerenal', title: 'Reduced Renal Perfusion (Intact Parenchyma)', detail: 'Hypovolemia, HF, sepsis, NSAIDs (constrict afferent), or ACEi/ARB (dilate efferent) sharply reduce filtration pressure.', drugTarget: 'Stop NSAIDs / give Isotonic Crystalloids' },
      { stage: 'Ischemia / Toxin', title: 'Prolonged Hypoxia or Direct Tubular Nephrotoxin', detail: 'Aminoglycosides, vancomycin + pip-tazo, cisplatin, contrast, or myoglobin deplete tubular ATP and generate ROS.', drugTarget: 'Stop offending nephrotoxins immediately' },
      { stage: 'ATN', title: 'Tubular Epithelial Necrosis & Sloughing', detail: 'Dead epithelial cells detach, forming muddy brown granular casts that obstruct lumens and allow back-leak of filtrate.' },
      { stage: 'Drug Retention', title: 'Impaired Renal Drug Clearance & Toxicity', detail: 'Accumulation of cefepime (neurotoxicity), metformin (lactic acidosis), enoxaparin (bleeding), and K+/H+ causes severe harm.', drugTarget: 'Daily renal dose audit + AUC/TDM monitoring' },
      { stage: 'Resolution / RRT', title: 'Tubular Regeneration vs Dialysis Criteria (AEIOU)', detail: 'Refractory Acidosis, Electrolytes (K+), Intoxications, Overload, or Uremia mandate renal replacement therapy.' }
    ],
    detailedPathoNarrative: 'Differentiating prerenal azotemia from intrinsic Acute Tubular Necrosis (ATN) guides immediate fluid and drug choices. In prerenal injury, intact tubules avidly reabsorb sodium and urea (BUN:SCr >20:1, FENa <1%, hyaline casts). Once ischemia/toxins destroy tubular cells (ATN), tubules lose reabsorptive capacity (BUN:SCr <15:1, FENa >2%, muddy brown casts). Remember: Cockcroft-Gault assumes steady-state creatinine—during acute daily rises, actual GFR is often far LOWER than calculated!',
    etiologyBullets: [
      'Prerenal (~60–70%): Dehydration, sepsis, hemorrhage, HFrEF, cirrhosis, "triple whammy" (ACEi/ARB + diuretic + NSAID).',
      'Intrinsic (~25–35%): ATN (ischemia, vancomycin+pip-tazo, aminoglycosides, amphotericin B), AIN (beta-lactams, PPIs, NSAIDs), glomerulonephritis.',
      'Postrenal (~5–10%): BPH, nephrolithiasis, pelvic tumor, neurogenic bladder.'
    ],
    signsSymptoms: {
      classic: ['Oliguria (<400 mL/day) or non-oliguric rise in SCr', 'Peripheral edema, elevated JVP, weight gain', 'Fatigue, nausea, loss of appetite'],
      severeOrRedFlags: ['Flash pulmonary edema / hypoxia', 'Peaked T waves, widened QRS (hyperkalemia emergency)', 'Confusion, pericarditis, asterixis (uremic emergency)']
    },
    dosingTable: [
      { drug: 'Isotonic Crystalloid (LR)', drugClass: 'Volume Resuscitation', initialDose: '250–1,000 mL boluses', targetMaxDose: 'Stop if overload', routeFreq: 'IV PRN', keyNote: 'Effective ONLY in prerenal hypovolemia' },
      { drug: 'Calcium Gluconate', drugClass: 'Myocardial Stabilizer', initialDose: '1–2 g IV over 2–5 min', targetMaxDose: 'Repeat if ECG persists', routeFreq: 'IV STAT', keyNote: 'FIRST drug for hyperkalemia w/ ECG changes' },
      { drug: 'Regular Insulin + D50W', drugClass: 'Intracellular K+ Shift', initialDose: '5–10 U IV + 25 g dextrose', targetMaxDose: 'Monitor BG q1h', routeFreq: 'IV push', keyNote: 'Use 5 units in severe CKD (hypoglycemia risk!)' }
    ],
    diagnosticThresholds: [
      'KDIGO Stage 1: SCr rise ≥0.3 mg/dL in 48 h OR 1.5–1.9× baseline.',
      'Stage 2: 2.0–2.9× baseline | Stage 3: ≥3.0× baseline, SCr ≥4.0, or dialysis started.',
      'AEIOU Dialysis Triggers: Acidosis, Electrolytes, Intoxications, Overload, Uremia.'
    ],
    pharmacistSafetyAlerts: [
      'Switch piperacillin-tazobactam to cefepime/meropenem when combined with vancomycin to reduce AKI.',
      'Do NOT use loop diuretics to "prevent" or "treat" AKI itself—use ONLY for volume overload.'
    ]
  },

  epilepsy: {
    pathoFlowTitle: 'Excitatory–Inhibitory Imbalance & Seizure Propagation',
    pathoStages: [
      { stage: 'Trigger', title: 'Structural Lesion, Genetic Channelopathy or Metabolic Insult', detail: 'Cortical scar, tumor, stroke, hypoxia, sleep deprivation, or ion channel mutation lowers seizure threshold.' },
      { stage: 'Imbalance', title: 'Excess Glutamate vs Deficient GABA Inhibition', detail: 'Neuronal networks shift toward hyperexcitability and lose surrounding GABAergic inhibitory braking.', drugTarget: 'Valproate, Benzodiazepines (GABA-A), Barbiturates' },
      { stage: 'Bursting', title: 'Paroxysmal Depolarization Shift (Na+/Ca2+ Influx)', detail: 'Sustained opening of voltage-gated Na+ channels (focal/GTC) or thalamic T-type Ca2+ channels (absence) causes repetitive firing.', drugTarget: 'Lamotrigine, Phenytoin, Carbamazepine (Na+); Ethosuximide (T-type Ca2+)' },
      { stage: 'Sync', title: 'Hypersynchronous Network Spread', detail: 'Abnormal vesicle release propagates impulses to motor/limbic cortices.', drugTarget: 'Levetiracetam (SV2A synaptic vesicle modulation)' },
      { stage: 'Status', title: 'Sustained Seizure ≥5 min (Status Epilepticus)', detail: 'Prolonged firing triggers ATP depletion, acidosis, hyperthermia, and permanent neuronal injury.', drugTarget: 'IV Lorazepam FIRST → IV Levetiracetam / Fosphenytoin / Valproate' }
    ],
    detailedPathoNarrative: 'Matching antiseizure drug mechanism to seizure classification prevents dangerous worsening: narrow-spectrum Na+ channel blockers (carbamazepine, phenytoin) control focal seizures brilliantly, yet can PARADOXICALLY exacerbate absence and myoclonic seizures! Meanwhile, phenytoin displays zero-order (saturable) elimination at therapeutic levels, causing disproportionate toxicity from tiny dose increments.',
    etiologyBullets: [
      'Genetic/idiopathic channelopathies (childhood absence, juvenile myoclonic epilepsy).',
      'Acquired structural causes: Stroke (most common in older adults), head trauma, CNS tumors, meningitis/encephalitis.',
      'Provoked mimics (treat cause, not lifelong epilepsy): hypoglycemia, severe hyponatremia, alcohol/BZD withdrawal.'
    ],
    signsSymptoms: {
      classic: ['Focal: unilateral jerking, sensory aura, lip-smacking/automatisms, brief impaired awareness', 'Generalized tonic-clonic: rhythmic stiffening/jerking, tongue biting, post-ictal confusion', 'Absence: sudden brief staring spells (<15 s) with zero post-ictal confusion'],
      severeOrRedFlags: ['Status Epilepticus: continuous seizure ≥5 min or recurrent without regaining consciousness = EMERGENCY!']
    },
    dosingTable: [
      { drug: 'Levetiracetam', drugClass: 'SV2A Binder', initialDose: '500 mg BID', targetMaxDose: '1,500 mg BID', routeFreq: 'PO/IV BID', keyNote: 'Minimal drug interactions; mood/irritability SE' },
      { drug: 'Lamotrigine', drugClass: 'Na+ Blocker', initialDose: '25 mg daily (slow!)', targetMaxDose: '100–200 mg BID', routeFreq: 'PO daily/BID', keyNote: 'SJS/TEN rash! HALVE dose w/ valproate!' },
      { drug: 'Ethosuximide', drugClass: 'T-Type Ca2+ Blocker', initialDose: '250 mg BID', targetMaxDose: '1,500 mg/day', routeFreq: 'PO BID', keyNote: 'FIRST-LINE isolated absence seizures' },
      { drug: 'Lorazepam', drugClass: 'Benzodiazepine', initialDose: '4 mg IV (0.1 mg/kg)', targetMaxDose: 'May repeat × 1', routeFreq: 'IV STAT', keyNote: 'FIRST-LINE status epilepticus' }
    ],
    diagnosticThresholds: [
      'Epilepsy: ≥2 unprovoked seizures >24 h apart, OR 1 unprovoked seizure with ≥60% 10-yr recurrence risk.',
      'Phenytoin therapeutic trough: Total 10–20 mcg/mL (Free 1–2 mcg/mL; correct for low albumin!).'
    ],
    pharmacistSafetyAlerts: [
      'Avoid valproate in pregnancy/childbearing potential (neural tube defects & cognitive decline).',
      'Screen HLA-B*1502 before starting carbamazepine in patients of Asian ancestry (SJS/TEN boxed warning).',
      'Corrected Phenytoin = Measured / [(0.2 × Albumin) + 0.1] (0.1 in ESRD).'
    ]
  },

  schizophrenia: {
    pathoFlowTitle: 'Dopamine & Serotonin Pathway Hypothesis of Schizophrenia',
    pathoStages: [
      { stage: 'Mesolimbic', title: 'Excess Dopamine (D2) in Mesolimbic Tract', detail: 'Hyperdopaminergic firing drives hallucinations, delusions, and disorganized speech (positive symptoms).', drugTarget: 'All Antipsychotics (D2 receptor antagonism)' },
      { stage: 'Mesocortical', title: 'Reduced Dopamine in Mesocortical Tract', detail: 'Deficient prefrontal D1/D2 signaling contributes to flat affect, avolition, alogia, and cognitive impairment (negative symptoms).', drugTarget: 'SGAs (5-HT2A blockade improves dopamine balance)' },
      { stage: 'Nigrostriatal', title: 'D2 Blockade → Extrapyramidal Symptoms (EPS)', detail: 'Excessive striatal D2 occupancy (>80%) precipitates dystonia, akathisia, parkinsonism, and tardive dyskinesia.', drugTarget: 'Favor SGAs (lower EPS); treat acute EPS w/ benztropine' },
      { stage: 'Tuberoinfund.', title: 'Pituitary D2 Blockade → Prolactin Elevation', detail: 'Loss of tonic dopamine inhibition raises prolactin causing galactorrhea, amenorrhea, and bone loss (highest: risperidone/paliperidone).' },
      { stage: 'Resistant', title: 'Treatment-Resistant Disease (≥2 Failed Trials)', detail: 'Persistent psychosis despite adequate dose/duration warrants clozapine (unique 5-HT2A/D4/M1 profile).', drugTarget: 'Clozapine (mandatory ANC REMS monitoring!)' }
    ],
    detailedPathoNarrative: 'Therapeutic vs adverse effects of antipsychotics map directly to the four dopaminergic tracts. Second-generation antipsychotics (SGAs) antagonize 5-HT2A receptors in addition to D2, moderating EPS and hyperprolactinemia—at the trade-off of metabolic syndrome (highest with olanzapine and clozapine; lowest with aripiprazole, ziprasidone, and lurasidone).',
    etiologyBullets: [
      'Strong polygenic heritability, neurodevelopmental insults, prenatal infection/hypoxia.',
      'Environmental triggers: Heavy adolescent cannabis use, urban stressors, severe psychosocial trauma.'
    ],
    signsSymptoms: {
      classic: ['Positive: Auditory hallucinations, persecutory delusions, loose associations', 'Negative: Flat affect, poverty of speech (alogia), anhedonia, avolition', 'Cognitive: Impaired working memory and executive function'],
      severeOrRedFlags: ['Neuroleptic Malignant Syndrome (NMS): high fever, LEAD-PIPE rigidity, autonomic instability, wildly elevated CK = EMERGENCY!', 'Clozapine agranulocytosis (fever/sore throat → immediate ANC!) or myocarditis (chest pain/tachycardia)']
    },
    dosingTable: [
      { drug: 'Risperidone', drugClass: 'SGA (5-HT2A/D2)', initialDose: '1–2 mg/day', targetMaxDose: '4–6 mg/day', routeFreq: 'PO daily/BID', keyNote: 'Highest prolactin rise among SGAs' },
      { drug: 'Aripiprazole', drugClass: 'Partial D2 Agonist', initialDose: '10–15 mg/day', targetMaxDose: '30 mg/day', routeFreq: 'PO daily', keyNote: 'Lowest metabolic risk; akathisia SE' },
      { drug: 'Olanzapine', drugClass: 'SGA', initialDose: '5–10 mg/day', targetMaxDose: '20 mg/day', routeFreq: 'PO QHS', keyNote: 'HIGHEST weight/diabetes risk; CYP1A2 (smoking!)' },
      { drug: 'Clozapine', drugClass: 'Gold-Std Resistant SGA', initialDose: '12.5 mg/day', targetMaxDose: '300–450 mg/day', routeFreq: 'PO BID', keyNote: 'ANC REMS, seizures, myocarditis, severe constipation' }
    ],
    diagnosticThresholds: [
      'DSM-5: ≥2 core symptoms ≥1 month with total disturbance ≥6 months.',
      'Clozapine baseline ANC ≥1,500/uL (hold if ANC <1,000/uL in general population).'
    ],
    pharmacistSafetyAlerts: [
      'Boxed Warning: ALL antipsychotics increase mortality in elderly patients with dementia-related psychosis.',
      'Smoking induces CYP1A2—abrupt cessation causes toxic clozapine and olanzapine accumulation!'
    ]
  },

  depression: {
    pathoFlowTitle: 'Monoamine, Neuroplasticity & Stress-Axis Model of Depression',
    pathoStages: [
      { stage: 'Stress', title: 'Chronic Stress & HPA Axis Hyperactivity', detail: 'Persistent cortisol elevation downregulates hippocampal neurogenesis and brain-derived neurotrophic factor (BDNF).' },
      { stage: 'Monoamines', title: 'Depleted Synaptic 5-HT, NE & Dopamine Signaling', detail: 'Reduced monoaminergic transmission across prefrontal-limbic circuits produces persistent low mood, anhedonia, and fatigue.', drugTarget: 'SSRIs (SERT), SNRIs (SERT+NET), Bupropion (NET+DAT)' },
      { stage: 'Lag Period', title: 'Receptor Downregulation & BDNF Recovery (4–6 wk)', detail: 'Although synaptic serotonin rises within hours, clinical mood remission requires weeks for inhibitory autoreceptor desensitization.', drugTarget: 'Counsel adherence for 4–6 weeks!' },
      { stage: 'Maintenance', title: 'Remission & Relapse Prevention', detail: 'Continue antidepressant ≥4–9 months after first episode remission (longer/indefinite if ≥3 episodes).' }
    ],
    detailedPathoNarrative: 'Always screen for past manic/hypomanic episodes BEFORE prescribing an antidepressant—unopposed antidepressants in unrecognized bipolar disorder can precipitate rapid mania or suicidality. Also inspect cancer/cardiac comedications: strong CYP2D6 inhibitors (paroxetine, fluoxetine) block conversion of tamoxifen to active endoxifen, compromising breast cancer survival.',
    etiologyBullets: [
      'Genetic vulnerability, childhood adversity, chronic medical illness (stroke, MI, cancer, chronic pain).',
      'Depressogenic Drugs: Beta-blockers (mild/lipophilic), systemic steroids, isotretinoin, interferon, chronic alcohol/benzodiazepines.'
    ],
    signsSymptoms: {
      classic: ['SIGECAPS (≥5 for ≥2 weeks, including depressed mood or anhedonia): Sleep, Interest, Guilt, Energy, Concentration, Appetite, Psychomotor, Suicidal thoughts'],
      severeOrRedFlags: ['Active suicidal ideation with plan/intent = immediate psychiatric safety intervention', 'Serotonin Syndrome (hyperreflexia, clonus, hyperthermia, agitation — distinct from NMS lead-pipe rigidity!)']
    },
    dosingTable: [
      { drug: 'Sertraline', drugClass: 'SSRI', initialDose: '50 mg (25 mg anxiety)', targetMaxDose: '200 mg', routeFreq: 'PO daily', keyNote: 'Preferred post-MI & breastfeeding; GI loose stools' },
      { drug: 'Escitalopram', drugClass: 'SSRI', initialDose: '10 mg (5 mg anxiety)', targetMaxDose: '20 mg', routeFreq: 'PO daily', keyNote: 'Very clean drug-interaction profile' },
      { drug: 'Venlafaxine ER', drugClass: 'SNRI', initialDose: '37.5–75 mg', targetMaxDose: '225 mg', routeFreq: 'PO daily w/ food', keyNote: 'Monitor BP; safe w/ tamoxifen; withdrawal risk' },
      { drug: 'Bupropion XL', drugClass: 'NDRI', initialDose: '150 mg', targetMaxDose: '300–450 mg', routeFreq: 'PO daily AM', keyNote: 'NO sexual SEs; CONTRAINDICATED in seizures/bulimia' }
    ],
    diagnosticThresholds: [
      'PHQ-9: 5–9 mild | 10–14 moderate | 15–19 mod-severe | 20–27 severe | <5 remission.'
    ],
    pharmacistSafetyAlerts: [
      'Boxed warning: monitor closely for worsening mood/suicidality in patients ≤24 yr during early weeks.',
      'Enforce 14-day MAOI washout (5 WEEKS after fluoxetine!).',
      'Citalopram MAX dose is 20 mg/day in adults >60 years (QTc prolongation).'
    ]
  }
};
