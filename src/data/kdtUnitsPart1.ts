import { HandbookCompareTable } from './handbookTypes';

export interface KdtUnitEssential {
  unitId: string;
  chapterSpan: string;
  editionSubtitle: string;
  signatureStats: { label: string; value: string; note: string }[];
  pointToPoint: string[];
  prototypePearls: string[];
  tables: HandbookCompareTable[];
}

export const KDT_UNITS_PART_1: Record<string, KdtUnitEssential> = {
  'unit-01-general': {
    unitId: 'unit-01-general',
    chapterSpan: 'Chapters 1–6 · Principles, PK, PD, Clinical Trials & ADRs',
    editionSubtitle: 'Routes, Bioavailability, Receptor Transduction, Kinetics & Pharmacogenetics',
    signatureStats: [
      { label: 'Inhaled Lung Size', value: '1–5 μm', note: 'Optimal bronchiolar deposition' },
      { label: 'Steady State (Css)', value: '4–5 t½', note: '93.75% reached at 4.3 t½' },
      { label: '1 pH Unit Shift', value: '10× Ionization', note: 'Henderson-Hasselbalch' },
      { label: 'Organogenesis Window', value: 'Days 18–55', note: 'Peak teratogenic risk' },
    ],
    pointToPoint: [
      '**Routes & First-Pass**: Oral/portal undergoes full intestinal + hepatic first-pass (`F = fa × (1 − ER)`); rectal bypasses **~50%** (external hemorrhoidal veins); sublingual/transdermal/IV bypass liver completely.',
      '**Henderson-Hasselbalch & Ion Trapping**: Weak acids (**aspirin, phenobarbital**) are unionized in stomach & ionized (excreted faster!) in **alkaline urine**; weak bases (**morphine, amphetamine**) ionize in acidic compartments.',
      '**Active Transporters**: **P-gp (MDR1)** effluxes digoxin/cyclosporine at gut, BBB, liver & kidney (shares inhibitors w/ CYP3A4!). **SLC transporters** include SERT, NET, DAT, SGLT2 & OATP/OCT.',
      '**First-Order vs Zero-Order**: First-order = constant **fraction** eliminated & constant `t½ = 0.693 × Vd / CL`. Zero-order (saturable/Michaelis-Menten: **ethanol, phenytoin, high-dose aspirin, theophylline, warfarin**) = constant **amount** eliminated; small dose jumps cause disproportionate toxicity!',
      '**Loading vs Maintenance Dose**: `LD = (Target Cp × Vd) / F` (depends ONLY on **Vd** — unchanged in renal failure!). `MD = (Target Cpss × CL) / F` (depends on **CL** — cut in CKD/cirrhosis!).',
      '**Single Enantiomers**: **(S)-omeprazole** (higher bioavailability), **(S)-amlodipine** (half dose, ↓edema), **(R)-salbutamol** (active bronchodilator), **(S)-citalopram** (escitalopram, cleaner), **levocetirizine (R)**, **cisatracurium** (4× potent, ↓histamine).',
      '**Clinical Trial Phases & Evidence**: Phase 0 (**microdosing** ≤100 mcg), Phase I (20–80 healthy, safety/PK), Phase II (100–500 patients, dose/efficacy), Phase III (500–3,000 multicentric RCT), Phase IV (post-marketing **pharmacovigilance**). **Grade I** = systematic review/meta-analysis.',
      '**ADR Classification**: **Type A (Augmented)** — predictable, dose-related, common, preventable (side/toxic effects). **Type B (Bizarre)** — unpredictable, non-dose-related, severe (allergy/idiosyncrasy). Assess causality via **Naranjo algorithm** (temporal, prior knowledge, dechallenge, rechallenge).',
    ],
    prototypePearls: [
      '**Plasma protein binding**: Acidic drugs bind **albumin** (warfarin, phenytoin, NSAIDs, valproate); basic drugs bind **α₁-acid glycoprotein** (β-blockers, lidocaine, bupivacaine, verapamil, prazosin).',
      '**Pharmacogenetic traps**: **NAT2** slow acetylators (INH neuropathy, procainamide/hydralazine lupus); **TPMT** (6-MP/AZA marrow toxicity); **UGT1A1*28** (irinotecan); **DPD** (5-FU); **atypical BuChE** (succinylcholine apnea); **G6PD** (primaquine, dapsone, sulfonamides, nitrofurantoin, nalidixic acid, methylene blue).',
      '**Potency vs Efficacy**: Potency = left-right position (**EC₅₀**; sets dose). Efficacy = ceiling height (**Emax**; decides drug choice! e.g. morphine > aspirin).',
      '**Antagonism**: **Competitive** shifts DRC right, **same Emax** (ACh–atropine). **Noncompetitive** flattens DRC, **↓Emax**. **Nonequilibrium (irreversible)** both shifts right & ↓Emax (phenoxybenzamine).',
    ],
    tables: [
      {
        title: '5 Receptor Superfamilies & Signal Transduction Speed',
        columns: ['Family', 'Mechanism / 2nd Messenger', 'Examples', 'Onset'],
        rows: [
          ['Ion Channel (Ligand-gated)', 'Direct Na⁺/K⁺/Ca²⁺/Cl⁻ flux', 'Nicotinic (Nₘ/Nₙ), GABA-A, 5-HT₃, NMDA', 'Milliseconds'],
          ['GPCR (7-TM)', 'Gs (↑cAMP) · Gi (↓cAMP) · Gq (IP₃/DAG/Ca²⁺)', 'M₁–₃, α₁/α₂, β₁–₃, H₁/H₂, D₁/D₂, AT₁', 'Seconds'],
          ['Enzyme-linked (RTK / GC)', 'Autophosphorylation / cGMP', 'Insulin, EGF/EGFR, ANP/BNP (GC)', 'Minutes–hours'],
          ['JAK-STAT Binding', 'Cytosolic JAK → STAT dimer', 'GH, Prolactin, Interferons, EPO, Cytokines', 'Minutes–hours'],
          ['Intracellular / Nuclear', 'HSP-90 release → DNA transcription', 'Steroids, T₃/T₄, Vit D, Retinoids, SERMs', 'Hours–days'],
        ],
      },
      {
        title: 'Key Human CYP450 Isoenzymes (Substrates, Inhibitors & Inducers)',
        columns: ['CYP', 'Major Substrates', 'Key Inhibitors', 'Key Inducers'],
        rows: [
          ['CYP3A4/5 (~50%)', 'Simvastatin, nifedipine, cyclosporine, carbamazepine, HIV PIs', 'Ketoconazole, clarithromycin, ritonavir, grapefruit', 'Rifampin, phenytoin, CBZ, phenobarbitone'],
          ['CYP2D6 (~20%)', 'Metoprolol, codeine→morphine, tamoxifen, TCAs, haloperidol', 'Quinidine, fluoxetine, paroxetine', 'Weak/non-inducible'],
          ['CYP2C9', 'Warfarin (S-isomer), phenytoin, NSAIDs, sulfonylureas', 'Fluconazole, gemfibrozil, TMP, amiodarone', 'Rifampin, CBZ, barbiturates'],
          ['CYP2C19', 'Omeprazole, clopidogrel→active, diazepam, phenytoin', 'Omeprazole, esomeprazole, fluconazole', 'Rifampin, carbamazepine'],
          ['CYP1A2', 'Theophylline, caffeine, clozapine, warfarin (R)', 'Ciprofloxacin, fluvoxamine', 'Smoking, charbroiled meat, rifampin'],
          ['CYP2E1', 'Ethanol, paracetamol→NABQI, halothane', 'Disulfiram, fomepizole', 'Chronic alcohol, isoniazid'],
        ],
      },
    ],
  },
  'unit-02-ans': {
    unitId: 'unit-02-ans',
    chapterSpan: 'Chapters 7–10 · Cholinergic, Anticholinergic, Adrenergic & Glaucoma',
    editionSubtitle: 'Receptor Subtypes, Oximes, Vasomotor Reversal, β-Blockers & Aqueous Humor',
    signatureStats: [
      { label: 'Choline Synthesis Step', value: 'Na⁺-ChT', note: 'Blocked by hemicholinium' },
      { label: 'Atropine Organ Order', value: 'Saliva > Eye > Gut', note: 'Gastric acid least sensitive' },
      { label: 'Adr Potency (α)', value: 'Adr > NA > Iso', note: 'β order: Iso > Adr > NA' },
      { label: 'Open-Angle 1st-Line', value: 'PGF₂α Analog', note: 'Latanoprost ↑uveoscleral' },
    ],
    pointToPoint: [
      '**Cholinergic Synthesis & Toxins**: **Hemicholinium** blocks rate-limiting choline uptake; **vesamicol** blocks vesicular storage; **botulinum toxin** blocks exocytosis (used for dystonias/hyperhidrosis); **black widow venom** dumps ACh.',
      '**True AChE vs BuChE**: **AChE** hydrolyzes ACh in microseconds at synapses; **BuChE (pseudo)** in plasma hydrolyzes **succinylcholine** & **procaine** (not methacholine!).',
      '**Organophosphate vs Carbamate Poisoning**: **Atropine** (2 mg IV q10m until secretions dry — PRIMARY antidote!). **Pralidoxime (2-PAM)** reactivates phosphorylated AChE *before aging* — **CONTRAINDICATED in carbamate poisoning!**',
      '**Edrophonium Test (2 mg IV)**: Differentiates **myasthenic crisis** (improves weakness!) vs **cholinergic crisis** (worsens weakness!).',
      '**Vasomotor Reversal of Dale**: High-dose IV **epinephrine** after **α-blocker** flips biphasic BP into **pure fall (β₂ vasodilation unmasked!)**.',
      '**Acute Angle-Closure Glaucoma (EMERGENCY)**: (1) **IV Mannitol 20%**, (2) **IV/PO Acetazolamide**, (3) **Pilocarpine 1–4%** (ONLY once IOP starts falling!), (4) **Timolol 0.5%** + brimonidine; definitive = **laser iridotomy**.',
    ],
    prototypePearls: [
      '**M₁–M₃**: `M₁` (Gq: ganglia/gastric — **pirenzepine**), `M₂` (Gi: heart ↓HR/AV — **methoctramine**), `M₃` (Gq: smooth muscle/glands/NO-dilation — **darifenacin/solifenacin**).',
      '**Nicotinic**: `Nₘ` (skeletal muscle — **tubocurarine/rocuronium**), `Nₙ` (autonomic ganglia + adrenal medulla — **hexamethonium**).',
      '**Atropine vs Hyoscine (Scopolamine)**: Atropine = CNS **excitatory**, stronger heart/gut/bronchi. Hyoscine = CNS **depressant/amnestic**, **BEST for motion sickness** (patch behind ear 4 h pre-trip!), stronger eye/glands.',
      '**β-Blocker Special Properties**: **Cardioselective (β₁)**: metoprolol, atenolol, bisoprolol, esmolol (t½ <10 min, esterase!). **ISA**: pindolol, acebutolol. **3rd-gen vasodilating**: carvedilol/labetalol (α₁ block), **nebivolol (NO release!)**.',
    ],
    tables: [
      {
        title: 'Physostigmine vs Neostigmine Comparison',
        columns: ['Feature', 'Physostigmine (Eserine)', 'Neostigmine'],
        rows: [
          ['Chemistry / Source', 'Tertiary amine (natural Calabar bean)', 'Quaternary ammonium (synthetic)'],
          ['Oral / Corneal / BBB', 'Good absorption · Enters CNS & eye', 'Poor oral · NO CNS/corneal entry'],
          ['Direct Nₘ Action', 'Absent', 'Present (direct depolarizing)'],
          ['Primary Clinical Role', 'Glaucoma · **Belladonna/atropine poisoning**', '**Myasthenia gravis** · Decurarization'],
        ],
      },
      {
        title: 'Glaucoma Drug Classes & Aqueous Humor Mechanics',
        columns: ['Class / Prototype', 'Aqueous Secretion', 'Trabecular', 'Uveoscleral'],
        rows: [
          ['PGF₂α (Latanoprost)', '—', '↑', '↑↑ (Primary)'],
          ['β-Blockers (Timolol / Betaxolol)', '↓↓ (AVOID asthma!)', '—', '—'],
          ['α₂ Agonist (Brimonidine)', '↓', '—', '↑'],
          ['CA Inhibitors (Dorzolamide)', '↓', '—', '—'],
          ['Miotics (Pilocarpine)', '—', '↑↑ (angle closure)', '—'],
        ],
      },
    ],
  },
  'unit-03-autacoids': {
    unitId: 'unit-03-autacoids',
    chapterSpan: 'Chapters 11–15 · Histamine, 5-HT/Migraine, Eicosanoids, NSAIDs, RA & Gout',
    editionSubtitle: 'Triple Response, Triptans, COX-1/COX-2, Aspirin Acid-Base & Urate Synthesis',
    signatureStats: [
      { label: 'Histamine Triple', value: 'Red · Wheal · Flare', note: 'Axon reflex mediated' },
      { label: 'Aspirin Antiplatelet', value: '75–150 mg/d', note: 'Irreversible portal COX-1' },
      { label: 'APAP Toxic Threshold', value: '>150 mg/kg', note: 'NABQI depletes glutathione' },
      { label: 'Allopurinol Active', value: 'Alloxanthine', note: 'Noncompetitive · t½ ~24 h' },
    ],
    pointToPoint: [
      '**Histamine & Antihistamines**: `H₁` (Gq: smooth muscle/wheal/pruritus), `H₂` (Gs: gastric acid), `H₃` (Gi: brain autoreceptor). **1st-gen** sedate + anticholinergic; **2nd-gen** (fexofenadine, loratadine, cetirizine, desloratadine) spare CNS (**terfenadine & astemizole withdrawn for CYP3A4 → Torsades!**).',
      '**5-HT Subtypes**: `5-HT₁A` (**buspirone** partial agonist), `5-HT₁B/1D` (**triptans** — cranial vasoconstriction), `5-HT₂A` (**cyproheptadine**, atypical antipsychotics, **ketanserin**), `5-HT₃` (only ion-channel 5-HT! — **ondansetron**), `5-HT₄` (**prucalopride, metoclopramide** prokinetic).',
      '**Aspirin Unique Pharmacology**: **Irreversibly acetylates COX** (platelets lack nucleus → 5–7 d effect!). Low dose (**75–150 mg**) = antiplatelet; analgesic **0.3–0.6 g**; anti-inflammatory **3–5 g** (causes **salicylism** + respiratory alkalosis → metabolic acidosis). **Reye syndrome** forbids pediatric viral use!',
      '**COX-2 Selective (Celecoxib/Etoricoxib)**: ↓gastric ulcers, **NO antiplatelet action**, **↑thrombotic CV risk** (inhibits endothelial `PGI₂` while sparing platelet `TXA₂` — rofecoxib withdrawn!).',
      '**Paracetamol Poisoning**: Saturates glucuronidation → excess **NABQI** (via CYP2E1, induced by chronic EtOH!). **Antidote: N-acetylcysteine (NAC)** replenishes glutathione — most effective **≤8–10 h** (ineffective >16 h!).',
      '**Gout Key Distinctions**: **Acute** = NSAIDs, **colchicine** (binds tubulin → stops granulocyte migration; dose-limiting diarrhea!), or steroids (**NEVER start ULT acutely!**). **Chronic** = **allopurinol** (cut **6-MP/AZA to ¼–⅓**!), **febuxostat** (nonpurine XO inhibitor), **probenecid** (blocks URAT-1; ineffective if CrCl <50!), **pegloticase** (uricase).',
    ],
    prototypePearls: [
      '**Naproxen** = lowest CV thrombotic risk among NSAIDs; **ibuprofen** given together with ASA **blocks ASA acetylation of COX-1** (separate!).',
      '**Ketorolac** = potent postoperative analgesic (**max 5 days** due to GI/AKI risk!).',
      '**Indomethacin** = high CNS/GI toxicity (frontal headache); closes **PDA**; treats Bartter syndrome & refractory gout.',
      '**RA DMARDs**: **Methotrexate** (7.5–15 mg/wk + folate; DHFR affinity **50,000×** substrate!), **leflunomide** (dihydroorotate dehydrogenase), **hydroxychloroquine** (retinal toxicity), **sulfasalazine**, **etanercept** (decoy TNFR-Fc fusion), **infliximab/adalimumab** (anti-TNF mAb), **abatacept** (CTLA-4 Ig), **tofacitinib** (JAKi).',
    ],
    tables: [
      {
        title: 'Comparative Features of Key Triptans (Acute Migraine)',
        columns: ['Drug', 'Bioavailability (%)', 't½ (h)', 'Initial / Max 24 h Dose'],
        rows: [
          ['Sumatriptan', '15% (SC/IN avail.)', '~2 h', '50–100 mg PO / 200 mg'],
          ['Rizatriptan', '45% (fast)', '2–3 h', '5–10 mg / 20 mg'],
          ['Zolmitriptan', '40%', '2–3 h', '2.5 mg / 10 mg'],
          ['Naratriptan', '70%', '6 h', '2.5 mg / 5 mg'],
          ['Frovatriptan', '25%', '**26 h (longest!)**', '2.5 mg / 5–7.5 mg'],
        ],
      },
      {
        title: 'Prostanoid Receptors & Principal Actions',
        columns: ['Mediator', 'Receptor (G-protein)', 'Core Physiological Effect'],
        rows: [
          ['PGE₂', 'EP₁ (Gq) · EP₂/₄ (Gs) · EP₃ (Gi)', 'Fever, **gastroprotection**, vasodilation, cervical ripening, PDA patency'],
          ['PGF₂α', 'FP (Gq)', 'Uterine contraction, **↑uveoscleral outflow** (latanoprost), bronchoconstriction'],
          ['PGI₂ (Prostacyclin)', 'IP (Gs)', '**Potent vasodilation + antiplatelet** (PAH: epoprostenol)'],
          ['TXA₂', 'TP (Gq)', '**Vasoconstriction + platelet aggregation**'],
        ],
      },
    ],
  },
  'unit-04-respiratory': {
    unitId: 'unit-04-respiratory',
    chapterSpan: 'Chapter 16 · Drugs for Cough, Bronchial Asthma & COPD',
    editionSubtitle: 'Mucolytics, Antitussives, Aerosol Physics, β₂ Agonists, Theophylline & ICS',
    signatureStats: [
      { label: 'Theophylline Window', value: '5–15 mcg/mL', note: 'Toxicity >20 (convulsions >35)' },
      { label: 'Spacer Benefit', value: '↓Oral Thrush', note: 'Cuts swallowed ICS fraction' },
      { label: 'ICS Systemic Risk', value: '>600–800 mcg/d', note: 'Rinse & spit after every dose' },
      { label: 'Particle Lung Target', value: '1–5 μm', note: '>5 μm throat · <1 μm exhaled' },
    ],
    pointToPoint: [
      '**Cough Categories**: **Mucolytics** — **acetylcysteine** (cleaves **disulfide bonds** in mucoproteins; also APAP antidote!), **bromhexine/ambroxol** (depolymerize mucopolysaccharides). **Antitussives** — codeine (standard opioid), **dextromethorphan** (central NMDA blocker, non-constipating, d-isomer), noscapine (releases histamine).',
      '**Bronchodilators**: **SABA** (salbutamol/terbutaline — rapid 5 min relief, tremor + ↓K⁺!). **LABA** (salmeterol slow onset; formoterol **fast onset!** — **NEVER monotherapy in asthma!**). **LAMA** (**tiotropium** M₁/M₃-selective — COPD drug of choice!).',
      '**Theophylline Mechanisms**: (1) **PDE inhibition** (↑cAMP), (2) **Adenosine A₁ blockade** (causes seizures/arrhythmias!), (3) **Histone deacetylase (HDAC) activation**. **CYP1A2 induced by smoking** (need 1.6× dose!), **inhibited by erythromycin/cipro/cimetidine**!',
      '**Leukotriene Modifiers**: **Montelukast/zafirlukast** (CysLT₁ antagonists — best in **aspirin-induced & exercise-induced asthma**; NOT acute attack!). **Zileuton** (5-LOX inhibitor — hepatotoxic).',
      '**Cromolyn Sodium**: Mast cell stabilizer (prophylactic ONLY; zero bronchodilator action). **Omalizumab**: Anti-IgE mAb for severe allergic refractory asthma.',
    ],
    prototypePearls: [
      '**Ciclesonide**: Prodrug activated by bronchial esterases → <1% oral bioavailability & minimal thrush/HPA suppression!',
      '**Bambuterol**: Prodrug of terbutaline slowly cleaved by plasma BuChE → once-daily nocturnal asthma.',
      '**Roflumilast**: Selective **PDE-4 inhibitor** for **COPD chronic bronchitis only** (not asthma!).',
    ],
    tables: [
      {
        title: 'Inhaled Corticosteroid (ICS) Adult Daily Dose Tiers (mcg/day)',
        columns: ['ICS Drug', 'Low Dose', 'Medium Dose', 'High Dose'],
        rows: [
          ['Beclomethasone (MDI)', '200–400', '400–800', '>800 (max 1600)'],
          ['Budesonide (MDI)', '200–400', '400–800', '>800 (max 1600)'],
          ['Fluticasone (MDI)', '100–250', '250–500', '>500 (max 1000)'],
          ['Ciclesonide (MDI)', '80–160', '160–320', '>320 (max 640)'],
        ],
      },
    ],
  },
  'unit-05-endocrine': {
    unitId: 'unit-05-endocrine',
    chapterSpan: 'Chapters 17–24 · Pituitary, Thyroid, Diabetes, Steroids, Sex Hormones & Bone',
    editionSubtitle: 'Deiodinases, Antithyroids, Insulins, Glucocorticoid Potency, SERMs/AIs & Bisphosphonates',
    signatureStats: [
      { label: 'Thyroid Daily Output', value: 'T₄ 60–90 mcg', note: 'T₃ 10–30 mcg · T₄ t½ = 6–7 d' },
      { label: 'Human Insulin Chains', value: '51 AAs (A:21/B:30)', note: 'Linked by 2 disulfide bonds' },
      { label: 'Estrogen Withdrawal', value: 'vs Progesterone', note: 'Prog. withdrawal causes menses' },
      { label: 'Bisphosphonate t½', value: '~10 yr in Bone', note: 'Oral bioavailability ~1%!' },
    ],
    pointToPoint: [
      '**Anterior Pituitary**: **Octreotide** (40× somatostatin, t½ 90 min — acromegaly, varices, carcinoid; causes gallstones!). **Cabergoline** (long-acting D₂ agonist, t½ >60 h — **drug of choice for prolactinoma**!). **GnRH agonists** (pulsatile stimulates; **continuous downregulates** → medical castration; combine w/ antiandrogen ×3–4 wk to prevent flare!). **GnRH antagonists** (degarelix, cetrorelix — zero flare!).',
      '**Thyroid Inhibition**: **Thioamides (PTU/carbimazole)** block TPO iodination + coupling (**PTU also blocks D1 peripheral T₄ → T₃!**). **Iodides (Lugol)** inhibit hormone release ("thyroid constipation") & shrink gland vascularity **10 d pre-op** (**Wolff-Chaikoff effect**). **¹³¹I** destroys follicles via β-particles.',
      '**Insulin Modifications**: **Lispro** (B28-B29 swap), **Aspart** (Pro→Asp B28), **Glulisine** (Lys→Asp/Glu) = rapid monomer! **Glargine** (acidic pH 4, precipitates at pH 7.4 — **cannot mix!**). **Detemir** (fatty acid → binds albumin). **Degludec** (~40 h ultra-long!).',
      '**Oral Antidiabetics**: **SUs** close `SUR1/K_ATP` (require ≥30% β-cells); **Metformin** activates `AMPK` (↓hepatic gluconeogenesis); **Pioglitazone** (`PPARγ` agonist — HF/fracture risk); **Acarbose** (α-glucosidase — **use glucose, NOT sucrose** for hypo!); **SGLT2i**; **DPP-4i**; **GLP-1 RAs**.',
      '**Calcium & Bone**: **PTH** acts on **osteoblasts → RANKL → osteoclasts** (continuous = resorption; **intermittent low-dose teriparatide = bone formation!**). **Denosumab** = anti-RANKL mAb. **Cinacalcet** = calcimimetic (CaSR activator). **Vit D**: skin/diet → **25-OH (liver)** → **1,25-(OH)₂ calcitriol (kidney 1α-hydroxylase)**.',
    ],
    prototypePearls: [
      '**Tamoxifen (SERM) vs Letrozole/Anastrozole (AI)**: Tamoxifen works pre- & post-menopausal (antagonist breast, **agonist uterus → endometrial cancer & VTE!**). AIs work **post-menopausal ONLY** (no uterine/VTE risk, **accelerated bone loss!**). **Fulvestrant** = pure ER downregulator (SERD).',
      '**Emergency Contraception**: **Levonorgestrel 1.5 mg** (≤72 h) vs **Ulipristal 30 mg** (SPRM — superior up to **120 h**!).',
      '**Oxytocin vs Ergometrine**: **Oxytocin** (induction + PPH; ADH-like water intoxication high dose!). **Ergometrine/methylergometrine** (tonic contraction — **NEVER before 3rd stage of labor, HTN, preeclampsia, or sepsis!**).',
    ],
    tables: [
      {
        title: 'Propylthiouracil (PTU) vs Carbimazole / Methimazole',
        columns: ['Property', 'PTU', 'Carbimazole / Methimazole'],
        rows: [
          ['Potency & t½', 'Less potent · t½ 1–2 h (TID)', '~5× potent · t½ 6–10 h (OD)'],
          ['Placental Transfer', 'Low (high protein binding)', 'Higher (risk of fetal defects)'],
          ['Peripheral T₄ → T₃', '**Inhibits D1 deiodinase**', 'Does NOT inhibit'],
          ['Preferred Setting', '**1st trimester & Thyroid storm**', 'Routine Graves & 2nd–3rd tri'],
          ['Major Organ Alert', '**Severe hepatotoxicity**', 'Agranulocytosis (shared!)'],
        ],
      },
      {
        title: 'Bisphosphonate Relative Antiresorptive Potency',
        columns: ['Generation', 'Drug', 'Relative Potency', 'Key Note'],
        rows: [
          ['1st Gen', 'Etidronate', '1', 'Obsolete (impairs mineralization)'],
          ['2nd Gen', 'Pamidronate / Alendronate', '100 / 100–500', 'Alendronate weekly PO; bone t½ 10 yr'],
          ['2nd/3rd', 'Ibandronate', '500–1000', 'Vertebral only (not hip)'],
          ['3rd Gen', 'Risedronate / **Zoledronate**', '1000 / **5000**', 'Zoledronate 4–5 mg IV (15 min infuse)'],
        ],
      },
    ],
  },
  'unit-06-peripheral': {
    unitId: 'unit-06-peripheral',
    chapterSpan: 'Chapters 25–26 · Skeletal Muscle Relaxants & Local Anaesthetics',
    editionSubtitle: 'Depolarizing vs Competitive Block, Sugammadex, EMLA & Ester/Amide LAs',
    signatureStats: [
      { label: 'SCh Apnea Onset', value: '45–90 sec', note: 'Duration 5–8 min (plasma BuChE)' },
      { label: 'TOF Recovery Ratio', value: '>0.7', note: 'Fade in competitive block ONLY' },
      { label: 'Rocuronium Intubation', value: '60 sec', note: 'At 1.0 mg/kg; reversed by sugammadex' },
      { label: 'EMLA Cream Ratio', value: 'Lido + Prilo 5%', note: 'Intact skin under occlusion ×1 h' },
    ],
    pointToPoint: [
      '**Competitive (Nondepolarizing) Block**: Bulky quaternary drugs (**d-TC, vecuronium, rocuronium, atracurium, cisatracurium**). Show **fade** on train-of-four (TOF) + **post-tetanic potentiation**; **REVERSED by neostigmine** (+ atropine/glycopyrrolate!).',
      '**Depolarizing Block (Succinylcholine / SCh)**: Phase I = fasciculations → flaccid paralysis, **NO fade**, **NO PTP**, **WORSENED by neostigmine!** Prolonged Phase II block occurs in **atypical pseudocholinesterase** or high-dose infusions.',
      '**Hofmann Elimination**: **Atracurium & cisatracurium** undergo **spontaneous non-enzymatic plasma degradation** — **SAFE in renal & hepatic failure!** (Cisatracurium = 4× potent, NO histamine release, less toxic laudanosine).',
      '**Sugammadex**: Modified γ-cyclodextrin that selectively chelates **rocuronium/vecuronium** (reverses in **<3 min** without muscarinic SEs!).',
      '**Local Anaesthetic Mechanism**: **Unionized base (B)** crosses axonal membrane → **ionized cation (BH⁺)** binds **intracellular S6 of Na⁺ channel** (blocks inactivated/open state — **frequency-dependent!**).',
      '**Sensitivity & Block Order**: Autonomic > **Pain > Temperature > Touch > Deep Pressure > Motor**. Smaller/myelinated fibers generally faster; **inflamed tissue lowers pH → ionization → failed LA block!**',
    ],
    prototypePearls: [
      '**Dantrolene**: Direct-acting **RyR1 Ca²⁺ channel blocker** on skeletal SR — **drug of choice for Malignant Hyperthermia & NMS** (spares cardiac RyR2!).',
      '**Baclofen** (`GABA-B` agonist, G-protein K⁺ opening) vs **Tizanidine** (central `α₂` agonist) for spinal spasticity.',
      '**Ester LAs** (procaine, tetracaine, benzocaine — plasma BuChE, **PABA allergy!**) vs **Amide LAs** (lidocaine, bupivacaine, ropivacaine — hepatic, **rare allergy, zero cross-reactivity w/ esters!**).',
      '**Cardiotoxicity rank**: **Bupivacaine (+++)** > Ropivacaine (++) > Lidocaine (+). **NEVER use epinephrine** in ring blocks of **fingers, toes, penis, tip of nose, or pinna**!',
    ],
    tables: [
      {
        title: 'Competitive (d-TC / Rocuronium) vs Depolarizing (SCh) Block',
        columns: ['Feature', 'Competitive (Nondepolarizing)', 'Depolarizing Phase I (SCh)'],
        rows: [
          ['Paralysis Character', 'Pure flaccid (no fasciculations)', 'Fasciculations → flaccid'],
          ['Train-of-Four Fade', '**Present** (TOF < 1.0)', 'Absent (even suppression)'],
          ['Post-Tetanic Potentiation', 'Present', 'Absent'],
          ['Effect of Neostigmine', '**Antagonizes (Reverses)**', 'No reversal (worsens!)'],
          ['Order of Paralysis', 'Fingers/eyes → limbs → trunk → diaphragm', 'Neck/limbs → face → diaphragm'],
        ],
      },
    ],
  },
  'unit-07-cns': {
    unitId: 'unit-07-cns',
    chapterSpan: 'Chapters 27–35 · GA, Alcohols, Sedatives, AEDs, PD, Psych, Opioids & AD',
    editionSubtitle: 'MAC, GABA-A Complex, AED Drug-of-Choice, Antipsychotic EPS, TCAs/SSRIs & Opioids',
    signatureStats: [
      { label: 'Blood:Gas λ Rule', value: 'Lower λ = Faster', note: 'Desflurane 0.42 · Sevo 0.68 · Halothane 2.3' },
      { label: 'N₂O MAC Value', value: '105%', note: 'Second gas & diffusion hypoxia!' },
      { label: 'Fomepizole Load', value: '15 mg/kg IV', note: 'Blocks ADH in methanol/EG' },
      { label: 'Disulfiram Reaction', value: 'ALDH Block', note: 'Avoid EtOH ×7–14 d post-stop' },
    ],
    pointToPoint: [
      '**General Anaesthetics**: **MAC** = potency index (**↓MAC with age >50 & opioids**). **Halothane** (sensitizes heart to Adr, hepatitis, MH!). **Isoflurane** (maintains CO, no seizures). **Desflurane** (fastest, pungent!). **Sevoflurane** (pleasant mask induction!). **Ketamine** (NMDA block, **dissociative anesthesia**, ↑BP/HR/ICP, bronchodilator — **great in shock/asthma!**). **Propofol** (GABA-A, smooth recovery, ↓PONV, PRIS in high ICU infusions).',
      '**GABA-A Cl⁻ Channel Complex**: **BZDs** (α/γ site) increase **frequency** of Cl⁻ opening (**ceiling effect**, antagonist **flumazenil**!). **Barbiturates** (α/β site) increase **duration** (direct GABA-mimetic high dose → **fatal medullary depression**, no antidote!). **Z-drugs** (zolpidem/zaleplon/eszopiclone) = selective `α₁` hypnotic!',
      '**Antiepileptic Selection**: **Partial / CPS** → CBZ, lamotrigine, oxcarbazepine, levetiracetam. **Absence (3 Hz spike-wave)** → **ethosuximide** (T-type Ca²⁺ block!) or **valproate**. **Myoclonic / Atonic** → **valproate**. **Trigeminal neuralgia** → **CBZ**. **Febrile** → **rectal diazepam**. **Status** → **IV lorazepam** → fosphenytoin/levetiracetam/valproate.',
      '**Antipsychotic EPS Timeline**: Hours–days = **Acute Dystonia** (promethazine/anticholinergic!). Wks 1–4 = **Parkinsonism** (central anticholinergic). Wks 1–8 = **Akathisia** (**propranolol/BZD!**). Months–yrs = **Tardive Dyskinesia** (**valbenazine/deutetrabenazine VMAT-2i**!). Anytime = **NMS** (**stop drug + dantrolene/bromocriptine!**).',
      '**Opioid Receptor Actions**: **`μ` (mu)** = supraspinal/spinal analgesia, respiratory depression, euphoria, miosis (no tolerance!), **constipation (no tolerance!)**. **`κ` (kappa)** = spinal analgesia, dysphoria. **`δ` (delta)** = affective analgesia. **Buprenorphine** = partial μ agonist + κ antagonist (**ceiling effect**, poor naloxone reversal!). **Tramadol** = weak μ + NET/SERT blocker (partial naloxone reversal, seizure/serotonin risk!).',
    ],
    prototypePearls: [
      '**Ramelteon** (`MT₁/MT₂` melatonin agonist) & **Suvorexant** (`OX₁R/OX₂R` dual orexin antagonist) — non-GABA hypnotics, zero dependence!',
      '**Lithium**: Inhibits **inositol monophosphatase** (`↓IP₃/DAG`) + competes w/ Na⁺ in PCT (**dehydration/thiazides/NSAIDs/ACEi = ↑Li toxicity!**). Target **0.5–0.8** maint / **0.8–1.2 mEq/L** mania; **dialysis >4 mEq/L** (or severe >2.5)!',
      '**Antidepressant Overdose**: **TCAs** → **QRS widening/arrhythmias** (**IV NaHCO₃!** Avoid Class Ia/Ic & digoxin!). **MOCLOBEMIDE** = reversible MAO-A inhibitor (RIMA — no "cheese reaction"!).',
    ],
    tables: [
      {
        title: 'Classic Inhalational & IV General Anaesthetics Comparison',
        columns: ['Drug', 'Blood:Gas / Onset', 'CV / Respiratory Effect', 'Signature Feature'],
        rows: [
          ['Nitrous Oxide (N₂O)', 'λ 0.47 (Fast)', 'Minimal CV/Resp', 'Analgesic; diffusion hypoxia; B₁₂ toxicity'],
          ['Halothane', 'λ 2.3 (Interm.)', '↓BP, ↓HR, ↑Adr arrhythmias', 'Hepatitis; malignant hyperthermia'],
          ['Sevoflurane', 'λ 0.68 (Fast)', '↓BP, bronchodilation', 'Best mask induction (children!)'],
          ['Propofol (IV)', '15–45 s (5–10 m)', '↓↓BP, apnea', 'Antiemetic; pain on injection'],
          ['Ketamine (IV)', '<1 min (10–15 m)', '**↑BP, ↑HR, ↑CBF, no apnea**', 'NMDA dissociative; emergence delirium'],
          ['Etomidate (IV)', 'Rapid (4–8 m)', '**Most CV-stable**', 'Adrenal suppression; myoclonus'],
        ],
      },
      {
        title: 'High-Yield Opioid Receptor Ligand Matrix',
        columns: ['Ligand', 'μ (Mu)', 'κ (Kappa)', 'Clinical Note'],
        rows: [
          ['Morphine / Fentanyl / Methadone', 'Strong Agonist', 'Weak', 'Full agonists; fentanyl 80–100× morphine'],
          ['Buprenorphine', '**Partial Agonist**', 'Antagonist', '25× potency; tight bind; OUD MAT'],
          ['Pentazocine / Butorphanol', 'Antag / Weak P.Ag', 'Agonist', 'Ceiling analgesia; precipitates withdrawal'],
          ['Naloxone / Naltrexone', '**Strong Antagonist**', 'Antagonist', 'Naloxone IV rescue · Naltrexone PO 50 mg'],
        ],
      },
    ],
  },
};
