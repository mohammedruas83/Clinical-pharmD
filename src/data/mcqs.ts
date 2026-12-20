import { McqItem } from '../types';

export const BUILTIN_MCQS: McqItem[] = [
  {
    id: 'mcq-01', subject: 'Pharmacotherapeutics', examStyle: 'NAPLEX', difficulty: 'Moderate',
    question: 'A 62-year-old man with HFrEF (LVEF 30%) currently takes lisinopril 20 mg daily, carvedilol 12.5 mg BID, spironolactone 25 mg daily, and furosemide 40 mg daily. His cardiologist plans to transition lisinopril to sacubitril/valsartan. Which intervention is mandatory?',
    options: ['Stop lisinopril and wait 36 hours before starting sacubitril/valsartan', 'Stop carvedilol 24 hours before starting sacubitril/valsartan', 'Start sacubitril/valsartan immediately while overlapping lisinopril for 3 days', 'Switch spironolactone to eplerenone before starting ARNI'],
    correctIndex: 0,
    explanation: 'A strict 36-hour washout is mandatory when switching between an ACE inhibitor and sacubitril/valsartan to prevent overlapping bradykinin accumulation and life-threatening angioedema.',
    wrongExplanations: ['Correct answer.', 'Carvedilol should NOT be stopped; it is an evidence-based HFrEF pillar.', 'Overlapping ACEi and ARNI is strictly contraindicated due to angioedema risk.', 'Switching MRAs is unnecessary unless gynecomastia occurs.'],
    published: true
  },
  {
    id: 'mcq-02', subject: 'Pharmacology', examStyle: 'SPLE', difficulty: 'Easy',
    question: 'Which beta-blocker formulation does NOT have proven mortality reduction in chronic HFrEF?',
    options: ['Carvedilol', 'Metoprolol succinate (ER)', 'Bisoprolol', 'Metoprolol tartrate (IR)'],
    correctIndex: 3,
    explanation: 'Only carvedilol, metoprolol succinate (extended-release), and bisoprolol have demonstrated mortality reduction in HFrEF randomized trials.',
    wrongExplanations: ['Carvedilol has strong mortality benefit in HFrEF.', 'Metoprolol succinate XL provides steady 24-hour blockade and mortality benefit.', 'Bisoprolol has proven mortality reduction in HFrEF.', 'Correct answer. Metoprolol tartrate IR lacks sustained mortality trial evidence in HFrEF.'],
    published: true
  },
  {
    id: 'mcq-03', subject: 'Clinical Case', examStyle: 'NAPLEX', difficulty: 'Moderate',
    question: 'A 58-year-old male receives a drug-eluting stent for NSTEMI and is prescribed ticagrelor 90 mg BID. What is the maximum appropriate daily maintenance dose of aspirin?',
    options: ['325 mg daily', '162 mg daily', '100 mg daily (81 mg in the US)', 'Aspirin must be completely stopped'],
    correctIndex: 2,
    explanation: 'Maintenance aspirin doses exceeding 100 mg/day reduce the clinical efficacy of ticagrelor (PLATO boxed warning) and elevate bleeding risk.',
    wrongExplanations: ['325 mg daily diminishes ticagrelor efficacy and carries a boxed warning.', '162 mg exceeds the 100 mg/day ceiling.', 'Correct answer.', 'Dual antiplatelet therapy with low-dose aspirin is required after stenting.'],
    published: true
  },
  {
    id: 'mcq-04', subject: 'Pharmacotherapeutics', examStyle: 'DHA', difficulty: 'Moderate',
    question: 'Which antiplatelet agent is strictly contraindicated in patients with a prior history of stroke or transient ischemic attack (TIA)?',
    options: ['Clopidogrel', 'Prasugrel', 'Ticagrelor', 'Low-dose aspirin'],
    correctIndex: 1,
    explanation: 'Prasugrel carries an FDA boxed warning contraindication in patients with prior stroke or TIA due to increased risk of fatal intracranial hemorrhage.',
    wrongExplanations: ['Clopidogrel is commonly used for secondary stroke prevention.', 'Correct answer.', 'Ticagrelor is not contraindicated solely for prior ischemic stroke.', 'Aspirin is first-line for secondary ischemic stroke prevention.'],
    published: true
  },
  {
    id: 'mcq-05', subject: 'Clinical Case', examStyle: 'OPRA', difficulty: 'Moderate',
    question: 'An 81-year-old woman weighing 55 kg with non-valvular atrial fibrillation has a serum creatinine of 1.2 mg/dL. What is the recommended apixaban dose?',
    options: ['5 mg PO twice daily', '2.5 mg PO twice daily', '10 mg PO twice daily', 'Apixaban is contraindicated'],
    correctIndex: 1,
    explanation: 'Apixaban AF dose is reduced to 2.5 mg PO BID when at least TWO of three criteria are met: age ≥80 years, body weight ≤60 kg, or SCr ≥1.5 mg/dL. This patient meets age and weight.',
    wrongExplanations: ['She meets 2 of 3 dose-reduction criteria, so 5 mg BID is excessive.', 'Correct answer.', '10 mg BID is only the 7-day acute DVT/PE loading dose.', 'She has non-valvular AF and no contraindication.'],
    published: true
  },
  {
    id: 'mcq-06', subject: 'Pharmacology', examStyle: 'SPLE', difficulty: 'Easy',
    question: 'Which anticoagulant is mandatory over DOACs in patients with a mechanical prosthetic heart valve?',
    options: ['Apixaban', 'Rivaroxaban', 'Warfarin', 'Edoxaban'],
    correctIndex: 2,
    explanation: 'DOACs are contraindicated in mechanical heart valves due to higher rates of valve thrombosis and stroke; warfarin remains mandatory.',
    wrongExplanations: ['Apixaban is not approved for mechanical valves.', 'Rivaroxaban is contraindicated for mechanical valves.', 'Correct answer.', 'Edoxaban is contraindicated for mechanical valves.'],
    published: true
  },
  {
    id: 'mcq-07', subject: 'Pharmacology', examStyle: 'NAPLEX', difficulty: 'Moderate',
    question: 'A patient on simvastatin 40 mg nightly is newly prescribed amlodipine 5 mg daily. What is the safest pharmacist recommendation?',
    options: ['Continue simvastatin 40 mg nightly unchanged', 'Limit simvastatin to max 20 mg daily or switch to atorvastatin', 'Increase simvastatin to 80 mg daily', 'Add gemfibrozil for additional LDL reduction'],
    correctIndex: 1,
    explanation: 'Amlodipine increases simvastatin systemic exposure, raising myopathy/rhabdomyolysis risk; FDA labeling caps simvastatin at 20 mg/day with amlodipine.',
    wrongExplanations: ['Exceeds FDA 20 mg max interaction limit.', 'Correct answer.', 'Simvastatin 80 mg is strongly restricted and unsafe with amlodipine.', 'Gemfibrozil + statin is contraindicated due to rhabdomyolysis risk.'],
    published: true
  },
  {
    id: 'mcq-08', subject: 'Pharmacotherapeutics', examStyle: 'OPRA', difficulty: 'Easy',
    question: 'Which oral anticoagulant requires 5–10 days of parenteral anticoagulation lead-in before initiating therapy for acute DVT?',
    options: ['Apixaban', 'Rivaroxaban', 'Dabigatran', 'Warfarin monotherapy without bridge'],
    correctIndex: 2,
    explanation: 'Dabigatran and edoxaban require 5–10 days of parenteral anticoagulation lead-in for acute DVT/PE. Apixaban and rivaroxaban do not.',
    wrongExplanations: ['Apixaban starts directly at 10 mg BID x7 days.', 'Rivaroxaban starts directly at 15 mg BID x21 days.', 'Correct answer.', 'Warfarin always requires parenteral bridging initially.'],
    published: true
  },
  {
    id: 'mcq-09', subject: 'Pharmacotherapeutics', examStyle: 'NAPLEX', difficulty: 'Moderate',
    question: 'A patient presents with acute ischemic stroke 90 minutes after last known well. CT shows no bleed, and BP is 198/108 mmHg. What must occur before administering IV alteplase?',
    options: ['Give aspirin 325 mg immediately', 'Lower BP to <185/110 mmHg using IV labetalol or nicardipine', 'Lower BP rapidly to <120/80 mmHg', 'Delay alteplase for 24 hours'],
    correctIndex: 1,
    explanation: 'BP must be reduced below 185/110 mmHg before IV thrombolysis and maintained <180/105 mmHg for 24 hours post-infusion to minimize intracranial hemorrhage risk.',
    wrongExplanations: ['Aspirin must be held for 24 h after alteplase.', 'Correct answer.', 'Overly aggressive BP drop worsens penumbral ischemia.', 'Delaying loses the 4.5-hour thrombolytic window.'],
    published: true
  },
  {
    id: 'mcq-10', subject: 'Clinical Case', examStyle: 'SPLE', difficulty: 'Hard',
    question: 'A 24-year-old arrives in DKA with BG 490 mg/dL, arterial pH 7.12, HCO3- 9 mEq/L, and serum potassium 2.9 mEq/L. After initiating isotonic IV fluids, what is the immediate next step?',
    options: ['Start IV regular insulin infusion immediately', 'Hold insulin and replete potassium until K+ ≥3.3 mEq/L', 'Administer sodium bicarbonate IV push', 'Give subcutaneous insulin glargine immediately'],
    correctIndex: 1,
    explanation: 'Insulin shifts potassium intracellularly; starting insulin when K+ <3.3 mEq/L can trigger fatal cardiac arrhythmias. Replete potassium first!',
    wrongExplanations: ['Dangerous when K+ <3.3 mEq/L.', 'Correct answer.', 'Routine bicarbonate is reserved for pH <6.9.', 'SC basal insulin is given once DKA resolves as an overlap bridge.'],
    published: true
  },
  {
    id: 'mcq-11', subject: 'Pharmacology', examStyle: 'DHA', difficulty: 'Easy',
    question: 'Which laboratory abnormality is associated with long-term metformin therapy and can mimic diabetic peripheral neuropathy?',
    options: ['Vitamin B12 deficiency', 'Hypercalcemia', 'Iron overload', 'Hyponatremia'],
    correctIndex: 0,
    explanation: 'Chronic metformin impairs intestinal vitamin B12 absorption, potentially causing peripheral neuropathy and megaloblastic anemia.',
    wrongExplanations: ['Correct answer.', 'Not caused by metformin.', 'Not associated with metformin.', 'Not a classic metformin effect.'],
    published: true
  },
  {
    id: 'mcq-12', subject: 'Pharmacotherapeutics', examStyle: 'NAPLEX', difficulty: 'Moderate',
    question: 'Which antithyroid agent is preferred during the FIRST trimester of pregnancy for Graves hyperthyroidism?',
    options: ['Methimazole', 'Propylthiouracil (PTU)', 'Radioactive iodine (I-131)', 'Potassium iodide alone'],
    correctIndex: 1,
    explanation: 'PTU is preferred during the first trimester of pregnancy because methimazole carries higher risk of first-trimester embryopathy (aplasia cutis). Switch to methimazole in the 2nd/3rd trimesters.',
    wrongExplanations: ['Preferred after the 1st trimester, not during 1st trimester.', 'Correct answer.', 'Radioactive iodine is strictly contraindicated in pregnancy.', 'Iodide alone does not provide definitive trimester management.'],
    published: true
  },
  {
    id: 'mcq-13', subject: 'Pharmacology', examStyle: 'OPRA', difficulty: 'Easy',
    question: 'How long should levothyroxine be separated from calcium carbonate or iron supplements?',
    options: ['30 minutes', '1 hour', 'At least 4 hours', 'No separation is needed'],
    correctIndex: 2,
    explanation: 'Multivalent cations (calcium, iron, magnesium, aluminum) bind levothyroxine in the GI tract and markedly reduce its absorption; separate by at least 4 hours.',
    wrongExplanations: ['Insufficient separation.', 'Insufficient separation.', 'Correct answer.', 'Co-administration causes treatment failure and rising TSH.'],
    published: true
  },
  {
    id: 'mcq-14', subject: 'Pharmacology', examStyle: 'SPLE', difficulty: 'Moderate',
    question: 'Why must SGLT2 inhibitors (e.g., empagliflozin) be held 3–4 days before scheduled major surgery?',
    options: ['Risk of severe hypertension', 'Risk of euglycemic diabetic ketoacidosis (euDKA)', 'Risk of acute pulmonary fibrosis', 'Risk of prolonged neuromuscular blockade'],
    correctIndex: 1,
    explanation: 'Surgical stress and perioperative fasting combined with SGLT2i therapy precipitate euglycemic DKA even when serum glucose remains <200–250 mg/dL.',
    wrongExplanations: ['SGLT2i lower BP modestly.', 'Correct answer.', 'Not associated with SGLT2i.', 'Not associated with SGLT2i.'],
    published: true
  },
  {
    id: 'mcq-15', subject: 'Pharmacotherapeutics', examStyle: 'DHA', difficulty: 'Easy',
    question: 'What is the maximum safe 24-hour sodium correction rate in chronic hyponatremia to prevent osmotic demyelination syndrome?',
    options: ['≤6–8 mEq/L per 24 hours', '≤15 mEq/L per 24 hours', '≤20 mEq/L per 24 hours', 'Correct as fast as possible'],
    correctIndex: 0,
    explanation: 'Rapid overcorrection of chronic hyponatremia triggers irreversible osmotic demyelination syndrome (ODS); cap rise at ≤6–8 mEq/L per 24 hours.',
    wrongExplanations: ['Correct answer.', 'Excessively rapid; high ODS risk.', 'Extremely dangerous.', 'Emergency rapid rise is limited to small initial 4–6 mEq/L shifts only in acute severe symptomatic hyponatremia.'],
    published: true
  },
  {
    id: 'mcq-16', subject: 'Clinical Case', examStyle: 'NAPLEX', difficulty: 'Moderate',
    question: 'A patient with CKD presents with serum K+ 6.9 mEq/L and peaked T waves on ECG. Which medication should be administered FIRST?',
    options: ['Oral patiromer', 'IV calcium gluconate', 'IV regular insulin alone', 'Loop diuretic orally'],
    correctIndex: 1,
    explanation: 'IV calcium gluconate immediately stabilizes the cardiac cell membrane against ventricular fibrillation within 1–3 minutes (though it does not lower serum potassium).',
    wrongExplanations: ['Too slow for emergent ECG changes.', 'Correct answer.', 'Insulin requires dextrose and takes 15–30 minutes to shift K+.', 'Too slow for acute ECG changes.'],
    published: true
  },
  {
    id: 'mcq-17', subject: 'Pharmacotherapeutics', examStyle: 'SPLE', difficulty: 'Moderate',
    question: 'Before initiating an erythropoiesis-stimulating agent (ESA) in CKD anemia (Hgb 8.8 g/dL, ferritin 95 ng/mL, TSAT 15%), what is the essential first step?',
    options: ['Target hemoglobin 13.5 g/dL', 'Replete iron stores first', 'Start warfarin prophylaxis', 'Give vitamin K1'],
    correctIndex: 1,
    explanation: 'Iron must be repleted FIRST when TSAT ≤30% and ferritin ≤500 ng/mL. Moreover, targeting Hgb >11 g/dL with ESAs increases stroke and mortality risk.',
    wrongExplanations: ['Boxed warning against targeting >11 g/dL.', 'Correct answer.', 'Not indicated.', 'Not indicated.'],
    published: true
  },
  {
    id: 'mcq-18', subject: 'Pharmacotherapeutics', examStyle: 'NAPLEX', difficulty: 'Easy',
    question: 'Which antibiotic pair carries a well-documented synergistic increase in acute kidney injury risk compared to vancomycin plus cefepime?',
    options: ['Vancomycin + ceftriaxone', 'Vancomycin + piperacillin-tazobactam', 'Vancomycin + azithromycin', 'Vancomycin + doxycycline'],
    correctIndex: 1,
    explanation: 'Co-administration of vancomycin and piperacillin-tazobactam markedly increases AKI incidence compared with vancomycin plus cefepime or meropenem.',
    wrongExplanations: ['Not strongly synergistic for AKI.', 'Correct answer.', 'Not associated with synergistic AKI.', 'Not associated with synergistic AKI.'],
    published: true
  },
  {
    id: 'mcq-19', subject: 'Pharmacotherapeutics', examStyle: 'DHA', difficulty: 'Easy',
    question: 'Which antibiotic MUST be added to empiric vancomycin plus ceftriaxone for suspected bacterial meningitis in a 64-year-old adult?',
    options: ['Metronidazole', 'Ampicillin', 'Doxycycline', 'Azithromycin'],
    correctIndex: 1,
    explanation: 'Adults >50 years, pregnant patients, and immunocompromised hosts are at risk for Listeria monocytogenes, which is NOT covered by ceftriaxone or vancomycin—add ampicillin 2 g IV q4h.',
    wrongExplanations: ['Does not cover Listeria.', 'Correct answer.', 'Poor CSF meningitis option.', 'No Listeria coverage.'],
    published: true
  },
  {
    id: 'mcq-20', subject: 'Pharmacology', examStyle: 'OPRA', difficulty: 'Easy',
    question: 'Which carbapenem antibiotic lacks reliable activity against Pseudomonas aeruginosa?',
    options: ['Meropenem', 'Imipenem-cilastatin', 'Doripenem', 'Ertapenem'],
    correctIndex: 3,
    explanation: 'Ertapenem lacks clinically useful activity against Pseudomonas aeruginosa and Acinetobacter species.',
    wrongExplanations: ['Covers Pseudomonas.', 'Covers Pseudomonas.', 'Covers Pseudomonas.', 'Correct answer.'],
    published: true
  },
  {
    id: 'mcq-21', subject: 'Pharmacotherapeutics', examStyle: 'SPLE', difficulty: 'Easy',
    question: 'Why is nitrofurantoin inappropriate for treating acute pyelonephritis?',
    options: ['It causes fatal arrhythmias in kidney infection', 'It does not achieve adequate renal parenchymal tissue concentrations', 'It has no activity against E. coli', 'It is only available intravenously'],
    correctIndex: 1,
    explanation: 'Nitrofurantoin (and fosfomycin) concentrate well in bladder urine but fail to achieve therapeutic concentrations in renal tissue or blood.',
    wrongExplanations: ['Incorrect mechanism.', 'Correct answer.', 'Active against most E. coli.', 'Nitrofurantoin is oral only.'],
    published: true
  },
  {
    id: 'mcq-22', subject: 'Pharmacology', examStyle: 'NAPLEX', difficulty: 'Easy',
    question: 'Which antitubercular drug causes peripheral neuropathy that is prevented by co-administering pyridoxine (vitamin B6)?',
    options: ['Rifampin', 'Isoniazid', 'Pyrazinamide', 'Ethambutol'],
    correctIndex: 1,
    explanation: 'Isoniazid interferes with vitamin B6 metabolism, causing dose-related peripheral neuropathy prevented by pyridoxine 25–50 mg/day.',
    wrongExplanations: ['Causes red-orange body fluids and CYP induction.', 'Correct answer.', 'Causes hyperuricemia/gout.', 'Causes optic neuritis (red-green color loss).'],
    published: true
  },
  {
    id: 'mcq-23', subject: 'Pharmacology', examStyle: 'DHA', difficulty: 'Easy',
    question: 'Which 3rd-generation cephalosporin does NOT require renal dose adjustment because of significant biliary elimination?',
    options: ['Ceftazidime', 'Cefdinir', 'Ceftriaxone', 'Cefepime'],
    correctIndex: 2,
    explanation: 'Ceftriaxone undergoes dual renal and biliary clearance, requiring no routine renal dose adjustment even in severe CKD.',
    wrongExplanations: ['Requires renal adjustment.', 'Requires renal adjustment if CrCl <30.', 'Correct answer.', '4th generation; requires strict renal adjustment.'],
    published: true
  },
  {
    id: 'mcq-24', subject: 'Pharmacotherapeutics', examStyle: 'SPLE', difficulty: 'Moderate',
    question: 'Which vasopressor is recommended as FIRST-LINE therapy for septic shock?',
    options: ['Dopamine', 'Norepinephrine', 'Phenylephrine', 'Isoproterenol'],
    correctIndex: 1,
    explanation: 'Surviving Sepsis guidelines strongly recommend norepinephrine as first-line vasopressor (MAP ≥65 mmHg) over dopamine due to lower arrhythmia and mortality risk.',
    wrongExplanations: ['Higher tachyarrhythmia and mortality risk.', 'Correct answer.', 'Reserved only for specific tachycardia scenarios.', 'Not indicated in septic shock.'],
    published: true
  },
  {
    id: 'mcq-25', subject: 'Pharmacology', examStyle: 'OPRA', difficulty: 'Easy',
    question: 'Which agent is inactivated by pulmonary surfactant and therefore CANNOT be used to treat MRSA pneumonia?',
    options: ['Vancomycin', 'Linezolid', 'Daptomycin', 'Ceftaroline'],
    correctIndex: 2,
    explanation: 'Daptomycin is inactivated by alveolar surfactant and must never be used for pneumonia.',
    wrongExplanations: ['Active in MRSA pneumonia.', 'Excellent lung penetration for MRSA pneumonia.', 'Correct answer.', '5th-gen cephalosporin active against MRSA CAP.'],
    published: true
  },
  {
    id: 'mcq-26', subject: 'Pharmacotherapeutics', examStyle: 'NAPLEX', difficulty: 'Moderate',
    question: 'How long must a PPI be held prior to an H. pylori urea breath test or stool antigen test to prevent a false-negative result?',
    options: ['24 hours', '3 days', '2 weeks', 'No hold required'],
    correctIndex: 2,
    explanation: 'PPIs suppress bacterial load and urease activity, requiring at least a 2-week hold (and 4 weeks off antibiotics/bismuth) before non-invasive active H. pylori testing.',
    wrongExplanations: ['Too short.', 'Too short.', 'Correct answer.', 'Causes false-negative results.'],
    published: true
  },
  {
    id: 'mcq-27', subject: 'Pharmacology', examStyle: 'DHA', difficulty: 'Easy',
    question: 'Which PPI has the LEAST CYP2C19 inhibition and is preferred when co-prescribed with clopidogrel?',
    options: ['Omeprazole', 'Esomeprazole', 'Pantoprazole', 'Lansoprazole'],
    correctIndex: 2,
    explanation: 'Clopidogrel requires CYP2C19 bioactivation; omeprazole and esomeprazole strongly inhibit CYP2C19, whereas pantoprazole has minimal interaction.',
    wrongExplanations: ['Strong CYP2C19 inhibitor—avoid.', 'Strong CYP2C19 inhibitor—avoid.', 'Correct answer.', 'Moderate interaction.'],
    published: true
  },
  {
    id: 'mcq-28', subject: 'Clinical Case', examStyle: 'SPLE', difficulty: 'Moderate',
    question: 'Before starting infliximab for moderate-to-severe Crohn disease, which screening tests are mandatory?',
    options: ['TSH and uric acid', 'Latent TB (IGRA/TST) and Hepatitis B serology', 'HbA1c and INR', 'Serum lithium level'],
    correctIndex: 1,
    explanation: 'Anti-TNF biologics carry boxed warnings for reactivation of latent tuberculosis and hepatitis B virus; screen prior to initiating therapy.',
    wrongExplanations: ['Not required pre-infliximab.', 'Correct answer.', 'Not required pre-infliximab.', 'Unrelated.'],
    published: true
  },
  {
    id: 'mcq-29', subject: 'Pharmacotherapeutics', examStyle: 'OPRA', difficulty: 'Easy',
    question: 'Which medication is the preferred first-line therapy for childhood/isolated absence seizures?',
    options: ['Phenytoin', 'Carbamazepine', 'Ethosuximide', 'Gabapentin'],
    correctIndex: 2,
    explanation: 'Ethosuximide blocks thalamic T-type calcium channels and is first-line for isolated absence seizures; carbamazepine/phenytoin can actually worsen them!',
    wrongExplanations: ['Can worsen absence seizures.', 'Can worsen absence seizures.', 'Correct answer.', 'Can worsen absence seizures.'],
    published: true
  },
  {
    id: 'mcq-30', subject: 'Pharmacology', examStyle: 'NAPLEX', difficulty: 'Moderate',
    question: 'Which antiseizure medication exhibits zero-order (saturable) elimination kinetics at therapeutic plasma concentrations?',
    options: ['Levetiracetam', 'Phenytoin', 'Lamotrigine', 'Topiramate'],
    correctIndex: 1,
    explanation: 'Phenytoin saturates hepatic metabolizing enzymes within the therapeutic range, meaning small dose increases produce disproportionately large plasma concentration spikes.',
    wrongExplanations: ['Linear first-order renal clearance.', 'Correct answer.', 'Linear glucuronidation.', 'Linear elimination.'],
    published: true
  },
  {
    id: 'mcq-31', subject: 'Pharmacotherapeutics', examStyle: 'DHA', difficulty: 'Moderate',
    question: 'A 58-year-old man with stable coronary artery disease and prior MI requests an abortive prescription for severe migraines. Which class is safer?',
    options: ['Sumatriptan (triptan)', 'Rizatriptan (triptan)', 'Ubrogepant (CGRP antagonist / gepant)', 'Ergotamine'],
    correctIndex: 2,
    explanation: 'Triptans and ergotamines cause coronary vasoconstriction and are contraindicated in CAD/prior MI. Gepants lack vasoconstrictive risk.',
    wrongExplanations: ['Contraindicated in CAD/MI.', 'Contraindicated in CAD/MI.', 'Correct answer.', 'Contraindicated in CAD/MI.'],
    published: true
  },
  {
    id: 'mcq-32', subject: 'Pharmacology', examStyle: 'SPLE', difficulty: 'Easy',
    question: 'Which antiemetic should be avoided in a hospitalized patient with Parkinson disease?',
    options: ['Ondansetron', 'Metoclopramide', 'Ginger capsules', 'Granisetron'],
    correctIndex: 1,
    explanation: 'Metoclopramide blocks central D2 dopamine receptors and can acutely worsen parkinsonian rigidity and bradykinesia.',
    wrongExplanations: ['Safe 5-HT3 antagonist.', 'Correct answer.', 'Does not block dopamine.', 'Safe 5-HT3 antagonist.'],
    published: true
  },
  {
    id: 'mcq-33', subject: 'Clinical Case', examStyle: 'NAPLEX', difficulty: 'Moderate',
    question: 'A patient with schizophrenia stabilized on clozapine 350 mg/day abruptly quits smoking two packs per day. What is the expected pharmacokinetic impact?',
    options: ['Clozapine levels drop by 50%', 'Clozapine levels rise significantly due to loss of CYP1A2 induction', 'No effect on clozapine', 'ANC immediately triples'],
    correctIndex: 1,
    explanation: 'Polycyclic aromatic hydrocarbons in tobacco smoke induce CYP1A2. Abrupt smoking cessation removes induction, causing toxic accumulation of clozapine (and olanzapine).',
    wrongExplanations: ['Opposite direction.', 'Correct answer.', 'Major clinically significant effect.', 'Incorrect.'],
    published: true
  },
  {
    id: 'mcq-34', subject: 'Pharmacology', examStyle: 'OPRA', difficulty: 'Easy',
    question: 'Which pair of second-generation antipsychotics carries the HIGHEST risk of metabolic syndrome and weight gain?',
    options: ['Aripiprazole and lurasidone', 'Ziprasidone and brexpiprazole', 'Olanzapine and clozapine', 'Haloperidol and fluphenazine'],
    correctIndex: 2,
    explanation: 'Olanzapine and clozapine carry the highest risk of weight gain, dyslipidemia, and diabetes among antipsychotics.',
    wrongExplanations: ['Lowest metabolic risk.', 'Lowest metabolic risk.', 'Correct answer.', 'Higher EPS risk, lower metabolic risk.'],
    published: true
  },
  {
    id: 'mcq-35', subject: 'Pharmacotherapeutics', examStyle: 'DHA', difficulty: 'Easy',
    question: 'Which antidepressant is contraindicated in patients with a seizure disorder or bulimia nervosa?',
    options: ['Sertraline', 'Escitalopram', 'Bupropion', 'Venlafaxine'],
    correctIndex: 2,
    explanation: 'Bupropion lowers the seizure threshold in a dose-dependent manner and is contraindicated in seizure disorders, anorexia, and bulimia.',
    wrongExplanations: ['Safe option.', 'Safe option.', 'Correct answer.', 'Not strictly contraindicated.'],
    published: true
  },
  {
    id: 'mcq-36', subject: 'Pharmacology', examStyle: 'SPLE', difficulty: 'Moderate',
    question: 'Which combination of common medications can precipitate severe lithium toxicity?',
    options: ['Acetaminophen and loratadine', 'Ibuprofen, lisinopril, and HCTZ', 'Omeprazole and levothyroxine', 'Amlodipine and atorvastatin'],
    correctIndex: 1,
    explanation: 'NSAIDs, ACE inhibitors/ARBs, and thiazide diuretics all decrease renal lithium clearance and significantly increase serum lithium concentrations.',
    wrongExplanations: ['No significant effect.', 'Correct answer.', 'No major lithium surge.', 'No major lithium interaction.'],
    published: true
  },
  {
    id: 'mcq-37', subject: 'Clinical Case', examStyle: 'NAPLEX', difficulty: 'Moderate',
    question: 'A 50-year-old woman on tamoxifen for breast cancer needs treatment for depression and hot flashes. Which antidepressant is the BEST choice?',
    options: ['Paroxetine', 'Fluoxetine', 'Venlafaxine', 'Bupropion'],
    correctIndex: 2,
    explanation: 'Paroxetine, fluoxetine, and bupropion strongly inhibit CYP2D6, preventing tamoxifen conversion to active endoxifen. Venlafaxine minimally affects CYP2D6 and treats hot flashes!',
    wrongExplanations: ['Strong CYP2D6 inhibitor—avoid.', 'Strong CYP2D6 inhibitor—avoid.', 'Correct answer.', 'Strong CYP2D6 inhibitor—avoid.'],
    published: true
  },
  {
    id: 'mcq-38', subject: 'Pharmacology', examStyle: 'OPRA', difficulty: 'Easy',
    question: 'Which rescue medication prevents cyclophosphamide- and ifosfamide-induced hemorrhagic cystitis by neutralizing acrolein in the bladder?',
    options: ['Leucovorin', 'Dexrazoxane', 'Mesna', 'Rasburicase'],
    correctIndex: 2,
    explanation: 'Mesna binds the toxic urinary metabolite acrolein to prevent hemorrhagic cystitis.',
    wrongExplanations: ['Rescues methotrexate toxicity.', 'Anthracycline cardioprotectant/extravasation rescue.', 'Correct answer.', 'Treats hyperuricemia in high-risk tumor lysis syndrome.'],
    published: true
  },
  {
    id: 'mcq-39', subject: 'Pharmacology', examStyle: 'NAPLEX', difficulty: 'Moderate',
    question: 'Rasburicase is strictly contraindicated in patients with which genetic condition?',
    options: ['Factor V Leiden', 'G6PD deficiency', 'Gilbert syndrome', 'Hereditary hemochromatosis'],
    correctIndex: 1,
    explanation: 'Rasburicase generates hydrogen peroxide as a byproduct, precipitating severe acute hemolytic anemia and methemoglobinemia in G6PD deficiency.',
    wrongExplanations: ['Not a contraindication.', 'Correct answer.', 'Not a contraindication.', 'Not a contraindication.'],
    published: true
  },
  {
    id: 'mcq-40', subject: 'Pharmacotherapeutics', examStyle: 'DHA', difficulty: 'Easy',
    question: 'A cancer patient on FOLFOX complains of tingling in her fingers whenever she drinks iced water. Which agent causes this hallmark cold-induced neuropathy?',
    options: ['Fluorouracil (5-FU)', 'Leucovorin', 'Oxaliplatin', 'Bevacizumab'],
    correctIndex: 2,
    explanation: 'Oxaliplatin uniquely causes acute cold-triggered sensory neuropathy; counsel patients to avoid cold drinks and wear gloves in cold weather.',
    wrongExplanations: ['Causes mucositis/hand-foot syndrome.', 'Enhances 5-FU thymidylate synthase binding.', 'Correct answer.', 'Anti-VEGF mAb causing HTN/bleeding.'],
    published: true
  },
  {
    id: 'mcq-41', subject: 'Pharmacology', examStyle: 'SPLE', difficulty: 'Moderate',
    question: 'In organophosphate insecticide poisoning, why is pralidoxime added alongside atropine?',
    options: ['To block histamine release', 'To regenerate acetylcholinesterase at nicotinic neuromuscular junctions', 'To lower serum potassium', 'To induce CYP450 enzymes'],
    correctIndex: 1,
    explanation: 'Atropine reverses muscarinic toxicity (SLUDGE/bronchorrhea), while pralidoxime regenerates AChE to reverse nicotinic muscle paralysis before "aging" occurs.',
    wrongExplanations: ['Incorrect mechanism.', 'Correct answer.', 'Incorrect.', 'Incorrect.'],
    published: true
  },
  {
    id: 'mcq-42', subject: 'Pharmacology', examStyle: 'General', difficulty: 'Easy',
    question: 'Approximately how many half-lives are required for a drug administered at a constant dosing interval to reach steady-state plasma concentration?',
    options: ['1–2 half-lives', '4–5 half-lives', '8–10 half-lives', 'Depends entirely on the dose'],
    correctIndex: 1,
    explanation: 'Under first-order kinetics, ~94–97% of steady state is achieved after 4–5 half-lives, independent of dose size.',
    wrongExplanations: ['Only 50–75% of steady state.', 'Correct answer.', 'Unnecessarily long.', 'Dose changes magnitude, not time to steady state.'],
    published: true
  },
  {
    id: 'mcq-43', subject: 'Pharmacology', examStyle: 'SPLE', difficulty: 'Easy',
    question: 'Which pharmacokinetic change occurs in the presence of a competitive receptor antagonist?',
    options: ['Shifts agonist dose-response curve RIGHT; Emax unchanged', 'Shifts curve LEFT; Emax unchanged', 'Lowers Emax; EC50 unchanged', 'No curve change'],
    correctIndex: 0,
    explanation: 'Competitive antagonists decrease apparent potency (increase EC50, shifting curve right) without reducing maximal efficacy (Emax).',
    wrongExplanations: ['Correct answer.', 'Indicates increased potency.', 'Describes non-competitive antagonism.', 'Incorrect.'],
    published: true
  },
  {
    id: 'mcq-44', subject: 'Pharmacology', examStyle: 'OPRA', difficulty: 'Easy',
    question: 'What is the preferred antidote for reversing severe benzodiazepine overdose only when safe (no chronic dependence or seizure risk)?',
    options: ['Naloxone', 'Flumazenil', 'Physostigmine', 'Protamine sulfate'],
    correctIndex: 1,
    explanation: 'Flumazenil competitively antagonizes the benzodiazepine binding site on GABA-A receptors (avoid in chronic users or TCA co-ingestion due to seizure risk).',
    wrongExplanations: ['Opioid antidote.', 'Correct answer.', 'Central anticholinergic antidote.', 'Heparin antidote.'],
    published: true
  },
  {
    id: 'mcq-45', subject: 'Pharmacology', examStyle: 'NAPLEX', difficulty: 'Easy',
    question: 'Which opioid is safest to avoid active neurotoxic metabolite accumulation in Stage 4–5 Chronic Kidney Disease?',
    options: ['Morphine', 'Meperidine', 'Codeine', 'Hydromorphone or fentanyl'],
    correctIndex: 3,
    explanation: 'Morphine (M3G/M6G) and meperidine (normeperidine) accumulate dangerous neurotoxic metabolites in CKD; fentanyl and low-dose hydromorphone are preferred.',
    wrongExplanations: ['Active metabolites accumulate causing delirium/myoclonus.', 'Normeperidine triggers seizures in CKD.', 'Converts to morphine metabolites.', 'Correct answer.'],
    published: true
  },
  {
    id: 'mcq-46', subject: 'Pharmacotherapeutics', examStyle: 'General', difficulty: 'Moderate',
    question: 'Which three vitamin/drug prophylaxes are mandatory with pemetrexed chemotherapy to prevent severe myelosuppression and rash?',
    options: ['Vitamin C, calcium, ibuprofen', 'Folic acid, vitamin B12, and dexamethasone', 'Iron, vitamin K, ondansetron', 'Pyridoxine, niacin, mesna'],
    correctIndex: 1,
    explanation: 'Pemetrexed mandates daily folic acid, IM vitamin B12 every 9 weeks, and short-course dexamethasone around each infusion.',
    wrongExplanations: ['Incorrect.', 'Correct answer.', 'Incorrect.', 'Incorrect.'],
    published: true
  },
  {
    id: 'mcq-47', subject: 'Clinical Case', examStyle: 'DHA', difficulty: 'Moderate',
    question: 'A patient receiving low-dose methotrexate for rheumatoid arthritis presents with severe mouth sores and pancytopenia. Investigation reveals he took it DAILY instead of WEEKLY. Which antidote is indicated?',
    options: ['N-acetylcysteine', 'Leucovorin (folinic acid)', 'Vitamin K1', 'Atropine'],
    correctIndex: 1,
    explanation: 'Leucovorin (folinic acid) bypasses DHFR inhibition to rescue normal bone marrow and mucosal cells in methotrexate toxicity. Low-dose RA methotrexate is STRICTLY once weekly!',
    wrongExplanations: ['Acetaminophen antidote.', 'Correct answer.', 'Warfarin antidote.', 'Anticholinergic/organophosphate antidote.'],
    published: true
  },
  {
    id: 'mcq-48', subject: 'Pharmacology', examStyle: 'SPLE', difficulty: 'Moderate',
    question: 'How do benzodiazepines differ mechanistically from barbiturates at the GABA-A chloride channel?',
    options: ['Benzodiazepines increase channel opening FREQUENCY; barbiturates increase DURATION', 'Benzodiazepines block GABA-A completely', 'Barbiturates increase FREQUENCY; benzodiazepines increase DURATION', 'They bind the exact same site'],
    correctIndex: 0,
    explanation: 'Benzodiazepines increase the FREQUENCY of GABA-A Cl- channel opening; barbiturates increase DURATION (and directly open channels at high doses), explaining higher fatal overdose risk.',
    wrongExplanations: ['Correct answer.', 'Incorrect.', 'Reversed.', 'Distinct allosteric sites.'],
    published: true
  },
  {
    id: 'mcq-49', subject: 'Pharmacotherapeutics', examStyle: 'OPRA', difficulty: 'Easy',
    question: 'Which initial antibiotic therapy is recommended for an adult patient presenting with febrile neutropenia (Temp 38.6 C, ANC 210)?',
    options: ['Oral nitrofurantoin', 'Empiric anti-pseudomonal IV beta-lactam (e.g., cefepime)', 'Vancomycin monotherapy', 'Oral azithromycin'],
    correctIndex: 1,
    explanation: 'Febrile neutropenia is a medical emergency requiring immediate empiric IV anti-pseudomonal beta-lactam monotherapy (cefepime, piperacillin-tazobactam, or meropenem).',
    wrongExplanations: ['No systemic/Pseudomonas coverage.', 'Correct answer.', 'Misses Gram-negative Pseudomonas.', 'Inadequate coverage.'],
    published: true
  },
  {
    id: 'mcq-50', subject: 'Pharmacotherapeutics', examStyle: 'General', difficulty: 'Moderate',
    question: 'Which oral dosage conversion is approximately equivalent to 80 mg of oral furosemide?',
    options: ['Furosemide 80 mg IV', 'Furosemide 40 mg IV or Torsemide 20 mg PO or Bumetanide 1 mg PO', 'Bumetanide 10 mg PO', 'Torsemide 80 mg PO'],
    correctIndex: 1,
    explanation: 'Oral furosemide averages ~50% bioavailability, so 80 mg PO ≈ 40 mg IV ≈ 20 mg PO/IV torsemide ≈ 1 mg PO/IV bumetanide.',
    wrongExplanations: ['IV is twice as potent as oral furosemide.', 'Correct answer.', '10× too high.', '4× too high.'],
    published: true
  }
];
