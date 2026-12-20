import { MoaFlowStep } from '../components/ClinicalFlowcharts';
import { BUILTIN_DRUGS } from './pharmacology';
import { DosingRow } from './detailedNotesA';

export interface AdrTableRow {
  drug: string;
  drugClass: string;
  commonAdrs: string;
  seriousOrBoxed: string;
  adrMechanism: string;
  management: string;
}

export interface ChapterExtras {
  moaFlowTitle: string;
  moaFlow: MoaFlowStep[];
  adrTable: AdrTableRow[];
}

// Convert long clinical text paragraphs into exhaustive, point-by-point textbook bullets (ZERO content removed).
export function toPointByPoint(text: string): string[] {
  if (!text) return [];
  return text
    .split(/(?<=[.!?])\s+|\s*;\s*/)
    .map((s) => s.trim())
    .filter((s) => s.length > 2);
}

// Lookup dictionary of rich drug-class ADR mechanisms & serious warnings so EVERY drug across all 46 chapters
// gets an accurate, dedicated separate ADR row without dropping a single drug.
interface ClassAdrProfile {
  match: RegExp;
  common: string;
  serious: string;
  mechanism: string;
  management: string;
  target: string;
  pathway: string;
  effect: string;
}

const CLASS_PROFILES: ClassAdrProfile[] = [
  {
    match: /sacubitril|arni/i,
    common: 'Hypotension, dizziness, mild hyperkalemia, cough (less than ACEi)',
    serious: 'ANGIOEDEMA (fatal airway risk), fetal renal toxicity, AKI',
    mechanism: 'Neprilysin inhibition elevates bradykinin/natriuretic peptides; AT1 block drops efferent tone',
    management: 'MANDATORY 36 h washout from ACEi; stop permanently if angioedema; monitor BP/K+/SCr in 2 wk',
    target: 'Neprilysin + AT1 Receptor',
    pathway: 'Blocks BNP/ANP breakdown (↑cGMP vasodilation) + inhibits Ang II vasoconstriction/fibrosis',
    effect: '↓ mortality & HF hospitalization (reverse remodeling)',
  },
  {
    match: /lisinopril|enalapril|ramipril|captopril|ace inhibitor|\bacei\b/i,
    common: 'Dry non-productive cough (5–20%), dizziness, mild hyperkalemia, transient SCr rise',
    serious: 'ANGIOEDEMA (lips/tongue/larynx), TERATOGENIC (fetal renal dysplasia), severe AKI (bilateral RAS)',
    mechanism: 'ACE blockade prevents bradykinin breakdown (cough/angioedema) & dilates efferent arteriole',
    management: 'Switch to ARB if dry cough; NEVER rechallenge after angioedema; check SCr/K+ in 2–4 wk',
    target: 'Angiotensin-Converting Enzyme (ACE)',
    pathway: 'Blocks Ang I → Ang II + ↓ aldosterone + preserves bradykinin (vasodilation)',
    effect: '↓ BP, ↓ intraglomerular pressure, ↓ cardiac remodeling',
  },
  {
    match: /losartan|valsartan|candesartan|irbesartan|\barb\b/i,
    common: 'Dizziness, hypotension, mild hyperkalemia, fatigue (minimal cough!)',
    serious: 'TERATOGENIC (pregnancy boxed warning), severe AKI, rare angioedema',
    mechanism: 'Selective AT1 receptor blockade lowers aldosterone & dilates efferent arteriole',
    management: 'Monitor SCr/K+ in 2–4 wk; avoid in pregnancy & NEVER combine with ACEi',
    target: 'Angiotensin II Type 1 (AT1) Receptor',
    pathway: 'Competitively blocks Ang II binding without inhibiting bradykinin degradation',
    effect: '↓ SVR, ↓ aldosterone, renoprotection without cough',
  },
  {
    match: /amlodipine|nifedipine|nicardipine|dhp ccb/i,
    common: 'Dose-dependent pedal edema, headache, flushing, dizziness, gingival hyperplasia',
    serious: 'Reflex tachycardia (short-acting nifedipine), severe hypotension in aortic stenosis',
    mechanism: 'Pre-capillary arteriolar dilation raises capillary hydrostatic pressure (not fluid overload!)',
    management: 'Lower dose or add ACEi/ARB (dilates post-capillary venule to relieve edema!); NO diuretic!',
    target: 'Vascular L-Type Ca2+ Channels',
    pathway: 'Blocks Ca2+ influx in arterial smooth muscle → relaxation & reduced SVR',
    effect: 'Potent arterial vasodilation; ↓ BP & coronary spasm',
  },
  {
    match: /diltiazem|verapamil|non-dhp/i,
    common: 'Bradycardia, constipation (verapamil #1), dizziness, pedal edema, headache',
    serious: 'Acute decompensated HFrEF, 2nd/3rd-degree AV block, severe sinus arrest',
    mechanism: 'Negative chronotropic/inotropic blockade of nodal & myocardial L-type Ca2+ channels',
    management: 'AVOID in HFrEF (EF ≤40%) & w/ beta-blockers; monitor HR, PR interval & ECG',
    target: 'SA/AV Node & Myocardial L-Type Ca2+ Channels',
    pathway: 'Slows Phase 0/4 depolarization & reduces AV conduction velocity',
    effect: '↓ ventricular rate in AF/SVT; ↓ myocardial O2 demand',
  },
  {
    match: /carvedilol|metoprolol|bisoprolol|propranolol|labetalol|beta-?blocker|beta-1/i,
    common: 'Fatigue, bradycardia, cold extremities, dizziness, erectile dysfunction, vivid dreams',
    serious: 'Bronchospasm (non-selective), acute HF decompensation, AV block, masks hypoglycemia',
    mechanism: 'Beta-1 inhibition lowers HR/contractility; beta-2 block constricts airways & blunts glycogenolysis',
    management: 'NEVER stop abruptly (rebound MI/angina — taper 1–2 wk!); monitor HR/BP & wheezing',
    target: 'Beta-1 (± Beta-2 / Alpha-1) Receptors',
    pathway: '↓ Gs/cAMP → ↓ HR, ↓ contractility, ↓ renin release & anti-arrhythmic protection',
    effect: '↓ myocardial O2 demand, ↓ BP & ↑ HFrEF survival',
  },
  {
    match: /chlorthalidone|hctz|hydrochlorothiazide|thiazide|metolazone/i,
    common: 'Hypokalemia, hyponatremia, hyperuricemia (gout), mild hyperglycemia, ↑ lipids, photosensitivity',
    serious: 'Severe hyponatremia (elderly), acute gout flare, severe dehydration/AKI',
    mechanism: 'NCC blockade drops distal Na+ uptake; ↑ Na+ delivery wastes K+/H+ & retains Ca2+/uric acid',
    management: 'Dose in AM; check BMP (Na+/K+/SCr/uric acid) at 2–4 wk; caution in gout/sulfonamide rxn',
    target: 'Distal Tubule Na+/Cl− Cotransporter (NCC)',
    pathway: 'Inhibits NaCl reabsorption in early DCT → mild natriuresis + ↓ peripheral resistance',
    effect: '↓ volume & chronic SVR; preserves bone Ca2+',
  },
  {
    match: /furosemide|torsemide|bumetanide|loop diuretic/i,
    common: 'Hypokalemia, hypomagnesemia, hypocalcemia, dehydration, hyperuricemia, orthostasis',
    serious: 'OTOTOXICITY (rapid high IV doses!), severe AKI, fatal arrhythmias (low K+ w/ digoxin!)',
    mechanism: 'NKCC2 block abolishes medullary gradient & wastes K+/Mg2+/Ca2+; cochlear NKCC1 toxicity',
    management: 'Infuse IV ≤4 mg/min; replete K+/Mg2+; daily weights & I/O; avoid w/ aminoglycosides',
    target: 'Thick Ascending Limb NKCC2 Cotransporter',
    pathway: 'Blocks Na+/K+/2Cl− uptake → high-ceiling natriuresis & acute venodilation',
    effect: 'Rapid decongestion & relief of pulmonary/pedal edema',
  },
  {
    match: /spironolactone|eplerenone|mra/i,
    common: 'HYPERKALEMIA, dizziness, GI upset; gynecomastia/breast tenderness (spironolactone only)',
    serious: 'Life-threatening hyperkalemia (arrhythmia!), acute worsening renal function',
    mechanism: 'Aldosterone antagonism prevents collecting-duct K+/H+ excretion; non-selective androgen block',
    management: 'Hold if K+ >5.0 mEq/L or eGFR <30; switch to eplerenone if gynecomastia occurs',
    target: 'Mineralocorticoid (Aldosterone) Receptor',
    pathway: 'Blocks Na+/H2O retention, K+ wasting & myocardial/renal fibrotic signaling',
    effect: '↓ mortality in HFrEF; effective 4th-line resistant HTN',
  },
  {
    match: /empagliflozin|dapagliflozin|canagliflozin|sglt2/i,
    common: 'Genital mycotic infections (yeast), increased urination, mild hypotension, UTI',
    serious: 'Euglycemic DKA (hold 3–4 d pre-op!), necrotizing perineal fasciitis, acute volume depletion',
    mechanism: 'Glucosuria feeds genital fungi; osmotic diuresis + ↑ glucagon-to-insulin ratio drives ketosis',
    management: 'Counsel perineal hygiene & hydration; hold 3–4 d before major surgery; expect mild eGFR dip',
    target: 'Proximal Tubule SGLT2 Transporter',
    pathway: 'Blocks glucose/Na+ reabsorption → restores tubuloglomerular feedback & lowers preload',
    effect: '↓ HF hospitalization, ↓ CKD progression & ↓ HbA1c',
  },
  {
    match: /metformin|biguanide/i,
    common: 'GI upset (diarrhea, nausea, metallic taste — lowest w/ ER w/ meals!), B12 deficiency',
    serious: 'BOXED WARNING: LACTIC ACIDOSIS (eGFR <30, hypoxia, shock, acute liver failure)',
    mechanism: 'Mitochondrial complex I inhibition impairs hepatic lactate conversion & ileal B12 uptake',
    management: 'Take ER with evening meal; STOP if eGFR <30 mL/min; check B12 annually!',
    target: 'Hepatic AMPK / Mitochondrial Complex I',
    pathway: '↓ hepatic gluconeogenesis & ↑ peripheral insulin sensitivity (zero hypoglycemia!)',
    effect: '↓ FPG & HbA1c (~1–1.5%); weight neutral',
  },
  {
    match: /semaglutide|liraglutide|dulaglutide|tirzepatide|glp-1/i,
    common: 'Nausea, vomiting, diarrhea/constipation (dose-dependent; improves over weeks), early satiety',
    serious: 'BOXED WARNING: Medullary thyroid carcinoma (MEN-2); acute pancreatitis, gallbladder disease',
    mechanism: 'Delayed gastric emptying & central hypothalamic satiety; thyroid C-cell GLP-1 receptor signaling',
    management: 'Slow monthly titration & smaller meals; avoid in personal/family MTC/MEN-2; counsel pre-op!',
    target: 'GLP-1 (± GIP) Receptor Agonist',
    pathway: 'Glucose-dependent ↑ insulin, ↓ glucagon, slows gastric emptying & central satiety',
    effect: 'Major HbA1c & weight loss + ↓ MACE CV risk',
  },
  {
    match: /insulin|glargine|degludec|lispro|aspart|regular/i,
    common: 'HYPOGLYCEMIA (sweating, tremor, confusion), weight gain, injection-site lipohypertrophy',
    serious: 'Severe hypoglycemia (seizures, coma, death!), hypokalemia (IV insulin shift!)',
    mechanism: 'Excess GLUT-4 glucose uptake & K+ intracellular shift via Na+/K+-ATPase',
    management: 'Rule of 15 for BG <70 mg/dL; rotate SC sites; check BG & K+ hourly during IV DKA drip!',
    target: 'Insulin Tyrosine Kinase Receptor',
    pathway: 'Activates GLUT-4 glucose uptake, glycogenesis & halts lipolysis/ketogenesis',
    effect: 'Direct rapid/basal glycemic control & stops DKA',
  },
  {
    match: /atorvastatin|rosuvastatin|simvastatin|statin/i,
    common: 'Myalgia (symmetric proximal muscle ache), mild ALT rise, headache, GI upset',
    serious: 'RHABDOMYOLYSIS (dark urine, CK >10× ULN, AKI), hepatotoxicity, slight ↑ DM risk',
    mechanism: 'HMG-CoA reductase block depletes hepatic cholesterol & muscle ubiquinone (CoQ10)',
    management: 'Check baseline lipids/LFTs; hold & check CK if severe pain; avoid gemfibrozil combo!',
    target: 'Hepatic HMG-CoA Reductase',
    pathway: '↓ de novo cholesterol → upregulates surface LDL receptors → clears plasma LDL-C',
    effect: '≥50% LDL-C drop (high-intensity) & plaque stabilization',
  },
  {
    match: /ezetimibe/i,
    common: 'Mild diarrhea, fatigue, arthralgia, upper respiratory symptoms',
    serious: 'Rare elevated transaminases (with statin) or hypersensitivity',
    mechanism: 'Selective enterocyte brush-border cholesterol absorption blockade',
    management: 'Well tolerated; ideal first add-on to maximally tolerated statin',
    target: 'Intestinal NPC1L1 Transporter',
    pathway: 'Blocks dietary & biliary cholesterol uptake → hepatic LDL receptor upregulation',
    effect: 'Additive ~18–25% LDL-C reduction',
  },
  {
    match: /evolocumab|alirocumab|pcsk9/i,
    common: 'Injection-site redness/itching, nasopharyngitis, mild flu-like symptoms',
    serious: 'Rare serious allergic hypersensitivity reaction',
    mechanism: 'Monoclonal antibody neutralizes circulating PCSK9 protein',
    management: 'Store refrigerated; rotate SC sites; pair with maximally tolerated statin',
    target: 'Circulating PCSK9 Protein',
    pathway: 'Prevents lysosomal destruction of hepatic LDL receptors → recycles surface receptors',
    effect: 'Massive ~50–60% extra LDL-C lowering',
  },
  {
    match: /aspirin|clopidogrel|ticagrelor|prasugrel|antiplatelet|dapt/i,
    common: 'Bruising, epistaxis, dyspepsia/GI irritation; unique dyspnea (ticagrelor!)',
    serious: 'Major GI bleeding, intracranial hemorrhage, TTP (rare clopidogrel); Reye syndrome (ASA kids)',
    mechanism: 'Irreversible COX-1 (ASA) or P2Y12 inhibition impairs hemostatic platelet plug formation',
    management: 'Add PPI if high GI bleed risk (use PANTOPRAZOLE w/ clopidogrel!); avoid >81 mg ASA w/ ticagrelor',
    target: 'Platelet COX-1 / P2Y12 ADP Receptor',
    pathway: 'Blocks TXA2 synthesis or ADP-mediated GP IIb/IIIa platelet aggregation',
    effect: 'Prevents acute arterial stent/coronary/cerebral thrombus',
  },
  {
    match: /apixaban|rivaroxaban|edoxaban|dabigatran|doac/i,
    common: 'Easy bruising, epistaxis, mild GI bleeding; dyspepsia (dabigatran!)',
    serious: 'Major life-threatening GI or intracranial hemorrhage (NO routine INR lab!)',
    mechanism: 'Direct inhibition of Factor Xa or IIa impairs fibrin clot stabilization',
    management: 'Reversal: Andexanet alfa (Xa) / Idarucizumab (dabigatran); AVOID in mechanical valves!',
    target: 'Direct Factor Xa (or IIa — Dabigatran)',
    pathway: 'Blocks free & clot-bound Xa/IIa preventing prothrombin → thrombin → fibrin mesh',
    effect: 'Predictable anticoagulation for AF & DVT/PE',
  },
  {
    match: /warfarin/i,
    common: 'Bruising, bleeding gums, minor epistaxis, GI upset',
    serious: 'Major/fatal bleeding (INR >4–5), skin necrosis (early protein C/S drop), TERATOGENIC!',
    mechanism: 'Depletes active Factors II, VII, IX, X; early transient hypercoagulability via low Protein C/S',
    management: 'Bridge ≥5 d w/ LMWH/UFH + INR ≥2.0 × 24 h! Reverse: Vitamin K + 4F-PCC!',
    target: 'Vitamin K Epoxide Reductase (VKORC1)',
    pathway: 'Halts activation of clotting Factors II, VII, IX, X (+ Proteins C & S)',
    effect: 'Anticoagulation titrated to INR 2.0–3.0 (mech valve 2.5–3.5)',
  },
  {
    match: /enoxaparin|heparin|lmwh|ufh/i,
    common: 'Injection bruising, minor bleeding, mild transaminase rise, hyperkalemia (heparin)',
    serious: 'HIT (Heparin-Induced Thrombocytopenia: >50% platelet drop d5–10!), osteoporosis (chronic)',
    mechanism: 'Antithrombin III activation accelerates Xa/IIa inhibition; anti-PF4 antibodies cause HIT!',
    management: 'Monitor baseline/serial platelets; STOP all heparin if HIT → start argatroban; reverse UFH w/ protamine!',
    target: 'Antithrombin III (↑ Xa / IIa Inhibition)',
    pathway: 'Rapidly accelerates inactivation of Factor Xa (± Thrombin IIa for UFH)',
    effect: 'Immediate parenteral anticoagulation & VTE prophylaxis',
  },
  {
    match: /alteplase|tenecteplase|fibrinolytic|tpa/i,
    common: 'Minor access-site bleeding, bruising, transient hypotension',
    serious: 'FATAL intracranial hemorrhage (ICH), major internal hemorrhage, orolingual angioedema!',
    mechanism: 'Systemic plasminogen activation dissolves BOTH pathologic and protective hemostatic clots',
    management: 'Keep BP <185/110 pre-lysis; NO antiplatelets/anticoagulants × 24 h; confirm clean 24 h CT!',
    target: 'Fibrin-Bound Plasminogen',
    pathway: 'Converts plasminogen → plasmin, cleaving cross-linked fibrin thrombus',
    effect: 'Rapid vessel recanalization in STEMI / acute ischemic stroke',
  },
  {
    match: /vancomycin/i,
    common: 'Infusion flushing/itching ("vancomycin flushing syndrome"), phlebitis, mild nausea',
    serious: 'NEPHROTOXICITY (esp. w/ pip-tazo!), ototoxicity, neutropenia, DRESS syndrome',
    mechanism: 'Direct mast-cell histamine release (rate-dependent); proximal tubular oxidative stress',
    management: 'Infuse ≤10–15 mg/min (+ diphenhydramine); target AUC/MIC 400–600; avoid pip-tazo combo!',
    target: 'Gram+ Cell Wall D-Ala-D-Ala Terminus',
    pathway: 'Prevents transglycosylation/cross-linking of peptidoglycan cell wall',
    effect: 'Bactericidal eradication of MRSA & resistant Gram+ cocci',
  },
  {
    match: /ceftriaxone|cefepime|cephalexin|amoxicillin|ampicillin|pip-tazo|meropenem|beta-lactam|penicillin|carbapenem/i,
    common: 'Diarrhea, nausea, mild rash, local phlebitis; biliary sludging (ceftriaxone)',
    serious: 'ANAPHYLAXIS (IgE Type I), C. difficile colitis, seizures (high-dose imipenem/cefepime in CKD!), AIN',
    mechanism: 'Beta-lactam hypersensitivity; gut flora disruption; GABA-A antagonism in CKD accumulation',
    management: 'Verify allergy history; renally adjust ALL except ceftriaxone!; hold if severe watery diarrhea (C. diff!)',
    target: 'Penicillin-Binding Proteins (PBPs)',
    pathway: 'Inhibits final peptidoglycan cross-linking → osmotic cell lysis',
    effect: 'Rapid bactericidal clearance of susceptible bacteria',
  },
  {
    match: /ciprofloxacin|levofloxacin|fluoroquinolone/i,
    common: 'GI upset, headache, dizziness, photosensitivity, insomnia',
    serious: 'BOXED WARNING: TENDON RUPTURE (Achilles!), aortic aneurysm, QTc prolongation, peripheral neuropathy, delirium',
    mechanism: 'Collagen matrix degradation; hERG K+ channel blockade; CNS GABA antagonism',
    management: 'STOP immediately at first tendon pain; separate 2 h before/4–6 h after Ca/Fe/Mg/Zn!; monitor QTc',
    target: 'Bacterial DNA Gyrase & Topoisomerase IV',
    pathway: 'Prevents DNA supercoiling & strand separation → rapid DNA breakage',
    effect: 'Bactericidal Gram− / atypical / Pseudomonas coverage',
  },
  {
    match: /azithromycin|clarithromycin|macrolide/i,
    common: 'GI cramping/diarrhea (motilin agonism), nausea, metallic taste (clarithromycin)',
    serious: 'QTc prolongation / TORSADES DE POINTES, hepatotoxicity, reversible hearing loss (high dose)',
    mechanism: 'hERG K+ channel block; clarithromycin/erythromycin potently inhibit CYP3A4!',
    management: 'Check ECG/QTc + K+/Mg2+; avoid CYP3A4 statin toxicity (simvastatin!) w/ clarithromycin',
    target: 'Bacterial 50S Ribosomal Subunit',
    pathway: 'Blocks peptide translocation & protein synthesis (stops atypical intracellular bugs)',
    effect: 'Covers Mycoplasma, Chlamydophila, Legionella & Strep',
  },
  {
    match: /doxycycline|tetracycline/i,
    common: 'Photosensitivity (severe sunburn!), pill esophagitis, GI nausea',
    serious: 'Permanent teeth staining/bone delay (kids <8 y, pregnancy), benign intracranial HTN',
    mechanism: 'Ca2+ chelation in growing teeth/bones; direct esophageal mucosal acid irritation',
    management: 'Take w/ full glass of water & stay upright 30 min; wear sunscreen; separate Ca/Fe/Mg/antacids!',
    target: 'Bacterial 30S Ribosomal Subunit',
    pathway: 'Blocks aminoacyl-tRNA binding to mRNA-ribosome complex',
    effect: 'Covers MRSA, atypicals, rickettsia & Lyme disease',
  },
  {
    match: /tmp-smx|sulfamethoxazole|trimethoprim/i,
    common: 'Rash, nausea, photosensitivity, mild SCr bump (blocks tubular secretion, not true GFR drop!)',
    serious: 'SJS/TEN, HYPERKALEMIA (amiloride-like ENaC block!), megaloblastic anemia, kernicterus (neonate)',
    mechanism: 'ENaC inhibition impairs K+ excretion; sulfonamide hypersensitivity; folate depletion',
    management: 'Monitor K+/SCr/rash; avoid in 1st trim./near-term pregnancy & severe sulfa anaphylaxis',
    target: 'DHPS + DHFR (Sequential Folate Pathway)',
    pathway: 'Dual block of bacterial folic acid synthesis → halts DNA/RNA purine synthesis',
    effect: 'Bactericidal MRSA, UTI (E. coli) & PJP coverage',
  },
  {
    match: /rifampin|isoniazid|pyrazinamide|ethambutol|\bripe\b/i,
    common: 'Orange-red fluids (rifampin!), mild GI upset, headache',
    serious: 'HEPATOTOXICITY (INH/RIF/PZA!), peripheral neuropathy (INH), optic neuritis (ethambutol), hyperuricemia (PZA)',
    mechanism: 'INH depletes pyridoxine (Vit B6); rifampin is MOST potent CYP450 inducer known!',
    management: 'ALWAYS add Vitamin B6 (25–50 mg) w/ INH! Check monthly LFTs & red-green color vision (ethambutol)!',
    target: 'RNA Pol (RIF) · Mycolic Acid (INH) · Cell Wall (EMB)',
    pathway: 'Multi-site mycobacterial killing halts active & dormant TB replication & blocks resistance',
    effect: 'High-cure multi-drug eradication of M. tuberculosis',
  },
  {
    match: /levothyroxine/i,
    common: 'Over-replacement symptoms: palpitations, tremor, heat intolerance, insomnia, weight loss',
    serious: 'Atrial fibrillation, angina/MI (elderly/CAD!), accelerated osteoporosis (suppressed TSH)',
    mechanism: 'Excess active T3 upregulates cardiac beta-1 receptors & bone osteoclast turnover',
    management: 'Start low (12.5–25 mcg) in elderly/CAD; take empty stomach AM; separate ≥4 h from Ca/Fe!',
    target: 'Nuclear Thyroid Hormone Receptors (TRα/β)',
    pathway: 'Peripheral 5-deiodinase converts T4 → active T3 → restores metabolic gene transcription',
    effect: 'Normalizes TSH, energy, lipids, HR & thermogenesis',
  },
  {
    match: /methimazole|propylthiouracil|\bptu\b|thioamide/i,
    common: 'Mild pruritic rash, arthralgia, metallic taste, GI upset',
    serious: 'AGRANULOCYTOSIS (fever/sore throat → STAT CBC!), FATAL HEPATOTOXICITY (PTU boxed warning!), teratogenic (MMI 1st trim.)',
    mechanism: 'Immune-mediated neutrophil destruction; direct hepatocyte oxidative necrosis (PTU)',
    management: 'PTU 1st trimester pregnancy/storm ONLY → switch MMI 2nd trim.; stop immediately if fever/sore throat!',
    target: 'Thyroid Peroxidase (TPO) (+ 5-Deiodinase for PTU)',
    pathway: 'Blocks iodide organification & coupling halting NEW T3/T4 hormone synthesis',
    effect: 'Restores euthyroid state (PTU also blocks T4 → T3!)',
  },
  {
    match: /hydrocortisone|prednisone|methylprednisolone|dexamethasone|budesonide|steroid|fludrocortisone/i,
    common: 'Hyperglycemia, insomnia, fluid retention/HTN, mood changes, dyspepsia, easy bruising',
    serious: 'HPA axis suppression (adrenal crisis if stopped abruptly!), GI ulcer/bleed, osteoporosis, infections',
    mechanism: 'Negative pituitary ACTH feedback; ↑ gluconeogenesis; mucosal PG reduction; ↓ osteoblast function',
    management: 'Taper gradually if >3 wk use; dose in AM; add PPI if NSAID/anticoag + Ca/Vit D for chronic use!',
    target: 'Intracellular Glucocorticoid Receptor (GR)',
    pathway: 'Inhibits NF-κB & phospholipase A2 → halts prostaglandins, leukotrienes & inflammatory cytokines',
    effect: 'Potent anti-inflammatory, immunosuppressive & stress hormone replacement',
  },
  {
    match: /omeprazole|pantoprazole|esomeprazole|\bppi\b/i,
    common: 'Headache, nausea, diarrhea, flatulence, abdominal pain',
    serious: 'Chronic: C. diff risk, hypomagnesemia, B12/Fe/Ca deficiency, osteoporotic fractures, AIN/CKD',
    mechanism: 'Reduced gastric acid impairs mineral/B12 absorption & removes GI bacterial barrier',
    management: 'Take 30–60 min pre-breakfast!; review annually for step-down; use PANTOPRAZOLE w/ clopidogrel!',
    target: 'Parietal Cell H+/K+-ATPase (Proton Pump)',
    pathway: 'Irreversibly covalently binds activated proton pumps halting final acid secretion step',
    effect: 'Potent 24 h acid suppression & ~90% mucosal healing',
  },
  {
    match: /infliximab|adalimumab|vedolizumab|ustekinumab|risankizumab|anti-tnf/i,
    common: 'Injection-site/infusion reactions, mild URI, headache, fatigue',
    serious: 'BOXED WARNING: Serious infections (TB reactivation, Hep B, fungal!), lymphoma, HF worsening (anti-TNF)',
    mechanism: 'Cytokine/integrin blockade blunts cell-mediated granuloma containment & immune surveillance',
    management: 'Screen latent TB (IGRA) & Hep B BEFORE starting! NEVER give live vaccines during therapy!',
    target: 'TNF-α / IL-12/23 / α4β7 Integrin',
    pathway: 'Neutralizes key pro-inflammatory signaling or halts leukocyte trafficking into gut mucosa',
    effect: 'Induces & maintains steroid-free endoscopic mucosal healing',
  },
  {
    match: /levetiracetam|lamotrigine|phenytoin|carbamazepine|valproate|ethosuximide|lorazepam/i,
    common: 'Dizziness, sedation, ataxia, diplopia; irritability (levetiracetam); tremor/weight gain (valproate)',
    serious: 'SJS/TEN rash (lamotrigine/carbamazepine — HLA-B*1502!), TERATOGENIC (valproate!), hepatotoxicity/pancreatitis',
    mechanism: 'CNS neuronal inhibition; immune-mediated keratinocyte apoptosis; zero-order saturation (phenytoin)',
    management: 'Slow titration (lamotrigine!); avoid valproate in pregnancy; correct phenytoin for low albumin!',
    target: 'Voltage-Gated Na+/Ca2+ · SV2A · GABA-A',
    pathway: 'Stabilizes hyperexcitable neuronal membranes & halts hypersynchronous seizure spread',
    effect: 'Prevents focal, generalized, absence or status seizures',
  },
  {
    match: /risperidone|olanzapine|quetiapine|aripiprazole|clozapine|haloperidol|lurasidone/i,
    common: 'Sedation, weight gain/dyslipidemia/DM (olanzapine/clozapine #1!), orthostasis, constipation, prolactin↑ (risperidone)',
    serious: 'BOXED: Dementia mortality! NMS (fever + lead-pipe rigidity!), AGRANULOCYTOSIS/myocarditis (clozapine!), tardive dyskinesia, QTc',
    mechanism: 'Striatal/tuberoinfundibular D2 block; H1/5-HT2C metabolic weight gain; M1 anticholinergic block',
    management: 'Monitor weight, A1c, lipids, BP, EPS/AIMS & ECG; mandatory ANC REMS for clozapine!; NMS → dantrolene!',
    target: 'Mesolimbic D2 + 5-HT2A Receptors',
    pathway: 'Normalizes hyperdopaminergic positive symptoms & balances cortical dopamine for negative symptoms',
    effect: 'Controls psychosis, hallucinations, agitation & bipolar mania',
  },
  {
    match: /sertraline|escitalopram|fluoxetine|venlafaxine|duloxetine|bupropion|ssri|snri/i,
    common: 'Nausea, insomnia/somnolence, sexual dysfunction, dry mouth, sweating; ↑ BP (venlafaxine)',
    serious: 'BOXED: Youth suicidality (<25 y)! SEROTONIN SYNDROME (clonus/fever), hyponatremia/SIADH, GI bleeding w/ NSAIDs',
    mechanism: 'Excess synaptic 5-HT activates 5-HT2/3 receptors; platelet serotonin depletion impairs clotting',
    management: 'Allow 4–8 wk full trial; NEVER stop abruptly (taper!); 14 d MAOI washout (5 wk fluoxetine!)',
    target: 'SERT (± NET) Reuptake Transporter',
    pathway: 'Raises synaptic serotonin/norepinephrine → downstream neuroplasticity & receptor remodeling',
    effect: 'Relieves depression, GAD, panic, OCD & PTSD',
  },
  {
    match: /lithium/i,
    common: 'Fine hand tremor, polyuria/polydipsia (NDI!), mild nausea, weight gain, acne, hypothyroidism',
    serious: 'NARROW TI TOXICITY (>1.5–2.5 mEq/L: coarse tremor, ataxia, seizures, coma!), Ebstein anomaly (preg), CKD',
    mechanism: 'Competes w/ Na+ in proximal tubule; inhibits ADH (NDI) & thyroid iodine release',
    management: '12-h trough! Check TSH, SCr, Ca2+, ECG, preg! AVOID NSAIDs/ACEi/thiazides (spike levels!)',
    target: 'Inositol Monophosphatase / GSK-3β',
    pathway: 'Stabilizes second-messenger mood signaling & restores circadian/neurotrophic homeostasis',
    effect: 'Gold-standard bipolar maintenance & ↓ suicide mortality',
  },
  {
    match: /carbidopa|levodopa|pramipexole|ropinirole|rasagiline|entacapone|amantadine/i,
    common: 'Nausea, orthostasis, hallucinations, daytime sleepiness; orange urine (entacapone); impulse control (agonists!)',
    serious: 'Peak-dose dyskinesias, sudden sleep attacks, Parkinsonism-hyperpyrexia if stopped abruptly!',
    mechanism: 'Excess peripheral/mesolimbic dopamine stimulation; narrowing striatal storage buffer',
    management: 'Give 30–60 min pre-protein meal; NEVER give haloperidol/metoclopramide!; keep exact hospital schedule!',
    target: 'Striatal D1/D2 Receptors / COMT / MAO-B',
    pathway: 'Restores nigrostriatal dopamine signaling (carbidopa blocks peripheral breakdown!)',
    effect: 'Reverses bradykinesia, rigidity & resting tremor',
  },
  {
    match: /donepezil|rivastigmine|galantamine|memantine|lecanemab/i,
    common: 'Nausea, diarrhea, vivid dreams, anorexia (AChEi); dizziness/headache (memantine)',
    serious: 'Vagotonic BRADYCARDIA/syncope/AV block (AChEi); ARIA brain edema/bleed (lecanemab!)',
    mechanism: 'Enhanced peripheral/cardiac vagal ACh tone; anti-amyloid microvascular inflammation',
    management: 'Check resting HR/ECG; NEVER combine AChEi w/ strong anticholinergics!; serial MRI for lecanemab!',
    target: 'AChE Enzyme / NMDA Receptor / Amyloid-β',
    pathway: 'Preserves synaptic acetylcholine or halts excitotoxic glutamate Ca2+ influx',
    effect: 'Modestly stabilizes memory, function & cognition',
  },
  {
    match: /sumatriptan|triptan|rimegepant|ubrogepant|erenumab|cgrp|topiramate/i,
    common: 'Triptans: flushing, chest/jaw tightness, tingling; Topiramate: paresthesias, brain fog, weight loss',
    serious: 'Triptans: CORONARY/CEREBRAL VASOSPASM (CI in CAD/stroke!); Topiramate: TERATOGENIC, kidney stones',
    mechanism: '5-HT1B arterial vasoconstriction (triptans) vs pure non-vasoconstrictive CGRP block (gepants!)',
    management: 'Use gepants (rimegepant) if CAD/stroke/HTN!; cap triptans ≤9 d/mo (avoid rebound MOH!)',
    target: '5-HT1B/1D Receptor / CGRP Receptor',
    pathway: 'Blocks trigeminal CGRP release & neurogenic dural inflammation/vasodilation',
    effect: 'Rapid migraine abortive relief & ↓ monthly attack days',
  },
  {
    match: /tamoxifen|letrozole|anastrozole|trastuzumab|palbociclib|ribociclib|osimertinib|alectinib|pembrolizumab|pemetrexed|oxaliplatin|folfox|capecitabine|irinotecan|bevacizumab|mesna|leucovorin|rasburicase|dexrazoxane|morphine|zoledronic|denosumab|olanzapine/i,
    common: 'Fatigue, nausea/vomiting, rash, alopecia, arthralgia, diarrhea, myelosuppression (chemo nadir d7–14!)',
    serious: 'Cardiotoxicity (trastuzumab/doxorubicin!), autoimmune irAEs (ICIs!), VTE/endometrial (tamoxifen!), cold neuropathy (oxaliplatin!), febrile neutropenia!',
    mechanism: 'Off-target attack on rapidly dividing marrow/GI cells, hormonal axes, or immune checkpoint release',
    management: 'Monitor CBC/LFTs/ECHO/ECG; pair mandatory rescue agents (Mesna, Leucovorin, B12/Folate, HEC antiemetics)!',
    target: 'ER / HER2 / EGFR / PD-1 / DNA Synthesis',
    pathway: 'Disrupts driver oncogene signaling, halts tumor cell division, or releases cytotoxic T-cells',
    effect: 'Tumor shrinkage, ↓ recurrence & prolonged survival',
  },
];

