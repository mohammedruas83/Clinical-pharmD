import { PharmaUnit } from './pharmaUnitTypes';

export const PHARMA_UNITS_PART_2: PharmaUnit[] = [
  // =========================================================================
  // UNIT 08 — CARDIOVASCULAR DRUGS
  // =========================================================================
  {
    id: 'unit-08-cardiovascular',
    unitNumber: 'Unit 08',
    title: 'Cardiovascular Drugs',
    shortTitle: 'Cardiovascular',
    subtitle: 'RAAS, Antihypertensives, Antianginals, Heart Failure GDMT, Antiarrhythmics & Statins',
    overview:
      'Complete cardiovascular pharmacology covering RAAS inhibitors (ACEi, ARB, ARNI, MRA), full antihypertensive classes & emergencies, antianginal therapy (nitrates, β-blockers, CCBs, ranolazine), 4-pillar HFrEF GDMT & digoxin, Vaughan-Williams Classes I–IV antiarrhythmics, and lipid-lowering therapy.',
    linkedModuleId: 'cardiovascular-pharmacology',
    linkedCategory: 'Cardiovascular Pharmacology',
    visualKey: 'cardiovascular-pharmacology',
    unitExamPearls: [
      '4 Pillars of HFrEF GDMT (all lower mortality!): ARNI (or ACEi/ARB) + Evidence-based β-blocker (Carvedilol, Metoprolol Succinate, Bisoprolol) + MRA (Spironolactone/Eplerenone) + SGLT2i (Empagliflozin/Dapagliflozin).',
      'Mandatory 36-hour washout when switching ACEi → Sacubitril/Valsartan (ARNI) to prevent fatal angioedema!',
      'ACEi/ARB cause efferent arteriolar dilation → SCr rise up to 30% is expected & acceptable; stop if >30% rise, K⁺ >5.5, bilateral renal artery stenosis, or pregnancy!',
      'Sublingual nitroglycerin requires an 8–12 h nitrate-free interval daily (prevents tachyphylaxis/SH depletion) and is STRICTLY CONTRAINDICATED with PDE-5 inhibitors (24 h sildenafil / 48 h tadalafil)!',
      'Amiodarone contains 37% iodine & has t½ of 25–100 days — monitor baseline & serial PFTs/DLCO (pulmonary fibrosis!), TSH (hypo/hyper), LFTs, slit-lamp eye exam, and blue-gray skin.',
      'Digoxin toxicity (yellow-green xanthopsia, nausea, premature ventricular beats/bidirectional VT) is worsened by hypokalemia, hypomagnesemia, hypercalcemia, renal failure, and amiodarone/verapamil; antidote = DIGOXIN IMMUNE FAB.',
    ],
    chapters: [
      {
        id: 'u8-c1',
        chapterNumber: '8.1',
        title: 'Renin-Angiotensin-Aldosterone System (RAAS) Inhibitors',
        summary:
          'ACE inhibitors, ARBs, ARNIs (sacubitril/valsartan), direct renin inhibitors, and mineralocorticoid receptor antagonists with renal/HF protection rules.',
        classifications: [
          {
            group: 'ACE Inhibitors (-pril)',
            drugs: 'Enalapril (prodrug), Lisinopril (not prodrug!), Ramipril, Perindopril, Captopril (short — oral emergency), Fosinopril (dual liver/kidney!)',
            keyDistinction: 'Block ACE → ↓Ang II + ↑Bradykinin (causes dry cough & angioedema!).',
          },
          {
            group: 'ARBs (-sartan)',
            drugs: 'Losartan (also uricosuric!), Valsartan, Candesartan, Telmisartan (longest t½!), Olmesartan (sprue-like enteropathy!), Irbesartan',
            keyDistinction: 'Block AT₁ receptor directly — NO bradykinin buildup (far less cough/angioedema). NEVER combine ACEi + ARB!',
          },
          {
            group: 'ARNI & Direct Renin Inhibitor',
            drugs: 'Sacubitril/Valsartan (neprilysin + AT₁ block — ↑ANP/BNP!), Aliskiren (direct renin inhibitor)',
            keyDistinction: 'ARNI outperforms enalapril in HFrEF mortality/hospitalization; mandatory 36-h washout after ACEi!',
          },
          {
            group: 'Mineralocorticoid Antagonists (MRA)',
            drugs: 'Spironolactone (non-selective — gynecomastia!), Eplerenone (selective!), Finerenone (non-steroidal — DKD!)',
            keyDistinction: 'Mortality benefit in HFrEF & post-MI LV dysfunction; monitor K⁺ & SCr closely.',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Mnemonic "CAPTOPRIL" ADRs & Contraindications',
            points: [
              'Cough (dry, bradykinin — switch to ARB), Angioedema (life-threatening airway!), Hyperkalemia, Teratogen (fetal renal dysgenesis — oligohydramnios!), Orthostatic hypotension (1st dose), Proteinuria/rash/dysgeusia, Renal failure (bilateral RAS!), Leukopenia (rare captopril).',
              'Drug interactions: Potassium-sparing diuretics/K⁺/TMP-SMX (↑↑K⁺), NSAIDs ("triple whammy" AKI), Lithium (↑toxicity).',
            ],
          },
        ],
      },
      {
        id: 'u8-c2',
        chapterNumber: '8.2',
        title: 'Antihypertensive Drugs & Hypertensive Emergencies',
        summary:
          'Full first-line & add-on HTN drug classes (CCBs, thiazides, RAAS, sympatholytics, direct vasodilators), compelling indications, and IV emergency agents.',
        classifications: [
          {
            group: 'First-Line HTN ("ABCD")',
            drugs: 'ACEi/ARB; Thiazide-like diuretics (Chlorthalidone > Indapamide > HCTZ); Dihydropyridine CCBs (Amlodipine, Nifedipine XL, Felodipine); Non-DHP CCBs (Verapamil, Diltiazem — heart rate lowering!)',
            keyDistinction: 'Amlodipine causes dose-dependent ankle edema (arteriolar dilation — add ACEi/ARB to offset!); Verapamil causes constipation & AV block!',
          },
          {
            group: 'Second-Line / Sympatholytics',
            drugs: 'β-blockers (only for CAD/HF/AF/migraine — NOT 1st-line uncomplicated HTN!), α₁-blockers (prazosin — BPH), Central α₂ (clonidine — rebound HTN!; methyldopa — pregnancy!), Reserpine',
            keyDistinction: 'Pregnancy HTN safe list ("He Likes My New Car"): Hydralazine, Labetalol, Methyldopa, Nifedipine ER!',
          },
          {
            group: 'Direct Vasodilators',
            drugs: 'Hydralazine (arteriolar — lupus-like syndrome! + ISDN in Black HFrEF), Minoxidil (hypertrichosis — alopecia!, pericardial effusion!), Sodium nitroprusside (IV arterial+venous — cyanide/thiocyanate toxicity!), Fenoldopam (D₁)',
            keyDistinction: 'Hydralazine & minoxidil trigger reflex tachycardia + salt retention → co-prescribe β-blocker + diuretic.',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Hypertensive Emergency Targets (BP >180/120 + End-Organ Damage)',
            points: [
              'General rule: Lower MAP by NO more than 20–25% in the first hour (avoid cerebral/renal/coronary watershed ischemia!).',
              'Exceptions (immediate rapid reduction!): Aortic dissection (Esmolol FIRST then Nitroprusside/Nicardipine; SBP <120 & HR <60!), Acute pulmonary edema (Nitroglycerin/Clevidipine + Furosemide), Preeclampsia/eclampsia (Labetalol IV, Hydralazine IV, MgSO₄ seizure prophylaxis!).',
            ],
          },
        ],
      },
      {
        id: 'u8-c3',
        chapterNumber: '8.3',
        title: 'Antianginal & Anti-Ischemic Drugs',
        summary:
          'Organic nitrates (preload/venodilation), β-blockers, CCBs, potassium channel openers (nicorandil), ranolazine, and ivabradine.',
        classifications: [
          {
            group: 'Organic Nitrates (↑cGMP → NO Venodilation)',
            drugs: 'Nitroglycerin (SL acute 0.4 mg q5min × 3; IV; patch), Isosorbide dinitrate (ISDN — PO/SL), Isosorbide mononitrate (ISMN — zero first-pass, chronic!)',
            keyDistinction: 'Primarily reduce PRELOAD (O₂ demand) + relieve coronary spasm; headache, reflex tachycardia, orthostasis, methemoglobinemia.',
          },
          {
            group: 'Metabolic / Novel Antianginals',
            drugs: 'Ranolazine (late Na⁺ current blocker — zero HR/BP drop! QT prolongation!), Ivabradine (funny If current SA node blocker — pure HR drop in sinus rhythm!), Nicorandil (K⁺-ATP opener + nitrate), Trimetazidine (fatty-acid oxidation inhibitor)',
            keyDistinction: 'Ranolazine is ideal refractory angina add-on when BP or HR forbids higher β-blocker/CCB doses.',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Angina Type Drug Selection',
            points: [
              'Stable exertional angina: 1st-line β-blocker (or non-DHP CCB) + PRN SL NTG + Aspirin + High-intensity Statin + ACEi.',
              'Vasospastic (Prinzmetal) angina: CCBs (amlodipine/diltiazem) + Nitrates — AVOID non-selective β-blockers (unopposed α₁ spasm!).',
              'ACS (STEMI/NSTEMI): MONA-BASH framework (dual antiplatelet Aspirin + P2Y12, anticoagulation, high-intensity statin, β-blocker once stable, ACEi, early PCI/reperfusion).',
            ],
          },
        ],
      },
      {
        id: 'u8-c4',
        chapterNumber: '8.4',
        title: 'Drugs for Heart Failure (HFrEF, HFpEF & Acute Decompensated HF)',
        summary:
          'Neurohormonal remodeling blockade (GDMT), loop diuretic decongestion, positive inotropes (digoxin, dobutamine, milrinone), and hydralazine-ISDN.',
        classifications: [
          {
            group: 'Mortality-Reducing GDMT (Chronic HFrEF)',
            drugs: '1. ARNI (Sacubitril/Valsartan) or ACEi/ARB; 2. β-blocker (Carvedilol, Metoprolol succinate, Bisoprolol); 3. MRA (Spironolactone/Eplerenone); 4. SGLT2i (Empagliflozin/Dapagliflozin)',
            keyDistinction: 'Add Hydralazine + ISDN in self-identified Black patients (persistent NYHA III–IV); Ivabradine if sinus HR ≥70 despite max BB; Vericiguat (sGC stimulator).',
          },
          {
            group: 'Decongestion & Acute Inotropes',
            drugs: 'Loop diuretics: Furosemide, Torsemide (better oral F!), Bumetanide; IV Inotropes: Dobutamine (β₁), Milrinone (PDE-3i — inodilator; ↓SVR!), Levosimendan (Ca²⁺ sensitizer)',
            keyDistinction: 'Diuretics relieve symptoms/congestion rapidly but do NOT independently reduce mortality.',
          },
          {
            group: 'Cardiac Glycoside',
            drugs: 'Digoxin (inhibits Na⁺/K⁺-ATPase → ↑intracellular Ca²⁺ → ↑contractility + vagal ↓AV conduction!)',
            keyDistinction: 'Target HF trough 0.5–0.9 ng/mL (narrow TI!). Reduces hospitalizations in HFrEF & slows ventricular rate in AF; does NOT improve mortality.',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Drugs to AVOID in HFrEF',
            points: [
              'Non-DHP CCBs (verapamil, diltiazem — negative inotropy!), NSAIDs/COX-2i (fluid retention/AKI!), TZDs (pioglitazone — edema!), Class IC antiarrhythmics (flecainide!), most TCAs, and saxagliptin/alogliptin.',
            ],
          },
        ],
      },
      {
        id: 'u8-c5',
        chapterNumber: '8.5',
        title: 'Antiarrhythmic Drugs (Vaughan-Williams Classes I–IV & Others)',
        summary:
          'Complete electrophysiological action-potential phase effects (Phase 0–4), QT/Torsades risk, clinical indications, and signature toxicities.',
        classifications: [
          {
            group: 'Class IA (Na⁺ Block + ↑APD / ↑QT)',
            drugs: 'Quinidine (cinchonism!), Procainamide (drug-induced lupus!), Disopyramide (strong ACh)',
            keyDistinction: 'Moderate Na⁺ block; risk Torsades de Pointes!',
          },
          {
            group: 'Class IB (Na⁺ Block + ↓APD)',
            drugs: 'Lidocaine (IV — post-MI ventricular arrhythmias!), Mexiletine (PO)',
            keyDistinction: 'Preferentially targets ischemic depolarized ventricular tissue; minimal ECG change.',
          },
          {
            group: 'Class IC (Strong Na⁺ Block — 0 APD Δ)',
            drugs: 'Flecainide, Propafenone ("pill-in-pocket" AF!)',
            keyDistinction: 'CONTRAINDICATED in structural heart disease / post-MI (CAST trial: ↑fatal arrhythmias!).',
          },
          {
            group: 'Class II (β-Blockers) & Class IV (Non-DHP CCBs)',
            drugs: 'II: Metoprolol, Esmolol, Propranolol, Atenolol; IV: Verapamil, Diltiazem',
            keyDistinction: 'Slow SA/AV node Phase 4 (↑PR interval!) — rate control in AF/flutter & SVT.',
          },
          {
            group: 'Class III (K⁺ Block — ↑APD / ↑QT)',
            drugs: 'Amiodarone (safest in HF/structural disease!), Dronedarone (contraindicated in decomp. HF!), Sotalol (also β-block!), Dofetilide, Ibutilide',
            keyDistinction: 'Amiodarone rarely causes Torsades despite ↑QT; massive multi-organ toxicity monitoring!',
          },
          {
            group: 'Miscellaneous',
            drugs: 'Adenosine (6 mg → 12 mg rapid IV flush — drug of choice for acute PSVT! t½ <10 s; blocked by theophylline/caffeine!), Digoxin, Magnesium Sulfate (Torsades de Pointes rescue!), Atropine (symptomatic bradycardia)',
            keyDistinction: 'Warn patient before adenosine: brief 5-second chest tightness/flushing/"impending doom".',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Torsades de Pointes (Polymorphic VT) Emergency',
            points: [
              'Stop all QT-prolonging drugs (haloperidol, macrolides, FQs, ondansetron, methadone, Class IA/III).',
              'Give IV MAGNESIUM SULFATE (2 g over 10–15 min) FIRST-LINE even if serum Mg²⁺ is normal + replete K⁺ >4.5 mEq/L!',
            ],
          },
        ],
      },
      {
        id: 'u8-c6',
        chapterNumber: '8.6',
        title: 'Hypolipidemic Drugs & Peripheral Vascular Agents',
        summary:
          'High/moderate intensity statins, ezetimibe, PCSK9i, bempedoic acid, fibrates, niacin, omega-3s, and PAD/intermittent claudication drugs.',
        classifications: [
          {
            group: 'Statins (HMG-CoA Reductase Inhibitors)',
            drugs: 'High-intensity (≥50% LDL drop): Atorvastatin 40–80 mg, Rosuvastatin 20–40 mg; Moderate: Simvastatin 20–40 mg, Pravastatin, Pitavastatin',
            keyDistinction: 'Take short-acting statins (simvastatin, lovastatin) at BEDTIME; atorva/rosuva anytime! Monitor myalgia/CK (rhabdomyolysis with fibrates/cyclosporine/clarithromycin!), slight ↑DM risk, LFTs.',
          },
          {
            group: 'Non-Statin LDL Reducers',
            drugs: 'Ezetimibe (NPC1L1 gut cholesterol block — −18–25% LDL), PCSK9 mAbs: Evolocumab, Alirocumab (−60% LDL!), Inclisiran (siRNA q6m!), Bempedoic acid (ACL inhibitor — no muscle ADR! ↑uric acid!), Bile acid sequestrants (Cholestyramine, Colesevelam — safe in pregnancy!)',
            keyDistinction: 'Add ezetimibe → PCSK9i if LDL target not reached on max tolerated statin.',
          },
          {
            group: 'Triglyceride-Lowering Drugs',
            drugs: 'Fibrates (Fenofibrate > Gemfibrozil — PPAR-α! Avoid gemfibrozil + statin!), Icosapent ethyl (purified EPA — CV benefit!), Niacin (flushing via PGD₂ — aspirin pre-treat!)',
            keyDistinction: 'TG ≥500 mg/dL → treat aggressively to prevent acute pancreatitis!',
          },
          {
            group: 'Peripheral Vascular Drugs',
            drugs: 'Cilostazol (PDE-3i — intermittent claudication; CONTRAINDICATED in HF!), Pentoxifylline',
            keyDistinction: 'Combine with supervised walking + statin + antiplatelet + smoking cessation.',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Quick Lipid Pearls',
            points: [
              'Bile acid resins bind fat-soluble vitamins (ADEK) & drugs (digoxin, warfarin, levothyroxine) — separate by 1–4 hours; can raise serum triglycerides!',
              'Statins are teratogenic/contraindicated in pregnancy and active liver failure; mild transient ALT rise <3× ULN without symptoms does NOT require stopping.',
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // UNIT 09 — DRUGS ACTING ON KIDNEY
  // =========================================================================
  {
    id: 'unit-09-renal',
    unitNumber: 'Unit 09',
    title: 'Drugs Acting on Kidney',
    shortTitle: 'Renal & Diuretics',
    subtitle: 'All 5 Diuretic Classes, ADH/Vasopressin, Vaptans & Renoprotective Agents',
    overview:
      'Complete nephron-segment pharmacology covering every diuretic class (CAI, osmotic, loop, thiazide, K⁺-sparing), electrolyte/acid-base signatures, antidiuretics (desmopressin, vasopressin), vaptans for hyponatremia/SIADH, and SGLT2i/finerenone renoprotection.',
    linkedModuleId: 'cardiovascular-pharmacology',
    linkedCategory: 'Cardiovascular Pharmacology',
    visualKey: 'renal-disorders',
    unitExamPearls: [
      'Loop diuretics (furosemide, torsemide, bumetanide) are "LOOPS LOSE Ca²⁺" + cause ototoxicity (especially with aminoglycosides!); Ethacrynic acid is the ONLY non-sulfonamide loop (safe in severe sulfa allergy, highest ototoxicity!).',
      'Thiazides retain Ca²⁺ (useful for recurrent Ca²⁺ kidney stones + osteoporosis!) and cause "HyperGLUC" (HyperGlycemia, Lipids, Uric acid/gout, Calcium!).',
      'Loop & Thiazide diuretics cause hypokalemic METABOLIC ALKALOSIS; CAI (acetazolamide) & K⁺-sparing diuretics cause non-anion-gap METABOLIC ACIDOSIS.',
      'Spironolactone causes gynecomastia/hyperkalemia; Eplerenone is selective (no antiandrogen effects); Amiloride treats Lithium-induced nephrogenic DI!',
      'Mannitol (osmotic) reduces ICP/IOP but is CONTRAINDICATED in pulmonary edema/anuria/CHF (acute intravascular volume expansion!).',
    ],
    chapters: [
      {
        id: 'u9-c1',
        chapterNumber: '9.1',
        title: 'Diuretics: Nephron Site-by-Site Pharmacology & Acid-Base Effects',
        summary:
          'Complete classification of Carbonic Anhydrase Inhibitors, Osmotic Diuretics, Loop Diuretics, Thiazides, and Potassium-Sparing Diuretics.',
        classifications: [
          {
            group: '1. Carbonic Anhydrase Inhibitors (PCT)',
            drugs: 'Acetazolamide, Dorzolamide/Brinzolamide (glaucoma drops)',
            keyDistinction: 'Uses: Glaucoma, acute mountain sickness (altitude), idiopathic intracranial hypertension, metabolic alkalosis! Causes ↓K⁺, hyperchloremic metabolic acidosis, sulfa allergy, kidney stones.',
          },
          {
            group: '2. Osmotic Diuretics (PCT / Descending Loop)',
            drugs: 'Mannitol (IV), Urea, Glycerin',
            keyDistinction: 'Uses: Cerebral edema (↑ICP), acute angle-closure glaucoma, shock prevention; monitor serum osmolality & pulmonary edema!',
          },
          {
            group: '3. Loop Diuretics (TAL — NKCC2)',
            drugs: 'Furosemide (oral F ~50%), Torsemide (F ~80–90%!), Bumetanide (40× potent!), Ethacrynic acid (non-sulfa)',
            keyDistinction: 'Highest ceiling efficacy (20–25% Na⁺ load!). Works down to low GFR (<30). Ototoxicity, ↓K⁺, ↓Mg²⁺, ↓Ca²⁺, ↑uric acid.',
          },
          {
            group: '4. Thiazides & Thiazide-Like (Early DCT — NCC)',
            drugs: 'Hydrochlorothiazide (HCTZ), Chlorthalidone (longer t½, stronger outcomes!), Indapamide, Metolazone (synergistic w/ loop in diuretic resistance!)',
            keyDistinction: 'Lose potency at eGFR <30 (except metolazone/chlorthalidone!). ↓K⁺, ↓Na⁺, ↑Ca²⁺, ↑uric acid, ↑glucose/lipids.',
          },
          {
            group: '5. K⁺-Sparing (Collecting Duct)',
            drugs: 'ENaC blockers: Amiloride, Triamterene; Aldosterone blockers (MRA): Spironolactone, Eplerenone, Finerenone',
            keyDistinction: 'Weak diuretics (2–3% Na⁺) — prevent ↓K⁺, treat ascites (cirrhosis!), hyperaldosteronism, HFrEF. Risk ↑K⁺ & acidosis!',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Loop Diuretic Conversion & Diuretic Resistance',
            points: [
              'Rough equivalent dose: 40 mg PO Furosemide = 20 mg IV Furosemide = 20 mg PO Torsemide = 1 mg PO/IV Bumetanide.',
              'Sequential nephron blockade: In refractory edema on high-dose IV loop, add oral Metolazone (2.5–5 mg 30 min prior to loop) — monitor K⁺/SCr aggressively!',
            ],
          },
        ],
      },
      {
        id: 'u9-c2',
        chapterNumber: '9.2',
        title: 'Antidiuretics, Vasopressin Analogs, Vaptans & Renoprotection',
        summary:
          'V₁/V₂ signaling, Central vs Nephrogenic Diabetes Insipidus, SIADH rescue (vaptans, hypertonic saline), and modern CKD progression slowing.',
        classifications: [
          {
            group: 'ADH / Vasopressin Analogs',
            drugs: 'Vasopressin (V₁+V₂ — refractory septic shock, varices), Terlipressin (hepatorenal syndrome!), Desmopressin/DDAVP (selective V₂ — central DI, nocturnal enuresis, mild hemophilia A / vWD!)',
            keyDistinction: 'DDAVP releases vWF & Factor VIII from endothelium; watch hyponatremia/water intoxication!',
          },
          {
            group: 'Vasopressin Antagonists (Vaptans)',
            drugs: 'Tolvaptan (oral V₂ — SIADH, ADPKD!), Conivaptan (IV V₁a/V₂), Demeclocycline (blocks V₂ second messenger)',
            keyDistinction: 'Avoid overly rapid Na⁺ correction (>8–10 mEq/L per 24 h!) → Osmotic Demyelination Syndrome (ODS)!',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Central vs Nephrogenic DI & CKD Protection',
            points: [
              'Central DI: DDAVP (intranasal/PO). Nephrogenic DI (e.g., lithium!): Amiloride + Thiazide (paradoxical reduction in polyuria!) + low-salt/NSAID adjunct.',
              'Slowing CKD progression (with albuminuria): ACEi or ARB (max tolerated) + SGLT2 inhibitor (dapagliflozin/empagliflozin down to eGFR 20!) + Finerenone (non-steroidal MRA in T2DM CKD!).',
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // UNIT 10 — DRUGS AFFECTING BLOOD AND BLOOD FORMATION
  // =========================================================================
  {
    id: 'unit-10-blood',
    unitNumber: 'Unit 10',
    title: 'Drugs Affecting Blood & Blood Formation',
    shortTitle: 'Blood & Coagulation',
    subtitle: 'Hematinics, Anticoagulants (Heparin/Warfarin/DOACs), Reversals, Fibrinolytics & Antiplatelets',
    overview:
      'Complete hematologic pharmacology covering iron/B₁₂/folate/EPO, parenteral & oral anticoagulants with monitoring/reversals, HIT management, fibrinolytics & antifibrinolytics, and all antiplatelet classes.',
    linkedModuleId: 'cardiovascular-pharmacology',
    linkedCategory: 'Cardiovascular Pharmacology',
    visualKey: 'cardiovascular-pharmacology',
    unitExamPearls: [
      'Unfractionated Heparin (UFH) binds AT-III → inhibits Xa + IIa (monitor aPTT; 100% reversed by PROTAMINE SULFATE: 1 mg per 100 U!); LMWH inhibits Xa >> IIa (safe in pregnancy, ~60% protamine reversal!).',
      'Warfarin blocks VKORC1 (factors II, VII, IX, X + Proteins C & S!) — initial transient hypercoagulability (bridge with heparin 5 days until INR 2–3 for 24 h!); reverse major bleed with 4-factor PCC + IV Vitamin K!',
      'DOAC Reversals: Dabigatran (direct IIa!) → IDARUCIZUMAB; Factor Xa inhibitors (Apixaban, Rivaroxaban, Edoxaban) → ANDEXANET ALFA (or 4-F PCC)!',
      'HIT (Heparin-Induced Thrombocytopenia, 5–10 days post-heparin, 4Ts score, platelet drop >50% + thrombosis!): STOP all heparin (including flushes!) & switch to direct thrombin inhibitor (ARGATROBAN/BIVALIRUDIN) or Fondaparinux — do NOT give warfarin until platelets >150k!',
      'Folate masks hematologic anemia of Vitamin B₁₂ deficiency while allowing irreversible neurological degeneration (subacute combined degeneration!) — ALWAYS check B₁₂ before folate!',
    ],
    chapters: [
      {
        id: 'u10-c1',
        chapterNumber: '10.1',
        title: 'Hematinics & Hematopoietic Growth Factors',
        summary:
          'Oral & IV iron formulations, toxicity/deferoxamine, Vitamin B₁₂ vs Folic Acid, ESAs (epoetin/darbepoetin), and G-CSF/TPO agonists.',
        classifications: [
          {
            group: 'Iron Preparations',
            drugs: 'Oral: Ferrous sulfate (65 mg elemental/325 mg), Ferrous gluconate, Ferrous fumarate; IV: Iron sucrose, Ferric carboxymaltose, Ferumoxytol, Low-MW iron dextran',
            keyDistinction: 'Give oral iron every other day w/ Vit C for better absorption & fewer GI side effects; separate from antacids/PPIs/tetracyclines/LT4! Antidote for acute iron poisoning: IV DEFEROXAMINE!',
          },
          {
            group: 'Megaloblastic Anemia & Growth Factors',
            drugs: 'Vitamin B₁₂ (Cyanocobalamin/Hydroxocobalamin — methylmalonic acid ↑!), Folic acid (homocysteine ↑, normal MMA!), ESAs (Epoetin alfa, Darbepoetin — target Hb 10–11.5 g/dL in CKD; avoid >12 due to MI/stroke/thrombosis!), G-CSF (Filgrastim, Pegfilgrastim — neutropenia), Eltrombopag/Romiplostim (TPO — ITP)',
            keyDistinction: 'Ensure adequate iron stores BEFORE starting ESAs!',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Anemia Response Pearls',
            points: [
              'Earliest sign of response to iron/B₁₂/folate therapy: Reticulocytosis in 5–7 days; Hb rises ~1 g/dL every 1–2 weeks; continue oral iron 3–6 months AFTER Hb normalizes to refill ferritin!',
            ],
          },
        ],
      },
      {
        id: 'u10-c2',
        chapterNumber: '10.2',
        title: 'Anticoagulants, Reversal Agents & Coagulants',
        summary:
          'Parenteral (UFH, LMWH, fondaparinux, DTIs), warfarin (PK, DDIs, INR reversal table), DOACs, and bleeding management.',
        classifications: [
          {
            group: 'Parenteral Anticoagulants',
            drugs: 'UFH (aPTT/anti-Xa; safe in severe renal failure!), LMWH (Enoxaparin, Dalteparin — anti-Xa, renal cut at CrCl <30!), Fondaparinux (pure Xa!), Argatroban (liver cleared — HIT!), Bivalirudin (PCI)',
            keyDistinction: 'Both UFH & LMWH are safe in pregnancy (do NOT cross placenta — unlike warfarin & DOACs!).',
          },
          {
            group: 'Vitamin K Antagonist (Warfarin)',
            drugs: 'Warfarin (S-enantiomer 3–5× potent, CYP2C9!; R-enantiomer CYP1A2/3A4)',
            keyDistinction: 'Target INR: 2.0–3.0 (VTE, AF); 2.5–3.5 (mechanical mitral valve!). Do NOT use DOACs in mechanical valves or triple-positive APS!',
          },
          {
            group: 'DOACs (Direct Oral Anticoagulants)',
            drugs: 'IIa blocker: Dabigatran (80% renal, dyspepsia, idarucizumab!); Xa blockers: Apixaban (lowest renal clearance 27%, lowest GI bleed!), Rivaroxaban (15–20 mg MUST take w/ food!), Edoxaban',
            keyDistinction: 'No routine INR monitoring; check baseline/serial CrCl, CBC, LFTs; avoid strong dual P-gp/CYP3A4 inhibitors.',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Warfarin Reversal Ladder (High-Yield)',
            points: [
              'INR 3–4.5 (no bleed): Lower/skip 1 dose, recheck INR.',
              'INR 4.5–10 (no bleed): Hold warfarin ± low-dose PO Vit K (1–2.5 mg).',
              'INR >10 (no bleed): Hold warfarin + PO Vit K 2.5–5 mg.',
              'Life-threatening bleed (ANY elevated INR!): 4-factor PCC (immediate!) + IV Vitamin K 10 mg slow (sustained reversal over 12–24 h!).',
            ],
          },
        ],
      },
      {
        id: 'u10-c3',
        chapterNumber: '10.3',
        title: 'Antiplatelet Drugs, Fibrinolytics & Antifibrinolytics',
        summary:
          'COX-1, P2Y₁₂, GPIIb/IIIa, PDE inhibitors, tissue plasminogen activators, and tranexamic acid/aminocaproic acid.',
        classifications: [
          {
            group: 'Antiplatelet Drugs',
            drugs: 'COX-1: Aspirin (irreversible 7–10 days!); P2Y₁₂ blockers: Clopidogrel (CYP2C19 prodrug — avoid omeprazole, use pantoprazole!), Prasugrel (CONTRAINDICATED in prior stroke/TIA!), Ticagrelor (reversible — dyspnea ADR, keep aspirin ≤100 mg!), Cangrelor (IV); GPIIb/IIIa: Abciximab, Eptifibatide, Tirofiban; PDE: Dipyridamole, Cilostazol',
            keyDistinction: 'Clopidogrel/Prasugrel/Ticagrelor duration in DES PCI = typically 6–12 mo DAPT (shorter if high bleeding risk).',
          },
          {
            group: 'Fibrinolytics (Clot Busters)',
            drugs: 'Alteplase (tPA), Tenecteplase (TNK — single IV bolus!), Reteplase, Streptokinase (antigenic — fever/allergy; never reuse within 6–12 mo!)',
            keyDistinction: 'Acute ischemic stroke tPA window: ≤4.5 h (BP <185/110 pre-tPA!); STEMI PCI preferred unless door-to-balloon >120 min.',
          },
          {
            group: 'Antifibrinolytics',
            drugs: 'Tranexamic acid (TXA — trauma CRASH-2, PPH, heavy menses!), Aminocaproic acid (EACA)',
            keyDistinction: 'Lysine analogs blocking plasminogen activation — reduce bleeding mortality without raising VTE when given early (<3 h!).',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Absolute Contraindications to Fibrinolytics',
            points: [
              'Any prior intracranial hemorrhage, known cerebral vascular lesion/malignancy, ischemic stroke within 3 mo, suspected aortic dissection, active internal bleeding, recent head trauma (<3 mo).',
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // UNIT 11 — GASTROINTESTINAL DRUGS
  // =========================================================================
  {
    id: 'unit-11-gi',
    unitNumber: 'Unit 11',
    title: 'Gastrointestinal Drugs',
    shortTitle: 'Gastrointestinal',
    subtitle: 'PUD/GERD/PPIs, H. pylori, Antiemetics, Prokinetics, Laxatives, Antidiarrheals & IBD',
    overview:
      'Complete GI pharmacology covering acid suppression (PPIs, H₂RAs, antacids, sucralfate, bismuth), H. pylori eradication regimens, CINV/PONV antiemetics & prokinetics, laxatives, antidiarrheals, biliary/pancreatic agents, and ulcerative colitis / Crohn disease therapies.',
    linkedModuleId: 'general-pharmacology',
    linkedCategory: 'General Pharmacology',
    visualKey: 'gastrointestinal-disorders',
    unitExamPearls: [
      'PPIs covalently & irreversibly inhibit active H⁺/K⁺-ATPase — MUST take 30–60 min BEFORE breakfast! Chronic use risks C. difficile, low Mg²⁺/B₁₂/Ca²⁺ (fractures), pneumonia, AIN, and hypovitaminosis.',
      'Use Pantoprazole (weakest CYP2C19 inhibitor!) instead of Omeprazole/Esomeprazole in patients taking Clopidogrel!',
      'Metoclopramide (D₂ antagonist + 5-HT₄ agonist) crosses BBB → EPS/tardive dyskinesia (max 12 wk boxed warning!); Domperidone does NOT cross BBB (risk QT prolongation!).',
      'Refractory CINV triad (high emetogenic chemo like cisplatin): 5-HT₃ antagonist (Ondansetron/Palonosetron) + NK₁ antagonist (Aprepitant/Fosaprepitant) + Dexamethasone (± Olanzapine!).',
      'Avoid loperamide/antimotility agents in bloody/febrile invasive diarrhea (C. diff, Shigella, EHEC — risks toxic megacolon & HUS!).',
    ],
    chapters: [
      {
        id: 'u11-c1',
        chapterNumber: '11.1',
        title: 'Peptic Ulcer Disease, GERD, Acid Suppressants & H. pylori',
        summary:
          'PPIs, H₂-blockers, P-CABs (vonoprazan), antacids, mucosal protectants, and modern quadruple H. pylori eradication regimens.',
        classifications: [
          {
            group: 'Proton Pump Inhibitors (PPIs)',
            drugs: 'Omeprazole, Esomeprazole, Pantoprazole, Lansoprazole, Rabeprazole, Dexlansoprazole; P-CAB: Vonoprazan (potassium-competitive!)',
            keyDistinction: 'Most potent acid suppressors; Vonoprazan works fast independent of meal timing!',
          },
          {
            group: 'H₂-Receptor Antagonists (H₂RAs)',
            drugs: 'Famotidine (preferred!), Cimetidine (strong CYP inhibitor + gynecomastia — avoid!), Nizatidine',
            keyDistinction: 'Block nocturnal acid; tachyphylaxis develops in days; useful step-down or stress ulcer option.',
          },
          {
            group: 'Antacids & Mucosal Protectants',
            drugs: 'Al(OH)₃ (constipation + ↓PO₄³⁻), Mg(OH)₂ (diarrhea!), CaCO₃ (acid rebound, milk-alkali!), Sucralfate (polymerizes at pH <4 — coats ulcer; separate 2 h from meds!), Bismuth subsalicylate (dark stool/tongue, Reye risk!), Misoprostol (NSAID ulcer prevention!)',
            keyDistinction: 'Never pair sucralfate simultaneously with PPIs/antacids (needs acid to activate!).',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'H. pylori First-Line Quadruple Therapy (14 Days)',
            points: [
              'Bismuth Quadruple (preferred where clarithromycin resistance ≥15%!): PPI BID + Bismuth subsalicylate QID + Metronidazole TID–QID + Tetracycline QID × 14 days.',
              'Concomitant Non-Bismuth: PPI + Amoxicillin + Clarithromycin + Metronidazole × 14 days (if penicillin allergy → Bismuth quadruple!).',
              'Confirm eradication ≥4 wk post-therapy (hold PPI ≥2 wk before urea breath/stool antigen test!).',
            ],
          },
        ],
      },
      {
        id: 'u11-c2',
        chapterNumber: '11.2',
        title: 'Antiemetics, Prokinetics & Biliary / Pancreatic Drugs',
        summary:
          'Chemoreceptor trigger zone (CTZ) receptor mapping, antiemetic choice by cause (CINV, PONV, pregnancy, motion), and prokinetic/gallstone agents.',
        classifications: [
          {
            group: 'Antiemetics by Receptor',
            drugs: '5-HT₃: Ondansetron (QT!), Granisetron, Palonosetron; NK₁: Aprepitant, Netupitant; D₂: Metoclopramide, Prochlorperazine, Haloperidol; H₁/M₁: Meclizine, Dimenhydrinate, Scopolamine (motion!); Corticosteroids: Dexamethasone; Olanzapine',
            keyDistinction: 'Pregnancy NVP: Pyridoxine (Vit B₆) + Doxylamine (1st-line!); Motion sickness: Scopolamine patch / Meclizine!',
          },
          {
            group: 'Prokinetics & Hepato-Pancreatic',
            drugs: 'Prokinetics: Metoclopramide, Domperidone, Erythromycin (motilin agonist!), Prucalopride (5-HT₄); Gallstones/PBC: Ursodeoxycholic acid (UDCA); Hepatic encephalopathy: Lactulose (traps NH₃ → NH₄⁺!) + Rifaximin; Pancreatic enzymes: Pancrelipase',
            keyDistinction: 'Lactulose titrate to 2–3 soft stools/day in hepatic encephalopathy!',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Antiemetic Pearls',
            points: [
              'Ondansetron & Domperidone prolong QT interval — check ECG/K⁺/Mg²⁺ in high-risk patients.',
              'Aprepitant is a moderate CYP3A4 inhibitor (reduce dexamethasone dose by 50% when co-administered!).',
            ],
          },
        ],
      },
      {
        id: 'u11-c3',
        chapterNumber: '11.3',
        title: 'Laxatives, Antidiarrheals & Inflammatory Bowel Disease (IBD)',
        summary:
          'Osmotic/bulk/stimulant/stool-softener laxatives, opioid-induced constipation, oral rehydration therapy, and ulcerative colitis / Crohn biologics.',
        classifications: [
          {
            group: 'Laxatives',
            drugs: 'Bulk: Psyllium, Methylcellulose; Osmotic: Polyethylene glycol (PEG 3350 — 1st-line!), Lactulose, Mg(OH)₂; Stimulant: Senna, Bisacodyl (prevents OIC!); Softener: Docusate; Secretagogues: Lubiprostone, Linaclotide; PAMORA (OIC): Methylnaltrexone, Naloxegol',
            keyDistinction: 'Always add stimulant (senna/bisacodyl) ± PEG whenever prescribing opioids; docusate alone is ineffective!',
          },
          {
            group: 'Antidiarrheals',
            drugs: 'ORS (WHO low-osmolarity 1st-line!), Zinc (pediatric 10–14 days!), Loperamide (peripheral μ — no CNS euphoria; high dose = fatal QT/arrhythmia!), Diphenoxylate/Atropine, Bismuth subsalicylate, Racecadotril, Octreotide (secretory/carcinoid)',
            keyDistinction: 'Never give antimotility agents in bloody stool, high fever, or suspected C. difficile!',
          },
          {
            group: 'IBD (Ulcerative Colitis & Crohn)',
            drugs: '5-ASAs: Mesalamine (topical/oral — UC mainstay!), Sulfasalazine (sulfa allergy + ↓folate!); Steroids: Budesonide (first-pass!), Prednisone; Immunomodulators: Azathioprine/6-MP (check TPMT!), Methotrexate; Biologics: Infliximab, Adalimumab, Vedolizumab (gut-selective α₄β₇!), Ustekinumab (IL-12/23); JAKi: Tofacitinib/Upadacitinib',
            keyDistinction: 'Screen latent TB & Hepatitis B prior to all anti-TNF/biologics/JAK inhibitors!',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'IBS Subtype Snapshot',
            points: [
              'IBS-C: Soluble fiber + PEG → Linaclotide / Lubiprostone. IBS-D: Loperamide / Rifaximin / Eluxadoline (avoid in no gallbladder/alcohol!).',
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // UNIT 12 — ANTIMICROBIAL DRUGS
  // =========================================================================
  {
    id: 'unit-12-antimicrobials',
    unitNumber: 'Unit 12',
    title: 'Antimicrobial Drugs',
    shortTitle: 'Antimicrobials',
    subtitle: 'PK/PD, Beta-Lactams, Aminoglycosides, Macrolides, TB, Antifungals, HIV/Antivirals & Antiparasitics',
    overview:
      'Complete infectious-disease pharmacology spanning PK/PD killing (time vs concentration), resistance mechanisms, all antibacterial classes (penicillins, 1st–5th cephalosporins, carbapenems, glycopeptides, oxazolidinones, FQs, tetracyclines, macrolides, aminoglycosides), TB/leprosy, antifungals, antivirals/ART, and antimalarials/anthelmintics.',
    linkedModuleId: 'antimicrobial-pharmacology',
    linkedCategory: 'Antimicrobial Pharmacology',
    visualKey: 'antimicrobial-pharmacology',
    unitExamPearls: [
      'Time-dependent (fT>MIC): β-lactams, vancomycin (AUC/MIC 400–600), macrolides; Concentration-dependent (Cmax/MIC): Aminoglycosides, Fluoroquinolones, Daptomycin, Metronidazole!',
      'MRSA active drugs: Vancomycin, Linezolid, Daptomycin (INACTIVATED by pulmonary surfactant — NEVER use for pneumonia!), Ceftaroline (5th-gen!), TMP-SMX, Doxycycline, Clindamycin (D-test!).',
      'Pseudomonas coverage: Piperacillin-tazobactam, Cefepime, Ceftazidime, Meropenem/Imipenem (NOT Ertapenem!), Aztreonam (safe in severe penicillin allergy!), Ciprofloxacin/Levofloxacin, Aminoglycosides, Polymyxins.',
      'Rifampin (R) causes orange-red body fluids & MASSIVE CYP450 induction; Isoniazid (H) causes neuropathy (give PYRIDOXINE B₆!) + hepatitis; Pyrazinamide (Z) hyperuricemia/hepatitis; Ethambutol (E) optic neuritis (red-green blindness!).',
      'Daptomycin monitors CK weekly (rhabdomyolysis!); Linezolid causes thrombocytopenia (>2 wk), optic neuropathy, and SEROTONIN SYNDROME with SSRIs!',
      'Amphotericin B ("ampho-terrible"): nephrotoxicity (hydrate 0.9% NS pre-dose!), hypokalemia, hypomagnesemia, infusion rigors — liposomal formulation slashes nephrotoxicity!',
    ],
    chapters: [
      {
        id: 'u12-c1',
        chapterNumber: '12.1',
        title: 'General Antimicrobial Principles, PK/PD & Resistance',
        summary:
          'Bactericidal vs bacteriostatic, MIC/MBC, post-antibiotic effect (PAE), resistance mechanisms, stewardship, and empiric vs definitive selection.',
        classifications: [
          {
            group: 'Bactericidal Classes',
            drugs: 'β-lactams, Vancomycin, Aminoglycosides, Fluoroquinolones, Metronidazole, Rifampin, Daptomycin, TMP-SMX (combined!)',
            keyDistinction: 'Essential in endocarditis, meningitis, neutropenic fever, and osteomyelitis!',
          },
          {
            group: 'Bacteriostatic Classes',
            drugs: 'Macrolides, Tetracyclines, Clindamycin, Linezolid, Chloramphenicol, Sulfonamides alone',
            keyDistinction: 'Rely on intact host immunity; remember "Stop" (protein synthesis inhibitors except aminoglycosides!).',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Major Resistance Mechanisms',
            points: [
              'Enzymatic destruction (β-lactamases, ESBLs, AmpC, carbapenemases/KPC/NDM, aminoglycoside-modifying enzymes).',
              'Altered target (MRSA mecA → PBP2a; VRE vanA → D-Ala-D-Lac; FQ gyrA mutation; macrolide erm methylation).',
              'Decreased permeability (porin loss in Pseudomonas) & Active efflux pumps (tetracycline, FQ, macrolide).',
            ],
          },
        ],
      },
      {
        id: 'u12-c2',
        chapterNumber: '12.2',
        title: 'Sulfonamides, Trimethoprim & Fluoroquinolones',
        summary:
          'Sequential folate blockade (TMP-SMX), DNA gyrase/topoisomerase IV inhibitors (generations 1–4), and boxed warnings.',
        classifications: [
          {
            group: 'Sulfonamides + Trimethoprim (Sequential Folate)',
            drugs: 'TMP-SMX (Cotrimoxazole 1:5 ratio), Sulfadiazine (toxoplasmosis), Silver sulfadiazine (burns), Mafenide',
            keyDistinction: 'MRSA skin, uncomplicated UTI, PJP prophylaxis/treatment (CD4 <200!), Nocardia! ADRs: SJS/TEN, hyperkalemia, ↑SCr artifact, G6PD hemolysis, kernicterus (avoid late pregnancy/neonates!).',
          },
          {
            group: 'Fluoroquinolones (DNA Gyrase / Topo IV)',
            drugs: 'Ciprofloxacin (best GNB + Pseudomonas, poor Strep pneumo!), Levofloxacin (respiratory + Pseudomonas!), Moxifloxacin (respiratory + anaerobes, NO UTI — liver cleared!)',
            keyDistinction: 'FDA Boxed Warnings: Tendinitis/Achilles rupture (worse w/ steroids/elderly!), peripheral neuropathy, CNS delirium, aortic aneurysm, QT prolongation, dysglycemia, myasthenia exacerbation!',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Key Chelation & Safety Rule',
            points: [
              'Separate FQs from Ca²⁺/Mg²⁺/Al³⁺/Fe²⁺/Zn²⁺/sucralfate by ≥2 h before or 4–6 h after (avoids 70% drop in absorption!). Avoid in children/pregnancy unless no alternative (cartilage risk).',
            ],
          },
        ],
      },
      {
        id: 'u12-c3',
        chapterNumber: '12.3',
        title: 'Beta-Lactams: Penicillins, Cephalosporins, Carbapenems & Monobactams',
        summary:
          'Complete generation-by-generation spectrum matrix (1st–5th cephalosporins!), β-lactamase inhibitor pairings, allergy cross-reactivity, and CNS entry.',
        classifications: [
          {
            group: 'Penicillins',
            drugs: 'Natural: Penicillin G (syphilis — benzathine!), Pen VK; Antistaphylococcal (MSSA): Nafcillin, Oxacillin, Dicloxacillin; Aminopenicillins: Ampicillin, Amoxicillin (+ clavulanate); Antipseudomonal: Piperacillin-tazobactam',
            keyDistinction: 'Ampicillin/amoxicillin + EBV mono → non-allergic maculopapular rash! Pip-tazo + vancomycin → ↑AKI risk!',
          },
          {
            group: 'Cephalosporins (1st → 5th Gen)',
            drugs: '1st: Cefazolin (surgical prophylaxis!), Cephalexin (GPC); 2nd: Cefuroxime, Cefoxitin (anaerobes!); 3rd: Ceftriaxone (meningitis/gonorrhea — NO neonate Ca²⁺!), Ceftazidime (Pseudomonas!); 4th: Cefepime (Pseudomonas + GPC, neurotoxicity/encephalopathy in CKD!); 5th: Ceftaroline (MRSA!)',
            keyDistinction: 'NO cephalosporin covers Enterococcus or Listeria ("LAME" gap: Listeria, Atypicals, MRSA [except 5th!], Enterococcus)!',
          },
          {
            group: 'Carbapenems & Monobactams',
            drugs: 'Meropenem (preferred CNS — lowest seizure risk!), Imipenem-cilastatin (seizures; cilastatin blocks renal DHP-1!), Ertapenem (NO Pseudomonas/Acinetobacter!), Aztreonam (monobactam — aerobic GNB only, ZERO IgE penicillin cross-reactivity!)',
            keyDistinction: 'Carbapenems slash valproate levels by >60% (breakthrough seizures!) — avoid pairing!',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Ceftriaxone Classic Exam Traps',
            points: [
              'Dual hepatic/renal elimination (no renal dose adjustment needed!).',
              'Contraindicated in neonates ≤28 days receiving IV calcium-containing solutions (fatal lung/kidney precipitate!) or hyperbilirubinemia.',
              'Cefotetan/Cefoperazone carry MTT side chain → disulfiram reaction with alcohol + hypoprothrombinemia (bleeding).',
            ],
          },
        ],
      },
      {
        id: 'u12-c4',
        chapterNumber: '12.4',
        title: 'Aminoglycosides, Tetracyclines & Chloramphenicol',
        summary:
          '30S/50S ribosomal inhibitors, once-daily extended-interval AG dosing, atypical coverage, chelation/teeth staining, and Gray baby syndrome.',
        classifications: [
          {
            group: 'Aminoglycosides (30S — Bactericidal!)',
            drugs: 'Gentamicin, Tobramycin (Pseudomonas), Amikacin (resistant strains!), Streptomycin (TB/plague), Neomycin (topical/gut — NEVER parenteral!)',
            keyDistinction: 'Require O₂-dependent active transport → ZERO anaerobic activity! Monitor Nephrotoxicity (ATN, reversible!), Ototoxicity (vestibular/cochlear, IRREVERSIBLE!), Neuromuscular block (avoid MG!).',
          },
          {
            group: 'Tetracyclines (30S — Bacteriostatic)',
            drugs: 'Doxycycline (hepatic/fecal — safe in CKD! Atypicals, Lyme, Rickettsia, Chlamydia, MRSA, malaria!), Minocycline (vestibular!), Tigecycline (broad — FDA ↑mortality warning, NO Pseudomonas/Proteus!)',
            keyDistinction: 'ADRs: Permanent tooth staining (<8 yr/pregnancy), photosensitivity, pill esophagitis (stay upright 30 min!), benign intracranial hypertension (pseudotumor cerebri).',
          },
          {
            group: 'Chloramphenicol (50S)',
            drugs: 'Chloramphenicol (legacy meningitis/typhoid)',
            keyDistinction: 'Dose-dependent bone marrow suppression vs rare idiosyncratic fatal APLASTIC ANEMIA + Gray baby syndrome (immature UGT in neonates!).',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Why Extended-Interval (Once-Daily) AG Works',
            points: [
              'Leverages high Cmax/MIC + prolonged post-antibiotic effect (PAE) while letting renal cortex clear drug between peaks → EQUAL efficacy with LESS nephrotoxicity (avoid in pregnancy, burns, endocarditis synergy, CrCl <20).',
            ],
          },
        ],
      },
      {
        id: 'u12-c5',
        chapterNumber: '12.5',
        title: 'Macrolides, Lincosamides, Glycopeptides, Daptomycin & Oxazolidinones',
        summary:
          'Gram-positive powerhouse & atypical coverage, Red-Man infusion reaction, vancomycin AUC/MIC, C. diff risks, and linezolid/daptomycin monitoring.',
        classifications: [
          {
            group: 'Macrolides & Ketolides (50S)',
            drugs: 'Azithromycin (no CYP block! longest t½ — CAP, MAC, Chlamydia), Clarithromycin (CYP3A4 inhibitor — H. pylori!), Erythromycin (motilin prokinetic, strong CYP3A4!)',
            keyDistinction: 'QT prolongation, cholestatic hepatitis, ototoxicity (high dose), GI cramps.',
          },
          {
            group: 'Lincosamides (50S)',
            drugs: 'Clindamycin (Gram+ + ABOVE-DIAPHRAGM anaerobes — aspiration, TSS toxin suppression!)',
            keyDistinction: 'Highest C. difficile colitis risk! Always check D-test before using for erythromycin-resistant MRSA.',
          },
          {
            group: 'Glycopeptides, Lipopeptides & Oxazolidinones',
            drugs: 'Vancomycin (cell wall D-Ala-D-Ala; oral for C. diff!), Teicoplanin, Daptomycin (membrane depolarization — NO pneumonia!), Linezolid & Tedizolid (50S — VRE/MRSA, excellent oral F 100%!)',
            keyDistinction: 'Vancomycin infusion reaction (histamine mast-cell flush — slow infusion ≥2 h + diphenhydramine!); monitor AUC/MIC 400–600!',
          },
          {
            group: 'Anaerobic / Urinary / Last-Resort',
            drugs: 'Metronidazole (anaerobes + Giardia/Trichomonas/E. histolytica — disulfiram + metallic taste!), Nitrofurantoin (uncomplicated cystitis ONLY — avoid CrCl <30 & pulmonary fibrosis!), Fosfomycin (3 g single dose UTI), Colistin/Polymyxin B (nephro/neurotoxic MDR)',
            keyDistinction: 'Metronidazole covers BELOW-diaphragm anaerobes (Bacteroides fragilis)!',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'C. difficile First-Line Treatment (Updated Guidelines)',
            points: [
              'Initial/recurrent C. diff: Fidaxomicin 200 mg PO BID × 10 d (preferred!) OR Oral Vancomycin 125 mg PO QID × 10 d (metronidazole IV added only in fulminant shock/ileus!).',
            ],
          },
        ],
      },
      {
        id: 'u12-c6',
        chapterNumber: '12.6',
        title: 'Antitubercular & Antileprotic Drugs',
        summary:
          'First-line RIPE regimen, MOA/ADRs/monitoring of each agent, latent TB (LTBI), MDR-TB newer drugs (bedaquiline, delamanid), and MDT for leprosy.',
        classifications: [
          {
            group: 'First-Line Active TB (RIPE)',
            drugs: 'Rifampin (R — RNA pol), Isoniazid (H — mycolic acid via katG), Pyrazinamide (Z — acidic phagolysosome), Ethambutol (E — arabinosyl transferase!)',
            keyDistinction: 'Standard 6 mo drug-susceptible TB: 2 mo RIPE intensive phase + 4 mo RH continuation phase (DOTS!).',
          },
          {
            group: 'Second-Line / MDR-TB Drugs',
            drugs: 'Bedaquiline (ATP synthase — QT!), Pretomanid, Delamanid, Linezolid, Moxifloxacin/Levofloxacin, Clofazimine (skin brown-black!), Cycloserine (psychosis/seizures!), Amikacin',
            keyDistinction: 'BPaL / BPaLM (6 mo all-oral) revolutionized MDR/XDR-TB survival!',
          },
          {
            group: 'Antileprotic Drugs (WHO MDT)',
            drugs: 'Dapsone (folate — G6PD hemolysis, methemoglobinemia!), Rifampin (monthly!), Clofazimine (anti-inflammatory for ENL!)',
            keyDistinction: 'Paucibacillary (6 mo: Rifampin + Dapsone); Multibacillary (12 mo: add Clofazimine!). ENL reaction → Thalidomide / Prednisolone!',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Hepatotoxicity Monitoring & Drug Interactions',
            points: [
              'R, H, and Z are ALL hepatotoxic (Ethambutol is renal cleared — NO hepatotoxicity!). Stop hepatotoxic meds if ALT ≥5× ULN (asymptomatic) or ≥3× ULN WITH symptoms (jaundice/nausea/fatigue).',
              'HIV co-infection: Substitute Rifabutin for Rifampin to avoid devastating protease inhibitor/INSTI CYP induction!',
            ],
          },
        ],
      },
      {
        id: 'u12-c7',
        chapterNumber: '12.7',
        title: 'Antifungal Drugs',
        summary:
          'Polyenes, azoles (triazoles vs imidazoles), echinocandins, flucytosine, allylamines, and griseofulvin matched by fungus target.',
        classifications: [
          {
            group: 'Polyenes (Bind Ergosterol → Pores)',
            drugs: 'Amphotericin B (deoxycholate vs liposomal — Cryptococcus/Mucor/invasive Candida/Aspergillus!), Nystatin (swish & swallow oral thrush!)',
            keyDistinction: 'Pre-hydrate 0.9% NS + monitor K⁺, Mg²⁺, SCr, rigors/fever!',
          },
          {
            group: 'Azoles (Inhibit 14α-Demethylase)',
            drugs: 'Fluconazole (CSF entry! Candida, Crypto — NO Aspergillus/Mucor!), Itraconazole (acid needed — dimorphic/onychomycosis; neg inotrope HF warning!), Voriconazole (1st-line INVASIVE ASPERGILLUS! visual photopsia/hallucinations, LFTs!), Posaconazole/Isavuconazole (Mucorales!)',
            keyDistinction: 'Strong CYP inhibitors (voriconazole CYP2C19/3A4!); check trough levels & QT!',
          },
          {
            group: 'Echinocandins (β-1,3-Glucan Synthase)',
            drugs: 'Caspofungin, Micafungin, Anidulafungin (IV ONLY — 1st-line CANDIDEMIA!)',
            keyDistinction: 'Safe, minimal DDIs, fungicidal vs Candida — NO CSF entry & NO Cryptococcus activity!',
          },
          {
            group: 'Other Antifungals',
            drugs: 'Flucytosine (5-FC — combo w/ AmB for Crypto meningitis; bone marrow!), Terbinafine (squalene epoxidase — 1st-line dermatophyte onychomycosis!), Griseofulvin (microtubules — fat meal!)',
            keyDistinction: 'Remember echinocandins are "-fungin"; azoles inhibit ergosterol synthesis; polyenes bind ergosterol directly!',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Gold-Standard Invasive Mycosis Pairing',
            points: [
              'Candidemia (ICU/non-neutropenic): Echinocandin (step down to fluconazole if susceptible). Invasive Aspergillosis: Voriconazole (or Isavuconazole). Mucormycosis: Liposomal Amphotericin B + surgical debridement! Cryptococcal meningitis: Liposomal AmB + Flucytosine → Fluconazole consolidation.',
            ],
          },
        ],
      },
      {
        id: 'u12-c8',
        chapterNumber: '12.8',
        title: 'Antiviral & Antiretroviral (HIV / Hepatitis / Herpes / Flu) Drugs',
        summary:
          'Herpesviruses, influenza/COVID-19, Hepatitis B & C DAAs, and full HIV ART class guide (NRTIs, NNRTIs, INSTIs, PIs).',
        classifications: [
          {
            group: 'Anti-Herpes & CMV',
            drugs: 'Acyclovir / Valacyclovir (HSV/VZV — crystalline nephropathy! hydrate IV!), Ganciclovir / Valganciclovir (CMV — neutropenia!), Foscarnet (resistant CMV/HSV — ↓Ca²⁺/↓Mg²⁺/nephrotoxic!), Cidofovir, Letermovir (CMV prophylaxis)',
            keyDistinction: 'Acyclovir needs viral thymidine kinase for activation → selective toxicity!',
          },
          {
            group: 'Influenza & COVID-19',
            drugs: 'Oseltamivir (PO), Zanamivir (inhaled — avoid asthma!), Baloxavir (endonuclease single dose!); Nirmatrelvir/Ritonavir (Paxlovid — MASSIVE CYP3A4 DDIs!), Remdesivir (IV)',
            keyDistinction: 'Start influenza neuraminidase inhibitors within 48 h of symptom onset for best benefit!',
          },
          {
            group: 'Hepatitis B & C (DAAs)',
            drugs: 'HBV: Tenofovir (TDF/TAF), Entecavir (1st-line high resistance barrier!); HCV: Sofosbuvir (NS5B), Ledipasvir/Velpatasvir (NS5A), Glecaprevir/Pibrentasvir (NS3/4A)',
            keyDistinction: 'DAAs achieve >95% HCV cure (SVR12)! Screen HBV before HCV therapy (reactivation risk!).',
          },
          {
            group: 'HIV Antiretroviral Therapy (ART)',
            drugs: 'NRTIs: Tenofovir (TDF renal/bone vs TAF safer!), Emtricitabine, Lamivudine, Abacavir (HLA-B*5701!), Zidovudine (anemia!); INSTIs (1st-line anchor!): Bictegravir, Dolutegravir, Raltegravir; NNRTIs: Efavirenz (vivid dreams!), Rilpivirine; PIs: Darunavir/r, Atazanavir/r (lipodystrophy, hyperglycemia, ↑CYP3A4 block!)',
            keyDistinction: 'Standard regimen: 2 NRTIs + 1 INSTI (e.g., BIC/TAF/FTC or DTG + TAF/FTC)! Separate INSTIs from Ca²⁺/Mg²⁺/Fe²⁺/Al³⁺!',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'HIV Opportunistic Infection Prophylaxis Cutoffs',
            points: [
              'CD4 <200: TMP-SMX (PJP). CD4 <100 (+IgG+): TMP-SMX (Toxoplasma). CD4 <50: Azithromycin weekly (MAC — only if not on ART!).',
            ],
          },
        ],
      },
      {
        id: 'u12-c9',
        chapterNumber: '12.9',
        title: 'Antimalarial, Antiprotozoal & Anthelmintic Drugs',
        summary:
          'Chloroquine-sensitive vs resistant malaria, ACTs, severe IV artesunate, radical cure (primaquine/tafenoquine), amoebiasis, and helminthic infections.',
        classifications: [
          {
            group: 'Antimalarials',
            drugs: 'Chloroquine (CQ-sensitive; retinal toxicity!), ACTs (Artemether-lumefantrine — 1st-line uncomplicated falciparum! fat meal!), IV Artesunate (1st-line SEVERE malaria!), Primaquine / Tafenoquine (hypnozoite radical cure P. vivax/ovale — CHECK G6PD FIRST!), Atovaquone-proguanil / Doxycycline / Mefloquine (prophylaxis!)',
            keyDistinction: 'Mefloquine causes neuropsychiatric vivid dreams/psychosis — avoid in seizure/depression history!',
          },
          {
            group: 'Antiamoebic & Other Protozoa',
            drugs: 'Tissue: Metronidazole/Tinidazole; Luminal cysticide (always follow!): Paromomycin, Iodoquinol, Diloxanide; Leishmaniasis: Liposomal AmB, Miltefosine (oral!), Sodium stibogluconate; Toxoplasma: Pyrimethamine + Sulfadiazine + Leucovorin!',
            keyDistinction: 'Always give luminal agent after metronidazole to clear asymptomatic E. histolytica cysts!',
          },
          {
            group: 'Anthelmintics',
            drugs: 'Albendazole / Mebendazole (microtubules — nematodes, neurocysticercosis + steroids!), Pyrantel pamoate (pregnancy pinworm!), Ivermectin (Onchocerca/Strongyloides — GABA/GluCl!), Praziquantel (1st-line flukes/tapeworms/Schistosoma — Ca²⁺ influx!), Diethylcarbamazine (filariasis!)',
            keyDistinction: 'Albendazole absorption jumps 5× with a fatty meal — ideal for tissue cysts; empty stomach for luminal worms!',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Malaria Prophylaxis Quick Match',
            points: [
              'CQ-resistant regions: Atovaquone-proguanil (daily, start 1–2 d before, stop 7 d post), Doxycycline (daily, stop 4 wk post), or Mefloquine (weekly, stop 4 wk post). Pregnancy: Chloroquine or Mefloquine (avoid doxycycline/primaquine!).',
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // UNIT 13 — ANTINEOPLASTICS, IMMUNOMODULATORS, TOXICOLOGY & MISC
  // =========================================================================
  {
    id: 'unit-13-oncology-tox',
    unitNumber: 'Unit 13',
    title: 'Antineoplastic, Immunomodulators, Toxicology & Misc',
    shortTitle: 'Oncology & Toxicology',
    subtitle: 'Cytotoxics, TKIs/mAbs/Immunotherapy, Immunosuppressants, Chelators, Antidotes & Vitamins',
    overview:
      'Complete oncology, transplant immunology, clinical toxicology, heavy-metal chelators, essential vitamin deficiencies, and vaccine principles — closing the full 13-unit medical pharmacology syllabus.',
    linkedModuleId: 'oncology-pharmacology',
    linkedCategory: 'Oncology Pharmacology',
    visualKey: 'oncology-pharmacology',
    unitExamPearls: [
      'Signature Cytotoxic Toxicities & Rescues: Cyclophosphamide/Ifosfamide (hemorrhagic cystitis → MESNA!), Doxorubicin (cardiomyopathy >450–550 mg/m² → DEXRAZOXANE!), Methotrexate (mucositis/myelosuppression → LEUCOVORIN!), Bleomycin/Busulfan (pulmonary fibrosis!), Cisplatin (nephro/ototoxicity → Amifostine/hydration!), Vincristine (neuropathy, NOT marrow!).',
      'Tumor Lysis Syndrome (↑K⁺, ↑PO₄³⁻, ↑uric acid, ↓Ca²⁺): vigorous hydration + ALLOPURINOL (prophylaxis) or RASBURICASE (high risk — check G6PD!).',
      'Immune Checkpoint Inhibitors (PD-1/PD-L1/CTLA-4: pembrolizumab, nivolumab, ipilimumab) trigger autoimmune irAEs (colitis, pneumonitis, thyroiditis, hepatitis, myocarditis) — treat with systemic CORTICOSTEROIDS!',
      'Calcineurin inhibitors (tacrolimus, cyclosporine) are CYP3A4/P-gp substrates causing nephrotoxicity, neurotoxicity, hypertension, and DM — cyclosporine adds gingival hyperplasia/hirsutism!',
      'Heavy Metal Chelators: Lead → Succimer (oral) / CaNa₂-EDTA / Dimercaprol; Iron → Deferoxamine (IV) / Deferasirox (PO); Copper (Wilson) → Penicillamine / Trientine; Arsenic/Mercury → Dimercaprol (BAL) / Succimer!',
    ],
    chapters: [
      {
        id: 'u13-c1',
        chapterNumber: '13.1',
        title: 'Cytotoxic Anticancer Drugs (Cell-Cycle Specific & Non-Specific)',
        summary:
          'Alkylating agents, platinum compounds, antimetabolites, antitumor antibiotics, plant alkaloids, topoisomerase inhibitors, and cytoprotective rescues.',
        classifications: [
          {
            group: 'Alkylating Agents & Platinums (CCNS)',
            drugs: 'Cyclophosphamide, Ifosfamide (acrolein → MESNA!), Chlorambucil, Busulfan (VOD/lung!), Carmustine (CNS!); Platinums: Cisplatin (nephro/oto/emesis!), Carboplatin (AUC myelosupp!), Oxaliplatin (cold neuropathy!)',
            keyDistinction: 'Cross-link DNA (guanine N7); cause secondary AML/MDS years later.',
          },
          {
            group: 'Antimetabolites (S-Phase Specific)',
            drugs: 'Methotrexate (DHFR — LEUCOVORIN rescue!), Pemetrexed (give B₁₂ + folate!), 5-FU / Capecitabine (TS inhibitor — DPD screen! hand-foot syndrome!), Cytarabine, Gemcitabine, 6-MP / 6-TG (check TPMT!)',
            keyDistinction: 'Capecitabine + warfarin causes lethal INR spikes!',
          },
          {
            group: 'Antitumor Antibiotics & Topo Inhibitors',
            drugs: 'Anthracyclines: Doxorubicin, Daunorubicin (cardiotoxic — DEXRAZOXANE!); Bleomycin (G₂ lung fibrosis — NO marrow!); Dactinomycin; Topo I: Irinotecan (cholinergic/late diarrhea!), Topotecan; Topo II: Etoposide (SCLC/testicular!)',
            keyDistinction: 'Check baseline & serial LVEF (ECHO/MUGA) before anthracyclines!',
          },
          {
            group: 'Plant Alkaloids (M-Phase Spindle)',
            drugs: 'Vinca: Vincristine (neuropathy, SIADH; FATAL if intrathecal!), Vinblastine (bone marrow!); Taxanes: Paclitaxel (hypersensitivity!), Docetaxel (fluid retention!)',
            keyDistinction: 'Vinca = "We Bind" (prevent polymerization); Taxanes = "Tax Freeze" (prevent depolymerization!).',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Extravasation & Febrile Neutropenia Emergencies',
            points: [
              'Anthracycline extravasation: cold compress + IV Dexrazoxane; Vinca alkaloid extravasation: warm compress + Hyaluronidase!',
              'Febrile neutropenia (ANC <500 + fever ≥38.3°C): STAT IV antipseudomonal β-lactam (Cefepime, Pip-tazo, or Meropenem) within 1 hour!',
            ],
          },
        ],
      },
      {
        id: 'u13-c2',
        chapterNumber: '13.2',
        title: 'Targeted Therapy (TKIs, mAbs), Immunotherapy & Hormonal Oncology',
        summary:
          'Small-molecule kinase inhibitors, monoclonal antibodies, CAR-T/checkpoint inhibitors, ADCs, and breast/prostate endocrine therapy.',
        classifications: [
          {
            group: 'Tyrosine Kinase Inhibitors (-nib)',
            drugs: 'Imatinib/Dasatinib/Nilotinib (BCR-ABL — CML!), Osimertinib/Erlotinib (EGFR — acneiform rash/diarrhea!), Sunitinib/Sorafenib (VEGFR — HTN/hand-foot!), Crizotinib (ALK), Ibrutinib (BTK — AF/bleed!)',
            keyDistinction: 'Mostly oral, CYP3A4 substrates, monitor QT, LFTs, rash, and diarrhea!',
          },
          {
            group: 'Monoclonal Antibodies & Checkpoints (-mab)',
            drugs: 'Trastuzumab (HER2 — reversible LVEF drop!), Rituximab (CD20 — Hep B reactivation!), Bevacizumab (VEGF — bleed/perforation/HTN!), Cetuximab (EGFR — wild-type KRAS!), PD-1: Pembrolizumab, Nivolumab; PD-L1: Atezolizumab; CTLA-4: Ipilimumab',
            keyDistinction: 'Screen Hepatitis B before Rituximab! Watch irAEs on checkpoint inhibitors (treat with steroids!).',
          },
          {
            group: 'Hormonal & Supportive Oncology',
            drugs: 'Breast: Tamoxifen, Letrozole/Anastrozole, CDK4/6i (Palbociclib); Prostate: Leuprolide, Enzalutamide, Abiraterone (+ prednisone!); Multiple myeloma: Bortezomib (proteasome), Lenalidomide (teratogen/VTE!)',
            keyDistinction: 'Abiraterone inhibits CYP17 → give low-dose prednisone to prevent mineralocorticoid excess (HTN/↓K⁺)!',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Naming Convention Cheat Sheet',
            points: [
              '-ximab = chimeric (mouse/human, e.g., rituximab, infliximab); -zumab = humanized (trastuzumab); -umab = fully human (adalimumab, evolocumab — lowest immunogenicity!).',
            ],
          },
        ],
      },
      {
        id: 'u13-c3',
        chapterNumber: '13.3',
        title: 'Immunosuppressants & Immunostimulants',
        summary:
          'Transplant induction/maintenance agents (CNIs, mTORi, antimetabolites, biologics), TDM, and immunostimulants (interferons, vaccines).',
        classifications: [
          {
            group: 'Calcineurin Inhibitors (Block IL-2!)',
            drugs: 'Tacrolimus (FK506 — 1st-line transplant! ↑DM/neuro/nephro), Cyclosporine (nephro, gingival hyperplasia, hirsutism, HTN!)',
            keyDistinction: 'Narrow TI — monitor whole-blood troughs closely + screen massive CYP3A4/P-gp interactions!',
          },
          {
            group: 'mTOR Inhibitors & Antiproliferatives',
            drugs: 'Sirolimus/Everolimus (delayed wound healing! hyperlipidemia, pneumonitis), Mycophenolate mofetil (IMPDH — GI/leukopenia, teratogen!), Azathioprine (TPMT!), Basiliximab (IL-2R induction!)',
            keyDistinction: 'Never co-administer live attenuated vaccines (MMR, varicella, yellow fever) to immunosuppressed patients!',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Triple-Drug Transplant Maintenance',
            points: [
              'Typical kidney/liver transplant regimen: Tacrolimus + Mycophenolate mofetil + Prednisone (rapidly tapered/withdrawn in low-risk recipients) + PJP/CMV/fungal prophylaxis.',
            ],
          },
        ],
      },
      {
        id: 'u13-c4',
        chapterNumber: '13.4',
        title: 'Heavy Metal Chelators, Poisoning Antidotes & Essential Vitamins',
        summary:
          'Comprehensive rapid-lookup antidote table for common clinical poisonings, heavy metal chelators, and fat/water-soluble vitamin deficiencies.',
        classifications: [
          {
            group: 'Top Clinical Poisoning Antidotes',
            drugs: 'Acetaminophen → NAC; Opioids → Naloxone; BZDs → Flumazenil; Organophosphates → Atropine + 2-PAM; Heparin → Protamine; Warfarin → 4F-PCC + Vit K; Cyanide → Hydroxocobalamin; CO → 100% O₂ (hyperbaric!); Methemoglobinemia → Methylene blue; β-blocker → Glucagon; CCB → Calcium + High-dose insulin!; TCA → NaHCO₃; Methanol/EG → Fomepizole; Digoxin → Digoxin Fab; LAST → 20% Lipid emulsion; Malignant hyperthermia → Dantrolene',
            keyDistinction: 'Activated charcoal works within 1–2 h EXCEPT for "PHILS" (Pesticides/alcohols, Heavy metals/Iron, Lithium, Strong acids/alkalis)!',
          },
          {
            group: 'Heavy Metal Chelators',
            drugs: 'Dimercaprol/BAL (As, Hg, Au, severe Pb — peanut oil!), Succimer/DMSA (oral Pb/As/Hg — safest pediatric!), CaNa₂-EDTA (IV Pb), Deferoxamine/Deferasirox (Fe), D-Penicillamine/Trientine (Cu/Wilson, cystinuria)',
            keyDistinction: 'Always administer BAL in severe lead encephalopathy BEFORE EDTA to avoid pushing lead into CNS!',
          },
          {
            group: 'Fat- & Water-Soluble Vitamins',
            drugs: 'A (night blindness; teratogen excess/isotretinoin!), D (rickets/osteomalacia), E (neuropathy/hemolysis), K (bleeding!), B₁ Thiamine (beriberi, Wernicke!), B₃ Niacin (pellagra — 4 Ds!), B₆ Pyridoxine (INH neuropathy!), B₉ Folate (NTD!), B₁₂ (pernicious/neuro!), C (scurvy!)',
            keyDistinction: 'Fat-soluble (A, D, E, K) accumulate → hypervitaminosis toxicity; water-soluble (B, C) excrete renally!',
          },
        ],
        lineByLineNotes: [
          {
            heading: 'Carbon Monoxide & Cyanide Pearls',
            points: [
              'Carbon monoxide: Standard pulse oximeter reads FALSELY NORMAL (cannot distinguish COHb from oxyHb!) — check co-oximetry ABG!',
              'Cyanide (house fire/nitroprusside): Lactic acidosis + cherry-red skin/normal SpO₂ + bitter almond odor → IV Hydroxocobalamin (Cyanokit) is safest first-line!',
            ],
          },
        ],
      },
    ],
  },
];
