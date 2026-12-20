import { KdtUnitEssential } from './kdtUnitsPart1';

export const KDT_UNITS_PART_2: Record<string, KdtUnitEssential> = {
  'unit-08-cardiovascular': {
    unitId: 'unit-08-cardiovascular',
    chapterSpan: 'Chapters 36–41 · RAS, NO/Peptides, HF/Digoxin, Arrhythmias, Angina & HTN',
    editionSubtitle: 'ACEi/ARB/ARNI, Endothelins, Cardiac AP, Antianginals & Pregnancy HTN',
    signatureStats: [
      { label: 'Digoxin Therapeutic', value: '0.5–1.4 ng/mL', note: 'Toxic >2 ng/mL · t½ 40 h' },
      { label: 'Fosinopril Unique', value: 'Dual Clearance', note: 'Hepatic + renal (safe in CKD!)' },
      { label: 'Adenosine PSVT t½', value: '<10 sec', note: 'Rapid IV push (6–12 mg)!' },
      { label: 'Nitroprusside Titrate', value: 'Light-Sensitive', note: 'Cyanide/thiocyanate risk' },
    ],
    pointToPoint: [
      '**RAS & Local Peptides**: **Ang II** (`AT₁` Gq → vasoconstriction, aldosterone, remodeling). **ACE = Kininase II** (degrades bradykinin → **cough & angioedema!**). **ARBs** spare bradykinin & block ACE-independent chymase Ang II. **Aliskiren** = direct renin inhibitor (blocks rate-limiting step; **AVOID w/ ACEi/ARB in DM!**).',
      '**NO, Endothelins & Neprilysin**: **NO** (from L-arginine via eNOS/nNOS/iNOS) activates **sGC → ↑cGMP → PKG → dephosphorylates MLCK → relaxation**. **ERAs** for PAH: **bosentan** (dual, hepatotoxic, CYP inducer), **ambrisentan** (`ET_A`-selective, ↓LFT risk), **macitentan** (dual, ↓45% PAH mortality). **Sacubitril** inhibits neprilysin (**↑ANP/BNP**) + valsartan (**PARADIGM-HF: ↓20% CV death/HF hosp!**).',
      '**Digoxin Mechanism & Toxicity**: Binds extracellular **`Na⁺/K⁺-ATPase`** → ↑intracellular Na⁺ → slows `NCX` Ca²⁺ extrusion → ↑SR Ca²⁺ loading! **Extracardiac first** (anorexia, N/V, xanthopsia), **cardiac** (pulsus bigeminus, AV block, **bidirectional VT**). Antidote: **Digoxin Fab** (+ K⁺ if ↓K⁺, lidocaine for VT — **NO DC shock unless refractory!**).',
      '**Cardiac Electrophysiology & Antiarrhythmics**: **Fast AP** (atria/ventricles/Purkinje — `Na⁺` Phase 0) vs **Slow AP** (SA/AV node — `Ca²⁺` Phase 0). **Amiodarone** = multichannel (I, II, III, IV), **no reverse use-dependence** (low TdP!), **t½ 3–8 wk!** **Dronedarone** = non-iodinated (**AVOID permanent AFib & EF <35%!**).',
      '**Novel Antianginals**: **Nicorandil** (`K_ATP` opener + NO donor — mouth ulcers!). **Trimetazidine** (`LC3-KAT` pFOX inhibitor — switches heart to O₂-efficient glucose!). **Ranolazine** (late `I_Na` blocker — neutral HR/BP, ↑QTc). **Ivabradine** (SA node funny current **`I_f`** blocker — pure HR lowering in sinus rhythm!).',
      '**Coronary Steal**: **Dipyridamole** dilates normal resistance vessels → steals blood away from ischemic zone!',
    ],
    prototypePearls: [
      '**ACEi comparison**: **Captopril** (active, -SH group, dysgeusia, food ↓abs), **Enalapril/Ramipril** (prodrugs), **Lisinopril** (active, non-metabolized), **Fosinopril** (phosphinate, **dual hepatic/renal!**).',
      '**CCB selectivity**: **Verapamil** (heart > vessels; constipation!), **Diltiazem** (balanced), **DHPs** (amlodipine t½ 35–45 h, vessels >> heart; **ankle edema** from precapillary dilation — NOT fluid!). **Nimodipine** = cerebral vasospasm post-SAH.',
      '**Hypertension in Pregnancy**: Safe = **labetalol, nifedipine ER, methyldopa, hydralazine**. **AVOID = ACEi/ARB/aliskiren, diuretics, nitroprusside!**',
      '**Compelling HTN rules**: Avoid **ACEi+ARB**, **β-blocker + verapamil/diltiazem**, **β-blocker + clonidine** (rebound surge!), **hydralazine + DHP**.',
    ],
    tables: [
      {
        title: 'Key ACEi, CCB & Antiarrhythmic Distinctions',
        columns: ['Drug', 'Unique Pharmacokinetic / Safety Feature'],
        rows: [
          ['Fosinopril', 'Only phosphinate ACEi; **dual liver + kidney elimination**'],
          ['S(-) Amlodipine', 'Active enantiomer; half dose, claim of less pedal edema'],
          ['Cilnidipine', 'Blocks **L-type + N-type Ca²⁺** channels (minimal reflex tachycardia)'],
          ['Procainamide (Ia)', 'Acetylated to **NAPA** (Class III); **drug-induced lupus** in slow acetylators'],
          ['Adenosine (PSVT)', 'Blocked by **theophylline/caffeine**; potentiated by **dipyridamole**'],
          ['Clonidine', 'Central `α₂A` agonist; **rebound HTN crisis** on abrupt stop'],
        ],
      },
    ],
  },
  'unit-09-renal': {
    unitId: 'unit-09-renal',
    chapterSpan: 'Chapters 42–43 · Diuretics & Antidiuretics (ADH / Vaptans)',
    editionSubtitle: '4 Nephron Sites, Urinary Electrolyte Patterns, Diuretic Resistance & Aquaporin-2',
    signatureStats: [
      { label: 'PT Na⁺ Reabsorption', value: '65–70%', note: 'TAL 20–25% · DT 8–9% · CD 2–3%' },
      { label: 'Loop Max Na⁺ Excreted', value: '25%', note: 'Highest ceiling diuretic!' },
      { label: 'Thiazide Ca²⁺ Effect', value: '↓Excretion', note: 'Protects stones & bone!' },
      { label: 'Furosemide IV Onset', value: '2–5 min', note: 'Venodilation precedes diuresis!' },
    ],
    pointToPoint: [
      '**Nephron Site Mastery**: **Site I (PT)** — acetazolamide (`CA-II/IV`, self-limiting!). **Site II (TAL)** — loops (**furosemide, bumetanide [40×], torsemide [3×]** block `Na⁺-K⁺-2Cl⁻` → **abolish lumen +ve charge → ↑Ca²⁺ & ↑Mg²⁺ excretion!**). **Site III (Early DT)** — thiazides (`Na⁺-Cl⁻` → **↓Ca²⁺ excretion!**). **Site IV (Late DT/CD)** — spironolactone/eplerenone (MR antagonists) & amiloride/triamterene (`ENaC` blockers).',
      '**Paradoxical Thiazides in DI**: Reduce **free-water clearance** via mild volume contraction → ↑PT iso-osmotic reabsorption → less fluid reaches CD (**only drug effective in nephrogenic DI + amiloride for lithium DI!**).',
      '**ADH / Vasopressin Receptors**: **`V₁a`** (Gq: vascular/visceral constriction, vasa recta), **`V₁b`** (ACTH release), **`V₂`** (Gs/cAMP: **inserts Aquaporin-2 channels in CD!** + releases **Factor VIII & vWF**!).',
      '**Analogs & Antagonists**: **Desmopressin (dDAVP)** (`V₂`-selective, 12× antidiuretic — **central DI, nocturnal enuresis, mild hemophilia A/vWD!**). **Terlipressin** (`V₁`-selective — **bleeding esophageal varices!**). **Tolvaptan** (oral `V₂` antagonist — **SIADH/CHF hyponatremia!**).',
      '**Mannitol (Osmotic)**: Draws fluid from brain/eye (**1.5–2 g/kg IV**); **CONTRAINDICATED in anuria, ATN, CHF, pulmonary edema & cerebral hemorrhage!**',
    ],
    prototypePearls: [
      '**Eplerenone vs Spironolactone**: Eplerenone spares androgen/progesterone receptors (**minimal gynecomastia/impotence!**).',
      '**Amiloride in Lithium DI**: Directly blocks **ENaC channels** where `Li⁺` enters collecting duct cells!',
      '**Overcoming Loop Resistance**: Switch PO furosemide (~50–60% BA, poor in gut edema) to **torsemide/bumetanide (80–100% BA)** OR add **metolazone** (sequential nephron blockade!).',
      '**Acetazolamide contraindication**: **Cirrhosis!** (Alkaline urine traps `NH₃` in blood → **precipitates hepatic coma!**).',
    ],
    tables: [
      {
        title: 'Urinary Electrolyte Excretion Pattern & Efficacy',
        columns: ['Diuretic', 'Na⁺', 'K⁺', 'Cl⁻', 'HCO₃⁻', 'Max % Na⁺ Excr.'],
        rows: [
          ['Furosemide (Loop)', '↑↑↑', '↑', '↑↑', '↑ / —', '**25%** (High ceiling)'],
          ['Hydrochlorothiazide', '↑↑', '↑', '↑', '↑', '8% (Intermediate)'],
          ['Acetazolamide (CAi)', '↑', '↑↑', '↑ / —', '↑↑', '5% (Mild · Acidosis)'],
          ['Spironolactone / Amiloride', '↑', '**↓**', '↑', '— / ↑', '3% (Low · K⁺-sparing)'],
          ['Mannitol (Osmotic)', '↑↑', '↑', '↑', '↑', '20% (High · Water+)'],
        ],
      },
    ],
  },
  'unit-10-blood': {
    unitId: 'unit-10-blood',
    chapterSpan: 'Chapters 44–46 · Haematinics, Coagulation, Antiplatelets & Hypolipidaemics',
    editionSubtitle: 'Iron Transport, Methylfolate Trap, Heparin vs Warfarin, DOACs & Statin % Drops',
    signatureStats: [
      { label: 'Parenteral Fe Formula', value: '4.4 × Wt × Hb def', note: 'Total mg elemental Fe (w/ stores)' },
      { label: 'Raise Hb 1 g/dL', value: '200 mg Fe', note: '100 mL blood loss = 50 mg Fe' },
      { label: 'Heparin : Protamine', value: '100 U : 1 mg', note: 'Max 50 mg slow IV over 10 m' },
      { label: 'Warfarin Factor t½', value: 'VII 6h → II 60h', note: 'Delayed onset 1–3 d!' },
    ],
    pointToPoint: [
      '**Iron Absorption & Salts**: Luminal **`DMT1`** (ferrous `Fe²⁺` uptake, enhanced by **acid + Vitamin C**) → basolateral **`ferroportin`**. **Ferritin curtain** blocks excess absorption. Elemental iron: **Ferrous sulfate hydrated 20% (dried 32%)**, **gluconate 12%**, **fumarate 33%**. Optimal therapy = **~200 mg elemental Fe/d** (Hb rises **0.5–1 g/dL/wk**). **Acute Fe toxicity antidote**: **IV/IM Deferoxamine** (NOT activated charcoal!).',
      '**Vitamin B₁₂ & Methylfolate Trap**: B₁₂ needed for (1) **homocysteine → methionine** (releases THFA; trapped as methyl-THFA → megaloblastic anemia!), (2) **methylmalonyl-CoA → succinyl-CoA** (accumulated MMA → **demyelination / SACD**). **NEVER give folic acid alone in B₁₂ deficiency** (masks anemia, **worsens neuro damage!**).',
      '**Heparin vs LMWH vs Fondaparinux**: **UFH** (scaffolds **AT-III + IIa + Xa**; monitor **aPTT 1.5–2.5×**; safe in CKD & pregnancy!). **LMWH** (selective **anti-Xa**, longer t½ 4–6 h, **no routine aPTT**, ↓osteoporosis/HIT). **Fondaparinux** (pentasaccharide, pure **Xa via AT-III**, **ZERO protamine reversal!**).',
      '**Warfarin (VKORC1 Inhibitor)**: **S-warfarin** (more potent, **CYP2C9**) vs **R-warfarin** (CYP1A/3A4). Inhibits II, VII, IX, X **+ Protein C & S** (bridge ≥5 d!). **Teratogen = Fetal Warfarin Syndrome** (use heparin in pregnancy!).',
      '**Antiplatelets & Fibrinolytics**: **Clopidogrel** (**CYP2C19** prodrug — avoid omeprazole!), **Prasugrel** (faster, **AVOID prior stroke/TIA!**), **Ticagrelor** (direct reversible P2Y₁₂i, max ASA ≤100 mg!). **Tenecteplase** = single IV bolus (highest fibrin selectivity!). **Tranexamic acid** = 7× potent vs EACA.',
    ],
    prototypePearls: [
      '**Statins (HMG-CoA Reductase, rate-limiting!)**: Compensatory **↑hepatic LDL receptors**! **Atorvastatin** (t½ 14–18 h) & **rosuvastatin** (t½ 18–24 h, **strongest!**) can be dosed anytime. **Gemfibrozil** inhibits **OATP2** statin uptake (**↑rhabdomyolysis!** — prefer **fenofibrate**!).',
      '**Niacin (Vit B₃)**: Raises **HDL 20–35%** (most potent!) & ↓**Lp(a)**; **PGD₂ skin flushing** reduced by **pretreatment aspirin** or **laropiprant**.',
      '**Ezetimibe**: Blocks intestinal **`NPC1L1`** sterol transporter (↓LDL **15–20%**, synergistic w/ statin!).',
    ],
    tables: [
      {
        title: 'Heparin (UFH) vs Warfarin Classic Comparison',
        columns: ['Feature', 'Heparin (UFH)', 'Warfarin'],
        rows: [
          ['Chemistry / Route', 'Mucopolysaccharide · IV/SC only', 'Coumarin · Oral'],
          ['Onset / Duration', 'Immediate · 4–6 h', 'Delayed 1–3 d · 3–6 d'],
          ['In vitro Activity', '**Yes** (blood tube)', 'No (*in vivo* synthesis only)'],
          ['Lab Monitor', '**aPTT** (1.5–2.5×)', '**PT / INR** (2.0–3.0 most)'],
          ['Antidote', '**Protamine sulfate**', '**Vit K₁ + 4F-PCC/FFP**'],
          ['Pregnancy Safety', '**SAFE (Choice)**', '**CONTRAINDICATED (Teratogen)**'],
        ],
      },
      {
        title: 'Dose-Dependent Statin LDL-Cholesterol Reduction (%)',
        columns: ['Dose (mg/d)', 'Lovastatin', 'Pravastatin', 'Simvastatin', 'Atorvastatin', 'Rosuvastatin'],
        rows: [
          ['10 mg', '—', '20%', '27%', '37%', '43%'],
          ['20 mg', '25%', '24%', '32%', '43%', '48%'],
          ['40 mg', '32%', '29%', '37%', '49%', '**53%**'],
          ['80 mg', '40%', '—', '42% (↑myopathy!)', '**55%**', '—'],
        ],
      },
    ],
  },
  'unit-11-gi': {
    unitId: 'unit-11-gi',
    chapterSpan: 'Chapters 47–49 · Acid-Peptic/GERD, Antiemetics/Prokinetics & Bowel Drugs',
    editionSubtitle: 'H⁺/K⁺-ATPase, Ulcer Protectives, Emesis Receptors, WHO-ORS & IBD Ladder',
    signatureStats: [
      { label: 'PPI Acid Block', value: '80–98% / 24 h', note: 'Peak after 3–4 d; last 2–3 d' },
      { label: 'WHO-ORS (New)', value: '245 mOsm/L', note: 'Na⁺ 75 · Glu 75 · K⁺ 20 mM' },
      { label: 'Pediatric Zinc', value: '10–20 mg/d', note: '×10–14 d cuts recurrence!' },
      { label: 'Sucralfate pH Need', value: '<4 (Acidic)', note: '1 h pre-meal; NO antacids!' },
    ],
    pointToPoint: [
      '**Parietal Cell Regulation**: `H₂` (Gs/cAMP — **dominant permissive pathway!**), `M₃` & `CCK₂` (Gq/Ca²⁺) all converge on **`H⁺/K⁺-ATPase`**. **PPIs** covalently bind `-SH` groups of active proton pumps (**reactivation t½ 18 h** — take **30–60 min before meal**!).',
      '**H₂ Blockers**: **Cimetidine** (antiandrogenic → gynecomastia; potent CYP inhibitor; CNS delirium elderly!). **Famotidine** (5–8× ranitidine, zero antiandrogen/CYP!).',
      '**Ulcer Protectives**: **Sucralfate** (polymerizes pH <4 into sticky ulcer barrier ×6 h). **Colloidal Bismuth (CBS)** (coats ulcer + direct *H. pylori* kill; **black stool/tongue**). **Misoprostol** (`PGE₁`, NSAID-ulcer prophy — diarrhea & **abortifacient!**).',
      '**Antiemetic Target Matching**: **Motion sickness** → hyoscine/promethazine (`M₁/H₁` — give **½–1 h pre-travel!**). **Morning sickness** → **doxylamine + pyridoxine**. **CINV/PONV** → **5-HT₃** (ondansetron/palonosetron [t½ **40 h** delayed!]) + **NK₁** (aprepitant) + **dex**. **Prokinetic**: **Domperidone** (poor BBB → minimal EPS, safe in PD!) vs **Metoclopramide** (`D₂ + 5-HT₄` → EPS/dystonia/TD!).',
      '**Constipation & Diarrhea**: **Racecadotril** (prodrug → thiorphan enkephalinase inhibitor; **antisecretory safe in children!**). **Loperamide** (peripheral `μ` agonist, poor CNS entry — **AVOID <4 yr & invasive dysentery!**). **Prucalopride** (selective `5-HT₄` agonist — spares cardiac hERG unlike cisapride/tegaserod!). **Lubiprostone** (activates mucosal `Cl⁻` channels).',
    ],
    prototypePearls: [
      '**Pantoprazole & Rabeprazole**: Minimal **CYP2C19** interaction — safest PPIs alongside **clopidogrel**!',
      '**Antacid ANC**: `NaHCO₃` (systemic, rebound/alkalosis), **`Mg(OH)₂`** (fast, laxative, avoid CKD), **`Al(OH)₃`** (slow, constipating, ↓PO₄³⁻), **`CaCO₃`** (milk-alkali, rebound).',
      '**IBD 5-ASA**: **Sulfasalazine** = 5-ASA + sulfapyridine (split by colonic bacteria — sulfa rash/oligospermia); **mesalamine/balsalazide/olsalazine** deliver 5-ASA safely to UC colon!',
    ],
    tables: [
      {
        title: 'Laxative Classes, Stool Type & Onset Latency',
        columns: ['Category', 'Examples', 'Stool Type', 'Latency'],
        rows: [
          ['Bulk-forming', 'Ispaghula (psyllium), bran, methylcellulose', 'Soft formed', '1–3 days'],
          ['Stool softener', 'Docusate (DOSS), liquid paraffin', 'Soft formed', '1–3 days'],
          ['Osmotic (sugar)', 'Lactulose (also **↓NH₃ HE!**), lactitol, PEG', 'Soft formed', '8–24 h'],
          ['Stimulant', 'Bisacodyl, senna, sodium picosulfate', 'Semifluid', '6–12 h'],
          ['Saline osmotic', 'MgSO₄, Mg(OH)₂, Na phosphate', 'Watery', '1–3 hours'],
        ],
      },
    ],
  },
  'unit-12-antimicrobials': {
    unitId: 'unit-12-antimicrobials',
    chapterSpan: 'Chapters 50–63 · Full Anti-Infective, TB, Leprosy, Fungal, Viral & Parasitic Syllabus',
    editionSubtitle: 'Static vs Cidal, 5 Cephalosporin Gens, Protein Synthesis, TB/Leprosy MDT, ACT & Helminths',
    signatureStats: [
      { label: 'Cotrimoxazole Ratio', value: '5:1 → 20:1', note: 'SMX:TMP dose → plasma synergy!' },
      { label: 'Bedaquiline Target', value: 'ATP Synthase', note: 'MDR-TB · t½ ~160 d!' },
      { label: 'Leprosy MDT Length', value: '6 mo / 12 mo', note: 'PBL (2 drugs) / MBL (3 drugs)' },
      { label: 'Chloroquine Base', value: '250 mg = 150 Base', note: 'Always dose malaria as BASE!' },
    ],
    pointToPoint: [
      '**Ribosomal Protein Synthesis Sites**: **`30S`**: **Tetracyclines** (block A-site aminoacyl-tRNA), **Aminoglycosides** (freeze initiation + misread mRNA — **cidal!**). **`50S`**: **Chloramphenicol** (peptidyl transferase — **Gray Baby!**), **Macrolides & Clindamycin** (translocation), **Linezolid** (23S P-site, **zero cross-resistance**, MAOi serotonin risk!).',
      '**Cell-Wall Synthesis & β-Lactams**: Penicillins & cephalosporins inhibit transpeptidase **PBPs** (bactericidal!). **5th Gen (ceftaroline/ceftobiprole)** hit **PBP2a → MRSA!** **Aztreonam** (monobactam — aerobic G− only, **safe in PCN allergy** except ceftazidime cross!). **Imipenem** needs **cilastatin** (blocks renal DHP-I); **ertapenem misses *Pseudomonas***!',
      '**Fluoroquinolones**: **`G−` target = DNA gyrase**; **`G+` target = Topoisomerase IV**. **Ciprofloxacin** = best *Pseudomonas*; **Levo/Moxifloxacin** = respiratory/MDR-TB (**moxifloxacin NOT for UTI!**).',
      '**Antitubercular Core**: **INH** (mycolic acid via *KatG*, NAT2 acetylators, **B₆ 10–50 mg/d**!), **Rifampin** (*rpoB* RNA pol, orange fluids, **massive CYP inducer**!), **Pyrazinamide** (*pncA*, intracellular acidic pH, ↑uric acid!), **Ethambutol** (*embB*, **optic neuritis!**). **New TB**: **Bedaquiline** (QTc!).',
      '**Antifungals**: **Amphotericin B** (ergosterol pore → **↓K⁺/↓Mg²⁺/AKI**; liposomal safer!). **Azoles** (14α-demethylase — **fluconazole** CSF/Candida; **itraconazole** dimorphics; **voriconazole** *Aspergillus*; **posaconazole** salvage *Mucor*!). **Echinocandins** (β-1,3-glucan synthase — *Candida* IV!). **Terbinafine** (squalene epoxidase — **cidal dermatophytes!**).',
      '**Antimalarials & Antiprotozoals**: **Uncomplicated *P. falciparum*** → **ACT** (artemether-lumefantrine w/ **fatty meal!**). **Severe/cerebral malaria** → **IV artesunate** (2.4 mg/kg; beats IV quinine!). ***P. vivax* radical cure** → **primaquine ×14 d** (**test G6PD first!**). **Amoebiasis** → **metronidazole/tinidazole + luminal diloxanide/paromomycin**! **Kala-azar** → **L-AMB** or **oral miltefosine** (teratogen!).',
    ],
    prototypePearls: [
      '**Aminoglycoside Toxicity Rank**: **Vestibular** = Streptomycin > Gentamicin. **Cochlear** = Kanamycin > Amikacin. **Nephrotoxic** = Kanamycin / Gentamicin (Streptomycin **lowest!**). **Inactivated in low-pH abscesses / anaerobes!**',
      '**Vancomycin**: Binds **`D-Ala-D-Ala`** (**VRE** mutates to `D-Ala-D-Lac`!). Slow infusion prevents histamine **Red Man Syndrome**.',
      '**HIV Key Alerts**: **Abacavir** → test **HLA-B*5701**; **Zidovudine** → anemia; **TDF** → renal/bone; **Efavirenz** → CNS dreams; **Nevirapine** → autoinduction (double at 2 wk!) + hepatotoxicity; **Maraviroc** → CCR5-tropism; **Dolutegravir** → chelated by Ca²⁺/Mg²⁺/Fe²⁺.',
      '**Anthelmintics**: **Albendazole** (fatty meal for **neurocysticercosis** + **steroids first!**; single 400 mg empty stomach intestinal!), **Ivermectin** (onchocerciasis, *Strongyloides*, oral scabies!), **Praziquantel** (ALL tapeworms/flukes except *Fasciola hepatica*!), **DEC** (filariasis/TPE).',
    ],
    tables: [
      {
        title: '5 Cephalosporin Generations at a Glance',
        columns: ['Gen', 'IV / Oral Prototypes', 'Key Spectrum & Clinical Role'],
        rows: [
          ['1st', 'Cefazolin · Cephalexin', 'Best **G+ (MSSA/Strep)**; surgical prophylaxis (cefazolin)'],
          ['2nd', 'Cefuroxime · Cefoxitin', 'Better *H. flu*/G−; **cefoxitin covers *B. fragilis***'],
          ['3rd', 'Ceftriaxone · Cefotaxime · **Ceftazidime**', 'CSF penetration, typhoid, gonorrhea; **ceftazidime = *Pseudomonas***'],
          ['4th', 'Cefepime · Cefpirome', 'Stable vs AmpC; ***Pseudomonas* + G+**, febrile neutropenia'],
          ['5th', '**Ceftaroline** · Ceftobiprole', '**Hits PBP2a → MRSA!** (CAP, cSSTI)'],
        ],
      },
      {
        title: 'Antimicrobial Dose Adjustments in Organ Failure',
        columns: ['Organ Failure', 'AVOID', 'Reduce Dose'],
        rows: [
          ['Renal Failure', 'Nitrofurantoin, nalidixic acid, **tetracyclines (except doxycycline!)**', 'Aminoglycosides, vancomycin, ethambutol, β-lactams, FQs, acyclovir'],
          ['Liver Disease', 'Erythromycin estolate, pyrazinamide, tetracyclines', 'Chloramphenicol, metronidazole, clindamycin, INH/RIF'],
        ],
      },
    ],
  },
  'unit-13-oncology-tox': {
    unitId: 'unit-13-oncology-tox',
    chapterSpan: 'Chapters 64–71 · Anticancer, Immunosuppressants, Skin, Antiseptics, Chelators, Vitamins, Vaccines & DDIs',
    editionSubtitle: 'Cell-Cycle Specificity, Immunophilins, Acne/Psoriasis, Heavy-Metal Chelators & Syringe Rules',
    signatureStats: [
      { label: 'Methotrexate Affinity', value: '50,000× DHFR', note: 'Rescue w/ folinic acid (leucovorin)!' },
      { label: 'Bleomycin Max Total', value: '≤250 mg', note: 'Pulmonary fibrosis (limit O₂)' },
      { label: 'Ethanol Best Antiseptic', value: '70% v/v', note: 'Better than 100% (no spores!)' },
      { label: 'Isotretinoin Teratogen', value: '25% Birth Defects', note: 'Stop ≥1 mo pre-conception (acitretin 3 yr!)' },
    ],
    pointToPoint: [
      '**Cancer Cell-Cycle Specificity**: **CCNS** (kill resting + dividing: alkylators, platinums, anthracyclines, actinomycin D). **CCS**: **`S`-phase** (MTX, 5-FU, capecitabine, cytarabine, 6-MP, hydroxyurea); **`G₂`** (bleomycin, etoposide, topotecan/irinotecan); **`M`-phase** (**vinca alkaloids** stop polymerization; **taxanes** stop depolymerization!).',
      '**Targeted Cancer Prototypes**: **Imatinib** (*BCR-ABL* CML, c-KIT GIST), **Gefitinib/erlotinib** (`EGFR`), **Trastuzumab** (`HER2` — reversible LVEF↓!), **Bevacizumab** (`VEGF` — bleed/perforation!), **Bortezomib** (`proteasome/NF-κB` myeloma — neuropathy!), **Rituximab** (`CD20`!).',
      '**Immunosuppressants**: **Cyclosporine** binds **cyclophilin** → blocks calcineurin (**nephrotoxic, gum hyperplasia, hirsutism!**). **Tacrolimus** (100×) binds **FKBP** → blocks calcineurin (**↑DM/neuro, ↓hirsutism!**). **Sirolimus** binds **FKBP → blocks `mTOR`** (**NO nephrotoxicity**, ↑lipids/↓wound heal!). **MMF** blocks `IMPDH` (T/B-cells!).',
      '**Dermatology & Ectoparasites**: **Acne** = **benzoyl peroxide** (O₂ release kills *P. acnes*, NO resistance; bleaches fabric!) + **adapalene** (stable w/ BP; tretinoin is NOT!). **Psoriasis** = topical steroids, **calcipotriol** (non-calcemic Vit D), tazarotene, **acitretin** (avoid preg ×3 yr!). **Scabies & lice** = **permethrin 5% (1st-line!)** > oral ivermectin 0.2 mg/kg.',
      '**Antiseptics**: **Chlorhexidine** (cationic biguanide, persistent, dental 0.12–0.2%!). **Povidone-iodine** (slow release, non-staining). **Glutaraldehyde 2%** (endoscopes, better than formalin!). **AgNO₃ 1%** (ophthalmia neonatorum).',
      '**Chelating Agents**: **BAL (Dimercaprol)** = As, Hg, Au (**CONTRAINDICATED in Fe & Cd!**). **Succimer** = oral Pb/As/Hg. **CaNa₂EDTA** = **IV Lead**. **Penicillamine** = **Wilson (Cu)** & cystinuria. **Deferoxamine / Deferiprone / Deferasirox** = acute/chronic **Iron** overload.',
    ],
    prototypePearls: [
      '**Key Vitamins**: **A** (night blindness/Bitot spots; **teratogenic >20,000 IU/d!**); **B₁** (dry/wet beriberi, **Wernicke** — give **100 mg IV BEFORE glucose!**); **B₃** (pellagra 3 Ds: dermatitis, diarrhea, dementia); **B₆** (INH neuropathy, **100–200 mg/d**); **C** (scurvy, ↑Fe absorption!).',
      '**Vaccines**: **Live** (BCG, OPV, MMR, Varicella, Ty21a — **AVOID in pregnancy & immunodeficiency!**). **Killed** (IPV, Rabies, Hep A/B, Influenza). **Rabies PEP Category III**: wash 5 min + **HRIG 20 IU/kg** infiltrated + tissue-culture vaccine!',
      '**Fatal In-Vitro Syringe Mixes**: **Penicillin + aminoglycoside**, **thiopentone + SCh/morphine**, **heparin + penicillin/gentamicin**, **noradrenaline + NaHCO₃**!',
    ],
    tables: [
      {
        title: 'Heavy-Metal Poisoning & Specific Chelator Matrix',
        columns: ['Chelator', 'Route', 'Preferred Metals', 'Key Safety Warning'],
        rows: [
          ['Dimercaprol (BAL)', 'Deep IM (oil)', 'As, Hg, Au (adj. Pb)', 'AVOID in Fe & Cd poisoning!'],
          ['Succimer (DMSA)', 'Oral', 'Pb (children!), Hg, As', 'Much less toxic than BAL'],
          ['CaNa₂EDTA', 'IV infusion', '**Lead (Pb)**', 'Renal tubular necrosis (hydrate!)'],
          ['D-Penicillamine', 'Oral', '**Copper (Wilson)**, cystinuria', 'Autoimmune/renal/marrow SEs'],
          ['Deferoxamine / Deferasirox', 'IM/IV · Oral', '**Iron (Fe)** acute / chronic', 'Check vision/hearing/renal'],
        ],
      },
    ],
  },
};