// Fallback match directly against BUILTIN_DRUGS if a dosing table row names a specific monograph drug
function findBuiltinDrug(name: string) {
  const n = name.toLowerCase();
  return BUILTIN_DRUGS.find(
    (d) => n.includes(d.genericName.toLowerCase().split(' ')[0]) || n.includes(d.id)
  );
}

export function getChapterExtras(dosingTable: DosingRow[], diseaseTitle: string): ChapterExtras {
  const moaFlow: MoaFlowStep[] = [];
  const adrTable: AdrTableRow[] = [];
  const seenClasses = new Set<string>();

  for (const row of dosingTable) {
    const key = `${row.drug} ${row.drugClass}`;
    const prof = CLASS_PROFILES.find((p) => p.match.test(key));
    const mono = findBuiltinDrug(row.drug);

    // Separate Drug-by-Drug ADR Table (one explicit row for every drug in the chapter!)
    if (prof) {
      adrTable.push({
        drug: row.drug,
        drugClass: row.drugClass,
        commonAdrs: prof.common,
        seriousOrBoxed: prof.serious,
        adrMechanism: prof.mechanism,
        management: prof.management,
      });
    } else if (mono) {
      adrTable.push({
        drug: row.drug,
        drugClass: row.drugClass,
        commonAdrs: mono.adverseDrugReactions,
        seriousOrBoxed: mono.contraindications,
        adrMechanism: mono.mechanismOfAction,
        management: mono.monitoringParameters,
      });
    } else {
      adrTable.push({
        drug: row.drug,
        drugClass: row.drugClass,
        commonAdrs: row.keyNote,
        seriousOrBoxed: 'Verify renal/hepatic limits, allergy history & boxed warnings prior to dosing',
        adrMechanism: 'Class-specific target modulation and dose-dependent systemic exposure',
        management: 'Monitor clinical efficacy, vital signs, organ function & patient tolerability',
      });
    }

    // MOA Flowchart (deduplicated by drug class target so the flowchart stays crisp & scannable)
    const moaKey = prof ? prof.target : row.drugClass;
    if (!seenClasses.has(moaKey)) {
      seenClasses.add(moaKey);
      if (prof) {
        moaFlow.push({
          drugClass: `${row.drug} (${row.drugClass})`,
          target: prof.target,
          pathway: prof.pathway,
          effect: prof.effect,
        });
      } else if (mono) {
        moaFlow.push({
          drugClass: `${row.drug} (${row.drugClass})`,
          target: mono.drugClass,
          pathway: mono.mechanismOfAction,
          effect: mono.pharmacologicalEffects,
        });
      } else {
        moaFlow.push({
          drugClass: row.drug,
          target: row.drugClass,
          pathway: row.keyNote,
          effect: `Therapeutic control in ${diseaseTitle}`,
        });
      }
    }
  }

  return {
    moaFlowTitle: `Drug Mechanism of Action Cascade — ${diseaseTitle}`,
    moaFlow,
    adrTable,
  };
}
