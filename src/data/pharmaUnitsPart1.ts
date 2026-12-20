import { PharmaUnit } from './pharmaUnitTypes';

export const PHARMA_UNITS_PART_1: PharmaUnit[] = [
  // =========================================================================
  // UNIT 01 — GENERAL PHARMACOLOGICAL PRINCIPLES
  // =========================================================================
  {
    id: 'unit-01-general',
    unitNumber: 'Unit 01',
    title: 'General Pharmacological Principles',
    shortTitle: 'General Principles',
    subtitle: 'Introduction, Routes, ADME, PK Equations, PD/Receptors, ADRs & Drug Interactions',
    overview:
      'Complete foundational pharmacology covering drug nomenclature, sources, delivery routes, biological membrane transport, absorption, bioavailability, distribution, hepatic biotransformation, renal/non-renal excretion, pharmacokinetic modeling, receptor signaling, dose-response curves, individual variability, adverse drug reactions, pharmacovigilance, and clinical drug interactions.',
    linkedModuleId: 'general-pharmacology',
    linkedCategory: 'General Pharmacology',
    visualKey: 'general-pharmacology',
    unitExamPearls: [
      'Therapeutic Index (TI = LD50/ED50 in animals; TD50/ED50 or therapeutic window in humans) measures safety margin — narrow-TI drugs (warfarin, digoxin, lithium, phenytoin, theophylline, aminoglycosides) demand TDM.',
      'Loading Dose = (Vd × Target Cp) / F (governed by Vd, NOT clearance); Maintenance Dose = (CL × Target Cp × τ) / F (governed by CL, NOT Vd).',
      'Zero-order (saturation) kinetics ("PEAS": Phenytoin, Ethanol, Aspirin high-dose, plus heparin/warfarin nonlinearity) eliminate a constant amount per unit time — t½ increases with dose and small increments cause toxicity.',
      'Time to reach steady-state (~97%) equals 4–5 half-lives regardless of dosing interval or dose size; changing dose resets steady state after another 4–5 t½.',
      'First-pass (presystemic) metabolism in gut wall/liver lowers oral bioavailability (F) dramatically for nitroglycerin, propranolol, lidocaine, morphine, and testosterone — bypass via SL, IV, or transdermal routes.',
      'CYP450 strong inducers (Rifampin, Phenytoin, Carbamazepine, Phenobarbital, St. John’s wort, chronic alcohol) lower drug levels; strong inhibitors (Ketoconazole, Ritonavir, Clarithromycin, Grapefruit, Cimetidine, Amiodarone) raise toxicity risk.',
      'Partial agonist acts as an agonist alone (lower Emax) and as a competitive antagonist in the presence of a full agonist (e.g., buprenorphine, pindolol).',
      'Weak acids are trapped and excreted faster in alkaline urine (NaHCO₃ for aspirin/phenobarbital toxicity); weak bases are excreted faster in acidic urine (NH₄Cl).',
    ],
    chapters: [
      {
        id: 'u1-c1',
        chapterNumber: '1.1',
        title: 'Introduction, Scope, Drug Nomenclature, Sources & Essential Medicines',
        summary:
          'Foundational branches of pharmacology, chemical/non-proprietary/brand naming systems, natural to biotech drug sources, dosage forms, and WHO essential medicines concept.',
        classifications: [
          {
            group: 'Core Branches',
            drugs: 'Pharmacokinetics (PK), Pharmacodynamics (PD), Pharmacotherapeutics, Toxicology, Clinical Pharmacology, Pharmacogenomics, Pharmacovigilance',
            keyDistinction: 'PK = body acting on drug (ADME); PD = drug acting on body (MOA/effects).',
          },
          {
            group: 'Drug Sources',
            drugs: 'Plant (morphine, digoxin, atropine), Animal (heparin, porcine insulin historical), Mineral (FeSO₄, MgSO₄, Li₂CO₃), Microbiological (penicillin, streptomycin), Synthetic (aspirin, atenolol), Recombinant DNA/Biotech (human insulin, mAbs, erythropoietin)',
            keyDistinction: 'Biologics/mAbs require parenteral delivery and carry immunogenicity risks.',
          },
          {
            group: 'Drug Naming',
            drugs: 'Chemical name (IUPAC), Non-proprietary/Generic (INN/USAN), Proprietary/Brand name',
            keyDistinction: 'Always prescribe by generic (non-proprietary) name to prevent look-alike/sound-alike errors.',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Drug Categories & Regulatory Definitions',
            points: [
              'Prescription-only (Rx) drugs require licensed prescriber oversight due to narrow safety margins or monitoring needs; OTC (non-prescription) agents are safe for self-medication within labeled limits.',
              'Orphan drugs treat rare diseases (low commercial return) and receive regulatory incentives (e.g., fomivirsen, sodium phenylbutyrate, eculizumab).',
              'Essential Medicines (WHO Model List) meet priority population health needs with assured efficacy, safety, quality, and comparative cost-effectiveness.',
              'P-drugs (Personal drugs) are a clinician’s evidence-based shortlist chosen for efficacy, safety, suitability, and cost.',
              'Fixed-Dose Combinations (FDCs) improve adherence and synergy (e.g., levodopa + carbidopa, TMP-SMX, ART regimens) but limit individual dose titration; irrational FDCs add toxicity without proven benefit.',
            ],
          },
          {
            heading: 'Evidence-Based Pharmacotherapy & Sources of Information',
            points: [
              'Official compendia (USP, BP, IP) define purity, potency, dissolution, and storage standards.',
              'Hierarchy of clinical evidence: Systematic reviews/meta-analyses > RCTs > Cohort studies > Case-control > Case series > Expert opinion.',
              'Clinical trials proceed sequentially: Phase 0 (microdosing PK), Phase I (healthy volunteers, safety/MTD/PK), Phase II (patients, efficacy & dose-ranging), Phase III (large multicentric RCTs, definitive efficacy/safety), Phase IV (post-marketing pharmacovigilance).',
            ],
          },
        ],
      },
      {
        id: 'u1-c2',
        chapterNumber: '1.2',
        title: 'Routes of Drug Administration & Dosage Forms',
        summary:
          'Complete comparison of enteral, parenteral, inhalation, topical, and specialized drug delivery routes with clinical advantages, limitations, and first-pass profiles.',
        classifications: [
          {
            group: 'Enteral Routes',
            drugs: 'Oral (PO), Sublingual (SL)/Buccal, Rectal (PR)',
            keyDistinction: 'PO undergoes hepatic first-pass; SL bypasses first-pass completely (rapid GTN onset); PR bypasses ~50% (inferior/middle rectal veins).',
          },
          {
            group: 'Parenteral Routes',
            drugs: 'IV bolus/infusion, IM, SC, Intradermal (ID), Intra-arterial, Intrathecal (CSF), Epidural, Intra-articular, Intraperitoneal',
            keyDistinction: 'IV yields 100% bioavailability and immediate effect; IM/SC allow depot sustained release.',
          },
          {
            group: 'Specialized / Mucosal / Topical',
            drugs: 'Inhalation (MDI/DPI/nebulizer), Transdermal patch (TTS), Intranasal, Ocular/Otic/Vaginal, Liposomal/Targeted implants',
            keyDistinction: 'Transdermal delivers steady zero-order plasma levels bypassing first-pass (fentanyl, GTN, scopolamine, estradiol, nicotine).',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Oral vs Sublingual vs Rectal (Line-by-Line)',
            points: [
              'Oral (PO): Most convenient, economical, and safest for chronic therapy; limited by slow onset, gastric degradation (insulin, penicillin G), food/pH interactions, vomiting/unconsciousness, and variable first-pass extraction.',
              'Enteric-coated (EC) tablets resist gastric acid and dissolve in intestine (prevents gastric irritation or acid destruction — e.g., omeprazole, aspirin EC); never crush.',
              'Extended/Controlled-release (ER/SR/CR/XL) formulations flatten peak-trough fluctuations and improve adherence; crushing causes lethal dose-dumping (e.g., oxycodone ER, nifedipine XL).',
              'Sublingual/Buccal: Rich venous drainage directly into SVC → immediate effect (1–3 min) and zero hepatic first-pass (nitroglycerin, isosorbide dinitrate, buprenorphine); tablet must dissolve without swallowing.',
              'Rectal (PR): Useful in vomiting, seizures (diazepam gel), pediatric fever (acetaminophen), or perioperative status; absorption is erratic and mucosal irritation may occur.',
            ],
          },
          {
            heading: 'Parenteral Routes — Safety & Clinical Rules',
            points: [
              'Intravenous (IV): Exact titration, emergency use, irritating drugs (when diluted into central line), 100% bioavailability; cannot retrieve drug once injected, risk of air embolism, thrombophlebitis, extravasation necrosis (norepinephrine, doxorubicin), and sepsis.',
              'Intramuscular (IM): Vascular muscle (deltoid, vastus lateralis, ventrogluteal); aqueous solutions absorb fast, oily/depot preparations (haloperidol decanoate, medroxyprogesterone, benzathine penicillin G) act for weeks; avoid in coagulopathy or anticoagulated patients (hematoma risk) and check CPK elevation.',
              'Subcutaneous (SC): Loose connective tissue (abdomen, thigh); slower, steady absorption (insulin, LMWH, vaccines, mAbs); unsuitable in shock due to poor perfusion; rotate sites to prevent lipohypertrophy.',
              'Intrathecal / Epidural: Bypasses BBB directly into CSF/meningeal space for spinal anesthesia (bupivacaine), analgesia (morphine), or CNS leukemia/meningitis (methotrexate, amphotericin B).',
              'Inhalation: Alveolar surface area (~70 m²) gives rapid systemic (general anesthetics) or targeted local airway action (salbutamol, budesonide, tiotropium) with minimal systemic toxicity; optimal particle size 1–5 µm reaches bronchioles.',
            ],
          },
        ],
      },
      {
        id: 'u1-c3',
        chapterNumber: '1.3',
        title: 'Membrane Transport, Absorption & Bioavailability',
        summary:
          'Mechanisms of drug passage across biological membranes, pH-partition ionization rules, factors governing GI absorption, bioavailability (F), and bioequivalence.',
        classifications: [
          {
            group: 'Passive Transport',
            drugs: 'Simple lipid diffusion, Filtration through aqueous pores',
            keyDistinction: 'Down concentration gradient; zero ATP; non-saturable; governed by Fick’s law and lipid:water partition coefficient.',
          },
          {
            group: 'Carrier-Mediated Transport',
            drugs: 'Facilitated diffusion (GLUT transporters), Primary/Secondary Active transport (P-glycoprotein/MDR1, OAT, OCT, SGLT, PEPT1)',
            keyDistinction: 'Saturable, stereospecific, subject to competitive inhibition; active transport moves against gradient using ATP.',
          },
          {
            group: 'Endocytosis / Exocytosis',
            drugs: 'Large macromolecules (vitamin B12-IF complex, iron-transferrin, insulin/mAbs)',
            keyDistinction: 'Vesicle-mediated transfer across intact membranes.',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Ionization & pH-Partition Hypothesis',
            points: [
              'Non-ionized (lipid-soluble) drug crosses membranes readily; ionized (polar) form is trapped in aqueous compartments.',
              'Weak acids (aspirin, phenobarbital, warfarin, penicillins) are predominantly non-ionized in acidic gastric fluid → absorbed better in acid, and ionized (trapped) in alkaline urine → enhanced renal clearance with IV NaHCO₃.',
              'Weak bases (morphine, amphetamine, lidocaine, chloroquine, TCAs) are predominantly non-ionized in alkaline intestinal fluid → absorbed better in small intestine, and ionized in acidic urine → enhanced clearance with acidification.',
              'Henderson-Hasselbalch: Weak acid pKa − pH = log([HA]/[A⁻]); Weak base pKa − pH = log([BH⁺]/[B]). When pH = pKa, drug is 50% ionized and 50% non-ionized.',
            ],
          },
          {
            heading: 'Factors Modifying GI Absorption & Bioavailability (F)',
            points: [
              'Pharmaceutical factors: Particle size (micronized griseofulvin/digoxin), crystalline polymorphism, salt form, disintegration/dissolution rate (rate-limiting for poorly soluble BCS Class II/IV drugs).',
              'Physiological factors: Surface area (small intestine >> stomach), GI blood flow, gastric emptying rate (prokinetics speed peak; opioids/anticholinergics delay), gut wall CYP3A4 & P-gp efflux, luminal pH.',
              'Drug/Food interactions: Chelation of tetracyclines & fluoroquinolones by Ca²⁺/Mg²⁺/Fe²⁺/Al³⁺; levothyroxine & alendronate require fasting; high-fat meals boost absorption of griseofulvin, itraconazole, and rivaroxaban (15–20 mg).',
              'Bioequivalence: Two formulations are bioequivalent if 90% confidence intervals for ratios of Cmax and AUC lie within 80–125% (tighter for narrow-TI drugs).',
            ],
          },
        ],
        keyFormulasOrRules: [
          'F (Absolute Bioavailability) = (AUC_oral / AUC_IV) × (Dose_IV / Dose_oral) — IV always has F = 1.0 (100%).',
          'Relative Bioavailability = (AUC_test / AUC_reference) × (Dose_reference / Dose_test).',
          'Rule of thumb: Only the non-ionized fraction crosses lipid bilayers; shifting pH by 2 units shifts the ionized:non-ionized ratio 100-fold.',
        ],
      },
      {
        id: 'u1-c4',
        chapterNumber: '1.4',
        title: 'Drug Distribution, Plasma Protein Binding & Volume of Distribution (Vd)',
        summary:
          'Tissue perfusion, capillary permeability, BBB/placental barriers, plasma protein binding displacement clinically, redistribution, and tissue sequestration.',
        classifications: [
          {
            group: 'Acidic Drug Binding',
            drugs: 'Albumin (warfarin, phenytoin, NSAIDs, sulfonamides, furosemide, salicylates, diazepam)',
            keyDistinction: 'Lowers in hypoalbuminemia (cirrhosis, nephrotic syndrome, burns, malnutrition) → higher free fraction.',
          },
          {
            group: 'Basic Drug Binding',
            drugs: 'α₁-Acid Glycoprotein / Orosomucoid (lidocaine, propranolol, quinidine, imipramine, verapamil)',
            keyDistinction: 'Acute-phase reactant — rises in MI, trauma, infection, cancer → lowers free fraction.',
          },
          {
            group: 'Vd Compartments',
            drugs: 'Plasma only (~3–4 L: heparin, warfarin); Extracellular fluid (~12–15 L: aminoglycosides); Total body water (~42 L: ethanol, lithium); Deep tissues (>>42 L: digoxin ~450 L, chloroquine ~10,000 L, amiodarone)',
            keyDistinction: 'High Vd drugs cannot be effectively cleared by hemodialysis (exceptions: lithium, ethanol, salicylates, metformin have low Vd).',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Physiological Barriers & Redistribution',
            points: [
              'Blood-Brain Barrier (BBB): Tight junctions between capillary endothelial cells + astrocyte foot processes + P-gp efflux pumps; crossed only by lipophilic unionized drugs (thiopental, diazepam, levodopa via LAT1 carrier). Inflammation (meningitis) opens BBB, permitting penicillin G/ceftriaxone entry.',
              'Placental Barrier: Syncytiotrophoblast allows lipid-soluble drugs (warfarin, phenytoin, opioids, ethanol) across readily; large polar molecules (heparin, insulin) do NOT cross.',
              'Redistribution: Highly lipophilic IV drugs (thiopental, propofol, midazolam) rapidly enter brain (rich perfusion) causing fast anesthesia, then redistribute to skeletal muscle and fat terminating acute effect — repeated doses saturate fat, prolonging recovery.',
              'Tissue Sequestration: Tetracyclines bind bone/teeth calcium; chloroquine concentrates in retina/liver; amiodarone in lung/thyroid/cornea; iodine in thyroid.',
            ],
          },
          {
            heading: 'Clinical Significance of Plasma Protein Binding',
            points: [
              'Only the unbound (free) fraction is pharmacologically active, able to cross membranes, metabolized, and filtered at the glomerulus.',
              'Highly bound drugs (>90%) act as a circulating reservoir — prolonging t½ and limiting glomerular filtration.',
              'Displacement interactions are clinically dangerous ONLY when the displaced drug is >90% protein-bound, has a narrow TI, AND has a small Vd with saturated/low extraction clearance (e.g., warfarin + sulfamethoxazole/phenylbutazone, phenytoin + valproate).',
            ],
          },
        ],
        keyFormulasOrRules: [
          'Vd = Total Amount of Drug in Body (Dose_IV) / Initial Plasma Concentration (C₀).',
          'Dialyzability triad: Low Vd (<1 L/kg) + Low protein binding + Low molecular weight/water-soluble (remember "SLIME": Salicylates, Lithium, Isopropanol, Methanol/Metformin, Ethylene glycol).',
        ],
      },
      {
        id: 'u1-c5',
        chapterNumber: '1.5',
        title: 'Biotransformation (Metabolism) & CYP450 Enzymes',
        summary:
          'Phase I functionalization vs Phase II conjugation reactions, prodrug activation, hepatic extraction ratios, CYP450 isoenzymes, inducers, and inhibitors.',
        classifications: [
          {
            group: 'Phase I (Non-Synthetic)',
            drugs: 'Oxidation (CYP450, FMO, ADH, MAO), Reduction (warfarin, chloramphenicol), Hydrolysis (esterases, amidases: procaine, succinylcholine, aspirin)',
            keyDistinction: 'Introduces or exposes polar group (-OH, -NH₂, -SH, -COOH); may yield active, inactive, or toxic metabolites (e.g., NAPQI).',
          },
          {
            group: 'Phase II (Synthetic / Conjugation)',
            drugs: 'Glucuronidation (UGT — morph, acetaminophen, bilirubin), Acetylation (NAT2 — isoniazid, hydralazine, procainamide), Sulfation, Methylation (COMT/TPMT), Glutathione (GSH — detoxifies NAPQI), Glycine',
            keyDistinction: 'Always produces water-soluble inactive metabolites (rare exception: morphine-6-glucuronide is active!). Glucuronidation is preserved longest in liver disease and slowest in neonates (Gray baby syndrome).',
          },
          {
            group: 'Key Prodrugs',
            drugs: 'Enalapril → enalaprilat; Clopidogrel → active thiol (CYP2C19); Codeine → morphine (CYP2D6); Levodopa → dopamine; Valacyclovir → acyclovir; Cyclophosphamide → phosphoramide mustard',
            keyDistinction: 'CYP inhibitors block prodrug activation (e.g., omeprazole reduces clopidogrel activation; fluoxetine blocks codeine analgesia).',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Major Cytochrome P450 Isoenzymes',
            points: [
              'CYP3A4 (~50% of drugs): Statins (simva/atorva), CCBs, tacrolimus, cyclosporine, midazolam, macrolides, azoles, HIV protease inhibitors, warfarin (R).',
              'CYP2D6 (~25%, genetic polymorphism, NOT inducible!): Metoprolol, codeine, tramadol, tamoxifen, TCAs, haloperidol, fluoxetine, risperidone.',
              'CYP2C9: S-warfarin (active enantiomer!), phenytoin, losartan, glipizide, NSAIDs.',
              'CYP2C19: Clopidogrel (activation), omeprazole, diazepam, voriconazole.',
              'CYP1A2: Theophylline, caffeine, clozapine, olanzapine (induced by smoking/polycyclic aromatic hydrocarbons!).',
              'CYP2E1: Acetaminophen (forms toxic NAPQI!), ethanol, isoniazid, halothane.',
            ],
          },
          {
            heading: 'Enzyme Induction vs Inhibition (Line-by-Line)',
            points: [
              'Induction increases enzyme synthesis (takes days to 1–2 weeks to peak, persists days after stopping). Classic inducers ("CRAP GPS"): Carbamazepine, Rifampin, Alcohol (chronic), Phenytoin, Griseofulvin, Phenobarbital, St. John’s wort (+ smoking for CYP1A2). Consequences: therapeutic failure (OCP breakthrough pregnancy, transplant rejection, lower INR) or enhanced toxicity (rifampin + INH hepatotoxicity, NAPQI).',
              'Inhibition competitively/irreversibly blocks enzyme activity (rapid onset — within hours!). Classic inhibitors ("SICKFACES.COM"): Sodium valproate, Isoniazid, Cimetidine, Ketoconazole/azoles, Fluconazole, Alcohol (acute), Chloramphenicol, Erythromycin/Clarithromycin, Sulfonamides, Ciprofloxacin, Omeprazole, Metronidazole, Ritonavir, Grapefruit juice (gut CYP3A4), Amiodarone.',
              'High-extraction (flow-limited) drugs (propranolol, lidocaine, morphine, verapamil): CL depends on hepatic blood flow (QH). Low-extraction (capacity-limited) drugs (warfarin, phenytoin, theophylline): CL depends on intrinsic enzyme activity and unbound fraction.',
              'Hofmann elimination: Spontaneous non-enzymatic pH/temperature degradation (atracurium, cisatracurium) — ideal in hepatic AND renal failure.',
            ],
          },
        ],
      },
      {
        id: 'u1-c6',
        chapterNumber: '1.6',
        title: 'Drug Excretion, Clearance, Half-Life & Pharmacokinetic Modeling',
        summary:
          'Renal glomerular filtration, tubular secretion/reabsorption, biliary/enterohepatic cycling, first-order vs zero-order kinetics, loading/maintenance dosing, and TDM.',
        classifications: [
          {
            group: 'Renal Excretion Steps',
            drugs: 'Glomerular filtration (free fraction, MW <68 kDa), Active tubular secretion (OAT: penicillins, furosemide, uric acid; OCT: metformin, cimetidine), Passive tubular reabsorption (lipid-soluble, pH-dependent)',
            keyDistinction: 'Probenecid competitively blocks OAT secretion → prolongs penicillin G levels; inhibits uric acid reabsorption at high doses.',
          },
          {
            group: 'Non-Renal Excretion',
            drugs: 'Biliary/Fecal (rifampin, ceftriaxone, doxycycline, digitoxin, morphine-G), Pulmonary (volatile anesthetics, ethanol), Milk (lithium, iodides, chloramphenicol, antineoplastics), Saliva/Sweat (rifampin orange tint)',
            keyDistinction: 'Enterohepatic circulation (morphine, OCPs, digoxin, indomethacin) produces secondary plasma peaks and prolongs t½.',
          },
          {
            group: 'Elimination Kinetics',
            drugs: 'First-order (constant % eliminated per unit time; exponential decay) vs Zero-order (constant amount eliminated per unit time; linear decay)',
            keyDistinction: 'Zero-order drugs saturate enzymes: Phenytoin, Ethanol, Aspirin (high dose), Heparin/Warfarin nonlinearity.',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Clearance (CL), Half-Life (t½) & Steady State (Css)',
            points: [
              'Clearance (CL) is the volume of plasma completely cleared of drug per unit time (mL/min or L/h): CL_total = CL_renal + CL_hepatic + CL_other.',
              'Half-life (t½) is time for plasma concentration to drop by 50%: t½ = (0.693 × Vd) / CL. Notice t½ rises if Vd increases OR CL decreases.',
              'After 1 t½ = 50% eliminated (50% of Css); 2 t½ = 75%; 3 t½ = 87.5%; 4 t½ = 93.75%; 5 t½ = 96.875% (clinical steady state).',
              'Fluctuation between peak and trough decreases if dosing interval (τ) is shortened without altering total daily dose.',
              'Therapeutic Drug Monitoring (TDM) is indicated for narrow-TI drugs with unpredictable PK or poor clinical endpoint: digoxin, lithium, phenytoin, carbamazepine, valproate, theophylline, warfarin (INR), vancomycin (AUC/MIC), aminoglycosides (peak/trough), tacrolimus/cyclosporine.',
            ],
          },
          {
            heading: 'Renal Function Estimation & Hit-and-Run Drugs',
            points: [
              'Cockcroft-Gault CrCl = [(140 − age) × IBW(kg) × (0.85 if female)] / (72 × SCr). CKD-EPI eGFR used for staging CKD.',
              'Renal failure alters both renal CL AND protein binding (uremic toxins displace acidic drugs) — cut maintenance dose or extend τ (aminoglycosides, vancomycin, digoxin, dabigatran, metformin, LMWH).',
              'Hit-and-run drugs exert pharmacological effects long after plasma clearance (aspirin irreversible COX-1 platelet block 7–10 days, omeprazole covalent H⁺/K⁺-ATPase block 24–48 h, reserpine, MAO inhibitors).',
            ],
          },
        ],
        keyFormulasOrRules: [
          't½ = 0.693 × Vd / CL',
          'Loading Dose (LD) = (Vd × Target Cp) / F',
          'Maintenance Dose Rate (MD) = (CL × Target Cp) / F',
          'Steady-state concentration: Css = (F × Dose) / (CL × τ)',
          'Extraction Ratio (E) = (C_in − C_out) / C_in; Hepatic CL = Q_H × E',
        ],
      },
      {
        id: 'u1-c7',
        chapterNumber: '1.7',
        title: 'Pharmacodynamics: Mechanisms of Drug Action & Receptor Families',
        summary:
          'Non-receptor and receptor drug targets, the 4 major receptor superfamilies, G-protein second messengers, spare receptors, desensitization, and supersensitivity.',
        classifications: [
          {
            group: '1. Ligand-Gated Ion Channels (Ionotropic)',
            drugs: 'Nicotinic ACh (Nm/Nn), GABA-A (Cl⁻), NMDA/AMPA (Na⁺/Ca²⁺), 5-HT₃, Glycine',
            keyDistinction: 'Fastest onset (milliseconds). Direct membrane potential change.',
          },
          {
            group: '2. GPCRs (Metabotropic / 7-TM)',
            drugs: 'Gs (β₁, β₂, D₁, H₂, V₂ → ↑cAMP); Gi (α₂, M₂, D₂, μ-opioid, 5-HT₁ → ↓cAMP); Gq (α₁, M₁, M₃, H₁, V₁, AT₁, 5-HT₂ → ↑IP₃/DAG/Ca²⁺)',
            keyDistinction: 'Seconds to minutes. Mnemonic: "QISS & QIQ" (α₁ Q, α₂ I, β₁ S, β₂ S; M₁ Q, M₂ I, M₃ Q).',
          },
          {
            group: '3. Enzyme-Linked Receptors',
            drugs: 'Insulin, EGF, PDGF, VEGF (Receptor Tyrosine Kinase); ANP/BNP (Guanylyl cyclase → ↑cGMP); Cytokines/EPO/GH (JAK-STAT)',
            keyDistinction: 'Minutes to hours. Dimerization + autophosphorylation cascade.',
          },
          {
            group: '4. Nuclear / Intracellular Receptors',
            drugs: 'Corticosteroids, Mineralocorticoids, Sex hormones, Thyroid (T₃/T₄), Vitamin D, Retinoic acid, PPARs (fibrates, glitazones)',
            keyDistinction: 'Hours to days. Bind HRE on DNA → alter gene transcription (effects persist after plasma clearance!).',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Non-Receptor Mechanisms of Drug Action',
            points: [
              'Physical action: Mass/osmosis (mannitol, MgSO₄, psyllium), adsorption (activated charcoal), demulcents.',
              'Chemical action: Neutralization (antacids), chelation (EDTA, dimercaprol, deferoxamine, penicillamine).',
              'Enzymes: Competitive reversible (captopril/ACE, neostigmine/AChE), non-competitive/irreversible (aspirin/COX, omeprazole/H⁺K⁺-ATPase, organophosphates).',
              'Ion channels/Transporters: Voltage-gated Na⁺ (lidocaine, phenytoin), Ca²⁺ (amlodipine), Na⁺-K⁺-ATPase (digoxin), SERT/NET (SSRIs/TCAs).',
            ],
          },
          {
            heading: 'Receptor Regulation: Desensitization vs Upregulation',
            points: [
              'Agonist types: Full agonist (intrinsic activity IA = +1), Partial agonist (0 < IA < 1), Neutral antagonist (IA = 0), Inverse agonist (IA < 0, stabilizes inactive R state — e.g., antihistamines, β-carbolines at GABA-A).',
              'Tachyphylaxis: Rapid acute decline in response over minutes/hours (e.g., ephedrine depleting NE stores, tyramine, nitrates depleting SH groups).',
              'Homologous desensitization: Receptor phosphorylation (GRK) + β-arrestin binding → internalization/downregulation (β₂-agonists in chronic asthma).',
              'Upregulation / Supersensitivity: Chronic antagonist exposure increases receptor density → abrupt withdrawal triggers rebound crisis (sudden propranolol stop → angina/MI; sudden clonidine stop → rebound hypertensive crisis).',
            ],
          },
        ],
      },
      {
        id: 'u1-c8',
        chapterNumber: '1.8',
        title: 'Dose-Response Relationships, Potency, Efficacy, Selectivity & TI',
        summary:
          'Graded vs quantal DRC analysis, EC50 vs Emax, competitive/non-competitive/irreversible antagonism shifts, therapeutic window, and dose precision.',
        classifications: [
          {
            group: 'Competitive Reversible Antagonist',
            drugs: 'Atropine (M), Propranolol (β), Naloxone (μ), Flumazenil (BZD), Prazosin (α₁)',
            keyDistinction: 'Shifts DRC RIGHT; ↑EC50 (lower potency); Emax UNCHANGED (surmountable by high agonist).',
          },
          {
            group: 'Non-Competitive / Irreversible Antagonist',
            drugs: 'Phenoxybenzamine (α), Organophosphates (AChE), Aspirin (COX-1)',
            keyDistinction: 'Flattens DRC DOWN; Emax DECREASED (insurmountable); EC50 unchanged (unless spare receptors exist).',
          },
          {
            group: 'Allosteric / Physiological / Chemical Antagonism',
            drugs: 'Diazepam (positive allosteric GABA), Glucagon vs Insulin (physiological), Protamine vs Heparin (chemical)',
            keyDistinction: 'Acts at distinct binding sites, opposing receptors, or direct neutralization.',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Potency vs Efficacy (Clinical Rule)',
            points: [
              'Potency (EC50/ED50): Amount of drug needed for 50% maximal effect — lower EC50 = MORE potent (curve further left). Potency mainly determines tablet milligram size, NOT clinical superiority.',
              'Efficacy (Emax): Maximum attainable therapeutic response — clinically FAR more important (e.g., furosemide has far higher efficacy than hydrochlorothiazide; morphine > codeine).',
              'Graded DRC tracks response magnitude in one system/individual; Quantal DRC plots % of population showing an all-or-none response (sleep, seizure control, death) to derive ED50, TD50, and LD50.',
              'Spare receptors: Maximal effect achieved with only a small fraction of receptors occupied (e.g., β₁-receptors in heart) — shifts irreversible antagonist curve slightly right before Emax finally drops.',
              'Certain Safety Factor = LD1 / ED99 (stricter than TI = LD50 / ED50 because it accounts for slope overlap!).',
            ],
          },
        ],
      },
      {
        id: 'u1-c9',
        chapterNumber: '1.9',
        title: 'Combined Effects, Pharmacogenetics & Factors Modifying Drug Action',
        summary:
          'Synergism/potentiation vs antagonism, genetic polymorphisms (G6PD, NAT2, CYP2D6, TPMT, VKORC1), age (neonates/elderly), pregnancy/lactation, and organ disease.',
        classifications: [
          {
            group: 'Drug Combination Effects',
            drugs: 'Additive (1+1=2: aspirin + acetaminophen), Supra-additive/Synergism (1+1>2: TMP + SMX, levodopa + carbidopa, β-lactam + aminoglycoside), Permissive (corticosteroids enhancing catecholamines)',
            keyDistinction: 'Synergy lets prescribers lower individual doses and suppress resistance.',
          },
          {
            group: 'Key Pharmacogenetic Polymorphisms',
            drugs: 'G6PD deficiency (hemolysis: primaquine, dapsone, sulfonamides, nitrofurantoin), NAT2 slow acetylator (INH neuropathy, hydralazine lupus), TPMT/NUDT15 (azathioprine myelosuppression), CYP2C19 (clopidogrel), HLA-B*5701 (abacavir hypersensitivity), HLA-B*1502 (carbamazepine SJS/TEN), Pseudocholinesterase (succinylcholine apnea), Malignant hyperthermia (RYR1)',
            keyDistinction: 'Screen HLA-B*5701 before abacavir and HLA-B*1502 in Asian ancestry before carbamazepine.',
          },
          {
            group: 'Pregnancy Risk & Teratogens',
            drugs: 'Warfarin, Thalidomide, Isotretinoin, Valproate (NTD), ACEi/ARB (renal dysgenesis), Tetracyclines (teeth/bone), Methotrexate, Lithium (Ebstein anomaly), Phenytoin',
            keyDistinction: 'Period of organogenesis (weeks 3–8 post-conception) carries peak structural teratogenicity.',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Physiological & Pathological Modifiers',
            points: [
              'Neonates/Infants: Immature GFR (30–40% adult), low glucuronidation (chloramphenicol → Gray baby syndrome), high BBB permeability, lower body fat (higher free drug).',
              'Elderly (≥65 yr): ↓Lean mass, ↑fat (↑Vd of diazepam), ↓albumin, ↓GFR/CrCl, ↓hepatic phase I (phase II spared), blunted baroreceptors (orthostatic hypotension), heightened CNS sensitivity to anticholinergics/BZDs/opioids (AGS Beers Criteria).',
              'Tolerance: Innate (species/individual) vs Acquired (pharmacokinetic autoinduction like carbamazepine; pharmacodynamic like opioids/BZDs; cross-tolerance within classes like ethanol & anesthetics).',
              'Cumulation: Occurs whenever dosing interval is shorter than elimination window (digoxin, phenobarbital, chloroquine).',
              'Placebo/Nocebo effect: Psychobiological improvement or harm driven by expectation rather than active pharmacology.',
            ],
          },
        ],
      },
      {
        id: 'u1-c10',
        chapterNumber: '1.10',
        title: 'Adverse Drug Reactions (ADRs), Toxicity & Pharmacovigilance',
        summary:
          'Rawlins-Thompson Type A–F ADR classification, immunologic hypersensitivity Types I–IV, idiosyncratic reactions, dependence, withdrawal, and causality assessment.',
        classifications: [
          {
            group: 'Type A (Augmented)',
            drugs: 'Hypoglycemia (insulin), bleeding (warfarin), bradycardia (β-blockers), hypokalemia (furosemide)',
            keyDistinction: '~80% of ADRs; dose-dependent, predictable, low mortality — manage by dose reduction.',
          },
          {
            group: 'Type B (Bizarre)',
            drugs: 'Anaphylaxis (penicillin), SJS/TEN (sulfonamides, allopurinol, lamotrigine), aplastic anemia (chloramphenicol), idiosyncratic hepatotoxicity (halothane)',
            keyDistinction: 'Dose-independent, unpredictable, high mortality — STOP drug permanently.',
          },
          {
            group: 'Types C, D, E & F',
            drugs: 'C = Chronic (Cushing’s, osteonecrosis); D = Delayed (teratogenesis, carcinogenesis); E = End-of-use/Withdrawal (clonidine rebound, steroid adrenal crisis, opioid withdrawal); F = Failure of therapy (OCP + rifampin)',
            keyDistinction: 'Prevent Type E by gradual tapering; report serious/unexpected ADRs immediately.',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Gell & Coombs Hypersensitivity & Causality Tools',
            points: [
              'Type I (IgE immediate): Anaphylaxis, urticaria, bronchospasm (penicillins, IV contrast/pseudoallergy).',
              'Type II (Cytotoxic IgG/IgM): Hemolytic anemia (methyldopa, penicillin), thrombocytopenia (heparin-HIT, quinine), agranulocytosis (clozapine).',
              'Type III (Immune Complex): Serum sickness, drug-induced lupus (hydralazine, procainamide, isoniazid, anti-TNF), Stevens-Johnson overlap.',
              'Type IV (Delayed T-cell): Contact dermatitis, maculopapular rash, DRESS syndrome, SJS/TEN.',
              'Pharmacovigilance: WHO-UMC causality scale & Naranjo ADR Probability Scale (≥9 definite, 5–8 probable, 1–4 possible, ≤0 doubtful). National centers feed data into VigiBase (Uppsala Monitoring Centre).',
              'Addiction / Dependence terms: Psychological craving, Physical dependence (withdrawal upon cessation), Tolerance (dose escalation), Drug abuse/SUD.',
            ],
          },
        ],
      },
      {
        id: 'u1-c11',
        chapterNumber: '1.11',
        title: 'Clinical Drug Interactions & Rational Prescribing Principles',
        summary:
          'Systematic analysis of pharmaceutical, pharmacokinetic (ADME), and pharmacodynamic interactions plus practical medication-reconciliation safeguards.',
        classifications: [
          {
            group: 'Pharmaceutical (In Vitro)',
            drugs: 'Phenytoin in D5W precipitates; Heparin + protamine; Aminoglycoside + β-lactam in same IV bag; Sodium bicarbonate + calcium salts',
            keyDistinction: 'Never mix incompatible IV infusions in the same syringe or Y-site.',
          },
          {
            group: 'Pharmacokinetic (ADME)',
            drugs: 'Chelation (ciprofloxacin + Ca²⁺), CYP inhibition (warfarin + metronidazole), CYP induction (OCP + rifampin), P-gp (digoxin + verapamil/amiodarone), Renal (lithium + NSAID/thiazide)',
            keyDistinction: 'Alters plasma drug concentration (AUC/Cmax).',
          },
          {
            group: 'Pharmacodynamic',
            drugs: 'Serotonin syndrome (SSRI + MAOI/linezolid/tramadol), Severe hypotension (nitrates + sildenafil PDE-5i), Hyperkalemia (ACEi + spironolactone + TMP-SMX), QT prolongation (macrolide + FQ + ondansetron + haloperidol)',
            keyDistinction: 'Additive or synergistic organ-level toxicity even at normal plasma concentrations.',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Top High-Risk Clinical Interactions for Ward Rounds',
            points: [
              'Triple Whammy (Renal failure): ACEi/ARB + Diuretic + NSAID → efferent dilation + afferent constriction + volume depletion → acute kidney injury!',
              'Bleeding synergy: Warfarin/DOAC + Aspirin/NSAID/SSRI → GI bleeding risk rises 3–6 fold.',
              'Digitalis toxicity triad: Digoxin + Loop/Thiazide diuretic (↓K⁺ increases digoxin binding!) + Amiodarone/Verapamil (↑levels via P-gp block).',
              'Potassium overload: ACEi/ARB + Spironolactone/Amiloride + K⁺ supplements → life-threatening arrhythmia.',
              'Rational prescribing checklist: Define diagnosis → Specify therapeutic objective → Choose P-drug → Write unambiguous prescription (generic, metric units, never "U"/"QD") → Counsel patient → Monitor efficacy & safety.',
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // UNIT 02 — AUTONOMIC NERVOUS SYSTEM (ANS)
  // =========================================================================
  {
    id: 'unit-02-ans',
    unitNumber: 'Unit 02',
    title: 'Drugs Acting on Autonomic Nervous System',
    shortTitle: 'Autonomic NS (ANS)',
    subtitle: 'Cholinergic, Anticholinesterases, OP Poisoning, Antimuscarinics, Adrenergics & Blockers',
    overview:
      'Complete autonomic pharmacology spanning neurotransmission, cotransmission, cholinergic agonists, reversible/irreversible anticholinesterases, organophosphate poisoning management, antimuscarinic agents, ganglionic drugs, sympathomimetics, vasopressors, and α/β adrenergic receptor antagonists.',
    linkedModuleId: 'ans-pharmacology',
    linkedCategory: 'Autonomic Nervous System',
    visualKey: 'ans-pharmacology',
    unitExamPearls: [
      'Organophosphate poisoning kills by respiratory failure ("DUMBELS" muscarinic + nicotinic paralysis): give ATROPINE (IV titration until dry secretions, NOT pupils!) + PRALIDOXIME (2-PAM early, before "aging"!).',
      'Atropine reverses muscarinic toxicity ONLY — it does NOT reverse nicotinic neuromuscular weakness; pralidoxime is essential to regenerate AChE.',
      'Reversal of Dale’s Vasomotor Reversal: Epinephrine alone raises BP (α₁ > β₂); after non-selective α-blocker (phenoxybenzamine/phentolamine), epinephrine causes net BP DROP (unopposed β₂ vasodilation).',
      'Never give non-selective β-blockers in vasospastic/Prinzmetal angina, severe asthma, or unopposed cocaine toxicity; in pheochromocytoma ALWAYS give α-blocker BEFORE β-blocker.',
      'Physostigmine (tertiary amine) crosses BBB → antidote for central anticholinergic delirium (atropine/TCA toxicity); Neostigmine/Pyridostigmine (quaternary) do NOT cross BBB → used in myasthenia gravis & reversal of NM blockade.',
      'Glaucoma rapid rule: Pilocarpine (miotic, contracts ciliary muscle), Timolol/Betaxolol (↓aqueous humor), Brimonidine (α₂ ↓production), Latanoprost (↑uveoscleral outflow, 1st-line!), Acetazolamide (CAI).',
    ],
    chapters: [
      {
        id: 'u2-c1',
        chapterNumber: '2.1',
        title: 'Autonomic Neurotransmission, Receptors & Cholinergic Agonists',
        summary:
          'Synthesis/storage/release/degradation of ACh, M₁–M₅ and Nm/Nn receptor distribution, direct-acting choline esters, and cholinomimetic alkaloids.',
        classifications: [
          {
            group: 'Choline Esters',
            drugs: 'Acetylcholine (ACh), Methacholine (cardiac diagnosis/bronchial challenge), Carbachol (glaucoma), Bethanechol (non-obstructive urinary retention/paralytic ileus)',
            keyDistinction: 'Bethanechol resists AChE, selective for M₃ bladder/GI, zero nicotinic action.',
          },
          {
            group: 'Cholinomimetic Alkaloids',
            drugs: 'Pilocarpine (glaucoma, Sjögren xerostomia), Cevimeline (M₃ xerostomia), Muscarine (Amanita toxicity), Nicotine, Varenicline (partial α₄β₂ nicotinic agonist — smoking cessation)',
            keyDistinction: 'Pilocarpine is tertiary amine → crosses cornea/BBB; causes diaphoresis & miosis.',
          },
          {
            group: 'Receptor Subtypes',
            drugs: 'M₁ (Gq: CNS, gastric parietal), M₂ (Gi: SA/AV node ↓HR/conduction), M₃ (Gq: smooth muscle contraction, glands ↑secretion, endothelial NO vasodilation), Nm (skeletal muscle end-plate), Nn (autonomic ganglia & adrenal medulla)',
            keyDistinction: 'M₃ activation in blood vessels requires intact endothelium to release NO (vasodilation).',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'ACh Life Cycle & Blocking Steps (High-Yield)',
            points: [
              'Choline uptake (rate-limiting Na⁺-choline cotransporter) → blocked by Hemicholinium.',
              'Synthesis: Choline + Acetyl-CoA via Choline Acetyltransferase (ChAT).',
              'Vesicular storage (VAT) → blocked by Vesamicol.',
              'Release (Ca²⁺-triggered SNARE exocytosis) → blocked by Botulinum toxin (cleaves synaptobrevin/SNAP-25 → flaccid paralysis!).',
              'Hydrolysis: Acetylcholinesterase (AChE) terminates ACh within milliseconds into choline + acetate.',
            ],
          },
          {
            heading: 'Clinical Uses & ADRs of Direct Agonists',
            points: [
              'Bethanechol: 10–50 mg PO TID–QID for postoperative/neurogenic non-obstructive urinary retention and diabetic gastroparesis.',
              'Pilocarpine: 1–2% ophthalmic drops for acute angle-closure & open-angle glaucoma; 5 mg PO TID for radiation/Sjögren dry mouth.',
              'ADRs: Diarrhea, urination, miosis, bronchospasm, bradycardia, lacrimation, salivation, sweating, hypotension. Contraindicated in asthma, COPD, PUD, mechanical GI/urinary obstruction, CAD, hyperthyroidism.',
            ],
          },
        ],
      },
      {
        id: 'u2-c2',
        chapterNumber: '2.2',
        title: 'Anticholinesterases & Organophosphate (OP) Poisoning',
        summary:
          'Reversible carbamates/acridines, central AD cholinesterase inhibitors, irreversible organophosphates, myasthenia gravis diagnosis/management, and OP rescue protocol.',
        classifications: [
          {
            group: 'Reversible (Lipid-Soluble / CNS)',
            drugs: 'Physostigmine (tertiary amine — atropine toxicity), Tacrine, Donepezil, Rivastigmine, Galantamine (Alzheimer’s disease)',
            keyDistinction: 'Cross BBB; donepezil/galantamine/rivastigmine improve cognitive cholinergic deficit in AD.',
          },
          {
            group: 'Reversible (Quaternary / Peripheral)',
            drugs: 'Edrophonium (ultra-short 10 min — Tensilon test), Neostigmine, Pyridostigmine (longer — Myasthenia gravis maintenance)',
            keyDistinction: 'Do NOT cross BBB; Neostigmine also directly stimulates Nm receptors (preferred for NM blocker reversal!).',
          },
          {
            group: 'Irreversible Organophosphates',
            drugs: 'Echothiophate (rare glaucoma), Insecticides (parathion, malathion, chlorpyrifos, diazinon), Nerve gases (sarin, soman, tabun, VX)',
            keyDistinction: 'Phosphorylate AChE serine OH → covalent bond undergoes "aging" (dealkylation) becoming permanently irreversible.',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Myasthenia Gravis vs Cholinergic Crisis',
            points: [
              'Myasthenia gravis (autoantibodies to Nm receptor): Ptosis, diplopia, fatigable bulbar/limb weakness improving with rest; treated with Pyridostigmine (60 mg PO q4–8h) + Prednisone/Azathioprine/Thymectomy/IVIG.',
              'Differentiation: Edrophonium (2 mg IV, then 8 mg) rapidly improves Myasthenic crisis (underdosed) but transiently worsens Cholinergic crisis (overdosed — excess ACh depolarizing block + SLUDGE).',
              'Reversal of non-depolarizing muscle relaxants (rocuronium, vecuronium): Neostigmine + Atropine/Glycopyrrolate (prevents bradycardia/secretions) — or Sugammadex for rocuronium/vecuronium.',
            ],
          },
          {
            heading: 'Organophosphate Poisoning — Step-by-Step Emergency Protocol',
            points: [
              '1. Decontaminate: PPE for staff, remove clothing, wash skin with soap/water, airway/O₂/suction.',
              '2. Atropine: 2 mg IV every 5–10 min (double dose if severe) until bronchorrhea/bronchospasm clears ("atropinization" — HR >100, clear lungs, dry mouth; may require >100 mg/24 h!). Continue infusion.',
              '3. Oximes (Pralidoxime 2-PAM): 1–2 g IV over 15–30 min, then infusion — reactivates un-aged AChE at BOTH muscarinic & nicotinic sites (especially respiratory muscles!). Note: NOT effective in carbamate poisoning (physostigmine/carbaryl).',
              '4. Benzodiazepine (Diazepam/Lorazepam IV): Controls CNS seizures and reduces delayed neurotoxicity.',
            ],
          },
        ],
      },
      {
        id: 'u2-c3',
        chapterNumber: '2.3',
        title: 'Anticholinergic (Antimuscarinic) & Ganglionic Drugs',
        summary:
          'Natural belladonna alkaloids, semisynthetic/synthetic antimuscarinics organized by clinical organ system, toxicity/antidote, and ganglionic agents.',
        classifications: [
          {
            group: 'Natural Alkaloids',
            drugs: 'Atropine (tertiary; prototype), Scopolamine/Hyoscine (CNS sedation, motion sickness patch)',
            keyDistinction: 'Atropine causes initial slight bradycardia (M₁ blockade) then tachycardia; scopolamine depresses CNS.',
          },
          {
            group: 'Mydriatics / Cycloplegics',
            drugs: 'Homatropine (1–3 days), Cyclopentolate (24 h), Tropicamide (6 h — shortest, fundoscopy)',
            keyDistinction: 'Contraindicated in narrow/shallow anterior chamber angle (precipitates acute glaucoma!).',
          },
          {
            group: 'Respiratory (Antimuscarinic Bronchodilators)',
            drugs: 'Ipratropium (SAMA, q6h), Tiotropium, Umeclidinium, Aclidinium, Glycopyrronium (LAMAs, q12–24h)',
            keyDistinction: 'Quaternary amines → zero CNS/minimal systemic absorption; cornerstone COPD bronchodilators.',
          },
          {
            group: 'GI / Antispasmodic / Antisecretory',
            drugs: 'Glycopyrrolate (preanesthetic, ↓secretions), Dicyclomine, Hyoscine butylbromide (IBS/colic), Pirenzepine (M₁ selective)',
            keyDistinction: 'Glycopyrrolate is quaternary → zero CNS delirium risk in elderly/perioperative patients.',
          },
          {
            group: 'Urologic (Overactive Bladder — M₃)',
            drugs: 'Oxybutynin, Tolterodine, Solifenacin, Darifenacin, Trospium (quaternary — least CNS effects)',
            keyDistinction: 'Relax detrusor, raise bladder capacity; monitor dry mouth, constipation, urinary retention, dementia risk.',
          },
          {
            group: 'Central (Antiparkinsonian)',
            drugs: 'Benztropine, Trihexyphenidyl, Biperiden',
            keyDistinction: 'Best for drug-induced acute dystonia/EPS (haloperidol) and Parkinson tremor.',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Atropine Toxicity & Antidote',
            points: [
              'Classic toxidrome: "Hot as a hare (hyperthermia/anhidrosis), Blind as a bat (mydriasis/cycloplegia), Dry as a bone (xerostomia), Red as a beet (cutaneous flush), Mad as a hatter (delirium/hallucinations), Full as a flask (urinary retention)."',
              'Specific Antidote: Physostigmine 0.5–2 mg slow IV (only AChE inhibitor that crosses BBB to reverse central delirium!); supportive cooling + benzodiazepines for agitation.',
              'Contraindications: Closed-angle glaucoma, severe BPH/urinary retention, paralytic ileus, severe ulcerative colitis (toxic megacolon risk), myasthenia gravis, tachyarrhythmias.',
            ],
          },
        ],
      },
      {
        id: 'u2-c4',
        chapterNumber: '2.4',
        title: 'Adrenergic Neurotransmission & Sympathomimetic (Adrenergic) Agonists',
        summary:
          'Catecholamine synthesis/metabolism (COMT/MAO), α₁/α₂/β₁/β₂/β₃ receptor signaling, direct vasopressors/inotropes, indirect releasers, and clinical shock selection.',
        classifications: [
          {
            group: 'Endogenous / Direct Catecholamines',
            drugs: 'Epinephrine (α₁,α₂,β₁,β₂), Norepinephrine (α₁,α₂,β₁ >> β₂), Dopamine (D₁ < β₁ < α₁ dose-dependent), Dobutamine (β₁ > β₂), Isoproterenol (β₁ = β₂)',
            keyDistinction: 'Inactive orally (rapid gut/liver COMT & MAO breakdown); short t½ (~2 min) → IV infusion.',
          },
          {
            group: 'Selective α-Agonists',
            drugs: 'α₁: Phenylephrine, Methoxamine, Oxymetazoline (nasal decongestant — rhinitis medicamentosa >3 days), Midodrine (orthostatic hypotension); α₂ (central sympatholytic): Clonidine, Methyldopa (pregnancy HTN!), Dexmedetomidine (ICU sedation), Brimonidine (glaucoma)',
            keyDistinction: 'α₁ raises SVR & induces reflex bradycardia; central α₂ reduces NE outflow → sedation/hypotension.',
          },
          {
            group: 'Selective β₂-Agonists',
            drugs: 'SABAs: Albuterol/Salbutamol, Terbutaline; LABAs: Salmeterol, Formoterol, Vilanterol, Indacaterol; Tocolytic: Ritodrine, Terbutaline; β₃: Mirabegron (OAB)',
            keyDistinction: 'Bronchodilation, uterine relaxation, ↓K⁺ (drives K⁺ intracellularly), tremor & tachycardia.',
          },
          {
            group: 'Indirect & Mixed-Acting',
            drugs: 'Ephedrine, Pseudoephedrine (mixed), Amphetamine, Tyramine (cheese reaction!), Cocaine (reuptake blocker — NE/DA/5-HT), Atomoxetine (NET blocker — ADHD)',
            keyDistinction: 'Deplete/block reuptake of endogenous NE; cross BBB → CNS stimulation & tachyphylaxis.',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Shock & Emergency Selection Matrix',
            points: [
              'Anaphylaxis: Epinephrine IM (0.3–0.5 mg of 1:1000 into mid-outer thigh vastus lateralis) — FIRST-LINE! α₁ reverses shock/edema, β₁ raises CO, β₂ bronchodilates & stabilizes mast cells.',
              'Septic shock: Norepinephrine FIRST-LINE (0.05–1 µg/kg/min IV); add Vasopressin (0.03 units/min) or Epinephrine if refractory.',
              'Cardiogenic shock (low CO, pulmonary edema): Dobutamine (β₁ inotrope) ± Norepinephrine if MAP <65.',
              'Neurogenic / Anesthesia hypotension: Phenylephrine (pure α₁ vasoconstrictor).',
              'Cardiac arrest (ACL): Epinephrine 1 mg IV q3–5 min (1:10,000).',
              'Catecholamine synthesis rate-limiting enzyme: Tyrosine hydroxylase (inhibited by metyrosine). MAO-A/B & COMT degrade NE/Epi to VMA (measured in pheochromocytoma).',
            ],
          },
        ],
      },
      {
        id: 'u2-c5',
        chapterNumber: '2.5',
        title: 'Adrenergic Antagonists: Alpha-Blockers & Beta-Blockers',
        summary:
          'Complete classification of α₁/α₂ blockers (BPH, pheochromocytoma, HTN) and 1st/2nd/3rd generation β-blockers with ISA, selectivity, clinical uses, and withdrawal safety.',
        classifications: [
          {
            group: 'Non-Selective α-Blockers',
            drugs: 'Phenoxybenzamine (irreversible covalent — pheochromocytoma pre-op!), Phentolamine (reversible — cheese reaction, cocaine/clonidine HTN crisis, extravasation phentolamine injection)',
            keyDistinction: 'Cause reflex tachycardia and orthostatic hypotension.',
          },
          {
            group: 'Selective α₁-Blockers',
            drugs: 'Non-uroselective: Prazosin, Terazosin, Doxazosin (HTN + BPH); Uroselective (α₁A): Tamsulosin, Silodosin, Alfuzosin (BPH, minimal BP drop!)',
            keyDistinction: 'First-dose syncope (give bedtime!); Floppy Iris Syndrome (IFIS) during cataract surgery with tamsulosin!',
          },
          {
            group: 'β-Blockers: Non-Selective (1st Gen)',
            drugs: 'Propranolol (lipophilic — migraine, varices, thyroid storm, essential tremor), Timolol (glaucoma), Nadolol, Sotalol (Class III K⁺ block), Pindolol (ISA)',
            keyDistinction: 'Block β₁ + β₂ → risk bronchospasm in asthma/COPD, mask hypoglycemia (except sweating!).',
          },
          {
            group: 'β-Blockers: Cardioselective β₁ (2nd Gen)',
            drugs: 'Metoprolol succinate (HFrEF!), Atenolol, Bisoprolol (HFrEF!), Esmolol (ultra-short IV t½ ~9 min — dissection/SVT!), Nebivolol (also ↑NO), Betaxolol',
            keyDistinction: 'Mnemonic "A-B-E-M-N-B": safer (not risk-free!) in mild reactive airway disease & diabetes.',
          },
          {
            group: 'β-Blockers: Mixed α₁ + β (3rd Gen)',
            drugs: 'Carvedilol (HFrEF mortality benefit + antioxidant), Labetalol (IV pregnancy preeclampsia/HTN emergency!)',
            keyDistinction: 'Vasodilation reduces afterload without reflex tachycardia.',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Key Clinical Pearls & Safety Warnings',
            points: [
              'Pheochromocytoma rule: Phenoxybenzamine/Doxazosin FIRST for 1–2 weeks to expand volume & block α₁, THEN add β-blocker (never β-blocker first → unopposed α₁ lethal HTN crisis!).',
              'HFrEF mortality-proven β-blockers (only 3!): Carvedilol, Metoprolol Succinate (CR/XL), Bisoprolol — start LOW, go SLOW only when euvolemic!',
              'β-blocker overdose antidote: High-dose IV Glucagon (activates Gs independently of β₁ receptor → ↑cAMP → restores HR/contractility!) + atropine/high-dose insulin-glucose.',
              'Diabetes mask: β-blockers blunt tremor, palpitations, and tachycardia of hypoglycemia; sweating (cholinergic M₃!) remains preserved — teach patients.',
              'Abrupt cessation risk: Rebound tachycardia, angina, MI, or HTN after chronic β-blockade — taper over 1–2 weeks.',
              'Yohimbine: Selective α₂-blocker (historical erectile dysfunction; raises NE outflow).',
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // UNIT 03 — AUTACOIDS AND RELATED DRUGS
  // =========================================================================
  {
    id: 'unit-03-autacoids',
    unitNumber: 'Unit 03',
    title: 'Autacoids and Related Drugs',
    shortTitle: 'Autacoids & NSAIDs',
    subtitle: 'Histamine, 5-HT/Migraine, Eicosanoids, NSAIDs/COX-2, Acetaminophen, DMARDs & Gout',
    overview:
      'Complete pharmacology of local hormones (autacoids): histamine and H₁–H₄ receptor antagonists, serotonin/ergot alkaloids and migraine therapy (triptans, gepants, CGRP mAbs), prostaglandins/leukotrienes, NSAIDs and selective COX-2 inhibitors, acetaminophen toxicity/NAC, rheumatoid arthritis DMARDs, and acute/chronic gout therapy.',
    linkedModuleId: 'general-pharmacology',
    linkedCategory: 'General Pharmacology',
    visualKey: 'general-pharmacology',
    unitExamPearls: [
      'Acetaminophen (paracetamol) overdose >150 mg/kg (>7.5–10 g adult) saturates glucuronidation/sulfation → CYP2E1 forms toxic NAPQI depleting GSH → hepatic necrosis; treat with N-acetylcysteine (NAC) ideally within 8 h using Rumack-Matthew nomogram.',
      'Aspirin irreversibly acetylates platelet COX-1 for 7–10 days (lifespan of platelet!); contraindicated in children with viral illness (Reye syndrome: encephalopathy + fatty liver).',
      'Selective COX-2 inhibitors (celecoxib, etoricoxib) spare GI COX-1 mucosa but suppress vascular endothelial PGI₂ without blocking platelet TXA₂ → increased MI/stroke prothrombotic risk.',
      'Triptans (sumatriptan, rizatriptan) are 5-HT₁B/₁D agonists for acute migraine — CONTRAINDICATED in CAD, uncontrolled HTN, ischemic stroke, Prinzmetal angina, and within 24 h of ergotamines.',
      'Never start or stop allopurinol/febuxostat during an acute gout attack without anti-inflammatory prophylaxis (colchicine/NSAID) — sudden uric acid shifts prolong/worsen flares.',
    ],
    chapters: [
      {
        id: 'u3-c1',
        chapterNumber: '3.1',
        title: 'Histamine & H₁ / H₂ / H₃ / H₄ Antihistamines',
        summary:
          'Histamine synthesis, triple response of Lewis, 1st vs 2nd generation H₁-blockers, clinical uses, vertigo/motion sickness, and H₂/H₃ receptors.',
        classifications: [
          {
            group: '1st Gen H₁-Blockers (Sedating)',
            drugs: 'Diphenhydramine, Chlorpheniramine, Promethazine, Hydroxyzine, Cyproheptadine (+ anti-5-HT!), Dimenhydrinate, Meclizine, Cinnarizine',
            keyDistinction: 'Cross BBB → sedation + strong anticholinergic effects (avoid in elderly, BPH, glaucoma); also antiemetic/anti-EPS/anti-motion sickness.',
          },
          {
            group: '2nd Gen H₁-Blockers (Non-Sedating)',
            drugs: 'Cetirizine (mildly sedating), Levocetirizine, Loratadine, Desloratadine, Fexofenadine (least sedating, P-gp substrate), Bilastine, Azelastine (nasal)',
            keyDistinction: 'Poor BBB penetration, minimal antimuscarinic effects, once-daily dosing for allergic rhinitis & urticaria.',
          },
          {
            group: 'H₂ / H₃ / H₄ Agents',
            drugs: 'H₂: Famotidine, Cimetidine, Nizatidine (gastric acid); H₃: Betahistine (H₁ agonist/H₃ antagonist — Meniere disease!), Pitolisant (narcolepsy)',
            keyDistinction: 'Cimetidine is a potent CYP inhibitor + antiandrogen (gynecomastia); use famotidine instead.',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Receptors & Clinical Pearls',
            points: [
              'H₁ (Gq): Bronchoconstriction, vasodilation/capillary permeability (edema/wheal), itching/pain, wakefulness (CNS). Triple response of Lewis: Red spot (capillary dilation), Flare (axon reflex arteriolar dilation), Wheal (edema).',
              'H₁-blockers do NOT reverse life-threatening bronchospasm or hypotension in anaphylaxis — Epinephrine IM is mandatory; H₁-blockers are adjuncts for urticaria/pruritus only.',
              'Cyproheptadine: H₁ + 5-HT₂A blocker — used for serotonin syndrome rescue (4–12 mg) and appetite stimulation.',
              'Promethazine: Strong D₂ + H₁ + M₁ blocker — caution IV extravasation necrosis and pediatric respiratory depression (<2 yr contraindicated!).',
              'Fexofenadine/Astemizole note: Terfenadine & astemizole were withdrawn due to hERG K⁺ channel blockade → Torsades de Pointes!',
            ],
          },
        ],
      },
      {
        id: 'u3-c2',
        chapterNumber: '3.2',
        title: '5-HT (Serotonin), Ergot Alkaloids & Migraine Pharmacotherapy',
        summary:
          'Serotonin receptor subtypes (5-HT₁ to 5-HT₇), ergot alkaloids, acute abortive migraine drugs (triptans, ditans, gepants), and prophylaxis (β-blockers, CGRP mAbs).',
        classifications: [
          {
            group: 'Key 5-HT Receptor Drugs',
            drugs: '5-HT₁A partial agonist: Buspirone (anxiety); 5-HT₁B/₁D agonists: Triptans (migraine); 5-HT₂A antagonists: Cyproheptadine, Ketanserin, Atypical antipsychotics; 5-HT₃ antagonists: Ondansetron, Granisetron, Palonosetron (CINV!); 5-HT₄ agonist: Prucalopride, Metoclopramide (prokinetic)',
            keyDistinction: 'All 5-HT receptors are GPCRs EXCEPT 5-HT₃ (ligand-gated Na⁺/K⁺ ion channel!).',
          },
          {
            group: 'Acute Migraine Abortives',
            drugs: 'Mild-moderate: NSAIDs (naproxen, ibuprofen), Acetaminophen; Moderate-severe: Triptans (Sumatriptan SC/PO/nasal, Rizatriptan, Zolmitriptan), Lasmiditan (5-HT₁F ditan — no vasoconstriction!), Gepants (Rimegepant, Ubrogepant — CGRP receptor blockers), Dihydroergotamine (DHE)',
            keyDistinction: 'Lasmiditan & gepants are safe in patients with CAD/stroke where triptans are contraindicated!',
          },
          {
            group: 'Migraine Prophylaxis',
            drugs: 'Propranolol/Metoprolol, Topiramate, Valproate, Amitriptyline, Candesartan, Flunarizine, CGRP mAbs (Erenumab, Fremanezumab, Galcanezumab), Atogepant, OnabotulinumtoxinA (chronic)',
            keyDistinction: 'Start prophylaxis if ≥4 headache days/month or disabling attacks; monitor topiramate (paresthesia, kidney stones, cognitive fog) and valproate (teratogenic!).',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Ergot Alkaloids & Serotonin Syndrome',
            points: [
              'Ergometrine/Methylergometrine: Potent uterotonic (controls postpartum hemorrhage — contraindicated in hypertension/preeclampsia!). Ergotamine: vasoconstrictor for migraine (risk ergotism/gangrene — max 6 mg/day).',
              'Bromocriptine/Cabergoline: Dopamine D₂ agonists derived from ergot (hyperprolactinemia, Parkinson’s).',
              'Serotonin Syndrome (Hunter criteria): Clonus, hyperreflexia, agitation, fever, diaphoresis, tremor from SSRI + MAOI/linezolid/tramadol/triptan; manage by stopping drugs + IV fluids + benzodiazepines + cyproheptadine.',
            ],
          },
        ],
      },
      {
        id: 'u3-c3',
        chapterNumber: '3.3',
        title: 'Prostaglandins, Leukotrienes, Eicosanoids & Clinical Analogs',
        summary:
          'Arachidonic acid cascade (COX vs 5-LOX), physiological opposition (TXA₂ vs PGI₂), and therapeutic PG analogs used in obstetrics, GI, cardiology, and ophthalmology.',
        classifications: [
          {
            group: 'PGE₁ Analogs',
            drugs: 'Misoprostol (NSAID ulcer prevention, medical abortion/PPH/cervical ripening), Alprostadil (keep ductus arteriosus patent in neonates; erectile dysfunction intracavernosal)',
            keyDistinction: 'Misoprostol is contraindicated in pregnancy unless indicated for abortion/induction!',
          },
          {
            group: 'PGE₂ / PGF₂α Analogs',
            drugs: 'Dinoprostone (PGE₂ cervical ripening), Carboprost (15-methyl PGF₂α — refractory PPH; contraindicated in asthma!), Latanoprost/Bimatoprost/Travoprost (PGF₂α 1st-line glaucoma)',
            keyDistinction: 'Latanoprost causes iris hyperpigmentation and eyelash growth (hypertrichosis).',
          },
          {
            group: 'PGI₂ (Prostacyclin) Analogs',
            drugs: 'Epoprostenol (IV), Treprostinil, Iloprost, Selexipag (IP agonist)',
            keyDistinction: 'Potent pulmonary vasodilators & antiplatelets — Pulmonary Arterial Hypertension (PAH).',
          },
          {
            group: 'Leukotriene Modulators',
            drugs: 'Zileuton (5-LOX inhibitor — monitor LFTs!), Montelukast & Zafirlukast (CysLT₁ receptor blockers)',
            keyDistinction: 'Montelukast FDA boxed warning: neuropsychiatric events (mood changes, nightmares, suicidal ideation).',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Balance of COX Pathway Products',
            points: [
              'Platelets (COX-1 only) synthesize TXA₂ → vasoconstriction + platelet aggregation.',
              'Vascular endothelium (COX-1 + COX-2) synthesizes PGI₂ → vasodilation + inhibition of platelet aggregation.',
              'Gastric mucosa (COX-1) synthesizes PGE₂/PGI₂ → ↑mucus, ↑HCO₃⁻, ↓acid, ↑mucosal blood flow.',
              'Kidney (COX-1/COX-2) synthesizes PGE₂/PGI₂ → afferent arteriolar dilation to preserve GFR during volume depletion/CKD/HF!',
              'Indomethacin/Ibuprofen close patent ductus arteriosus (PDA) in premature infants; Alprostadil (PGE₁) keeps it OPEN until cardiac surgery.',
            ],
          },
        ],
      },
      {
        id: 'u3-c4',
        chapterNumber: '3.4',
        title: 'NSAIDs, Selective COX-2 Inhibitors & Acetaminophen (Paracetamol)',
        summary:
          'Complete chemical classification of NSAIDs, aspirin dose-dependent pharmacology & salicylism, selective coxibs, renal/GI/CV risks, and acetaminophen toxicity protocol.',
        classifications: [
          {
            group: 'Non-Selective COX (Salicylates & Propionic Acids)',
            drugs: 'Aspirin (irreversible COX-1/2), Ibuprofen, Naproxen (lower CV risk), Ketoprofen, Flurbiprofen',
            keyDistinction: 'Aspirin 75–100 mg = antiplatelet; 325–650 mg = analgesic/antipyretic; 3–4 g/day = anti-inflammatory.',
          },
          {
            group: 'Acetic Acid / Enolic / Fenamate Derivatives',
            drugs: 'Diclofenac (higher CV risk), Indomethacin (PDA closure, gout, ankylosing spondylitis), Ketorolac (potent IV analgesic — MAX 5 days!), Piroxicam, Meloxicam (preferential COX-2), Mefenamic acid',
            keyDistinction: 'Ketorolac has analgesic efficacy rivaling morphine without respiratory depression — strict 5-day cap due to GI bleed/AKI!',
          },
          {
            group: 'Selective COX-2 Inhibitors (Coxibs)',
            drugs: 'Celecoxib, Etoricoxib, Parecoxib (IV)',
            keyDistinction: 'Lower GI ulcer risk; NO antiplatelet action; preserve aspirin CV protection? Still higher thrombotic risk in established CAD.',
          },
          {
            group: 'Analgesic-Antipyretic (Minimal Anti-Inflammatory)',
            drugs: 'Acetaminophen (Paracetamol)',
            keyDistinction: 'Central COX-3/COX inhibition; ZERO antiplatelet, ZERO GI erosion, safe in pregnancy/asthma/CKD!',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Aspirin Toxicity, AERD & Acetaminophen Rescue',
            points: [
              'Aspirin-exacerbated respiratory disease (Samter’s triad): Asthma + nasal polyps + aspirin/NSAID sensitivity (COX-1 shunt → excess cysteinyl leukotrienes!).',
              'Salicylism: Tinnitus, vertigo, nausea, mixed respiratory alkalosis (early medullary drive) + high anion-gap metabolic acidosis (late uncoupling oxidative phosphorylation). Treat with IV NaHCO₃ (alkalinize urine pH 7.5–8.0) or hemodialysis.',
              'NSAID major organ risks: GI peptic ulcer/bleed (co-prescribe PPI in high risk), AKI ("triple whammy" with ACEi + diuretic), Na⁺/water retention (worsens HTN/HF), hyperkalemia, premature ductus arteriosus closure (avoid ≥20–30 wk pregnancy!).',
              'Acetaminophen max dose: 4 g/day healthy adult (2–3 g/day chronic alcohol/hepatic impairment/malnutrition). Toxic single dose: >150 mg/kg (>7.5–10 g).',
              'NAC Antidote Protocol: IV (150 mg/kg over 1 h, 50 mg/kg over 4 h, 100 mg/kg over 16 h) OR PO (140 mg/kg load, then 70 mg/kg q4h × 17 doses). Replenishes hepatic GSH to neutralize NAPQI!',
            ],
          },
        ],
      },
      {
        id: 'u3-c5',
        chapterNumber: '3.5',
        title: 'Antirheumatoid DMARDs & Antigout Drugs',
        summary:
          'Conventional synthetic, biologic, and targeted synthetic DMARDs for RA plus acute flare anti-inflammatories and chronic urate-lowering therapy (ULT).',
        classifications: [
          {
            group: 'csDMARDs (Conventional Synthetic)',
            drugs: 'Methotrexate (1st-line anchor! 7.5–25 mg ONCE WEEKLY + folic acid), Sulfasalazine, Leflunomide (pyrimidine DHODH inhibitor), Hydroxychloroquine (retinal exam!)',
            keyDistinction: 'Weekly MTX dosing error (daily instead of weekly!) causes fatal pancytopenia/mucositis!',
          },
          {
            group: 'bDMARDs & tsDMARDs (Biologics & JAKi)',
            drugs: 'TNF-α blockers: Infliximab, Etanercept, Adalimumab, Golimumab, Certolizumab; IL-6R: Tocilizumab; CD20: Rituximab; T-cell costim: Abatacept; JAK inhibitors: Tofacitinib, Baricitinib, Upadacitinib',
            keyDistinction: 'Screen latent TB (IGRA/PPD) and Hep B BEFORE starting TNF/JAK/biologic therapy!',
          },
          {
            group: 'Acute Gout Drugs',
            drugs: 'NSAIDs (naproxen, indomethacin), Colchicine (binds tubulin → blocks neutrophil migration; 1.2 mg then 0.6 mg 1 h later), Corticosteroids (PO/IA prednisone)',
            keyDistinction: 'Colchicine CYP3A4/P-gp toxicity (diarrhea, myopathy, bone marrow suppression) with clarithromycin/statins/cyclosporine!',
          },
          {
            group: 'Chronic Gout (Urate-Lowering Therapy)',
            drugs: 'XO inhibitors: Allopurinol (1st-line; screen HLA-B*5801 in Han Chinese/Thai/Korean!), Febuxostat (higher CV warning); Uricosurics: Probenecid, Lesinurad; Uricase: Pegloticase, Rasburicase (tumor lysis syndrome!)',
            keyDistinction: 'Rasburicase is CONTRAINDICATED in G6PD deficiency (hemolytic crisis & methemoglobinemia!).',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Key Clinical Rules',
            points: [
              'Allopurinol + Azathioprine / 6-MP: FATAL myelosuppression! XO inhibition blocks 6-MP breakdown — cut azathioprine/6-MP dose by 75% or avoid.',
              'Target serum uric acid: <6 mg/dL (<5 mg/dL if tophaceous gout).',
              'Hydroxychloroquine: Annual OCT/visual field screening after 5 yr (cumulative retinopathy); safest DMARD in pregnancy.',
              'Leflunomide: Extreme long t½ (enterohepatic cycling) — teratogenic for 2 years unless cholestyramine washout performed!',
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // UNIT 04 — RESPIRATORY SYSTEM DRUGS
  // =========================================================================
  {
    id: 'unit-04-respiratory',
    unitNumber: 'Unit 04',
    title: 'Respiratory System Drugs',
    shortTitle: 'Respiratory Drugs',
    subtitle: 'Asthma Controllers/Relievers, COPD, Methylxanthines, Biologics & Cough/Mucolytics',
    overview:
      'Stepwise GINA asthma and GOLD COPD pharmacotherapy, inhaled delivery systems, bronchodilators (SABAs, LABAs, SAMAs, LAMAs, theophylline), inhaled corticosteroids, anti-IgE/IL-5/IL-4R biologics, antitussives, expectorants, and mucolytics.',
    linkedModuleId: 'ans-pharmacology',
    linkedCategory: 'Autonomic Nervous System',
    visualKey: 'ans-pharmacology',
    unitExamPearls: [
      'GINA prohibits SABA-only monotherapy in asthma — pair low-dose ICS-formoterol (anti-inflammatory reliever) as preferred Track 1 rescue & maintenance.',
      'LABA monotherapy (salmeterol/formoterol without ICS) increases fatal asthma exacerbations — always combine with ICS in asthma (acceptable alone in COPD!).',
      'Rinse mouth and gargle after every ICS inhalation to prevent oral candidiasis (thrush) and dysphonia.',
      'Theophylline has a narrow therapeutic window (5–15 mg/L); toxicity (arrhythmias, seizures, refractory vomiting) precipitated by ciprofloxacin, clarithromycin, cimetidine, and viral illness — smoking lowers levels via CYP1A2 induction!',
      'Roflumilast (oral PDE-4 inhibitor) reduces COPD exacerbations in chronic bronchitis phenotype (FEV₁ <50%); watch weight loss and depression.',
    ],
    chapters: [
      {
        id: 'u4-c1',
        chapterNumber: '4.1',
        title: 'Bronchial Asthma: Bronchodilators, Controllers & Biologics',
        summary:
          'Complete asthma drug classification across relievers, inhaled corticosteroids, LABAs, leukotriene modifiers, mast-cell stabilizers, methylxanthines, and biologic mAbs.',
        classifications: [
          {
            group: 'β₂-Agonists (Relievers / Bronchodilators)',
            drugs: 'SABA: Albuterol (Salbutamol), Levalbuterol, Terbutaline; LABA: Formoterol (FAST onset — used in MART!), Salmeterol (slow onset), Vilanterol',
            keyDistinction: 'Stimulate β₂ Gs → ↑cAMP → MLCK inhibition → smooth muscle relaxation. Formoterol works for BOTH rescue & maintenance.',
          },
          {
            group: 'Inhaled Corticosteroids (ICS — Controllers)',
            drugs: 'Beclomethasone, Budesonide, Fluticasone propionate/furoate, Mometasone, Ciclesonide (prodrug — lowest thrush!)',
            keyDistinction: 'Suppress airway eosinophilic inflammation, cytokine transcription, and reverse β₂-receptor downregulation.',
          },
          {
            group: 'Methylxanthines (PDE Inhibitors)',
            drugs: 'Theophylline (PO), Aminophylline (IV), Doxofylline (lower CV/CNS toxicity), Roflumilast (selective PDE-4, COPD)',
            keyDistinction: 'Block PDE-3/4 (↑cAMP) + antagonize adenosine A₁/A₂ receptors (causes tachycardia/seizures!).',
          },
          {
            group: 'Mast Cell Stabilizers & Biologics',
            drugs: 'Cromolyn sodium, Nedocromil; Omalizumab (anti-IgE), Mepolizumab/Reslizumab (anti-IL-5), Benralizumab (anti-IL-5R), Dupilumab (anti-IL-4Rα), Tezepelumab (anti-TSLP)',
            keyDistinction: 'Biologics reserved for severe eosinophilic/allergic asthma uncontrolled on high-dose ICS-LABA.',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Acute Severe Asthma (Status Asthmaticus) Rescue',
            points: [
              '1. Supplemental O₂ (target SpO₂ 93–95% adults, 94–98% children).',
              '2. Nebulized/MDI SABA (albuterol) + Ipratropium (SAMA) back-to-back q20 min × 3.',
              '3. Systemic Corticosteroids EARLY (Prednisone 40–60 mg PO or Hydrocortisone/Methylprednisolone IV — onset 4–6 h!).',
              '4. IV Magnesium Sulfate (2 g over 20 min) for severe refractory flare (smooth muscle Ca²⁺ blockade).',
            ],
          },
        ],
      },
      {
        id: 'u4-c2',
        chapterNumber: '4.2',
        title: 'COPD Pharmacotherapy & Inhaled Delivery Devices',
        summary:
          'GOLD ABE pharmacotherapy (LAMA, LABA, ICS role, roflumilast, azithromycin) plus inhaler technique (MDI + spacer, DPI, nebulizer).',
        classifications: [
          {
            group: 'Antimuscarinics (Preferred in COPD!)',
            drugs: 'SAMA: Ipratropium; LAMA: Tiotropium, Umeclidinium, Aclidinium, Glycopyrrolate',
            keyDistinction: 'Block M₃ vagal bronchoconstriction and reduce mucus secretion & exacerbations; avoid eye contact (acute glaucoma).',
          },
          {
            group: 'Add-On COPD Exacerbation Reducers',
            drugs: 'ICS (if blood eosinophils ≥300 cells/µL or asthma overlap), Roflumilast (PDE-4i), Azithromycin (chronic low-dose macrolide — monitor QT/hearing!)',
            keyDistinction: 'ICS increases pneumonia risk in elderly severe COPD; reserve for eosinophilic/frequent exacerbators.',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Inhaler Device Comparison',
            points: [
              'MDI (Metered Dose Inhaler): Requires hand-breath coordination (slow deep inhalation + 10 s hold); spacer improves lung deposition & slashes oropharyngeal thrush!',
              'DPI (Dry Powder Inhaler): Breath-actuated (no coordination needed) but requires forceful rapid inhalation — unsuitable in weak frail patients/severe acute flare.',
              'Nebulizer: Continuous mist over 10–15 min for acute distress, very young, or incapacitated patients.',
            ],
          },
        ],
      },
      {
        id: 'u4-c3',
        chapterNumber: '4.3',
        title: 'Antitussives, Expectorants, Mucolytics & Nasal Decongestants',
        summary:
          'Central/peripheral cough suppressants, mucokinetic/mucolytic agents, topical vs oral decongestants, and ACEi-induced dry cough note.',
        classifications: [
          {
            group: 'Central Antitussives (Dry Non-Productive Cough)',
            drugs: 'Opioid: Codeine, Pholcodine, Noscapine; Non-opioid: Dextromethorphan (NMDA/sigma — serotonin syndrome risk with SSRIs!), Benzonatate (peripheral anesthetic)',
            keyDistinction: 'NEVER suppress wet/productive cough (retains secretions → pneumonia!).',
          },
          {
            group: 'Expectorants & Mucolytics',
            drugs: 'Expectorant: Guaifenesin, Ammonium chloride; Mucolytics: N-Acetylcysteine (cleaves disulfide bonds of mucin!), Bromhexine, Ambroxol, Carbocisteine, Dornase alfa (cystic fibrosis DNase!)',
            keyDistinction: 'Inhaled NAC smells like rotten eggs & can provoke bronchospasm (pre-treat with bronchodilator).',
          },
          {
            group: 'Nasal Decongestants',
            drugs: 'Topical α-agonists: Oxymetazoline, Xylometazoline; Oral: Pseudoephedrine, Phenylephrine',
            keyDistinction: 'Limit topical sprays to ≤3–5 days to prevent rebound congestion (rhinitis medicamentosa)!',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Special Clinical Alerts',
            points: [
              'Codeine & Dextromethorphan are contraindicated in young children (<6 yr OTC cough products); codeine carries fatal respiratory depression risk in CYP2D6 ultra-rapid metabolizers.',
              'ACEi-induced dry cough (bradykinin buildup) does NOT respond to antitussives — switch to an ARB (losartan/valsartan)!',
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // UNIT 05 — HORMONES AND RELATED DRUGS
  // =========================================================================
  {
    id: 'unit-05-endocrine',
    unitNumber: 'Unit 05',
    title: 'Hormones and Related Drugs',
    shortTitle: 'Endocrine & Hormones',
    subtitle: 'Pituitary, Thyroid, Insulin/Antidiabetics, Steroids, Sex Hormones & Bone Metabolism',
    overview:
      'Exhaustive endocrine pharmacology covering hypothalamic-pituitary axes, thyroid/antithyroid drugs and thyroid storm, insulin preparations and modern antidiabetic classes (GLP-1, SGLT2i, DPP-4i, metformin), corticosteroids and HPA axis tapering, sex steroids, SERMs, contraceptives, uterotonics, and osteoporosis/calcium regulators.',
    linkedModuleId: 'endocrine-pharmacology',
    linkedCategory: 'Endocrine Pharmacology',
    visualKey: 'endocrine-pharmacology',
    unitExamPearls: [
      'Pregnancy hyperthyroidism: PTU in 1st trimester (less teratogenic than methimazole aplasia cutis), switch to Methimazole in 2nd–3rd trimester (less hepatotoxic than PTU!).',
      'Thyroid storm ("4 Ps"): Propranolol (blocks β + T₄→T₃!) + PTU (blocks synthesis + T₄→T₃!) + Potassium iodide (Lugol’s, given 1 h AFTER PTU to prevent Jod-Basedow!) + Prednisolone/Hydrocortisone.',
      'Metformin: hold when eGFR <30 mL/min/1.73 m² (lactic acidosis risk); long-term use depletes Vitamin B₁₂; pause 48 h for iodinated contrast if eGFR <30–45 or AKI.',
      'SGLT2 inhibitors (empagliflozin, dapagliflozin) cause euglycemic DKA (hold 3–4 days pre-op!), mycotic genital infections, and provide massive HF + CKD mortality protection independent of diabetes!',
      'Glucocorticoids ≥20 mg/day prednisone (or equiv.) for >2–3 weeks suppress HPA axis — NEVER stop abruptly (acute adrenal crisis!). Always taper gradually.',
      'Bisphosphonates (alendronate, risedronate): take fasting with full glass of plain water, stay upright ≥30–60 min (esophagitis!); rare risk of osteonecrosis of jaw (ONJ) and atypical femur fracture.',
    ],
    chapters: [
      {
        id: 'u5-c1',
        chapterNumber: '5.1',
        title: 'Anterior Pituitary, Hypothalamic Hormones & Prolactin Modulators',
        summary:
          'GH/somatostatin analogs, GnRH agonists vs antagonists (pulsatile vs continuous paradox!), prolactin D₂ agonists, and ACTH/ADH overview.',
        classifications: [
          {
            group: 'GH Axis',
            drugs: 'Somatropin (rhGH), Mecasermin (IGF-1), Octreotide/Lanreotide (somatostatin analogs — acromegaly, variceal bleed, carcinoid, VIPoma), Pegvisomant (GH receptor antagonist)',
            keyDistinction: 'Octreotide causes cholelithiasis (gallstones) and mild hyperglycemia/steatorrhea.',
          },
          {
            group: 'Prolactin Modulators',
            drugs: 'Cabergoline (1st-line, weekly, D₂ selective), Bromocriptine (ergot D₂ agonist — safe in pregnancy)',
            keyDistinction: 'Shrink prolactinomas and restore fertility; monitor cardiac valvulopathy at high Parkinson doses.',
          },
          {
            group: 'GnRH Axis & Gonadotropins',
            drugs: 'GnRH agonists: Leuprolide, Goserelin, Triptorelin; GnRH antagonists: Degarelix, Cetrorelix, Elagolix; Gonadotropins: hCG, Menotropins (hMG), Follitropin',
            keyDistinction: 'Pulsatile GnRH stimulates FSH/LH; continuous depot GnRH desensitizes pituitary → chemical castration (prostate cancer, endometriosis — give antiandrogen first to prevent tumor flare!).',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Key Clinical Applications',
            points: [
              'Somatropin is contraindicated in closed epiphyses and active malignancy; side effects include slipped capital femoral epiphysis, carpal tunnel, and intracranial hypertension.',
              'Degarelix (GnRH antagonist) achieves rapid testosterone suppression WITHOUT initial androgen flare — ideal for metastatic prostate cancer with spinal cord compression.',
            ],
          },
        ],
      },
      {
        id: 'u5-c2',
        chapterNumber: '5.2',
        title: 'Thyroid Hormones & Antithyroid Drugs',
        summary:
          'Levothyroxine/liothyronine replacement, thionamides (methimazole vs PTU), radioactive iodine (¹³¹I), iodides, β-blockers, and acute emergency thyroid protocols.',
        classifications: [
          {
            group: 'Thyroid Hormone Replacement',
            drugs: 'Levothyroxine (T₄ — t½ ~7 days, 1st-line!), Liothyronine (T₃ — rapid, short t½, myxedema coma adjunct)',
            keyDistinction: 'Take LT4 fasting 30–60 min before breakfast; separate ≥4 h from Ca²⁺, Fe²⁺, PPIs, sucralfate, soy!',
          },
          {
            group: 'Thionamides (TPO Inhibitors)',
            drugs: 'Methimazole (MMI — 1st-line except 1st-tri pregnancy), Carbimazole (prodrug → MMI), Propylthiouracil (PTU — 1st-tri pregnancy & thyroid storm!)',
            keyDistinction: 'PTU also inhibits peripheral 5′-deiodinase (T₄→T₃). Both carry AGRANULOCYTOSIS warning (stop & check CBC for fever/sore throat!).',
          },
          {
            group: 'Other Antithyroid Agents',
            drugs: 'Iodides (Lugol’s, SSKI — Wolff-Chaikoff rapid block; pre-op vascularity reduction), ¹³¹I Radioactive iodine (ablates thyroid; CONTRAINDICATED in pregnancy/lactation!), Propranolol, Cholestyramine',
            keyDistinction: 'Always pre-treat elderly/CAD patients with thionamides before ¹³¹I to prevent thyroid storm surge.',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Myxedema Coma & Thyroid Storm',
            points: [
              'Myxedema coma: Hypothermia, bradycardia, hyponatremia, obtundation → IV Hydrocortisone FIRST (exclude concurrent adrenal crisis!) + IV Levothyroxine (± T₃) + passive rewarming.',
              'Thyroid storm: Fever >40°C, tachyarrhythmia, delirium, HF → Propranolol + PTU (1 h before iodine!) + Lugol’s iodine + Hydrocortisone/Dexamethasone + cooling.',
              'Drugs altering thyroid function: Amiodarone (contains 37% iodine — causes BOTH hypo- and hyperthyroidism!), Lithium (inhibits T₄ release → goiter/hypothyroid).',
            ],
          },
        ],
      },
      {
        id: 'u5-c3',
        chapterNumber: '5.3',
        title: 'Insulin, Insulin Analogs & Non-Insulin Antidiabetic Drugs',
        summary:
          'Complete PK chart of rapid/short/intermediate/long insulins and every oral/injectable antidiabetic drug class with organ protection profiles, ADRs, and DKA/HHS care.',
        classifications: [
          {
            group: 'Insulins (Onset / Peak / Duration)',
            drugs: 'Ultra-rapid: Lispro, Aspart, Glulisine (10–15 min / 1 h / 3–5 h); Short: Regular (30 min / 2–4 h / 6–8 h — only IV insulin!); Intermediate: NPH (1–2 h / 4–10 h / 12–18 h); Basal/Long: Glargine (peakless 24 h), Detemir, Degludec (42 h!)',
            keyDistinction: 'Glargine/Detemir/Degludec CANNOT be mixed in the same syringe with regular/rapid insulin (acidic pH precipitates).',
          },
          {
            group: 'Insulin Sensitizers',
            drugs: 'Biguanide: Metformin (↓hepatic gluconeogenesis via AMPK, 1st-line!); TZDs: Pioglitazone, Rosiglitazone (PPAR-γ nuclear agonist)',
            keyDistinction: 'TZDs cause fluid retention/HF (CONTRAINDICATED in NYHA III–IV HF!), weight gain, osteoporosis fractures, bladder cancer signal (pioglitazone).',
          },
          {
            group: 'Secretagogues (K⁺-ATP Channel Blockers)',
            drugs: 'Sulfonylureas: Glimepiride, Glipizide, Gliclazide, Glyburide (avoid in elderly/CKD!); Meglitinides: Repaglinide, Nateglinide',
            keyDistinction: 'High hypoglycemia & weight-gain risk; avoid glyburide in renal impairment (active metabolite accumulates).',
          },
          {
            group: 'Incretins (GLP-1 RAs & DPP-4i)',
            drugs: 'GLP-1/GIP RAs: Liraglutide, Semaglutide, Dulaglutide, Tirzepatide (dual GIP/GLP-1!); DPP-4i: Sitagliptin, Linagliptin (no renal adj!), Saxagliptin',
            keyDistinction: 'GLP-1 RAs give major weight loss + ASCVD/CKD protection; boxed warning: medullary thyroid cancer (MEN2)/pancreatitis.',
          },
          {
            group: 'SGLT2 Inhibitors & α-Glucosidase Inhibitors',
            drugs: 'SGLT2i: Empagliflozin, Dapagliflozin, Canagliflozin, Ertugliflozin; α-GI: Acarbose, Miglitol, Voglibose',
            keyDistinction: 'SGLT2i block proximal tubule glucose reabsorption; treat Acarbose hypoglycemia with PURE GLUCOSE/DEXTROSE (NOT sucrose!).',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'DKA & HHS Emergency Management',
            points: [
              'DKA triad: BG >250 mg/dL, high anion-gap metabolic acidosis (pH <7.3, HCO₃⁻ <15–18), ketonemia/ketonuria.',
              '1. Isotonic crystalloid (0.9% NS 1 L/h initially).',
              '2. Check serum K⁺ BEFORE starting insulin! If K⁺ <3.3 mEq/L, hold insulin and replete K⁺ first (insulin drives K⁺ intracellularly → fatal arrhythmia!).',
              '3. IV Regular Insulin bolus/infusion (0.1–0.14 U/kg/h) until anion gap closes; add dextrose (D5-0.45% NS) once BG reaches ~200 mg/dL to prevent hypoglycemia while clearing ketones.',
              '4. Bridge basal SC insulin 2 h BEFORE stopping IV insulin drip to avoid rebound ketosis!',
            ],
          },
        ],
      },
      {
        id: 'u5-c4',
        chapterNumber: '5.4',
        title: 'Corticosteroids, Mineralocorticoids & Adrenal Antagonists',
        summary:
          'Relative glucocorticoid/mineralocorticoid potency table, systemic ADRs, HPA tapering rules, adrenal crisis rescue, and steroid synthesis inhibitors.',
        classifications: [
          {
            group: 'Short-Acting (t½ 8–12 h)',
            drugs: 'Hydrocortisone/Cortisol (equiv. 20 mg, GC 1 : MC 1), Cortisone (25 mg)',
            keyDistinction: 'Preferred for adrenal crisis/replacement & septic shock.',
          },
          {
            group: 'Intermediate-Acting (t½ 12–36 h)',
            drugs: 'Prednisone/Prednisolone (5 mg, GC 4 : MC 0.8), Methylprednisolone (4 mg, GC 5 : MC 0.5), Triamcinolone (4 mg, MC 0)',
            keyDistinction: 'Workhorse anti-inflammatory/immunosuppressant agents (asthma, RA, IBD, lupus).',
          },
          {
            group: 'Long-Acting (t½ 36–72 h)',
            drugs: 'Dexamethasone (0.75 mg, GC 25–30 : MC 0!), Betamethasone (0.6 mg, MC 0)',
            keyDistinction: 'Zero salt retention → cerebral edema, fetal lung maturation, CINV, COVID-19 hypoxia.',
          },
          {
            group: 'Mineralocorticoid & Synthesis Blockers',
            drugs: 'Fludrocortisone (Addison’s/orthostatic hypotension); Ketoconazole, Metyrapone, Mitotane, Osilodrostat (Cushing’s); Mifepristone (GR/PR blocker)',
            keyDistinction: 'Remember 4 mg methylpred = 5 mg pred = 20 mg hydrocort = 0.75 mg dex.',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Mnemonic for Chronic Steroid ADRs ("CUSHINGOID")',
            points: [
              'Cataracts (posterior subcapsular), Ulcers (GI bleed — worse with NSAIDs!), Skin thinning/striae/ecchymoses, Hypertension/edema, Infections (opportunistic — screen TB/PJP prophylaxis!), Necrosis (avascular hip head!), Growth retardation & Hyperglycemia, Osteoporosis (give Ca²⁺/Vit D + bisphosphonate if ≥5–7.5 mg/d >3 mo!), Immunosuppression/Insomnia/Psychosis, Dyslipidemia/redistribution (moon face, buffalo hump).',
              'Stress dosing: Patients on chronic steroids undergoing surgery/sepsis need IV hydrocortisone stress coverage to prevent acute adrenal shock.',
            ],
          },
        ],
      },
      {
        id: 'u5-c5',
        chapterNumber: '5.5',
        title: 'Sex Hormones, SERMs, Antiandrogens & Hormonal Contraceptives',
        summary:
          'Estrogens, progestins, SERMs/aromatase inhibitors, androgens/5α-reductase inhibitors, combined vs progestin-only contraception, and emergency contraception.',
        classifications: [
          {
            group: 'Estrogens & SERMs / Antiestrogens',
            drugs: 'Estradiol, Ethinyl estradiol, Conjugated estrogens; SERMs: Tamoxifen (breast antagonist, endometrial agonist!), Raloxifene (bone/breast — NO endometrial cancer!), Clomiphene (ovulation induction!); Aromatase inhibitors: Anastrozole, Letrozole, Exemestane; Fulvestrant (ER degrader)',
            keyDistinction: 'Tamoxifen ↑DVT + endometrial cancer risk; Raloxifene ↑DVT but protects breast & bone WITHOUT endometrial hyperplasia.',
          },
          {
            group: 'Progestins & Antiprogestins',
            drugs: 'Medroxyprogesterone (DMPA), Norethindrone, Levonorgestrel, Desogestrel, Drospirenone (anti-MC!); Mifepristone (medical abortion with misoprostol)',
            keyDistinction: 'Always add progestin to estrogen HRT in patients with an intact uterus to prevent endometrial cancer!',
          },
          {
            group: 'Androgens & Antiandrogens',
            drugs: 'Testosterone cypionate/undecanoate; 5α-RI: Finasteride (type 2 — BPH/alopecia), Dutasteride (type 1+2); AR blockers: Flutamide, Bicalutamide, Enzalutamide, Spironolactone',
            keyDistinction: 'Pregnant women must NOT handle crushed finasteride/dutasteride tablets (fetal male genital teratogen!).',
          },
          {
            group: 'Contraceptives (COC / POP / EC)',
            drugs: 'COCs (ethinyl estradiol + progestin), POP (norethindrone/desogestrel — safe in lactation/VTE!), LARCs (levonorgestrel IUD, etonogestrel implant), EC (Copper IUD most effective!, Ulipristal 120 h, Levonorgestrel 72 h)',
            keyDistinction: 'COC contraindicated: age ≥35 yr smoking ≥15 cig/d, migraine WITH aura, history of VTE/stroke/MI, uncontrolled HTN, estrogen-dependent cancer.',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Drug Interactions & Key Rules',
            points: [
              'CYP inducers (rifampin, carbamazepine, phenytoin, topiramate, St. John’s wort) slash COC efficacy → use backup barrier/IUD.',
              'Phosphodiesterase-5 inhibitors (Sildenafil, Tadalafil, Vardenafil — adjunct topic): ABSOLUTELY CONTRAINDICATED with organic nitrates (profound fatal hypotension!).',
            ],
          },
        ],
      },
      {
        id: 'u5-c6',
        chapterNumber: '5.6',
        title: 'Uterotonics, Tocolytics & Calcium / Bone Metabolism Drugs',
        summary:
          'Drugs acting on uterus (oxytocin, ergometrine, PGs, tocolytics) and calcium/bone regulators (Vit D, bisphosphonates, denosumab, teriparatide, calcitonin, cinacalcet).',
        classifications: [
          {
            group: 'Uterotonics (Induce Labor / Control PPH)',
            drugs: 'Oxytocin (IV — 1st-line labor & PPH; watch water intoxication/hyponatremia!), Methylergometrine (avoid in HTN!), Carboprost (PGF₂α — avoid in asthma!), Misoprostol (PGE₁)',
            keyDistinction: 'Active management of 3rd stage of labor: IM/IV Oxytocin immediately after delivery.',
          },
          {
            group: 'Tocolytics (Delay Preterm Labor)',
            drugs: 'Nifedipine (CCB — 1st-line!), Indomethacin (<32 wk — PDA risk!), Terbutaline/Ritodrine (β₂ — max 48 h), Atosiban (oxytocin antagonist), MgSO₄ (fetal neuroprotection!)',
            keyDistinction: 'Gives 48 h window for antenatal Betamethasone/Dexamethasone to mature fetal lungs.',
          },
          {
            group: 'Antiresorptives (Osteoporosis)',
            drugs: 'Bisphosphonates: Alendronate, Risedronate, Zoledronic acid (IV yearly); Denosumab (anti-RANKL mAb q6m — monitor hypocalcemia & rebound fracture if stopped!); Calcitonin (acute vertebral pain); Raloxifene',
            keyDistinction: 'Bisphosphonates inhibit osteoclast farnesyl pyrophosphate synthase → induce osteoclast apoptosis.',
          },
          {
            group: 'Anabolic Bone & Calcimimetics',
            drugs: 'Teriparatide / Abaloparatide (PTH analogs — intermittent pulsatile = osteoblast bone formation!; max 2 yr, osteosarcoma history contraindicated), Romosozumab (anti-sclerostin), Cinacalcet (CaSR agonist — secondary hyperparathyroidism)',
            keyDistinction: 'Continuous high PTH resorbs bone; intermittent daily SC PTH builds bone!',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Vitamin D Analogs & Emergency Hypercalcemia',
            points: [
              'Cholecalciferol (D₃) → 25-OH-D (liver) → 1,25-(OH)₂-D / Calcitriol (kidney 1α-hydroxylase). In CKD/renal failure give Calcitriol/Alfacalcidol directly!',
              'Severe hypercalcemia (>14 mg/dL): Aggressive 0.9% NS hydration → Calcitonin (rapid bridge) → IV Zoledronic acid/Pamidronate (durable drop over 2–4 days) → Glucocorticoids if granulomatous/lymphoma.',
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // UNIT 06 — PERIPHERAL (SOMATIC) NERVOUS SYSTEM
  // =========================================================================
  {
    id: 'unit-06-peripheral',
    unitNumber: 'Unit 06',
    title: 'Drugs Acting on Peripheral (Somatic) Nervous System',
    shortTitle: 'Peripheral NS / LA',
    subtitle: 'Skeletal Muscle Relaxants (NM Blockers & Spasmolytics) & Local Anesthetics',
    overview:
      'Complete pharmacology of neuromuscular blocking agents (depolarizing vs non-depolarizing), reversal agents (neostigmine, sugammadex), central/direct spasmolytics (baclofen, tizanidine, dantrolene), and ester vs amide local anesthetics including LAST (lipid emulsion) rescue.',
    linkedModuleId: 'ans-pharmacology',
    linkedCategory: 'Autonomic Nervous System',
    visualKey: 'ans-pharmacology',
    unitExamPearls: [
      'Succinylcholine causes life-threatening HYPERKALEMIA in burns (>24 h), crush injuries, spinal cord denervation, muscular dystrophy — avoid and use rocuronium!',
      'Malignant hyperthermia (triggered by succinylcholine + volatile anesthetics; RYR1 mutation): fever, rigidity, ↑ETCO₂, acidosis → rescue with IV DANTROLENE immediately!',
      'Local Anesthetic Systemic Toxicity (LAST): tinnitus/metallic taste/circumoral numbness → seizures → refractory cardiac arrest (especially bupivacaine!) → IV 20% LIPID EMULSION rescue!',
      'Atracurium & Cisatracurium undergo spontaneous Hofmann elimination (temperature/pH-dependent) — drug of choice in combined liver + kidney failure.',
      'Amides ("two i’s": Lidocaine, Bupivacaine, Ropivacaine, Mepivacaine, Prilocaine) rarely cause allergy & metabolized by liver; Esters (Procaine, Tetracaine, Benzocaine, Cocaine) form PABA (allergy!) & metabolized by plasma pseudocholinesterase.',
    ],
    chapters: [
      {
        id: 'u6-c1',
        chapterNumber: '6.1',
        title: 'Skeletal Muscle Relaxants: Neuromuscular Blockers & Spasmolytics',
        summary:
          'Depolarizing vs non-depolarizing NMJ blockers, TOF reversal protocols, malignant hyperthermia, and centrally/directly acting antispastic agents.',
        classifications: [
          {
            group: 'Depolarizing NM Blocker',
            drugs: 'Succinylcholine (Suxamethonium — onset 45–60 s, duration 5–10 min)',
            keyDistinction: 'Phase I persistent depolarization (fasciculations → flaccid paralysis; NOT reversed by neostigmine!); metabolized by plasma butyrylcholinesterase.',
          },
          {
            group: 'Non-Depolarizing: Steroidal',
            drugs: 'Rocuronium (fast RSI alternative!), Vecuronium (clean CV profile), Pancuronium (long, vagolytic ↑HR)',
            keyDistinction: 'Reversed by Neostigmine (+ glycopyrrolate) OR selectively encapsulated by SUGAMMADEX (rocuronium/vecuronium)!',
          },
          {
            group: 'Non-Depolarizing: Benzylisoquinoline',
            drugs: 'Atracurium (histamine release + laudanosine), Cisatracurium (minimal histamine!), Mivacurium',
            keyDistinction: 'Hofmann elimination → safe in severe renal AND hepatic failure!',
          },
          {
            group: 'Central & Direct Spasmolytics',
            drugs: 'Baclofen (GABA-B agonist), Tizanidine (α₂ agonist), Diazepam (GABA-A), Cyclobenzaprine, Methocarbamol, Dantrolene (direct RyR1 Ca²⁺ release blocker!)',
            keyDistinction: 'Baclofen abrupt withdrawal causes rebound rigidity, seizures, fever, and autonomic storm!',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Clinical Pearls & Contraindications',
            points: [
              'Succinylcholine ADRs: Post-op myalgia, ↑K⁺ (0.5–1 mEq/L normal, fatal in burns/trauma!), ↑IOP/↑ICP/↑intragastric pressure, masseter spasm, malignant hyperthermia.',
              'Enhancers of non-depolarizing block: Aminoglycosides, inhaled anesthetics, Mg²⁺, hypokalemia, hypothermia, acidosis, myasthenia gravis.',
              'Botulinum toxin A/B: Blocks presynaptic ACh vesicle fusion — focal spasticity, cervical dystonia, chronic migraine, blepharospasm, hyperhidrosis.',
            ],
          },
        ],
      },
      {
        id: 'u6-c2',
        chapterNumber: '6.2',
        title: 'Local Anesthetics: Esters, Amides, Vasoconstrictors & LAST',
        summary:
          'Voltage-gated Na⁺ channel block mechanism, pKa/lipophilicity/order of nerve block, epinephrine co-administration rules, methemoglobinemia, and LAST rescue.',
        classifications: [
          {
            group: 'Ester-Linked (Plasma Esterase → PABA)',
            drugs: 'Cocaine (vasoconstrictor!), Procaine, Tetracaine, Chloroprocaine, Benzocaine (topical — methemoglobinemia!)',
            keyDistinction: 'Higher allergic sensitization via PABA metabolite; short plasma t½.',
          },
          {
            group: 'Amide-Linked (Hepatic CYP)',
            drugs: 'Lidocaine (intermediate, Class IB antiarrhythmic!), Bupivacaine (long, HIGHEST cardiotoxicity!), Ropivacaine/Levobupivacaine (less cardiotoxic), Mepivacaine, Prilocaine (methemoglobinemia!), Articaine',
            keyDistinction: 'Preferred clinically; remember "2 i’s in the drug name = Amide".',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'MOA, Sequence of Block & Epinephrine Rules',
            points: [
              'MOA: Unionized base crosses axonal membrane → re-ionizes intracellularly → blocks inner pore of voltage-gated Na⁺ channel (state-dependent — active/open nerves blocked fastest!).',
              'In infected/acidic tissue (abscess pH <6.5), local anesthetics become trapped ionized OUTSIDE cell → poor anesthesia!',
              'Sensitivity order (smallest/myelinated first): Sympathetic B/C fibers (autonomic/vasodilation) → Pain (Aδ/C) → Temperature → Touch/Pressure → Motor (Aα last!). Recovery happens in reverse.',
              'Adding Epinephrine (1:100,000–1:200,000): Prolonged block, ↓bleeding, ↓systemic absorption/toxicity (allows lidocaine max 7 mg/kg vs 4.5 mg/kg plain!). Avoid in end-arteries (fingers/toes/nose/ears/penis — ischemic caution).',
              'LAST Emergency: Stop injection → Call help → Airway/100% O₂ → Benzodiazepine for seizures → IV 20% Intralipid (1.5 mL/kg bolus, then 0.25 mL/kg/min!) + reduced-dose epinephrine (<1 µg/kg).',
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // UNIT 07 — CENTRAL NERVOUS SYSTEM (CNS)
  // =========================================================================
  {
    id: 'unit-07-cns',
    unitNumber: 'Unit 07',
    title: 'Drugs Acting on Central Nervous System',
    shortTitle: 'CNS Pharmacology',
    subtitle: 'Anesthetics, Alcohols, Sedative-Hypnotics, AEDs, Parkinson, Psychotropics, Opioids & Stimulants',
    overview:
      'Extensive CNS pharmacology spanning general anesthetics/MAC, ethanol/methanol/ethylene glycol toxicology, BZDs/Z-drugs/barbiturates, full antiepileptic spectrum, Parkinson & Alzheimer therapies, typical/atypical antipsychotics, lithium & mood stabilizers, antidepressants, anxiolytics, opioids, and CNS stimulants.',
    linkedModuleId: 'cns-pharmacology',
    linkedCategory: 'CNS Pharmacology',
    visualKey: 'cns-pharmacology',
    unitExamPearls: [
      'Benzodiazepines increase FREQUENCY of GABA-A Cl⁻ channel opening (ceiling effect → safer!); Barbiturates increase DURATION of opening (no ceiling → fatal medullary depression!).',
      'Flumazenil reverses BZD overdose ONLY — do NOT give in mixed TCA/BZD overdose (precipitates refractory seizures!).',
      'Inhalational anesthetics: Low blood:gas partition coefficient (desflurane, N₂O, sevoflurane) = RAPID induction & recovery; High lipid solubility (low MAC, e.g. methoxyflurane/isoflurane) = HIGH potency.',
      'Clozapine (most effective antipsychotic for refractory schizophrenia & suicidality!) mandates ANC monitoring (agranulocytosis), plus myocarditis, seizures, and severe constipation/metabolic risks.',
      'Lithium narrow TI (0.6–1.2 mEq/L): toxicity precipitated by dehydration, NSAIDs, ACEi/ARBs, and thiazides; remember "LMNOP" (Lithium movement, nephrogenic DI, hypothyroidism, Ebstein anomaly).',
      'Methanol → formic acid (blindness); Ethylene glycol → oxalic acid (AKI/calcium oxalate crystals) → block alcohol dehydrogenase with FOMEPIZOLE (or ethanol) + hemodialysis!',
      'Opioid triad (pinpoint pupils, respiratory depression, coma): reverse with IV/IM/intranasal NALOXONE (short t½ — redose for methadone/fentanyl!).',
    ],
    chapters: [
      {
        id: 'u7-c1',
        chapterNumber: '7.1',
        title: 'General Anesthetics & Preanesthetic Medication',
        summary:
          'Inhaled volatile agents (MAC, blood:gas solubility, organ toxicity), IV induction agents (propofol, ketamine, etomidate, thiopental), and premedication.',
        classifications: [
          {
            group: 'Inhaled Volatile / Gas Agents',
            drugs: 'Nitrous oxide (MAC 104%, analgesia, megaloblastic anemia B₁₂ inactivation!), Desflurane (lowest blood:gas — fastest!), Sevoflurane (sweet smell — pediatric induction!), Isoflurane, Halothane (hepatitis/sensitizes myocardium to Epi!)',
            keyDistinction: 'Low blood:gas = fast onset/offset; High oil:gas = low MAC = high potency.',
          },
          {
            group: 'IV Induction Agents',
            drugs: 'Propofol (fast, antiemetic, ↓BP, PRIS infusion syndrome!), Etomidate (hemodynamically neutral — adrenal suppression!), Ketamine (NMDA blocker — dissociative anesthesia, preserves BP/respiration/bronchodilation, ↑ICP/hallucinations!), Thiopental, Midazolam',
            keyDistinction: 'Propofol is milk-white egg/soy emulsion — risk hypertriglyceridemia & bacterial contamination.',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Stages of Anesthesia & Preanesthetic Goals',
            points: [
              'Guedel stages: I Analgesia → II Excitement/delirium (avoid prolonged!) → III Surgical anesthesia (planes 1–4) → IV Medullary paralysis (avoid!).',
              'Preanesthetic meds: Midazolam (anxiolysis/amnesia), Glycopyrrolate (antisecretory, no CNS delirium), Ondansetron/Dexamethasone (PONV), Cefazolin (SSI prophylaxis), Famotidine/Sodium citrate (aspiration prophylaxis).',
            ],
          },
        ],
      },
      {
        id: 'u7-c2',
        chapterNumber: '7.2',
        title: 'Ethyl Alcohol, Methyl Alcohol, Ethylene Glycol & Disulfiram',
        summary:
          'Alcohol metabolism (zero-order ADH/ALDH), Wernicke-Korsakoff, withdrawal management, AUD relapse prevention, and toxic alcohol antidotes.',
        classifications: [
          {
            group: 'Alcohol Use Disorder (AUD) Medications',
            drugs: 'Naltrexone (µ-opioid blocker — ↓craving; avoid in liver failure/opioids!), Acamprosate (NMDA/GABA — renal cleared, safe in liver disease!), Disulfiram (blocks ALDH → severe acetaldehyde flushing/vomiting!), Topiramate',
            keyDistinction: 'Give IV Thiamine (Vit B₁) BEFORE glucose in alcoholics to prevent Wernicke encephalopathy!',
          },
          {
            group: 'Toxic Alcohol Antidotes',
            drugs: 'Fomepizole (1st-line ADH inhibitor — no CNS depression!), Ethanol (competitive ADH substrate), Leucovorin/Folate (clears formic acid in methanol!), Pyridoxine/Thiamine (ethylene glycol)',
            keyDistinction: 'High osmolar gap early → high anion-gap metabolic acidosis late.',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Alcohol Withdrawal Protocol',
            points: [
              'Tremor (6–12 h) → Hallucinations (12–24 h) → Withdrawal seizures (24–48 h) → Delirium Tremens (48–96 h, lethal!).',
              'Treat with symptom-triggered Benzodiazepines (CIWA-Ar): Diazepam/Chlordiazepoxide normal liver; LORAZEPAM/Oxazepam (LOT: "Liver Outside") in cirrhosis!',
            ],
          },
        ],
      },
      {
        id: 'u7-c3',
        chapterNumber: '7.3',
        title: 'Sedative-Hypnotics: Benzodiazepines, Z-Drugs & Barbiturates',
        summary:
          'Duration-based BZD classification, non-BZD hypnotics, melatonin/orexin agents, barbiturate hazards, and reversal pharmacology.',
        classifications: [
          {
            group: 'Benzodiazepines (GABA-A ↑Frequency)',
            drugs: 'Short (t½ <6 h): Triazolam, Midazolam; Intermediate (6–24 h): Lorazepam, Oxazepam, Temazepam, Alprazolam; Long (>24 h): Diazepam, Clonazepam, Chlordiazepoxide, Flurazepam',
            keyDistinction: 'Lorazepam, Oxazepam, Temazepam ("LOT") undergo Phase II glucuronidation only → safe in liver failure/elderly!',
          },
          {
            group: 'Non-BZD Hypnotics & Novel Classes',
            drugs: 'Z-drugs: Zolpidem, Zaleplon, Eszopiclone (α₁ GABA-A selective — sleepwalking parasomnias!); Melatonin agonist: Ramelteon (no abuse!); Dual orexin antagonists: Suvorexant, Lemborexant, Daridorexant',
            keyDistinction: 'CBT-I is first-line for chronic insomnia before pharmacotherapy.',
          },
          {
            group: 'Barbiturates (GABA-A ↑Duration)',
            drugs: 'Ultra-short: Thiopental; Long: Phenobarbital (seizures, neonatal hyperbilirubinemia), Primidone',
            keyDistinction: 'Severe CYP450 inducer, precipitates acute intermittent porphyria, zero specific antidote!',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Safety & Withdrawal Warnings',
            points: [
              'FDA Boxed Warning: Combining BZDs + Opioids → synergistic respiratory depression & overdose death.',
              'Elderly (Beers Criteria): Avoid BZDs (falls, hip fracture, delirium, cognitive decline).',
              'Flumazenil: IV competitive BZD antagonist (0.2 mg increments) — risk seizures in chronic BZD users or TCA co-ingestion.',
            ],
          },
        ],
      },
      {
        id: 'u7-c4',
        chapterNumber: '7.4',
        title: 'Antiepileptic Drugs (Antiseizure Medications)',
        summary:
          'Mechanism-based classification of every major ASM (Na⁺, Ca²⁺, GABA, SV2A, glutamate), seizure-type drug of choice, TDM, teratogenicity, and status epilepticus.',
        classifications: [
          {
            group: 'Voltage-Gated Na⁺ Channel Blockers',
            drugs: 'Phenytoin (zero-order! gingival hyperplasia, hirsutism, osteomalacia, Stevens-Johnson, purple glove!), Carbamazepine (SIADH, agranulocytosis, HLA-B*1502!), Oxcarbazepine (less CYP!), Lamotrigine (SJS/TEN — slow titration with valproate!), Lacosamide (PR prolongation)',
            keyDistinction: 'Na⁺ blockers can WORSEN absence/myoclonic seizures — avoid in generalized absence!',
          },
          {
            group: 'T-Type Ca²⁺ & Broad-Spectrum',
            drugs: 'Ethosuximide (1st-line absence seizures!); Valproate (broadest: Na⁺+T-Ca²⁺+↑GABA — hepatotoxicity, pancreatitis, HIGHEST teratogenicity/NTD, PCOS, tremor!); Topiramate (weight loss, stones, glaucoma!); Zonisamide',
            keyDistinction: 'NEVER give valproate to patients who may become pregnant unless zero alternatives exist.',
          },
          {
            group: 'GABA Enhancers & SV2A / α₂δ Ligands',
            drugs: 'Levetiracetam & Brivaracetam (SV2A — minimal DDIs, safe in pregnancy! irritability/depression!); Gabapentin & Pregabalin (α₂δ Ca²⁺ subunit — neuropathic pain!); Vigabatrin (irreversible GABA-T — permanent visual field loss!); Tiagabine; Clobazam; Cannabidiol (Dravet/LGS)',
            keyDistinction: 'Levetiracetam & Lamotrigine are preferred first-line safe ASMs in pregnancy.',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Status Epilepticus Emergency Sequence',
            points: [
              '0–5 min: Airway/O₂/IV access, check fingerstick glucose (+ Thiamine/D50 if low).',
              '5–20 min (1st-line): IV Lorazepam (0.1 mg/kg, max 4 mg, repeat ×1) OR IM Midazolam (10 mg) OR IV Diazepam.',
              '20–40 min (2nd-line): IV Fosphenytoin/Phenytoin (20 mg PE/kg) OR Levetiracetam (60 mg/kg) OR Valproate (40 mg/kg).',
              '>40 min (Refractory): Intubate + continuous IV Midazolam, Propofol, or Ketamine infusion + EEG.',
            ],
          },
        ],
      },
      {
        id: 'u7-c5',
        chapterNumber: '7.5',
        title: 'Antiparkinsonian & Neurodegenerative Disease Drugs',
        summary:
          'Dopamine precursors, DDC/COMT/MAO-B inhibitors, D₂ agonists, amantadine, antimuscarinics, plus Alzheimer’s AChEIs and NMDA antagonist.',
        classifications: [
          {
            group: 'Dopamine Precursor + Periph. DDC Inhibitor',
            drugs: 'Levodopa + Carbidopa (or Benserazide) — gold-standard efficacy!',
            keyDistinction: 'Carbidopa blocks peripheral AADC → slashes nausea/arrhythmia & doubles CNS levodopa; high-protein meals compete for LAT1 absorption!',
          },
          {
            group: 'Dopamine Agonists (Direct D₂/D₃)',
            drugs: 'Non-ergot: Pramipexole, Ropinirole, Rotigotine (patch), Apomorphine (rescue SC!); Ergot: Bromocriptine (rare)',
            keyDistinction: 'Impulse-control disorders (gambling, hypersexuality, compulsive shopping!) + sudden sleep attacks!',
          },
          {
            group: 'Metabolism Blockers (MAO-B & COMT)',
            drugs: 'MAO-B: Selegiline, Rasagiline, Safinamide; COMT: Entacapone (peripheral), Tolcapone (hepatotoxic!), Opicapone (once daily)',
            keyDistinction: 'Prolong levodopa "ON" time; entacapone turns urine brownish-orange (harmless!).',
          },
          {
            group: 'Adjuncts & Alzheimer’s Disease',
            drugs: 'Parkinson: Amantadine (dyskinesia — livedo reticularis!), Trihexyphenidyl/Benztropine (tremor); Alzheimer’s: Donepezil, Rivastigmine, Galantamine (AChEIs), Memantine (NMDA blocker — mod-severe!)',
            keyDistinction: 'Avoid levodopa/antipsychotic clash: for Parkinson psychosis use PIMAVANSERIN (5-HT₂A inverse agonist) or low-dose quetiapine!',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Motor Complications & Dietary/Drug Rules',
            points: [
              'Wearing-off & On-off fluctuations after 3–5 yr of levodopa → add entacapone/rasagiline/agonist or split smaller doses.',
              'Dyskinesias (choreiform peak-dose) → reduce individual levodopa dose or add Amantadine.',
              'Contraindicated with non-selective MAO inhibitors (hypertensive crisis!). Do NOT abruptly stop levodopa (neuroleptic malignant-like syndrome!).',
            ],
          },
        ],
      },
      {
        id: 'u7-c6',
        chapterNumber: '7.6',
        title: 'Antipsychotics (Neuroleptics) & Mood Stabilizers',
        summary:
          'Typical (1st gen) vs Atypical (2nd gen) antipsychotics, EPS/NMS management, metabolic monitoring, lithium toxicity, and bipolar mood stabilizers.',
        classifications: [
          {
            group: '1st-Gen Typical (D₂ Blockers)',
            drugs: 'High-potency: Haloperidol, Fluphenazine, Trifluoperazine (↑EPS, ↓sedation/ACh); Low-potency: Chlorpromazine, Thioridazine (retinal pigment/QT!, ↑sedation/orthostasis/ACh)',
            keyDistinction: 'Block mesolimbic D₂ (positive symptoms) + nigrostriatal (EPS) + tuberoinfundibular (↑prolactin).',
          },
          {
            group: '2nd-Gen Atypical (5-HT₂A > D₂)',
            drugs: 'Clozapine (refractory/suicidal — ANC!), Olanzapine (HIGHEST weight/DM risk!), Risperidone (↑prolactin!), Paliperidone, Quetiapine, Ziprasidone (QT — take w/ food!), Aripiprazole (D₂ partial agonist — akathisia!), Lurasidone',
            keyDistinction: 'Lower EPS/TD; monitor baseline & serial BMI, waist, BP, fasting glucose/HbA1c, and lipids!',
          },
          {
            group: 'Mood Stabilizers (Bipolar)',
            drugs: 'Lithium carbonate (1st-line acute + maintenance + anti-suicide!), Valproate, Carbamazepine, Lamotrigine (bipolar depression maintenance!)',
            keyDistinction: 'Lithium excreted 100% unchanged by kidney; proximal tubule reabsorbs Li⁺ like Na⁺ → Na⁺ depletion = Li⁺ toxicity!',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'EPS Timeline & Neuroleptic Malignant Syndrome (NMS)',
            points: [
              'Acute Dystonia (hours–days): Torticollis, oculogyric crisis → IM Benztropine or Diphenhydramine!',
              'Akathisia (days–weeks): Restless inner pacing → Propranolol (1st-line!) or dose cut.',
              'Parkinsonism (weeks–months): Cogwheel rigidity, tremor → Benztropine or switch atypical.',
              'Tardive Dyskinesia (months–years): Lip-smacking/tongue protrusion → STOP/switch clozapine + VMAT2 inhibitor (Valbenazine / Deutetrabenazine!).',
              'NMS (Medical Emergency!): Lead-pipe rigidity + fever + autonomic instability + ↑↑CK + AMS → STOP antipsychotic + cooling + IV fluids + DANTROLENE or Bromocriptine!',
            ],
          },
        ],
      },
      {
        id: 'u7-c7',
        chapterNumber: '7.7',
        title: 'Antidepressants & Antianxiety (Anxiolytic) Drugs',
        summary:
          'SSRIs, SNRIs, TCAs, MAOIs, atypical antidepressants (bupropion, mirtazapine, trazodone), discontinuation syndrome, and non-sedating anxiolytics.',
        classifications: [
          {
            group: 'SSRIs (1st-Line MDD / Anxiety / OCD)',
            drugs: 'Fluoxetine (longest t½ — CYP2D6 inhibitor!), Sertraline (safest post-MI!), Escitalopram/Citalopram (QT cap 40 mg / 20 mg elderly!), Paroxetine (strong ACh + teratogen!), Fluvoxamine (OCD)',
            keyDistinction: '4–6 week lag to full response; black-box suicidality monitoring (<25 yr). Sexual dysfunction, GI upset, SIADH, bleeding (with NSAIDs).',
          },
          {
            group: 'SNRIs & Atypical Antidepressants',
            drugs: 'SNRIs: Venlafaxine (↑BP!), Desvenlafaxine, Duloxetine (diabetic neuropathy/fibromyalgia!); Bupropion (NDRI — NO sexual/weight ADR, smoking cessation; CONTRAINDICATED in seizures/bulimia!); Mirtazapine (α₂ — ↑appetite/sleep!); Trazodone (priapism!); Vortioxetine',
            keyDistinction: 'Minimum 14-day washout (5 WEEKS for fluoxetine!) before switching to/from any MAOI!',
          },
          {
            group: 'TCAs & MAOIs (Refractory / Legacy)',
            drugs: 'TCAs: Amitriptyline, Nortriptyline (less ACh!), Desipramine, Imipramine (enuresis), Clomipramine (OCD); MAOIs: Phenelzine, Tranylcypromine, Selegiline (patch)',
            keyDistinction: 'TCA overdose "3 Cs" (Coma, Convulsions, Cardiotoxicity/QRS >100 ms) → rescue with IV SODIUM BICARBONATE!',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Anxiolytics & Safety Pearls',
            points: [
              'Buspirone (5-HT₁A partial agonist): Takes 2–4 wk; zero sedation, zero abuse/dependence, zero alcohol synergy — ideal GAD adjunct.',
              'Discontinuation syndrome ("FINISH": Flu-like, Insomnia, Nausea, Imbalance, Sensory "brain zaps", Hyperarousal) — worst with paroxetine & venlafaxine; least with fluoxetine!',
              'MAOI Cheese Reaction: Aged cheese/cured meats/red wine (tyramine) → hypertensive crisis → treat with IV Phentolamine/Nitroprusside.',
            ],
          },
        ],
      },
      {
        id: 'u7-c8',
        chapterNumber: '7.8',
        title: 'Opioid Analgesics, Antagonists & CNS Stimulants',
        summary:
          'WHO pain ladder, natural/semisynthetic/synthetic opioids, μ/κ/δ receptors, ceiling/partial agonists, overdose rescue, OUD therapy, and CNS stimulants.',
        classifications: [
          {
            group: 'Strong Full μ-Agonists',
            drugs: 'Morphine (prototype; M6G accumulates in renal failure!), Hydromorphone, Oxycodone, Fentanyl (100× potent, safe in CKD!), Methadone (long t½, QT/NMDA — OUD!), Meperidine (normeperidine seizures — AVOID!)',
            keyDistinction: 'All cause constipation (ZERO tolerance — co-prescribe stimulant laxative + docusate/polyethylene glycol!), miosis, resp. depression, pruritus.',
          },
          {
            group: 'Weak / Atypical / Partial Agonists',
            drugs: 'Codeine (CYP2D6 prodrug!), Tramadol (μ + SNRI — seizures + serotonin syndrome!), Tapentadol, Buprenorphine (high-affinity partial μ-agonist — ceiling resp. depression, OUD!)',
            keyDistinction: 'Buprenorphine can precipitate sudden withdrawal if given while a full agonist occupies μ-receptors!',
          },
          {
            group: 'Opioid Antagonists',
            drugs: 'Naloxone (IV/IM/IN — acute overdose rescue!), Naltrexone (PO/depot IM — AUD & OUD relapse prevention), Methylnaltrexone/Naloxegol (peripheral — OIC without losing analgesia!)',
            keyDistinction: 'Naloxone lasts only 30–60 min — monitor for renarcotization after long-acting opioids!',
          },
          {
            group: 'CNS Stimulants (ADHD / Narcolepsy)',
            drugs: 'Amphetamine salts, Lisdexamfetamine, Methylphenidate (1st-line ADHD!), Atomoxetine (non-stimulant NET blocker!), Modafinil/Armodafinil (narcolepsy)',
            keyDistinction: 'Monitor pediatric height/weight, BP/HR, insomnia, anorexia, tics, and abuse potential.',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Acute Opioid Overdose & OUD Maintenance',
            points: [
              'Overdose: Support airway/ventilation FIRST → Naloxone 0.4–2 mg IV/IM/IN (or 4 mg nasal spray), repeat q2–3 min.',
              'Maintenance for Opioid Use Disorder (OUD): Methadone (full agonist), Buprenorphine/Naloxone (Suboxone — naloxone inactive PO, blocks IV abuse!), or Naltrexone (after 7–10 day full detox).',
              'Cowboy pearl: Meperidine + MAOI causes lethal hyperthermic serotonin-like crisis; NEVER use meperidine for chronic pain.',
            ],
          },
        ],
      },
    ],
  },
];
