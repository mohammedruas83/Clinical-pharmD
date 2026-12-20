import { PathoStage } from '../components/ClinicalFlowcharts';

export interface PharmaComparisonRow {
  item: string;
  targetOrClass: string;
  keyFeature: string;
  clinicalNote: string;
}

export interface PharmaDetailedChapter {
  flowTitle: string;
  flowStages: PathoStage[];
  narrative: string;
  tableTitle: string;
  tableHeaders: [string, string, string, string];
  tableRows: PharmaComparisonRow[];
  safetyHighlights: string[];
}

export const PHARMA_DETAILED: Record<string, PharmaDetailedChapter> = {
  'general-pharmacology': {
    flowTitle: 'Pharmacokinetic (ADME) Journey & Pharmacodynamic Response Cascade',
    flowStages: [
      { stage: 'Absorption', title: 'Site Entry, Ionization & First-Pass Metabolism', detail: 'Lipid-soluble non-ionized drugs cross membranes easily (Henderson-Hasselbalch: weak acids stay non-ionized in stomach; weak bases in intestine). Oral drugs face hepatic CYP3A4/P-gp first-pass clearance.', drugTarget: 'Sublingual / IV bypasses first-pass (IV F = 100%)' },
      { stage: 'Distribution', title: 'Plasma Protein Binding & Volume of Distribution (Vd)', detail: 'Only FREE (unbound) drug is pharmacologically active! High albumin binding (>90%, e.g., warfarin, phenytoin) creates displacement risks; high Vd means extensive tissue sequestration.', drugTarget: 'LD = (Vd × Target Css) / F' },
      { stage: 'Metabolism', title: 'Phase I (CYP450) & Phase II (Conjugation)', detail: 'Phase I adds/unmasks polar groups (oxidation/reduction/hydrolysis); Phase II conjugates (glucuronidation, sulfation, acetylation) for water-soluble excretion. Elderly lose Phase I faster than Phase II!', drugTarget: 'Inducers (CRAP GPS) vs Inhibitors (SICKFACES.COM)' },
      { stage: 'Excretion', title: 'Renal Glomerular Filtration, Secretion & Reabsorption', detail: 'Most drugs follow first-order kinetics (constant % cleared per hour; steady state in 4–5 half-lives). Zero-order drugs (phenytoin, ethanol, aspirin!) saturate enzymes → sudden toxicity!', drugTarget: 't1/2 = (0.693 × Vd) / CL' },
      { stage: 'PD Action', title: 'Receptor Binding → Emax vs Potency (EC50)', detail: 'Competitive antagonists shift curve RIGHT (same Emax, higher EC50); non-competitive antagonists depress Emax. Partial agonists show ceiling effect and act as antagonists beside full agonists!', drugTarget: 'Therapeutic Index = TD50 / ED50 (Narrow = TDM!)' }
    ],
    narrative: 'Every clinical dosing decision rests on two equations: Loading Dose depends strictly on Vd (to fill the tank rapidly when t1/2 is long — e.g., vancomycin, amiodarone, digoxin), while Maintenance Dose depends strictly on Clearance (CL — reduced in renal/hepatic impairment!). Remember also that pH trapping governs toxicology decontamination: alkalinize urine (IV NaHCO3) to trap weak acids (aspirin/salicylates, phenobarbital) so they are excreted rapidly!',
    tableTitle: 'Core CYP450 Inducers vs Inhibitors & Essential PK Formulas',
    tableHeaders: ['Category', 'Key Prototypes', 'Clinical Effect', 'Classic Board Example'],
    tableRows: [
      { item: 'Potent Inducers', targetOrClass: 'CYP3A4 / 2C9 / 1A2', keyFeature: 'DECREASE victim drug levels (takes 1–2 wk!)', clinicalNote: 'Rifampin, Carbamazepine, Phenytoin, Phenobarbital, St. John Wort' },
      { item: 'Potent Inhibitors', targetOrClass: 'CYP3A4 / 2D6 / 2C19', keyFeature: 'INCREASE victim drug levels (rapid, hours!)', clinicalNote: 'Ritonavir, Ketoconazole, Clarithromycin, Grapefruit, Amiodarone' },
      { item: 'Loading Dose (LD)', targetOrClass: 'PK Formula', keyFeature: 'LD = (Vd × Css) / F', clinicalNote: 'Depends on Vd — do NOT cut LD for mild renal failure!' },
      { item: 'Maintenance Dose (MD)', targetOrClass: 'PK Formula', keyFeature: 'MD = (CL × Css × τ) / F', clinicalNote: 'Depends on CL — MUST reduce MD or extend interval in CKD!' },
      { item: 'Zero-Order Kinetics', targetOrClass: 'Saturable ("PEA")', keyFeature: 'Constant AMOUNT cleared/hr; NO fixed t1/2!', clinicalNote: 'Phenytoin, Ethanol, Aspirin (toxic doses)' }
    ],
    safetyHighlights: [
      'Steady state takes ALWAYS 4–5 half-lives regardless of whether you double or halve the dose!',
      'Hypoalbuminemia increases the FREE active fraction of phenytoin and warfarin — check FREE levels when albumin <3.5 g/dL!',
      'Urine alkalinization (NaHCO3) enhances renal excretion of weak acids (salicylates/phenobarbital); avoid overloading CHF patients.'
    ]
  },

  'ans-pharmacology': {
    flowTitle: 'Autonomic Receptor Map: Cholinergic (Parasympathetic) vs Adrenergic (Sympathetic)',
    flowStages: [
      { stage: 'ACh Release', title: 'Cholinergic Muscarinic (M1–M3) & Nicotinic (Nm/Nn)', detail: 'M2 (heart → ↓HR/AV conduction), M3 (bronchoconstriction, SLUDGE secretions, miosis, bladder detrusor contraction).', drugTarget: 'Agonists: Bethanechol, Pilocarpine | Blockers: Atropine, Tiotropium' },
      { stage: 'AChE Break', title: 'Acetylcholinesterase (AChE) Enzymatic Hydrolysis', detail: 'Physostigmine (tertiary amine — crosses BBB!) reverses central anticholinergic delirium; neostigmine/pyridostigmine stay peripheral (myasthenia gravis!).', drugTarget: 'OP Poisoning: Atropine + Pralidoxime (2-PAM)!' },
      { stage: 'Alpha Tone', title: 'Alpha-1 (Gq: Vasoconstriction) & Alpha-2 (Gi: Auto-brake)', detail: 'Alpha-1 constricts arterioles/sphincters/prostate smooth muscle; Alpha-2 sits presynaptically reducing sympathetic outflow (clonidine!).', drugTarget: 'Phenylephrine (α1 ↑BP), Tamsulosin (α1A BPH — minimal orthostasis!)' },
      { stage: 'Beta Tone', title: 'Beta-1 (Heart/Kidney) & Beta-2 (Airways/Vessels)', detail: 'Beta-1 (Gs): ↑HR, ↑contractility, ↑renin. Beta-2 (Gs): bronchodilation, vasodilation, uterine relaxation, glycogenolysis, K+ shift INTO cells!', drugTarget: 'Albuterol (β2 asthma), Dobutamine (β1), Metoprolol (β1)' },
      { stage: 'Reflex Loop', title: 'Baroreceptor Reflex Compensation', detail: 'Pure α1 vasoconstrictors (phenylephrine) cause REFLEX bradycardia; pure vasodilators (hydralazine/nifedipine) trigger REFLEX tachycardia!' }
    ],
    narrative: 'Understanding G-protein coupling unlocks every autonomic drug effect effortlessly: "QISS & QIQ" — α1 & M1/M3 = Gq (IP3/DAG → ↑Ca2+ contraction/secretion); α2 & M2 = Gi (↓cAMP inhibition); β1 & β2 = Gs (↑cAMP heart stimulation or smooth muscle relaxation). In anaphylaxis, IM epinephrine (0.3–0.5 mg lateral thigh) saves lives by combining α1 vasoconstriction (reversing shock/edema), β1 cardiac support, and β2 bronchodilation + mast-cell stabilization!',
    tableTitle: 'High-Yield Autonomic Vasopressors & Receptor Antagonists',
    tableHeaders: ['Drug', 'Receptor Profile', 'Primary Clinical Use', 'Signature Adverse Effect / Pearl'],
    tableRows: [
      { item: 'Norepinephrine', targetOrClass: 'α1 > β1 >> β2', keyFeature: 'FIRST-LINE Septic Shock', clinicalNote: 'Severe vasoconstriction → extravasation necrosis (Phentolamine!)' },
      { item: 'Epinephrine', targetOrClass: 'α1, α2, β1, β2', keyFeature: 'Anaphylaxis (IM) / Cardiac Arrest', clinicalNote: 'Low dose β > α; high dose α > β' },
      { item: 'Phenylephrine', targetOrClass: 'Pure α1 Agonist', keyFeature: 'Hypotension w/ tachycardia / Nasal', clinicalNote: 'Causes REFLEX bradycardia; rebound rhinitis (oxymetazoline)' },
      { item: 'Atropine', targetOrClass: 'Competitive M-Blocker', keyFeature: 'Bradycardia / OP Poisoning', clinicalNote: 'Mad as hatter, blind as bat, dry as bone, red as beet, hot as hare!' },
      { item: 'Tamsulosin', targetOrClass: 'Selective α1A Blocker', keyFeature: 'Benign Prostatic Hyperplasia', clinicalNote: 'Minimal BP drop vs terazosin/doxazosin; floppy iris syndrome!' }
    ],
    safetyHighlights: [
      'Pheochromocytoma rule: ALWAYS administer an alpha-blocker (phenoxybenzamine/doxazosin) FIRST before any beta-blocker to prevent fatal unopposed α1 hypertensive crisis!',
      'Organophosphate ("DUMBELS") antidote pair: ATROPINE (dries bronchial secretions — endpoint!) + PRALIDOXIME (regenerates AChE before aging!).',
      'Non-selective beta-blockers (propranolol, timolol) are AVOIDED in severe asthma/COPD and mask hypoglycemia symptoms (except sweating!).'
    ]
  },

  'cv-pharmacology': {
    flowTitle: 'Nephron Diuretic Sites, RAAS Cascade & Vascular Drug Targets',
    flowStages: [
      { stage: 'RAAS Top', title: 'Renin → Angiotensin I → Angiotensin II → Aldosterone', detail: 'Ang II constricts arterioles & efferent glomerular arteriole; aldosterone retains Na+/H2O and excretes K+/H+ in collecting duct.', drugTarget: 'ACEi (lisinopril), ARB (losartan), ARNI (sacubitril/valsartan), MRA!' },
      { stage: 'Proximal', title: 'Proximal Convoluted Tubule (PCT — SGLT2 / CA)', detail: 'Reabsorbs ~65% filtered Na+ and nearly all glucose; carbonic anhydrase regenerates bicarbonate.', drugTarget: 'Acetazolamide (altitude/glaucoma), SGLT2i (empagliflozin!)' },
      { stage: 'Loop Henle', title: 'Thick Ascending Limb (NKCC2 Cotransporter)', detail: 'Generates medullary osmotic gradient; high-ceiling site for potent edema removal.', drugTarget: 'Loops (furosemide, torsemide, bumetanide) — lose Ca2+/K+/Mg2+!' },
      { stage: 'Distal (DCT)', title: 'Early Distal Tubule (NCC) & Calcium Sparing', detail: 'Moderate natriuresis (ineffective alone at eGFR <30 except chlorthalidone/metolazone!); uniquely RETAINS calcium!', drugTarget: 'Thiazides (chlorthalidone, HCTZ) — lower K+, raise uric acid/Ca2+!' },
      { stage: 'Coagulation', title: 'Thrombin (IIa), Factor Xa & Platelet P2Y12', detail: 'Intrinsic/extrinsic cascades converge on Factor Xa → IIa → fibrin; platelet TXA2 + ADP stabilize arterial white thrombi.', drugTarget: 'DOACs (Xa/IIa), Warfarin, Heparin/LMWH, Aspirin + P2Y12i' }
    ],
    narrative: 'Every cardiovascular class targets a distinct physiological lever: preload (nitrates, loops), afterload (ACEi/ARB, DHP CCBs, hydralazine), heart rate/contractility (beta-blockers, non-DHP CCBs, digoxin), or thrombosis (antiplatelets for arterial clots, anticoagulants for venous/atrial clots!). Remember loop diuretic bioavailability conversions cold: PO Furosemide 80 mg = IV Furosemide 40 mg = PO/IV Torsemide 20 mg = PO/IV Bumetanide 1 mg!',
    tableTitle: 'Vaughan-Williams Antiarrhythmics & Essential Anticoagulant Reversals',
    tableHeaders: ['Class / Drug', 'Channel / Target', 'ECG / PK Effect', 'High-Yield Board Pearl / Antidote'],
    tableRows: [
      { item: 'Class IA / IB / IC', targetOrClass: 'Fast Na+ Channels', keyFeature: 'IA ↑QT | IB ↓APD | IC slows QRS', clinicalNote: 'Lidocaine = ischemic VT; Flecainide = AVOID in CAD/HFrEF!' },
      { item: 'Class III (Amiodarone)', targetOrClass: 'K+ Channels (Phase 3)', keyFeature: '↑QT / APD (rare TdP w/ amio!)', clinicalNote: 'Lung fibrosis, thyroid (hypo/hyper), LFTs, corneal deposits, blue skin!' },
      { item: 'Warfarin', targetOrClass: 'VKORC1 (II, VII, IX, X, C, S)', keyFeature: 'Delayed onset; INR 2–3 (2.5–3.5 mech)', clinicalNote: 'Reversal: Vitamin K + 4F-PCC! Bridge ≥5 d w/ LMWH/UFH!' },
      { item: 'Apixaban / Rivaroxaban', targetOrClass: 'Direct Factor Xa Inh.', keyFeature: 'Rapid onset; NO routine INR', clinicalNote: 'Reversal: Andexanet alfa (or 4F-PCC). Avoid in mechanical valves!' },
      { item: 'Dabigatran', targetOrClass: 'Direct Thrombin (IIa)', keyFeature: '80% renal cleared; dyspepsia', clinicalNote: 'Reversal: Idarucizumab (Praxbind)! Do NOT open capsules!' }
    ],
    safetyHighlights: [
      'Loop diuretics are heavily albumin-bound & cause ototoxicity with rapid high IV doses (>4 mg/min furosemide); avoid combining with aminoglycosides!',
      'Non-DHP CCBs (diltiazem, verapamil) are AVOIDED in HFrEF (EF ≤40%) and with beta-blockers (severe AV block!).',
      'Statins: Check simvastatin dose caps with amlodipine (20 mg max), amiodarone (20 mg max), and diltiazem/verapamil (10 mg max)!'
    ]
  },

  'endocrine-pharmacology': {
    flowTitle: 'Insulin Signaling, Incretin Axis & Thyroid Hormone Pharmacology',
    flowStages: [
      { stage: 'Gut Axis', title: 'Oral Glucose → Intestinal GLP-1 / GIP Incretin Surge', detail: 'Incretins boost glucose-dependent insulin, suppress glucagon, slow gastric emptying, and trigger central satiety (minimal hypoglycemia!).', drugTarget: 'GLP-1 RAs (semaglutide), Dual GIP/GLP-1 (tirzepatide), DPP-4i' },
      { stage: 'Hepatic/Cell', title: 'Hepatic Gluconeogenesis vs Peripheral GLUT-4 Uptake', detail: 'Metformin activates AMPK suppressing hepatic glucose output; pioglitazone (PPAR-γ) sensitizes muscle/adipose!', drugTarget: 'Metformin (weight neutral!), Pioglitazone (edema/HF warning!)' },
      { stage: 'Renal SGLT2', title: 'Proximal Tubular Glucose Reabsorption (SGLT2)', detail: 'Blocking SGLT2 dumps ~70–80 g glucose/day in urine, lowers weight/BP, AND restores tubuloglomerular feedback protecting heart/kidney!', drugTarget: 'Empagliflozin, Dapagliflozin, Canagliflozin (eGFR ≥20 for HF/CKD!)' },
      { stage: 'Insulin PK', title: 'Basal vs Prandial Physiological Replacement', detail: 'Rapid-acting covers meal spikes (peak ~1 h); long-acting provides flat 24–42 h basal suppression.', drugTarget: 'Lispro/Aspart (meal) + Glargine/Degludec (basal); Regular (IV DKA!)' },
      { stage: 'Thyroid/Steroid', title: 'HPT Synthesis Block & Glucocorticoid Equivalence', detail: 'Thioamides inhibit TPO organification; steroid potency governs anti-inflammatory vs salt-retaining balance.', drugTarget: 'Methimazole (1st-line) vs PTU (1st trim./storm); Levothyroxine (T4)' }
    ],
    narrative: 'Modern T2DM pharmacology prioritizes ORGAN PROTECTION over glucose lowering alone: SGLT2 inhibitors (empagliflozin/dapagliflozin) and GLP-1 receptor agonists (semaglutide/dulaglutide/liraglutide) prevent heart failure hospitalizations, CKD progression, and MACE independent of baseline HbA1c! Pair that with mastering insulin onset/peak/duration profiles (rapid = 15m/1h/3–5h; regular = 30m/2–4h/6–8h; NPH = 1–2h/4–10h/12–18h; glargine/degludec = peakless 24–42h) and corticosteroid conversion math.',
    tableTitle: 'Insulin Profiles & Corticosteroid Anti-Inflammatory Equivalence',
    tableHeaders: ['Agent / Class', 'Onset / Potency', 'Peak / Duration', 'Key Clinical Safety Pearl'],
    tableRows: [
      { item: 'Rapid (Lispro / Aspart)', targetOrClass: 'Prandial Insulin', keyFeature: 'Onset 10–15 min · Peak 1–2 h', clinicalNote: 'Give 0–15 min before meal; lowest post-meal hypo vs Regular' },
      { item: 'Short (Regular Insulin)', targetOrClass: 'IV / Prandial Insulin', keyFeature: 'Onset 30 min · Peak 2–4 h', clinicalNote: 'ONLY insulin safe for continuous IV infusion (DKA / hyperkalemia)!' },
      { item: 'Intermediate (NPH)', targetOrClass: 'Cloudy Insulin', keyFeature: 'Onset 1–2 h · Peak 4–10 h', clinicalNote: 'Roll gently to suspend; highest nocturnal hypoglycemia risk!' },
      { item: 'Long (Glargine / Degludec)', targetOrClass: 'Basal Insulin', keyFeature: 'Flat/peakless · 24–42 h', clinicalNote: 'NEVER mix in same syringe with rapid/short insulin!' },
      { item: 'Steroid Equivalents', targetOrClass: 'Anti-inflammatory Ratio', keyFeature: 'HC 20 = Pred 5 = MP 4 = Dex 0.75 mg', clinicalNote: 'Dex = ZERO mineralocorticoid effect; HC = high salt retention!' }
    ],
    safetyHighlights: [
      'Metformin BOXED WARNING: Lactic acidosis — contraindicated if eGFR <30 mL/min; hold for iodinated contrast in unstable/low-eGFR patients and check B12 annually!',
      'GLP-1 RAs: BOXED WARNING for medullary thyroid carcinoma / MEN-2; discontinue/counsel before elective anesthesia (aspiration!).',
      'SGLT2 Inhibitors: Watch euglycemic DKA (hold 3–4 days prior to major surgery!), genital mycotic infections, and volume depletion.'
    ]
  },

  'cns-pharmacology': {
    flowTitle: 'Synaptic Excitation (Glutamate/Na+) vs Inhibition (GABA/5-HT/DA) in CNS',
    flowStages: [
      { stage: 'GABA-A', title: 'Chloride Channel Hyperpolarization (Sedatives/Anxiety)', detail: 'Benzodiazepines bind allosterically to INCREASE opening FREQUENCY (plateau ceiling); barbiturates INCREASE DURATION (fatal apnea!).', drugTarget: 'Flumazenil (BZD antidote — seizure risk!); NO barbiturate antidote!' },
      { stage: 'Na+/Ca2+', title: 'Neuronal Firing Threshold (Antiepileptics)', detail: 'Blocking voltage-gated Na+ channels stops rapid repetitive focal/GTC bursts; thalamic T-type Ca2+ blockade stops absence spells!', drugTarget: 'Lamotrigine/Phenytoin (Na+), Ethosuximide (T-Ca2+), Levetiracetam (SV2A)' },
      { stage: 'Monoamines', title: 'Serotonin, Norepinephrine & Dopamine Reuptake', detail: 'SSRIs/SNRIs/TCAs elevate synaptic monoamines acutely, while downstream receptor remodeling drives clinical mood improvement over 4–6 wk.', drugTarget: 'Watch Serotonin Syndrome (clonus/fever → Cyproheptadine!)' },
      { stage: 'D2 / 5-HT2A', title: 'Antipsychotic Tracts (Efficacy vs EPS/Prolactin)', detail: 'Mesolimbic D2 blockade eases psychosis; nigrostriatal D2 blockade triggers EPS; tuberoinfundibular raises prolactin!', drugTarget: 'SGAs block 5-HT2A too (less EPS, more metabolic risk!)' },
      { stage: 'Opioids', title: 'Mu-Opioid Receptor Analgesia & Respiratory Depression', detail: 'Gi-coupled presynaptic Ca2+ drop & postsynaptic K+ efflux blunt ascending pain; medullary suppression causes lethal apnea.', drugTarget: 'Naloxone (short t1/2 — monitor for re-narcotization!)' }
    ],
    narrative: 'CNS pharmacology boils down to matching receptor toxicity to its EXACT clinical antidote! Differentiate Serotonin Syndrome (fast onset <24 h, HYPERREFLEXIA, clonus, ocular opsoclonus → treat with CYPROHEPTADINE) from Neuroleptic Malignant Syndrome (slow days-weeks, LEAD-PIPE rigidity, hyporeflexia → treat with DANTROLENE / bromocriptine). Remember the classic GABA-A mnemonic: "BArbiDURates increase DURation; FRenzodiazepines increase FRequency!"',
    tableTitle: 'Essential CNS Antidotes & Drug Class Distinctions',
    tableHeaders: ['Toxin / Syndrome', 'Signature Bedside Clues', 'Specific Antidote / Rescue', 'Critical Caution'],
    tableRows: [
      { item: 'Opioid Overdose', targetOrClass: 'Mu-Opioid Agonists', keyFeature: 'Pinpoint pupils, RR <12, coma', clinicalNote: 'NALOXONE (IV/IN) — shorter t1/2 than methadone/fentanyl (repeat!)' },
      { item: 'Benzodiazepine OD', targetOrClass: 'GABA-A (↑Frequency)', keyFeature: 'Sedation, ataxia, slurred speech', clinicalNote: 'FLUMAZENIL — AVOID in chronic users/TCA co-ingestion (SEIZURES!)' },
      { item: 'Serotonin Syndrome', targetOrClass: 'SSRI/SNRI + MAOI/Linezolid', keyFeature: 'Clonus, hyperreflexia, agitation, fever', clinicalNote: 'Stop drugs + BZD + CYPROHEPTADINE (5-HT2 antagonist)!' },
      { item: 'NMS (Antipsychotics)', targetOrClass: 'D2 Blockade', keyFeature: 'LEAD-PIPE rigidity, fever, high CK', clinicalNote: 'Stop D2 blocker + cooling + DANTROLENE / bromocriptine!' },
      { item: 'Anticholinergic OD', targetOrClass: 'TCAs / Atropine / Diphen.', keyFeature: 'Delirium, flushed dry skin, mydriasis', clinicalNote: 'PHYSOSTIGMINE (crosses BBB!) — AVOID in widened QRS TCA OD!' }
    ],
    safetyHighlights: [
      'NEVER combine MAOIs with SSRIs/SNRIs/tramadol/linezolid/dextromethorphan (mandatory 14-day washout; 5 WEEKS after fluoxetine!).',
      'Tricyclic Antidepressants (TCAs) block fast Na+ channels causing lethal widened QRS (>100 ms) — treat cardiac toxicity with IV SODIUM BICARBONATE!',
      'Always screen opioid prescriptions against concurrent benzodiazepines (boxed warning: fatal respiratory depression) & prescribe take-home naloxone!'
    ]
  },

  'antimicrobial-pharmacology': {
    flowTitle: 'Bacterial Cellular Targets & PK/PD Killing Strategies',
    flowStages: [
      { stage: 'Cell Wall', title: 'Peptidoglycan Cross-Linking (Bactericidal!)', detail: 'Beta-lactams bind PBPs; vancomycin caps D-Ala-D-Ala. Only Gram-negatives have an outer LPS membrane requiring porin penetration.', drugTarget: 'PCNs, Cephs (1st–5th), Carbapenems, Vancomycin, Aztreonam' },
      { stage: '30S Ribosome', title: 'Protein Synthesis Initiation & Proofreading Block', detail: 'Aminoglycosides cause misreading (bactericidal, concentration-dependent!); tetracyclines block tRNA entry (bacteriostatic).', drugTarget: 'Gentamicin/Tobramycin (nephro/oto!), Doxycycline (chelation!)' },
      { stage: '50S Ribosome', title: 'Translocation & Peptide Elongation Block', detail: 'Macrolides, clindamycin, and linezolid halt bacterial protein assembly; clindamycin also shuts down GAS exotoxins!', drugTarget: 'Azithromycin (QT), Clindamycin (C. diff!), Linezolid (MRSA/VRE!)' },
      { stage: 'DNA / Folate', title: 'DNA Gyrase / Topoisomerase & Folate Pathway', detail: 'Fluoroquinolones snap bacterial DNA; TMP-SMX blocks sequential DHPS/DHFR folate synthesis.', drugTarget: 'Cipro/Levo (tendon, QT, aorta!), TMP-SMX (hyperkalemia, sulfa!)' },
      { stage: 'PK/PD Index', title: 'Time- vs Concentration-Dependent Optimization', detail: 'Beta-lactams kill best when fT>MIC is maximized (extended infusion!); aminoglycosides maximize Cmax/MIC; vancomycin targets AUC/MIC 400–600!', drugTarget: 'Always de-escalate once cultures return at 48–72 h!' }
    ],
    narrative: 'Antibiotic mastery comes from knowing the EXCEPTIONS — that is where both ward mistakes and exam questions hide! Memorize the 4 golden exceptions: (1) Ceftriaxone is the ONLY common cephalosporin with NO renal dose adjustment (biliary excretion — avoid w/ IV Ca2+ in neonates!), (2) Ertapenem is the ONLY carbapenem lacking Pseudomonas coverage, (3) Ceftaroline (5th-gen) is the ONLY cephalosporin covering MRSA, and (4) Aztreonam is safe in severe IgE penicillin allergy (except weak shared side-chain w/ ceftazidime!) and covers Gram-negative rods ONLY.',
    tableTitle: 'Critical Antimicrobial Spectrum Gaps & Hallmark Toxicities',
    tableHeaders: ['Drug / Class', 'Target / Key Coverage', 'Famous Blind Spot (ZERO Activity!)', 'Hallmark Adverse Effect'],
    tableRows: [
      { item: 'Cephalosporins (1–4th)', targetOrClass: 'Cell Wall (PBP)', keyFeature: 'NO MRSA · NO Enterococcus · NO Listeria', clinicalNote: '5th gen (ceftaroline) adds MRSA; only cefepime/ceftaz cover Pseudo' },
      { item: 'Ertapenem', targetOrClass: 'Carbapenem', keyFeature: 'NO Pseudomonas · NO Acinetobacter', clinicalNote: 'Once-daily great for ESBL/intra-abd; lower seizure risk than imipenem' },
      { item: 'Vancomycin', targetOrClass: 'D-Ala-D-Ala (Gram+)', keyFeature: 'NO Gram-negatives (too large for porins!)', clinicalNote: 'Infusion flushing ("vancomycin flush"), nephrotoxicity (AUC 400–600!)' },
      { item: 'Daptomycin', targetOrClass: 'Membrane Depolarizer', keyFeature: 'NO PNEUMONIA (inactivated by surfactant!)', clinicalNote: 'Monitor weekly CK (rhabdomyolysis); great MRSA bacteremia/endocarditis' },
      { item: 'Linezolid', targetOrClass: '50S Ribosome (MRSA/VRE)', keyFeature: 'Weak Gram-negative coverage', clinicalNote: 'Thrombocytopenia (>2 wk), Serotonin Syndrome (weak MAOi!), optic neuritis' }
    ],
    safetyHighlights: [
      'Oral Fluoroquinolone & Tetracycline Rule: ALWAYS separate by 2 h before or 4–6 h after Ca2+, Mg2+, Al3+, Fe2+, Zn2+, and sucralfate (chelation destroys absorption!).',
      'Metronidazole: Strict NO ALCOHOL counseling during therapy and 72 h after (disulfiram reaction) + metallic taste + peripheral neuropathy (chronic).',
      'Boxed Warnings (Fluoroquinolones): Tendinitis/Achilles rupture, aortic aneurysm, peripheral neuropathy, CNS delirium, myasthenia exacerbation, dysglycemia!'
    ]
  },

  'oncology-pharmacology': {
    flowTitle: 'Cell-Cycle Phase Specificity, Targeted Signaling & Immuno-Oncology',
    flowStages: [
      { stage: 'G1 / S Phase', title: 'DNA Synthesis & Nucleotide Antimetabolites', detail: 'Methotrexate (DHFR), 5-FU/capecitabine (thymidylate synthase), cytarabine, and pemetrexed poison dividing S-phase DNA replication.', drugTarget: 'Rescue: Leucovorin (MTX) | Premed: B12 + Folate + Dex (Pemetrexed)' },
      { stage: 'G2 / M Phase', title: 'Topoisomerase, Microtubules & Mitotic Spindle', detail: 'Taxanes (paclitaxel) FREEZE microtubules (prevent disassembly); vincas (vincristine) BLOCK polymerization!', drugTarget: 'Peripheral neuropathy hallmark; Vincristine = FATAL if intrathecal!' },
      { stage: 'Non-Specific', title: 'DNA Cross-Linkers & Free-Radical Intercalators', detail: 'Alkylators (cyclophosphamide, cisplatin) and anthracyclines (doxorubicin) kill across ALL cell-cycle phases.', drugTarget: 'Mesna (bladder!), Dexrazoxane (heart!), Aggressive hydration (cisplatin!)' },
      { stage: 'Targeted mAb/TKI', title: 'Driver Mutations & Cell-Surface Growth Receptors', detail: 'Small-molecule TKIs (-nib: intracellular) and mAbs (-mab: extracellular) shut down oncogene-addicted signaling.', drugTarget: 'Osimertinib (EGFR), Imatinib (BCR-ABL), Trastuzumab (HER2), Bevacizumab (VEGF)' },
      { stage: 'Immune ICI', title: 'PD-1 / PD-L1 / CTLA-4 Checkpoint Release', detail: 'Re-awakens exhausted host cytotoxic T-cells to eradicate tumors — risking autoimmune organ "-itis" (irAEs)!', drugTarget: 'Pembrolizumab, Nivolumab → Treat irAEs w/ high-dose corticosteroids!' }
    ],
    narrative: 'High-yield oncology pharmacology centers on memorizing (1) Cell-cycle site, (2) Dose-limiting toxicity, and (3) Mandatory cytoprotectant! Pairings save lives: Cyclophosphamide/Ifosfamide → Mesna + hydration (hemorrhagic cystitis); Doxorubicin → Dexrazoxane (irreversible cardiomyopathy >450–550 mg/m2); High-dose Methotrexate → Leucovorin + urine alkalinization; Cisplatin → Aggressive 0.9% NaCl + Mg/K + HEC antiemetics!',
    tableTitle: 'Classic Oncology Toxicity & Mandatory Cytoprotectant Matrix',
    tableHeaders: ['Chemo / Class', 'Mechanism / Cycle', 'Signature Organ Toxicity', 'Preventive / Antidote Pairing'],
    tableRows: [
      { item: 'Doxorubicin', targetOrClass: 'Anthracycline (Topo II / ROS)', keyFeature: 'IRREVERSIBLE cardiomyopathy', clinicalNote: 'Dexrazoxane + cap ~450–550 mg/m2 + baseline/serial ECHO!' },
      { item: 'Cyclophosphamide', targetOrClass: 'Alkylating Agent (All phases)', keyFeature: 'Hemorrhagic cystitis (acrolein)', clinicalNote: 'MESNA (binds acrolein in bladder!) + vigorous hydration!' },
      { item: 'Cisplatin', targetOrClass: 'Platinum DNA Cross-Linker', keyFeature: 'Nephro / Oto / Neuro / Severe CINV', clinicalNote: 'IV 0.9% NaCl hydration + Mg/K + 4-drug HEC antiemetics!' },
      { item: 'Bleomycin / Busulfan', targetOrClass: 'Free Radical / Alkylator', keyFeature: 'PULMONARY FIBROSIS', clinicalNote: 'Check baseline PFTs (DLCO); minimize high FiO2 w/ bleomycin!' },
      { item: 'Vincristine', targetOrClass: 'Vinca Alkaloid (M-phase)', keyFeature: 'Neuropathy / Constipation / SIADH', clinicalNote: 'FATAL IF INTRATHECALLY! Dispense ONLY in IV mini-bag!' }
    ],
    safetyHighlights: [
      'Always compare cardiotoxicity: Doxorubicin = IRREVERSIBLE cumulative dose-dependent; Trastuzumab = REVERSIBLE non-dose-dependent (monitor ECHO q3 mo!).',
      'Always avoid live vaccines during chemotherapy, anti-CD20 (rituximab), and high-dose immunosuppressive regimens!',
      'Safe handling (USP <800>): Hazardous cytotoxic agents require double gloves, biological safety cabinets, and closed-system transfer devices!'
    ]
  }
};
