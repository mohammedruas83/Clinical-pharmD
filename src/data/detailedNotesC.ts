import { DetailedChapterData } from './detailedNotesA';

export const DETAILED_NOTES_C: Record<string, DetailedChapterData> = {
  'myocardial-infarction': {
    pathoFlowTitle: 'Atherosclerotic Plaque Rupture to Myocardial Necrosis & Remodeling',
    pathoStages: [
      { stage: 'Plaque', title: 'Vulnerable Thin-Cap Fibroatheroma', detail: 'Chronic endothelial injury, LDL oxidation, foam cell accumulation, and lipid-core expansion thin the fibrous cap of a coronary plaque.' },
      { stage: 'Rupture', title: 'Acute Plaque Rupture & Thrombus Formation', detail: 'Mechanical shear and inflammation rupture the cap, exposing tissue factor and collagen to platelets and coagulation factors.', drugTarget: 'Aspirin + P2Y12 inhibitor (ticagrelor/prasugrel/clopidogrel) + Heparin' },
      { stage: 'Occlusion', title: 'Total (STEMI) vs Subtotal (NSTEMI) Occlusion', detail: 'Complete transmural occlusion arrests oxygen delivery immediately, producing ST elevation and ischemic myocyte depolarization.', drugTarget: 'Primary PCI (≤90 min) or Fibrinolysis (tenecteplase if >120 min)' },
      { stage: 'Necrosis', title: 'ATP Depletion, Necrosis & Troponin Release', detail: 'Within 20–40 min of total occlusion, irreversible coagulative necrosis spreads from subendocardium outward, releasing hs-troponin.' },
      { stage: 'Remodeling', title: 'Inflammatory Scar & Ventricular Remodeling', detail: 'Neurohormonal activation (RAAS + SNS) thins the infarcted wall and dilates the LV, raising risk of HFrEF and ventricular arrhythmias.', drugTarget: 'ACEi/ARB, Beta-blocker, High-intensity statin, MRA (if EF ≤40%)' }
    ],
    detailedPathoNarrative: 'Myocardial oxygen supply depends on coronary perfusion pressure and diastolic filling time; demand depends on heart rate, contractility, and wall stress. Acute total thrombotic occlusion causes transmural ischemia (STEMI), where "time is muscle"—salvaging viable border-zone myocardium requires rapid reperfusion (PCI within 90 min first medical contact-to-device or fibrinolysis within 30 min if PCI unavailable). Post-MI secondary prevention combines antiplatelet protection with anti-remodeling agents (ACEi/ARB, beta-blocker, high-intensity statin) to prevent recurrent infarction and sudden cardiac death.',
    etiologyBullets: [
      'Type 1 MI: Atherosclerotic plaque rupture, erosion, or fissuring with intraluminal thrombus (most common).',
      'Type 2 MI: Oxygen supply-demand mismatch without plaque rupture (tachyarrhythmia, severe anemia, sepsis, hypertensive crisis, coronary spasm).',
      'Major Risk Factors: Dyslipidemia (elevated LDL-C), smoking, hypertension, diabetes mellitus, age, family history of premature CAD, CKD.'
    ],
    signsSymptoms: {
      classic: ['Crushing substernal chest pressure/heaviness radiating to left arm, jaw, neck, or back (>20 min, unrelieved by rest/NTG)', 'Diaphoresis (cold sweats), nausea, vomiting, lightheadedness', 'Dyspnea and impending sense of doom'],
      severeOrRedFlags: ['Atypical presentations in women, elderly, and diabetic patients (isolated dyspnea, epigastric discomfort, fatigue, syncope)', 'Hypotension, pulmonary edema, mottled skin (cardiogenic shock — Killip class IV)', 'New holosystolic murmur (papillary muscle rupture or VSD) or ventricular tachycardia/fibrillation']
    },
    dosingTable: [
      { drug: 'Aspirin', drugClass: 'COX-1 Antiplatelet', initialDose: '162–325 mg chewed', targetMaxDose: '81 mg daily lifelong', routeFreq: 'PO STAT then daily', keyNote: 'NEVER use >81 mg/day maintenance w/ ticagrelor!' },
      { drug: 'Ticagrelor', drugClass: 'Reversible P2Y12 Inhibitor', initialDose: '180 mg load', targetMaxDose: '90 mg BID × 12 mo', routeFreq: 'PO BID', keyNote: 'Preferred over clopidogrel; dyspnea SE' },
      { drug: 'Atorvastatin', drugClass: 'High-Intensity Statin', initialDose: '80 mg', targetMaxDose: '40–80 mg daily', routeFreq: 'PO once daily', keyNote: 'Start within 24 h regardless of baseline LDL' },
      { drug: 'Metoprolol Succinate / Tartrate', drugClass: 'Beta-1 Blocker', initialDose: '25–50 mg PO q6–12h', targetMaxDose: 'Titrate to HR 55–60 bpm', routeFreq: 'PO within 24 h', keyNote: 'AVOID IV BB in acute shock, HF, or severe bradycardia' },
      { drug: 'Lisinopril', drugClass: 'ACE Inhibitor', initialDose: '2.5–5 mg', targetMaxDose: '20–40 mg daily', routeFreq: 'PO within 24 h', keyNote: 'Especially vital for anterior MI, EF ≤40%, or DM' }
    ],
    diagnosticThresholds: [
      '4th Universal Definition: Acute rise/fall of cardiac troponin (hs-cTn) with ≥1 value >99th percentile URL PLUS ischemic symptoms, ECG changes, imaging, or angiographic thrombus.',
      'STEMI: New ST elevation ≥1 mm in ≥2 contiguous leads (V2–V3: ≥2 mm men ≥40y, ≥2.5 mm men <40y, ≥1.5 mm women) or new LBBB with clinical suspicion.',
      'Target LDL-C post-MI: ≥50% reduction and <55 mg/dL (very high ASCVD risk).'
    ],
    pharmacistSafetyAlerts: [
      'CONTRAINDICATED: Nitrates within 24 h of sildenafil/vardenafil or 48 h of tadalafil (fatal hypotension!).',
      'Prasugrel is CONTRAINDICATED in prior stroke/TIA; reduce dose if weight <60 kg.',
      'ALWAYS check for right ventricular infarction (inferior STEMI: II, III, aVF) — avoid preload-lowering nitrates/diuretics!'
    ]
  },

  arrhythmias: {
    pathoFlowTitle: 'Cardiac Electrophysiologic Mechanisms of Arrhythmogenesis',
    pathoStages: [
      { stage: 'Trigger', title: 'Structural Scarring, Ischemia or Electrolyte Shift', detail: 'Hypertension, HF, MI scar, thyrotoxicosis, alcohol ("holiday heart"), hypokalemia, or hypomagnesemia alter resting membrane potential and action potential duration.' },
      { stage: 'Mechanism', title: 'Enhanced Automaticity, Reentry or Triggered Activity', detail: 'Early afterdepolarizations (EADs) trigger Torsades de Pointes; micro/macro-reentrant circuits around pulmonary veins or AV node sustain AF/SVT.' },
      { stage: 'Conduction', title: 'Abnormal Phase 0 / Phase 3 / Phase 4 Currents', detail: 'Rapid atrial firing (400–600 bpm in AF) or ventricular depolarization destabilizes organized mechanical contraction.', drugTarget: 'Class I (Na+ blockers), Class III (K+ blockers: amiodarone)' },
      { stage: 'Nodal Brake', title: 'AV Nodal Conduction Controls Ventricular Rate', detail: 'Unchecked atrial impulses bombard the ventricles, shortening diastole and precipitating tachycardia-induced cardiomyopathy.', drugTarget: 'Class II (beta-blockers), Class IV (diltiazem/verapamil), Digoxin' },
      { stage: 'Thrombus', title: 'Left Atrial Appendage Stasis (AF/Flutter)', detail: 'Loss of effective atrial kick causes blood stasis in the left atrial appendage, forming emboli destined for cerebral arteries.', drugTarget: 'DOACs (apixaban, rivaroxaban, edoxaban, dabigatran) or Warfarin' }
    ],
    detailedPathoNarrative: 'Pharmacotherapy of arrhythmias balances two distinct goals: symptom/hemodynamic control (rate vs rhythm control) and thromboembolic prevention (oral anticoagulation in AF based on CHA2DS2-VASc). Vaughan-Williams classification maps directly to the cardiac action potential: Class I slows Phase 0 upstroke (Na+ channels), Class II slows Phase 4 SA/AV nodal slope (beta-1), Class III prolongs Phase 3 repolarization/QT (K+ channels), and Class IV slows Phase 0/4 in nodal tissue (L-type Ca2+ channels).',
    etiologyBullets: [
      'Cardiovascular: Hypertension, HFrEF/HFpEF, coronary artery disease, valvular disease (mitral stenosis), prior MI scar.',
      'Reversible / Metabolic ("PIRATES"): Pulmonary (PE/COPD), Ischemia, Rheumatic/valve, Anemia/alcohol, Thyrotoxicosis, Electrolytes (low K+/Mg2+), Sepsis/sleep apnea.',
      'Drug-Induced QT Prolongation: Amiodarone, sotalol, macrolides, fluoroquinolones, antipsychotics (haloperidol/ziprasidone), ondansetron, methadone.'
    ],
    signsSymptoms: {
      classic: ['Palpitations (racing, pounding, or irregular heartbeat)', 'Dyspnea on exertion, fatigue, reduced exercise tolerance', 'Lightheadedness or brief dizziness'],
      severeOrRedFlags: ['Hemodynamic instability (SBP <90 mmHg, altered mental status, acute pulmonary edema, chest pain) → IMMEDIATE synchronized cardioversion!', 'Syncope with widened QRS or polymorphic VT (Torsades de Pointes → IV Magnesium Sulfate 2 g!)', 'Focal neurological deficit (embolic stroke from AF)']
    },
    dosingTable: [
      { drug: 'Metoprolol Tartrate / Succinate', drugClass: 'Class II (Beta-Blocker)', initialDose: '25–50 mg PO BID (or 5 mg IV)', targetMaxDose: 'Target HR <110 bpm (lenient)', routeFreq: 'PO/IV', keyNote: 'First-line AF rate control (with or without HF)' },
      { drug: 'Diltiazem', drugClass: 'Class IV (Non-DHP CCB)', initialDose: '120–180 mg ER daily (0.25 mg/kg IV)', targetMaxDose: '360 mg PO daily', routeFreq: 'PO/IV', keyNote: 'AVOID in HFrEF (EF ≤40%) — negative inotrope!' },
      { drug: 'Amiodarone', drugClass: 'Class III Antiarrhythmic', initialDose: '150 mg IV / 400–800 mg PO load', targetMaxDose: '200 mg PO daily maint.', routeFreq: 'IV/PO', keyNote: 'Check baseline + periodic TFTs, LFTs, PFTs, ECG, eye!' },
      { drug: 'Apixaban', drugClass: 'DOAC (Factor Xa Inhibitor)', initialDose: '5 mg PO BID', targetMaxDose: '2.5 mg BID if ≥2 ABC criteria', routeFreq: 'PO BID', keyNote: 'ABC: Age ≥80, Body wt ≤60 kg, SCr ≥1.5 mg/dL' },
      { drug: 'Magnesium Sulfate', drugClass: 'Electrolyte Stabilizer', initialDose: '2 g IV over 15 min', targetMaxDose: 'Repeat if recurrent TdP', routeFreq: 'IV STAT', keyNote: 'FIRST-LINE for Torsades de Pointes even w/ normal Mg!' }
    ],
    diagnosticThresholds: [
      'AF ECG: Irregularly irregular R-R intervals with absent distinct P waves.',
      'Anticoagulation Threshold (CHA2DS2-VASc): ≥2 in men or ≥3 in women → strong recommendation for oral anticoagulation (prefer DOAC over warfarin unless mechanical valve or mod-severe mitral stenosis).',
      'QTc Prolongation Alert: >470 ms (men) / >480 ms (women); high TdP risk when QTc >500 ms or increase >60 ms.'
    ],
    pharmacistSafetyAlerts: [
      'NEVER combine amiodarone or dronedarone with strong QT prolongers without monitoring; reduce warfarin AND digoxin doses by 30–50% when starting amiodarone!',
      'Class IC agents (flecainide, propafenone) are CONTRAINDICATED in structural heart disease or CAD (increased mortality — CAST trial).',
      'Verify valvular AF: Mechanical valves and moderate-to-severe mitral stenosis REQUIRE warfarin (INR 2–3 or 2.5–3.5), NEVER DOACs.'
    ]
  },

  dyslipidemia: {
    pathoFlowTitle: 'Hepatic Cholesterol Synthesis, LDL Clearance & Atherogenesis',
    pathoStages: [
      { stage: 'Synthesis', title: 'Hepatic HMG-CoA Reductase Pathway', detail: 'Liver synthesizes endogenous cholesterol via the rate-limiting HMG-CoA reductase enzyme (maximal nocturnal activity).', drugTarget: 'Statins (atorvastatin, rosuvastatin, simvastatin)' },
      { stage: 'Receptor Up', title: 'LDL Receptor Upregulation & PCSK9 Regulation', detail: 'Depleted intracellular cholesterol triggers SREBP-2 upregulation of surface LDL receptors; PCSK9 marks those receptors for lysosomal destruction.', drugTarget: 'PCSK9 inhibitors (evolocumab, alirocumab), Inclisiran' },
      { stage: 'Absorption', title: 'Intestinal NPC1L1 Cholesterol Absorption', detail: 'Dietary and biliary cholesterol enter enterocytes via the Niemann-Pick C1-Like 1 (NPC1L1) transporter.', drugTarget: 'Ezetimibe (adds ~18–25% LDL reduction)' },
      { stage: 'Oxidation', title: 'Subendothelial ApoB/LDL Retention & Oxidation', detail: 'Excess circulating LDL-C penetrates injured arterial intima, undergoes oxidation, and recruits macrophages to form foam cells.' },
      { stage: 'Plaque', title: 'Fibrous Plaque Growth & Acute CV Events', detail: 'Chronic lipid deposition narrows coronary/cerebral/peripheral arteries and destabilizes plaque caps causing MI, stroke, or PAD.', drugTarget: 'Icosapent ethyl (if TG 135–499 on statin w/ high CV risk)' }
    ],
    detailedPathoNarrative: 'Every 39 mg/dL (1 mmol/L) reduction in LDL-C lowers major vascular events by ~22% over 5 years. Therapy intensity is matched to overall 10-year ASCVD risk rather than an isolated lipid number alone. Statins remain the cornerstone because they both lower LDL-C dramatically (up to ≥50% with high-intensity therapy) and exert pleiotropic plaque-stabilizing, anti-inflammatory effects. When maximally tolerated statins fall short of threshold goals, ezetimibe and PCSK9 inhibitors provide additive LDL receptor-mediated clearance.',
    etiologyBullets: [
      'Primary/Genetic: Familial hypercholesterolemia (LDL receptor/ApoB/PCSK9 mutations; LDL often ≥190 mg/dL), polygenic hyperlipidemia.',
      'Secondary Causes (always screen first!): Hypothyroidism, nephrotic syndrome, uncontrolled diabetes, cholestatic liver disease, obesity, excess alcohol.',
      'Drug-Induced Triggers: Thiazides, beta-blockers (mild TG rise), corticosteroids, atypical antipsychotics (olanzapine/clozapine), protease inhibitors, cyclosporine, isotretinoin.'
    ],
    signsSymptoms: {
      classic: ['Usually completely asymptomatic until an ASCVD event occurs', 'Familial hypercholesterolemia: tendon xanthomas (Achilles/extensor tendons), xanthelasma, corneal arcus (<45 yr)'],
      severeOrRedFlags: ['Acute epigastric pain radiating to back with severe hypertriglyceridemia (TG ≥500–1,000 mg/dL) → Acute Pancreatitis!', 'Acute chest pain (ACS) or focal neurologic deficits (stroke)']
    },
    dosingTable: [
      { drug: 'Atorvastatin', drugClass: 'High-Intensity Statin', initialDose: '40 mg daily', targetMaxDose: '80 mg daily', routeFreq: 'PO any time', keyNote: 'CYP3A4; lowers LDL ≥50%; safe in CKD (no adj)' },
      { drug: 'Rosuvastatin', drugClass: 'High-Intensity Statin', initialDose: '20 mg daily', targetMaxDose: '40 mg daily', routeFreq: 'PO any time', keyNote: 'Most potent; max 10 mg if severe CKD/Asian start 5 mg' },
      { drug: 'Ezetimibe', drugClass: 'NPC1L1 Blocker', initialDose: '10 mg daily', targetMaxDose: '10 mg daily', routeFreq: 'PO once daily', keyNote: 'First add-on to maximally tolerated statin' },
      { drug: 'Evolocumab', drugClass: 'PCSK9 mAb', initialDose: '140 mg SC q2wk', targetMaxDose: '420 mg SC monthly', routeFreq: 'SC injection', keyNote: 'Adds ~50–60% extra LDL-C lowering; very high risk' },
      { drug: 'Fenofibrate', drugClass: 'PPAR-alpha Agonist', initialDose: '48–145 mg daily', targetMaxDose: '145–160 mg daily', routeFreq: 'PO once daily', keyNote: 'For TG ≥500 mg/dL (pancreatitis risk); preferred over gemfibrozil w/ statins' }
    ],
    diagnosticThresholds: [
      '4 Statin Benefit Groups: (1) Clinical ASCVD, (2) Severe LDL ≥190 mg/dL, (3) Diabetes age 40–75 w/ LDL ≥70, (4) Primary prevention 10-yr ASCVD risk ≥7.5–20%.',
      'Very High Risk ASCVD LDL-C Goal: <55 mg/dL (ESC/ACC threshold <70 mg/dL for adding non-statin).',
      'Hypertriglyceridemia Pancreatitis Threshold: TG ≥500 mg/dL warrants fibrate/omega-3 + strict low-fat diet.'
    ],
    pharmacistSafetyAlerts: [
      'NEVER combine gemfibrozil with a statin (severe myopathy/rhabdomyolysis risk — inhibits statin glucuronidation).',
      'Simvastatin max dose caps: 10 mg w/ diltiazem/verapamil; 20 mg w/ amlodipine/amiodarone/ranolazine.',
      'Check TSH before diagnosing primary hyperlipidemia; statins are AVOIDED in pregnancy and active decompensated liver disease.'
    ]
  },

  'deep-vein-thrombosis': {
    pathoFlowTitle: 'Virchow Triad & Coagulation Cascade in Venous Thromboembolism',
    pathoStages: [
      { stage: 'Virchow 1', title: 'Venous Stasis & Endothelial Injury', detail: 'Immobility, surgery, long-haul travel, trauma, indwelling catheters, or prior DVT disrupt laminar venous valve flow and expose subendothelium.' },
      { stage: 'Virchow 2', title: 'Hypercoagulability & Fibrin Mesh Growth', detail: 'Factor V Leiden, active malignancy, estrogen therapy, pregnancy, or antiphospholipid syndrome amplify thrombin (IIa) and Factor Xa activity.', drugTarget: 'DOACs (Xa: apixaban/rivaroxaban; IIa: dabigatran), LMWH, UFH' },
      { stage: 'Thrombus', title: 'Proximal Deep Vein Occlusion (Popliteal/Femoral)', detail: 'Fibrin-rich red thrombus obstructs venous return, elevating hydrostatic capillary pressure and causing unilateral painful swelling.' },
      { stage: 'Embolization', title: 'Pulmonary Embolism (PE) Migration', detail: 'Dislodged proximal thrombus travels via IVC → right heart → pulmonary arteries, causing V/Q mismatch, hypoxia, and RV strain.', drugTarget: 'Systemic thrombolysis (alteplase) ONLY for massive PE w/ shock' },
      { stage: 'Chronicity', title: 'Post-Thrombotic Syndrome & Recurrence', detail: 'Valvular scarring causes chronic venous insufficiency; inadequate treatment duration risks recurrent VTE.', drugTarget: 'Extended anticoagulation (unprovoked/cancer VTE) + stop after 3 mo if provoked' }
    ],
    detailedPathoNarrative: 'DVT and PE represent two clinical expressions of one disease: venous thromboembolism (VTE). Immediate therapeutic anticoagulation arrests clot propagation so endogenous fibrinolysis (plasmin) can gradually dissolve the existing thrombus. Direct oral anticoagulants (DOACs) have replaced warfarin for most non-valvular VTE because they provide predictable pharmacokinetics, rapid onset, fewer drug/food interactions, and ~40–50% lower intracranial hemorrhage risk. Remember the parenteral bridge rule: dabigatran and edoxaban REQUIRE 5–10 days of LMWH/UFH first, whereas apixaban and rivaroxaban are single-drug oral regimens from day 1!',
    etiologyBullets: [
      'Major Transient Provoked Factors (treat 3 months): Major surgery/trauma (<3 mo), hospitalization >3 days, immobilization.',
      'Chronic / Persistent Factors: Active malignancy (prefer Xa DOAC or LMWH; avoid warfarin), inherited thrombophilias (Factor V Leiden, prothrombin mutation), antiphospholipid syndrome (use warfarin, NOT DOAC!).',
      'Drug/Hormonal Triggers: Estrogen-containing oral contraceptives, HRT, tamoxifen/raloxifene, thalidomide/lenalidomide.'
    ],
    signsSymptoms: {
      classic: ['Unilateral lower-extremity swelling (calf circumference >3 cm vs opposite leg)', 'Deep dull calf/thigh pain, tenderness, warmth, and erythema', 'PE symptoms: sudden pleuritic chest pain, dyspnea, tachycardia, hemoptysis'],
      severeOrRedFlags: ['Massive PE: hypotension (SBP <90 mmHg ≥15 min), syncope, severe hypoxemia, RV strain → thrombolysis!', 'Phlegmasia cerulea dolens: massive iliofemoral DVT causing dusky/cyanotic swollen leg threatening limb ischemia']
    },
    dosingTable: [
      { drug: 'Apixaban', drugClass: 'Oral Factor Xa Inhibitor', initialDose: '10 mg PO BID × 7 d', targetMaxDose: '5 mg PO BID (then 2.5 mg ext.)', routeFreq: 'PO BID', keyNote: 'NO parenteral lead-in required; lowest GI bleed risk' },
      { drug: 'Rivaroxaban', drugClass: 'Oral Factor Xa Inhibitor', initialDose: '15 mg PO BID × 21 d', targetMaxDose: '20 mg PO daily w/ food', routeFreq: 'PO w/ evening meal', keyNote: 'Take ≥15 mg doses WITH FOOD for bioavailability!' },
      { drug: 'Enoxaparin (LMWH)', drugClass: 'Indirect Xa Inhibitor', initialDose: '1 mg/kg SC q12h', targetMaxDose: '1.5 mg/kg SC q24h', routeFreq: 'SC injection', keyNote: 'If CrCl <30 mL/min: 1 mg/kg SC q24h (prefer UFH)' },
      { drug: 'Warfarin', drugClass: 'Vit K Epoxide Reductase Inh.', initialDose: '5 mg PO daily', targetMaxDose: 'Titrate to INR 2.0–3.0', routeFreq: 'PO once daily', keyNote: 'Bridge w/ LMWH/UFH ≥5 days AND INR ≥2.0 × 24 h!' },
      { drug: 'Dabigatran / Edoxaban', drugClass: 'DOAC (IIa / Xa)', initialDose: 'LMWH/UFH 5–10 d FIRST', targetMaxDose: 'Dab 150 BID / Edox 60 daily', routeFreq: 'PO after bridge', keyNote: 'Edoxaban: AVOID if CrCl >95 mL/min (reduced efficacy!)' }
    ],
    diagnosticThresholds: [
      'Wells Score for DVT: Low (≤0), Moderate (1–2), High (≥3) guides D-dimer vs compression duplex ultrasound.',
      'High-sensitivity D-dimer: Excellent negative predictive value ONLY in low/unlikely pretest probability patients.',
      'Warfarin Target INR for DVT/PE: 2.0–3.0 (time in therapeutic range ≥65%).'
    ],
    pharmacistSafetyAlerts: [
      'Reversal Agents: Protamine (UFH complete; LMWH partial), Vitamin K + 4F-PCC (Warfarin), Idarucizumab (Dabigatran), Andexanet alfa (Apixaban/Rivaroxaban).',
      'Antiphospholipid Syndrome (triple positive) & Mechanical Valves: USE WARFARIN, NEVER DOACs!',
      'Heparin-Induced Thrombocytopenia (HIT): Platelet drop >50% days 5–10 → STOP all heparin/LMWH immediately, start argatroban or bivalirudin!'
    ]
  },

  stroke: {
    pathoFlowTitle: 'Cerebral Ischemia, Penumbra Salvage & Secondary Prevention',
    pathoStages: [
      { stage: 'Occlusion', title: 'Thromboembolic or Atherothrombotic Vessel Block', detail: 'Large-artery carotid plaque, cardioembolic AF thrombus, or small lacunar lipohyalinosis interrupts regional cerebral blood flow (CBF).' },
      { stage: 'Core/Penumbra', title: 'Infarct Core vs Salvageable Ischemic Penumbra', detail: 'Core tissue (<10 mL/100g/min) dies within minutes; surrounding hypoperfused penumbra survives briefly if rapidly reperfused.', drugTarget: 'IV Alteplase or Tenecteplase (≤4.5 h) + Mechanical Thrombectomy (≤24 h)' },
      { stage: 'Excitotoxicity', title: 'ATP Loss, Glutamate Surge & Ca2+ Cytotoxicity', detail: 'Failure of Na+/K+-ATPase triggers neuronal depolarization, calcium influx, free radicals, and cytotoxic cerebral edema.' },
      { stage: 'BP Rule', title: 'Permissive Hypertension Protects Penumbra', detail: 'Aggressive BP lowering during acute ischemia worsens infarct size by crashing collateral perfusion.', drugTarget: 'Allow BP up to <220/120 (no lysis) or <185/110 (pre-lysis!)' },
      { stage: 'Prevention', title: 'Antiplatelet, Anticoagulation & Risk Modification', detail: 'Long-term prevention depends on etiology: antiplatelet (non-cardioembolic) vs oral anticoagulant (AF/cardioembolic).', drugTarget: 'Aspirin / Clopidogrel / Short DAPT (21 d minor stroke) + High-intensity Statin' }
    ],
    detailedPathoNarrative: 'Differentiating acute ischemic stroke (87%) from hemorrhagic stroke (13%) via emergent non-contrast head CT is the single most critical first step — thrombolysis or antiplatelets given to a bleed are fatal. In ischemic stroke, reperfusion windows govern acute therapy: IV thrombolysis (alteplase 0.9 mg/kg, max 90 mg) within 4.5 hours from Last Known Well (LKW) and mechanical thrombectomy for large vessel occlusion up to 24 hours with salvageable penumbra.',
    etiologyBullets: [
      'Cardioembolic (~20–30%): Atrial fibrillation (most common), LV thrombus, endocarditis, mechanical valves.',
      'Large-Artery Atherosclerosis: Carotid artery stenosis, intracranial plaque rupture.',
      'Small-Vessel Lacunar Disease: Chronic uncontrolled hypertension and diabetes mellitus.',
      'Modifiable Risk Factors: Hypertension (#1!), smoking, AF, dyslipidemia, diabetes, sedentary lifestyle, carotid disease.'
    ],
    signsSymptoms: {
      classic: ['"BE-FAST": Balance loss, Eyes/vision changes, Facial droop, Arm/leg unilateral weakness, Speech slurring/aphasia, Time to call EMS!', 'Sudden numbness on one side of body or confusion'],
      severeOrRedFlags: ['Thunderclap worst headache of life, vomiting, rapid obtundation → suspect Hemorrhagic Stroke / Subarachnoid Hemorrhage!', 'Basilar occlusion: vertigo, diplopia, locked-in syndrome, coma']
    },
    dosingTable: [
      { drug: 'Alteplase (tPA)', drugClass: 'Fibrinolytic', initialDose: '0.9 mg/kg (10% bolus)', targetMaxDose: '90 mg MAX total dose', routeFreq: 'IV (90% over 60 min)', keyNote: 'MUST give within 4.5 h of LKW; NO antithrombotics × 24 h!' },
      { drug: 'Tenecteplase (TNK)', drugClass: 'Fibrinolytic', initialDose: '0.25 mg/kg single bolus', targetMaxDose: '25 mg MAX dose', routeFreq: 'IV push over 5 sec', keyNote: 'Increasingly preferred single-bolus alternative' },
      { drug: 'Aspirin + Clopidogrel', drugClass: 'Short-Course DAPT', initialDose: 'ASA 160–325 + Clop 300–600 mg', targetMaxDose: 'ASA 81 + Clop 75 × 21 d', routeFreq: 'PO daily', keyNote: 'Minor stroke/high-risk TIA (NIHSS ≤3); then monotherapy!' },
      { drug: 'Atorvastatin', drugClass: 'High-Intensity Statin', initialDose: '80 mg daily', targetMaxDose: '80 mg daily', routeFreq: 'PO once daily', keyNote: 'Secondary prevention for atherosclerotic ischemic stroke' },
      { drug: 'Labetalol / Nicardipine', drugClass: 'IV Antihypertensive', initialDose: 'Labetalol 10–20 mg IV', targetMaxDose: 'Keep BP <185/110 pre-tPA', routeFreq: 'IV bolus/infusion', keyNote: 'Hold BP lowering if <220/120 & NOT receiving tPA' }
    ],
    diagnosticThresholds: [
      'Non-Contrast Head CT: Mandatory FIRST test before any antiplatelet or thrombolytic to exclude hemorrhage.',
      'Pre-Thrombolysis BP Gate: MUST be <185/110 mmHg before starting IV alteplase, and maintained <180/105 mmHg for ≥24 h after.',
      'Post-Acute Secondary Prevention BP Goal: <130/80 mmHg (usually initiated after 48–72 h stability).'
    ],
    pharmacistSafetyAlerts: [
      'CONTRAINDICATED: Do NOT give aspirin within 24 hours after IV alteplase/tenecteplase (confirm no hemorrhage on repeat 24 h CT first!).',
      'Check blood glucose immediately — hypoglycemia mimics stroke perfectly!',
      'Avoid indefinite DAPT (>21–90 days) after ischemic stroke due to excessive major bleeding without added protection.'
    ]
  },

  'type-1-diabetes': {
    pathoFlowTitle: 'Autoimmune Beta-Cell Destruction & Absolute Insulin Deficiency',
    pathoStages: [
      { stage: 'Susceptibility', title: 'HLA-DR3 / DR4 Genetic Risk + Environmental Trigger', detail: 'Polygenic immune predisposition interacts with possible viral triggers (enterovirus) or early-life immune dysregulation.' },
      { stage: 'Autoimmunity', title: 'T-Cell Mediated Insulitis & Autoantibodies', detail: 'Islet autoantibodies (GAD65, IA-2, ZnT8, IAA) mark progressive CD8+ T-cell destruction of pancreatic beta cells.' },
      { stage: 'Deficiency', title: 'Loss of ≥80–90% Beta-Cell Mass', detail: 'Zero endogenous insulin secretion halts GLUT-4 glucose uptake in muscle/adipose and unchains hepatic gluconeogenesis.', drugTarget: 'Basal-Bolus Exogenous Insulin (MANDATORY lifelong!)' },
      { stage: 'Ketogenesis', title: 'Unopposed Glucagon & Lipolysis', detail: 'Free fatty acids flood hepatic mitochondria → beta-oxidation generates ketone bodies (beta-hydroxybutyrate, acetoacetate).' },
      { stage: 'Complications', title: 'Chronic Hyperglycemia Micro/Macrovascular Injury', detail: 'Retinopathy, nephropathy, neuropathy, and premature ASCVD occur if glycemic targets are unmet.', drugTarget: 'CGM, Automated Insulin Delivery (AID), ACEi/ARB, Statin (if ≥40 y)' }
    ],
    detailedPathoNarrative: 'Unlike Type 2 diabetes (insulin resistance), Type 1 diabetes is an absolute deficiency of endogenous insulin — patients require exogenous physiological replacement mimicking both fasting basal output (~50% of Total Daily Dose, TDD) and prandial meal spikes (~50% TDD divided among meals). Starting TDD is typically 0.5 units/kg/day (lower in honeymoon phase, higher during puberty or illness). Carbohydrate counting pairs an Insulin-to-Carb Ratio (Rule of 500: 500 / TDD) with a Correction Factor / ISF (Rule of 1800: 1800 / TDD for rapid-acting insulin).',
    etiologyBullets: [
      'Type 1A (~90%): Autoimmune beta-cell destruction (associated with celiac disease, Hashimoto thyroiditis, Addison disease, vitiligo).',
      'Type 1B (~10%): Idiopathic insulinopenia without detectable autoantibodies.',
      'LADA (Latent Autoimmune Diabetes in Adults): Slower-onset adult autoimmune form frequently misdiagnosed initially as T2DM.'
    ],
    signsSymptoms: {
      classic: ['Polyuria, polydipsia, polyphagia ("3 Ps")', 'Unintentional weight loss despite increased appetite', 'Fatigue, blurred vision, nocturnal enuresis in children'],
      severeOrRedFlags: ['DKA at presentation (~30%): nausea/vomiting, Kussmaul deep breathing, fruity acetone breath, abdominal pain, altered consciousness', 'Severe hypoglycemia (<54 mg/dL): diaphoresis, tremor, confusion, seizures, coma → Glucagon!']
    },
    dosingTable: [
      { drug: 'Insulin Glargine / Degludec', drugClass: 'Long-Acting Basal Insulin', initialDose: '50% of TDD (0.25 U/kg)', targetMaxDose: 'Titrate to FBG 80–130', routeFreq: 'SC once daily', keyNote: 'Peakless 24–42 h profile; NEVER mix in syringe w/ others!' },
      { drug: 'Insulin Lispro / Aspart', drugClass: 'Rapid-Acting Bolus Insulin', initialDose: '50% TDD ÷ 3 meals', targetMaxDose: 'Carb ratio + correction', routeFreq: 'SC 0–15 min pre-meal', keyNote: 'Rule of 500 (I:C) & Rule of 1800 (ISF correction)' },
      { drug: 'Insulin Regular', drugClass: 'Short-Acting Insulin', initialDose: 'Onset 30 min; peak 2–4 h', targetMaxDose: 'IV drip in DKA only', routeFreq: 'SC 30 min AC or IV', keyNote: 'ONLY insulin safe for continuous IV infusion!' },
      { drug: 'Glucagon (Nasal / Auto-inj)', drugClass: 'Rescue Hypoglycemia', initialDose: '3 mg nasal / 1 mg IM/SC', targetMaxDose: 'Repeat × 1 if needed', routeFreq: 'PRN severe hypo', keyNote: 'Use when unconscious / unable to swallow safely' }
    ],
    diagnosticThresholds: [
      'HbA1c ≥6.5%, FPG ≥126 mg/dL, 2-h OGTT ≥200 mg/dL, or random BG ≥200 mg/dL with classic symptoms.',
      'Glycemic Targets (ADA): HbA1c <7.0%, Preprandial 80–130 mg/dL, Postprandial <180 mg/dL, CGM Time-in-Range (70–180 mg/dL) >70%.',
      'Rule of 15 for conscious hypoglycemia (<70 mg/dL): 15 g fast carbs → recheck in 15 min → repeat if <70 mg/dL.'
    ],
    pharmacistSafetyAlerts: [
      'NEVER hold ALL basal insulin during sick days/NPO — omission triggers DKA within hours! Reduce dose only if indicated & monitor ketones.',
      'Rotate SC injection sites consistently to prevent lipohypertrophy (erratic absorption!).',
      'Non-selective beta-blockers mask adrenergic hypoglycemia symptoms (tremor, palpitations), sparing ONLY sweating.'
    ]
  },

  hypothyroidism: {
    pathoFlowTitle: 'HPT Axis Feedback Disruption in Primary vs Central Hypothyroidism',
    pathoStages: [
      { stage: 'Trigger', title: 'Autoimmune (Hashimoto), Iodine Deficiency or Iatrogenic', detail: 'Anti-TPO/anti-thyroglobulin antibodies, thyroidectomy, radioactive iodine, or drugs (amiodarone, lithium, TKIs) destroy follicular cells.' },
      { stage: 'T4/T3 Drop', title: 'Decline in Free T4 & Active T3 Synthesis', detail: 'Loss of thyroid hormone halts mitochondrial oxidative metabolism, thermogenesis, and beta-adrenergic receptor expression.' },
      { stage: 'Pituitary', title: 'Loss of Negative Feedback → Elevated TSH', detail: 'Anterior pituitary thyrotrophs surge TSH secretion (primary hypothyroidism) in an effort to stimulate remaining gland tissue.', drugTarget: 'Levothyroxine (synthetic T4; titrate to normalize TSH)' },
      { stage: 'Metabolic', title: 'Systemic Hypometabolism & Mucopolysaccharide Deposit', detail: 'Slowed GI motility, bradycardia, dyslipidemia (fewer LDL receptors), and dermal glycosaminoglycan edema develop gradually.' },
      { stage: 'Crisis', title: 'Myxedema Coma (Rare Life-Threatening Decompensation)', detail: 'Triggered by cold, infection, or sedatives: severe hypothermia, bradycardia, hyponatremia, hypoventilation, and coma.', drugTarget: 'IV Levothyroxine + IV Hydrocortisone (cover adrenal insufficiency!)' }
    ],
    detailedPathoNarrative: 'Levothyroxine (L-T4) is the undisputed gold standard because peripheral 5-deiodinase smoothly converts it into active triiodothyronine (T3) matching normal physiology, with a long ~7-day half-life allowing once-daily dosing and stable TSH monitoring every 6–8 weeks. Start low and go slow (12.5–25 mcg/day) in elderly patients or those with coronary artery disease, since abrupt metabolic restoration can precipitate angina or myocardial infarction.',
    etiologyBullets: [
      'Primary (~95%): Hashimoto autoimmune thyroiditis (most common in iodine-sufficient regions), iodine deficiency (worldwide #1), post-thyroidectomy / RAI ablation.',
      'Drug-Induced: Amiodarone, lithium, interferon-alpha, immune checkpoint inhibitors (anti-PD-1), tyrosine kinase inhibitors (sunitinib/sorafenib).',
      'Central (Secondary/Tertiary, <5%): Pituitary adenoma, Sheehan syndrome, cranial radiation (LOW/normal TSH + LOW Free T4!).'
    ],
    signsSymptoms: {
      classic: ['Fatigue, lethargy, cold intolerance, modest weight gain', 'Constipation, dry coarse skin, brittle nails, hair thinning (outer eyebrow loss)', 'Bradycardia, depression, slowed speech/reflexes, menorrhagia, elevated LDL-C'],
      severeOrRedFlags: ['Myxedema Coma: hypothermia (<35.5°C), severe bradycardia, hypotension, hyponatremia, respiratory acidosis, obtundation = EMERGENCY!']
    },
    dosingTable: [
      { drug: 'Levothyroxine (Young Healthy)', drugClass: 'Synthetic T4', initialDose: '1.6 mcg/kg/day (full)', targetMaxDose: 'Titrate q6–8 wk by 12.5–25 mcg', routeFreq: 'PO empty stomach AM', keyNote: '30–60 min before breakfast w/ water ONLY' },
      { drug: 'Levothyroxine (Elderly / CAD)', drugClass: 'Synthetic T4', initialDose: '12.5–25 mcg/day', targetMaxDose: 'Titrate slowly to TSH goal', routeFreq: 'PO once daily', keyNote: 'Prevents angina/arrhythmia precipitation!' },
      { drug: 'Levothyroxine (Pregnancy)', drugClass: 'Synthetic T4', initialDose: 'Increase baseline ~25–30%', targetMaxDose: 'Check TSH q4 wk', routeFreq: 'PO once daily', keyNote: 'Crucial for fetal neurodevelopment (1st trimester)' }
    ],
    diagnosticThresholds: [
      'Primary Hypothyroidism: ELEVATED TSH (>4.5 mIU/L) + LOW Free T4.',
      'Subclinical Hypothyroidism: ELEVATED TSH + NORMAL Free T4 (usually treat if TSH ≥10 mIU/L, symptomatic, pregnant, or goiter/anti-TPO+).',
      'Always wait 6–8 WEEKS after any dose change before rechecking TSH (steady-state equilibration).'
    ],
    pharmacistSafetyAlerts: [
      'SEPARATE levothyroxine by ≥4 HOURS from calcium, iron, antacids, sucralfate, bile acid sequestrants, and high-fiber/soy meals!',
      'Keep the EXACT same brand/manufacturer — subtle bioavailability shifts alter TSH.',
      'In myxedema coma, ALWAYS give IV hydrocortisone BEFORE or WITH IV levothyroxine until adrenal insufficiency is ruled out.'
    ]
  },

  hyperthyroidism: {
    pathoFlowTitle: 'Excess Thyroid Hormone Synthesis & Adrenergic Hyperactivity',
    pathoStages: [
      { stage: 'Trigger', title: 'TSI Autoantibodies (Graves) or Autonomous Nodules', detail: 'Thyroid-stimulating immunoglobulins mimic TSH at follicular receptors, driving unregulated iodide uptake and hormone synthesis.' },
      { stage: 'Synthesis', title: 'Thyroid Peroxidase (TPO) Hyperactivity', detail: 'Accelerated organification and coupling flood circulation with T4 and active T3.', drugTarget: 'Methimazole (1st-line) or PTU (1st trimester pregnancy / storm)' },
      { stage: 'Peripheral', title: 'Increased 5-Deiodinase Conversion (T4 → T3)', detail: 'Excess active T3 amplifies nuclear transcription of Na+/K+-ATPase and beta-1 adrenergic receptors.', drugTarget: 'Propranolol (blocks beta-receptors + T4→T3 conversion!), Corticosteroids' },
      { stage: 'Hypermetabolic', title: 'Tachycardia, Heat Generation & Catabolism', detail: 'Increased oxygen demand, shortened GI transit, bone turnover, atrial fibrillation risk, and Graves orbitopathy develop.' },
      { stage: 'Crisis', title: 'Thyroid Storm (Burch-Wartofsky ≥45)', detail: 'Fever >40°C, HR >140 bpm, AF, agitation/delirium, GI distress, high-output HF.', drugTarget: 'PTU → 1 h later Iodine (SSKI/Lugol) + Propranolol + Hydrocortisone!' }
    ],
    detailedPathoNarrative: 'Pharmacologic control targets three distinct steps: (1) symptom blockade with beta-blockers (propranolol uniquely blocks peripheral T4-to-T3 conversion), (2) stopping NEW hormone synthesis with thioamides (methimazole preferred due to once-daily dosing and lower hepatotoxicity; PTU reserved for 1st trimester pregnancy and thyroid storm), and (3) definitive ablation via radioactive iodine (I-131) or surgery when indicated. In thyroid storm, ALWAYS give the thioamide at least 1 hour BEFORE iodine drops — giving iodine first supplies substrate that fuels fresh hormone synthesis (Jod-Basedow effect)!',
    etiologyBullets: [
      'Graves Disease (~70–80%): Autoimmune TSI antibodies; diffuse smooth goiter, ophthalmopathy, pretibial myxedema.',
      'Toxic Multinodular Goiter / Toxic Adenoma: Autonomous hyperfunctioning nodules (common in elderly).',
      'Thyroiditis (Subacute / Postpartum): Destructive release of preformed hormone (NO thioamide needed — use NSAIDs/beta-blockers!).',
      'Drug-Induced: Amiodarone (Type 1 vs Type 2), excess iodine/contrast, levothyroxine over-replacement.'
    ],
    signsSymptoms: {
      classic: ['Heat intolerance, diaphoresis, weight loss despite hyperphagia', 'Palpitations, sinus tachycardia, fine hand tremor, anxiety/insomnia', 'Frequent bowel movements/diarrhea, warm moist skin, lid lag/exophthalmos (Graves)'],
      severeOrRedFlags: ['Thyroid Storm: high fever, severe tachycardia/AF, delirium/psychosis, vomiting, jaundice, heart failure = FATAL if untreated!', 'Thioamide Agranulocytosis: sudden fever or sore throat → STOP drug & check STAT CBC/ANC!']
    },
    dosingTable: [
      { drug: 'Methimazole (MMI)', drugClass: 'Thioamide (1st-line)', initialDose: '10–30 mg/day PO', targetMaxDose: '5–15 mg/day maint.', routeFreq: 'PO once daily', keyNote: 'Preferred outside 1st trim. pregnancy (teratogenic!)' },
      { drug: 'Propylthiouracil (PTU)', drugClass: 'Thioamide', initialDose: '100 mg TID (storm: 500–1000 load)', targetMaxDose: '100–150 mg/day maint.', routeFreq: 'PO q8h (q4–6h storm)', keyNote: '1st trim. pregnancy & storm; BOXED WARNING: hepatotoxicity!' },
      { drug: 'Propranolol', drugClass: 'Non-Selective Beta-Blocker', initialDose: '20–40 mg PO q6–8h', targetMaxDose: 'Storm: 60–80 mg q4–6h', routeFreq: 'PO/IV', keyNote: 'Blocks BOTH adrenergic symptoms AND T4→T3 conversion' },
      { drug: 'SSKI / Lugol Iodine', drugClass: 'Inorganic Iodide', initialDose: '5 drops SSKI q6h', targetMaxDose: 'Short-term pre-op / storm', routeFreq: 'PO ≥1 h AFTER PTU', keyNote: 'NEVER give BEFORE thioamide (fuels hormone surge!)' }
    ],
    diagnosticThresholds: [
      'Overt Hyperthyroidism: SUPPRESSED TSH (<0.1 mIU/L) + ELEVATED Free T4 and/or Free T3.',
      'Pregnancy Switch Rule: PTU in 1st trimester (less teratogenic) → switch to Methimazole in 2nd–3rd trimesters (avoids PTU liver failure!).',
      'Check TSH/Free T4 every 4–6 weeks during titration.'
    ],
    pharmacistSafetyAlerts: [
      'BOXED WARNING (PTU): Severe/fatal hepatotoxicity — avoid in children and routine non-pregnant adults!',
      'Counsel ALL thioamide patients: STOP immediately & seek urgent CBC if fever, sore throat, or mouth ulcers occur (agranulocytosis).',
      'Radioactive iodine (I-131) is CONTRAINDICATED in pregnancy, breastfeeding, and active moderate-severe Graves ophthalmopathy.'
    ]
  },

  'adrenal-disorders': {
    pathoFlowTitle: 'HPA Axis Dysregulation: Adrenal Insufficiency vs Cushing Syndrome',
    pathoStages: [
      { stage: 'Axis', title: 'Hypothalamus (CRH) → Pituitary (ACTH) → Adrenal Cortex', detail: 'Cortisol regulates stress/BP/glucose (zona fasciculata); aldosterone regulates Na+/K+/volume (zona glomerulosa).' },
      { stage: 'Deficiency', title: 'Primary (Addison) vs Secondary Adrenal Insufficiency', detail: 'Autoimmune destruction (high ACTH → hyperpigmentation, lost aldosterone) vs exogenous steroid withdrawal (low ACTH, intact aldosterone!).', drugTarget: 'Hydrocortisone (physiologic) + Fludrocortisone (primary ONLY!)' },
      { stage: 'Excess', title: 'Cushing Syndrome (Hypersecretion or Steroid Excess)', detail: 'Chronic supraphysiologic cortisol drives central obesity, muscle wasting, hyperglycemia, hypertension, osteoporosis, and immunosuppression.', drugTarget: 'Taper exogenous steroids; Ketoconazole/Metyrapone/Osilodrostat (medical)' },
      { stage: 'Stress Dose', title: 'Acute Illness/Surgery Demands 2–3× Cortisol Surge', detail: 'Patients with HPA suppression cannot mount endogenous stress response, risking fatal refractory shock.', drugTarget: 'Stress-dose Hydrocortisone 50–100 mg IV q6–8h!' },
      { stage: 'Crisis', title: 'Adrenal Crisis (Distributive Shock & Electrolyte Collapse)', detail: 'Profound hypotension unresponsive to fluids/pressors, hyponatremia, hyperkalemia, and hypoglycemia.', drugTarget: 'Immediate IV Hydrocortisone 100 mg + D5NS resuscitation!' }
    ],
    detailedPathoNarrative: 'Pharmacists most often encounter adrenal pathology as iatrogenic HPA axis suppression from chronic systemic glucocorticoids (equivalent to ≥5 mg/day prednisone for >3 weeks). Abrupt discontinuation precipitates acute adrenal crisis. Understanding steroid potency ratios is essential: Hydrocortisone 20 mg = Prednisone 5 mg = Methylprednisolone 4 mg = Dexamethasone 0.75 mg. Fludrocortisone (mineralocorticoid) is required ONLY in primary adrenal insufficiency (Addison disease) where the zona glomerulosa is destroyed — secondary insufficiency preserves RAAS-driven aldosterone!',
    etiologyBullets: [
      'Primary Insufficiency (Addison): Autoimmune adrenalitis (most common developed), TB (worldwide), sepsis/hemorrhage (Waterhouse-Friderichsen).',
      'Secondary/Tertiary Insufficiency: Abrupt withdrawal of chronic exogenous corticosteroids (#1 cause overall!), pituitary tumor/surgery.',
      'Cushing Syndrome: Exogenous corticosteroid therapy (#1!), ACTH-secreting pituitary adenoma (Cushing disease), adrenal adenoma, ectopic ACTH (small cell lung cancer).'
    ],
    signsSymptoms: {
      classic: ['Adrenal Insufficiency: fatigue, orthostasis, weight loss, salt craving, GI distress, skin/mucosal hyperpigmentation (primary ONLY!)', 'Cushing: moon face, buffalo hump, purple abdominal striae (>1 cm), proximal muscle weakness, easy bruising, HTN, hyperglycemia'],
      severeOrRedFlags: ['Adrenal Crisis: refractory shock, severe hyponatremia, hyperkalemia (primary), hypoglycemia, confusion, vomiting → treat FIRST, test later!']
    },
    dosingTable: [
      { drug: 'Hydrocortisone', drugClass: 'Short-Acting Glucocorticoid', initialDose: '15–25 mg/day divided', targetMaxDose: 'Crisis: 100 mg IV STAT → 50 q6h', routeFreq: 'PO 2–3× daily (2/3 AM)', keyNote: 'Mimics circadian rhythm; gold-std physiologic replacement' },
      { drug: 'Fludrocortisone', drugClass: 'Mineralocorticoid', initialDose: '0.05–0.1 mg daily', targetMaxDose: '0.2 mg daily', routeFreq: 'PO once daily', keyNote: 'PRIMARY adrenal insufficiency ONLY (salt/BP/K+ balance)' },
      { drug: 'Prednisone', drugClass: 'Intermediate Steroid', initialDose: '5 mg = 20 mg HC eq.', targetMaxDose: 'Taper slowly if >3 wk use', routeFreq: 'PO once daily AM', keyNote: 'Minimal mineralocorticoid activity vs hydrocortisone' },
      { drug: 'Dexamethasone', drugClass: 'Long-Acting Steroid', initialDose: '0.75 mg = 20 mg HC eq.', targetMaxDose: 'Diagnosis/edema/antiemetic', routeFreq: 'PO/IV', keyNote: 'ZERO mineralocorticoid effect; potent HPA suppression' }
    ],
    diagnosticThresholds: [
      'Cosyntropin (ACTH) Stimulation Test: Normal peak serum cortisol ≥18 mcg/dL at 30–60 min; <18 confirms adrenal insufficiency.',
      'Hyperkalemia + hyponatremia + elevated ACTH points to PRIMARY; normal K+ + low ACTH points to SECONDARY.',
      'Cushing Screening: 1 mg overnight dexamethasone suppression test, late-night salivary cortisol, or 24-h urine free cortisol.'
    ],
    pharmacistSafetyAlerts: [
      'NEVER stop chronic systemic glucocorticoids abruptly — taper gradually to allow HPA axis recovery!',
      'Sick-day rule counseling: Double or triple oral hydrocortisone dose during fever/illness; carry emergency IM hydrocortisone kit & medical alert bracelet.',
      'Add GI prophylaxis (PPI) when high-dose steroids are combined with NSAIDs or anticoagulants, and consider bone protection (Ca/Vit D/bisphosphonate) if ≥5 mg prednisone eq. × ≥3 mo.'
    ]
  },

  'nephrotic-syndrome': {
    pathoFlowTitle: 'Podocyte Foot-Process Loss & Systemic Consequences of Proteinuria',
    pathoStages: [
      { stage: 'Injury', title: 'Glomerular Filtration Barrier / Podocyte Damage', detail: 'Immune complexes, cytokines, hyperglycemia, or amyloidosis efface podocyte foot processes and disrupt negative charge barrier.' },
      { stage: 'Proteinuria', title: 'Massive Urinary Loss (>3.5 g/day Albumin & Proteins)', detail: 'Albumin, antithrombin III, immunoglobulins, and vitamin D-binding protein spill into urine.', drugTarget: 'ACEi/ARB (reduce intraglomerular pressure!) + SGLT2i' },
      { stage: 'Edema', title: 'Hypoalbuminemia → Low Oncotic Pressure → Edema', detail: 'Fluid leaks into interstitial spaces (periorbital, pedal, ascites), causing compensatory RAAS/ADH Na+ and water retention.', drugTarget: 'Loop diuretics (furosemide) + Na+ restriction (<2 g/day)' },
      { stage: 'Liver Up', title: 'Compensatory Hepatic Lipoprotein Overproduction', detail: 'Liver upregulates lipid synthesis to compensate for low oncotic pressure → severe hyperlipidemia & lipiduria (oval fat bodies).', drugTarget: 'Statins (atorvastatin/rosuvastatin)' },
      { stage: 'Complications', title: 'Thromboembolism & Infection Vulnerability', detail: 'Loss of antithrombin III causes renal vein thrombosis/DVT/PE; loss of IgG increases encapsulated bacterial infections (S. pneumoniae).', drugTarget: 'Anticoagulation (if high risk/alb <2.5) + Pneumococcal vaccine' }
    ],
    detailedPathoNarrative: 'Nephrotic syndrome is defined by the classic tetrad of heavy proteinuria (>3.5 g/24 h), hypoalbuminemia (<3.0 g/dL), generalized edema, and hyperlipidemia. Management addresses two pillars: (1) underlying etiology-specific immunosuppression (e.g., corticosteroids for minimal change disease, rituximab/calcineurin inhibitors for membranous nephropathy) and (2) universal antiproteinuric & supportive therapy (maximally tolerated ACEi/ARB, loop diuretic + sodium restriction, statin, VTE vigilance, and vaccinations). Note that loop diuretics are heavily albumin-bound — severe hypoalbuminemia reduces tubular delivery, often requiring HIGHER loop doses or IV albumin co-administration.',
    etiologyBullets: [
      'Primary Glomerulopathies: Minimal change disease (#1 in children), Focal Segmental Glomerulosclerosis (FSGS), Membranous nephropathy (#1 in adults).',
      'Secondary Causes: Diabetic nephropathy (#1 overall secondary!), lupus nephritis (SLE), amyloidosis, HIV, Hepatitis B/C.',
      'Drugs: NSAIDs, gold, penicillamine, pamidronate, lithium, heroin.'
    ],
    signsSymptoms: {
      classic: ['Frothy/foamy urine (severe proteinuria)', 'Periorbital morning puffiness progressing to bilateral pitting edema, ascites, anasarca', 'Weight gain and fatigue'],
      severeOrRedFlags: ['Sudden flank pain, hematuria, or acute AKI → Renal Vein Thrombosis!', 'Acute dyspnea/pleuritic chest pain (PE) or fever/rigors (spontaneous bacterial peritonitis / pneumococcal sepsis)']
    },
    dosingTable: [
      { drug: 'Lisinopril / Losartan', drugClass: 'ACEi / ARB', initialDose: 'Low-mod daily', targetMaxDose: 'Max tolerated dose', routeFreq: 'PO once daily', keyNote: 'Lowers proteinuria ~30–50% via efferent dilation!' },
      { drug: 'Furosemide', drugClass: 'Loop Diuretic', initialDose: '40 mg BID', targetMaxDose: '80–160 mg BID (titrate)', routeFreq: 'PO/IV', keyNote: 'May add metolazone/thiazide for sequential blockade' },
      { drug: 'Atorvastatin', drugClass: 'Statin', initialDose: '20–40 mg daily', targetMaxDose: '80 mg daily', routeFreq: 'PO once daily', keyNote: 'Treats hepatic-driven hyperlipidemia & CV risk' },
      { drug: 'Prednisone (MCD)', drugClass: 'Immunosuppressant', initialDose: '1 mg/kg/day (max 80 mg)', targetMaxDose: 'Taper over weeks-mo', routeFreq: 'PO daily', keyNote: 'First-line for minimal change disease' }
    ],
    diagnosticThresholds: [
      'Nephrotic-Range Proteinuria: >3.5 g/24 h (or spot Urine Protein:Creatinine Ratio >3.5 mg/mg).',
      'Hypoalbuminemia: Serum albumin <3.0 g/dL (VTE risk spikes sharply when <2.0–2.5 g/dL).',
      'Urinalysis: Oval fat bodies / fatty casts ("Maltese cross" under polarized light); minimal RBC casts (distinguishes from nephritic!).'
    ],
    pharmacistSafetyAlerts: [
      'AVOID NSAIDs strictly (worsen edema, AKI, and cause minimal change disease).',
      'Loop diuretic resistance is classic due to low albumin — monitor daily weight and limit diuresis to ~1 kg/day to avoid intravascular collapse.',
      'Administer pneumococcal, influenza, and other inactivated vaccines (avoid live vaccines during high-dose immunosuppression!).'
    ]
  },

  'electrolyte-disorders': {
    pathoFlowTitle: 'Serum Sodium, Potassium & Calcium Homeostasis & Safety Corrections',
    pathoStages: [
      { stage: 'Na+ / Water', title: 'ADH-Mediated Osmoregulation (Hypo/Hypernatremia)', detail: 'Serum Na+ reflects free WATER balance, not total body sodium. Rapid correction triggers fatal cerebral fluid shifts!' },
      { stage: 'K+ Shifts', title: 'Na+/K+-ATPase & Renal Collecting Duct Balance', detail: 'Insulin, beta-2 agonists, and alkalosis push K+ INSIDE cells; acidosis, tissue lysis, ACEi/ARB, and AKI raise serum K+.', drugTarget: 'Hyperkalemia: Ca gluconate → Insulin/D50W → Binder/Loop/Dialysis' },
      { stage: 'Ca2+ / Mg2+', title: 'Albumin Binding, PTH & Membrane Threshold', detail: 'Always correct total Ca2+ for low albumin! Refractory hypokalemia often will NOT correct until hypomagnesemia is repleted.', drugTarget: 'Corrected Ca = Measured Ca + 0.8 × (4.0 − Albumin)' },
      { stage: 'Correction Rate', title: 'Strict Maximum Safe Correction Speeds', detail: 'Brain adapts slowly over 48 h to chronic dysnatremias; overcorrection causes osmotic demyelination syndrome (ODS) or cerebral edema!', drugTarget: 'Max Na+ change: ≤6–8 mEq/L per 24 h (chronic!)' },
      { stage: 'Monitoring', title: 'Serial Labs & Continuous Cardiac Telemetry', detail: 'Frequent BMP/Mg/Phos checks (q2–4 h in emergencies) prevent rebound arrhythmias or overcorrection.' }
    ],
    detailedPathoNarrative: 'Electrolyte emergencies kill rapidly via cardiac arrhythmias (K+/Ca2+/Mg2+) or herniation/demyelination (Na+). For severe symptomatic hyperkalemia with ECG changes, treatment follows three sequential layers: (1) Stabilize myocardium IMMEDIATELY with IV calcium gluconate (does NOT lower serum K+!), (2) Shift K+ intracellularly (IV regular insulin + dextrose, nebulized albuterol), and (3) Remove total body K+ (loop diuretics, sodium zirconium cyclosilicate/patiromer, or hemodialysis). Never forget: hypomagnesemia keeps renal ROMK channels open, making hypokalemia IMPOSSIBLE to fix until Mg2+ is replaced!',
    etiologyBullets: [
      'Hyponatremia (<135 mEq/L): SIADH (SSRIs, carbamazepine, SCLC), thiazides, HF/cirrhosis (hypervolemic), GI losses/dehydration (hypovolemic).',
      'Hyperkalemia (>5.0 mEq/L): AKI/CKD, ACEi/ARB/MRA/NSAIDs/TMP-SMX, acidosis, rhabdomyolysis, pseudohyperkalemia (hemolyzed sample!).',
      'Hypokalemia (<3.5 mEq/L): Loop/thiazide diuretics, diarrhea/vomiting, insulin excess, beta-2 agonists, hypomagnesemia.',
      'Hypomagnesemia (<1.8 mg/dL): PPIs (chronic!), alcohol use, loop diuretics, aminoglycosides, cisplatin.'
    ],
    signsSymptoms: {
      classic: ['Hyponatremia: nausea, headache, lethargy, falls/confusion', 'Hypokalemia: muscle cramps, weakness, ileus, flat T waves / U waves', 'Hyperkalemia: weakness, paresthesias, PEaked T waves → flat P → widened QRS → sine wave'],
      severeOrRedFlags: ['Hyponatremia seizures/coma → 3% hypertonic saline 100 mL bolus IV!', 'ECG changes with K+ ≥6.0 mEq/L → IMMEDIATE IV calcium gluconate!', 'Severe hypocalcemia: Chvostek/Trousseau sign, laryngospasm, QT prolongation, tetany']
    },
    dosingTable: [
      { drug: 'Calcium Gluconate 10%', drugClass: 'Myocardial Stabilizer', initialDose: '1–2 g IV over 2–5 min', targetMaxDose: 'Repeat if ECG persists', routeFreq: 'IV STAT', keyNote: 'Does NOT lower K+! First step in ECG changes' },
      { drug: 'Regular Insulin + D50W', drugClass: 'Intracellular K+ Shift', initialDose: '10 U IV + 25 g dextrose', targetMaxDose: '5 U if CKD/eGFR <30', routeFreq: 'IV push', keyNote: 'Lowers K+ ~0.5–1.0 mEq/L in 15–30 min; check BG!' },
      { drug: '3% NaCl (Hypertonic)', drugClass: 'Osmotic Emergency', initialDose: '100 mL IV over 10 min', targetMaxDose: 'Raise Na+ 4–6 mEq/L acutely', routeFreq: 'IV STAT', keyNote: 'ONLY for severe neurologic symptoms (seizure/coma)!' },
      { drug: 'Potassium Chloride (KCl)', drugClass: 'Electrolyte Repletion', initialDose: '10 mEq/L = ~0.1 mEq/L rise', targetMaxDose: 'Max 10 mEq/h peripheral', routeFreq: 'PO (preferred) or IV', keyNote: 'NEVER exceed 10 mEq/h peripheral (20–40 central)! Always check Mg2+!' },
      { drug: 'Magnesium Sulfate', drugClass: 'Electrolyte Repletion', initialDose: '1–2 g IV over 1 h', targetMaxDose: 'TdP: 2 g IV over 15 min', routeFreq: 'IV/PO (Mg oxide)', keyNote: 'Slow infusion prevents hypotension/flushing' }
    ],
    diagnosticThresholds: [
      'Chronic Hyponatremia Correction Cap: ≤6–8 mEq/L per 24 h (exceeding causes Osmotic Demyelination Syndrome / locked-in!).',
      'K+ Replacement Rule: Every 10 mEq KCl raises serum K+ ~0.1 mEq/L; rule out pseudohyperkalemia before aggressive K+ lowering.',
      'Corrected Calcium = Measured Total Ca + 0.8 × (4.0 − Serum Albumin).'
    ],
    pharmacistSafetyAlerts: [
      'NEVER give IV potassium as a push/bolus (FATAL cardiac arrest!). Always dilute and respect rate limits (≤10 mEq/h peripheral).',
      'Avoid sodium polystyrene sulfonate (SPS/Kayexalate) when safer binders (SZC / patiromer) exist — colonic necrosis risk!',
      'In acute severe hyponatremia, DDAVP clamp may be needed if rapid water diuresis risks overshooting >8 mEq/L in 24 h.'
    ]
  },

  'anemia-in-ckd': {
    pathoFlowTitle: 'Erythropoietin Deficiency, Hepcidin Block & Anemia of CKD',
    pathoStages: [
      { stage: 'EPO Loss', title: 'Loss of Peritubular Renal Interstitial Cells', detail: 'Damaged kidney parenchyma ceases producing endogenous erythropoietin (EPO), starving bone marrow erythroid progenitors.' },
      { stage: 'Iron Block', title: 'Chronic Inflammation → Elevated Hepcidin', detail: 'Hepcidin degrades ferroportin, trapping stored iron inside macrophages/enterocytes (functional iron deficiency).' },
      { stage: 'Normocytic', title: 'Reduced RBC Survival & Normocytic Anemia', detail: 'Uremic toxins shorten RBC lifespan from 120 to ~60–90 days and worsen blood loss via platelet dysfunction.' },
      { stage: 'Iron First', title: 'Iron Repletion BEFORE Starting ESAs', detail: 'ESAs fail ("ESA hyporesponsiveness") and require dangerous high doses if iron stores are depleted.', drugTarget: 'IV Iron (preferred in HD) or Oral Iron (ND-CKD)' },
      { stage: 'ESA Cap', title: 'Conservative Erythropoiesis-Stimulating Agent Use', detail: 'Targeting normal hemoglobin (>11–13 g/dL) sharply increases stroke, thrombosis, MI, and cancer mortality!', drugTarget: 'Epoetin alfa / Darbepoetin alfa (Target Hgb 10–11.5 g/dL max!)' }
    ],
    detailedPathoNarrative: 'Anemia of CKD is classically normocytic and normochromic, rising sharply once eGFR falls below 30–45 mL/min/1.73 m2. Before initiating an erythropoiesis-stimulating agent (ESA), ALWAYS rule out reversible causes (iron, B12, folate deficiency, GI bleeding) and replete iron stores first (TSAT ≤30% AND ferritin ≤500 ng/mL). Due to strong RCT evidence (CHOIR, CREATE, TREAT) proving higher CV events and stroke at higher targets, KDIGO strictly recommends starting ESAs when Hgb <10 g/dL and avoiding intentionally exceeding Hgb >11.5 g/dL.',
    etiologyBullets: [
      'Primary Mechanism: Relative/absolute erythropoietin (EPO) deficiency from progressive CKD.',
      'Contributing Factors: Absolute or functional iron deficiency (hepcidin elevation), uremic bleeding/blood loss in hemodialysis lines, folate/B12 deficiency, chronic inflammation/infection.'
    ],
    signsSymptoms: {
      classic: ['Fatigue, dyspnea on exertion, decreased exercise capacity', 'Pallor of conjunctiva/nail beds, cold intolerance, dizziness', 'Restless legs (iron deficiency!) and tachycardia'],
      severeOrRedFlags: ['Angina/chest pain, syncope, high-output HF (severe Hgb <7 g/dL)', 'Uncontrolled hypertension (HTN ≥160/100) — ESA boxed warning worsening stroke/hypertensive crisis!']
    },
    dosingTable: [
      { drug: 'Iron Sucrose / Ferric Gluconate', drugClass: 'IV Iron', initialDose: '100–200 mg IV × 5–10 doses', targetMaxDose: 'Total ~1,000 mg deficit', routeFreq: 'IV (HD or clinic)', keyNote: 'Preferred in HD; lower anaphylaxis vs high-MW dextran' },
      { drug: 'Epoetin Alfa', drugClass: 'Short-Acting ESA', initialDose: '50–100 U/kg SC/IV', targetMaxDose: 'Titrate to Hgb 10–11.5', routeFreq: '3× weekly (TIW)', keyNote: 'Do NOT raise Hgb >1 g/dL in any 2-week period!' },
      { drug: 'Darbepoetin Alfa', drugClass: 'Long-Acting ESA', initialDose: '0.45 mcg/kg SC/IV', targetMaxDose: 'Titrate to Hgb 10–11.5', routeFreq: 'q1–2 weeks', keyNote: 'Longer half-life; convenient in non-dialysis CKD' }
    ],
    diagnosticThresholds: [
      'CKD Anemia Definition (KDIGO): Hgb <13 g/dL (men) or <12 g/dL (women).',
      'Iron Repletion Trial Threshold: Consider iron if TSAT ≤30% AND Ferritin ≤500 ng/mL.',
      'ESA Target Ceiling: Start when Hgb <10 g/dL; individualize 10–11.5 g/dL (BOXED WARNING: targeting >11 g/dL raises death/MI/stroke!).'
    ],
    pharmacistSafetyAlerts: [
      'BOXED WARNING: ESAs increase death, MI, stroke, VTE, and tumor progression if targeted >11 g/dL — reduce/hold dose if Hgb rises >1 g/dL in 2 wk!',
      'Control blood pressure BEFORE initiating ESAs (ESAs increase viscosity and BP).',
      'Monitor for pure red cell aplasia (rare anti-EPO antibodies) if sudden loss of response + plummeting reticulocytes.'
    ]
  },

  'urinary-tract-infection': {
    pathoFlowTitle: 'Ascending Uropathogen Colonization to Pyelonephritis & Urosepsis',
    pathoStages: [
      { stage: 'Colonize', title: 'Perineal Flora Ascends Short Female Urethra', detail: 'Uropathogenic E. coli (~75–90%), Klebsiella, Proteus, or S. saprophyticus adhere to urothelium via P-fimbriae.' },
      { stage: 'Cystitis', title: 'Lower Urinary Tract Mucosal Inflammation', detail: 'Localized bladder irritation causes dysuria, frequency, and urgency WITHOUT fever or flank pain.', drugTarget: 'Nitrofurantoin (5 d), TMP-SMX (3 d), Fosfomycin (1 d)' },
      { stage: 'Ascent', title: 'Vesicoureteral Ascent → Acute Pyelonephritis', detail: 'Pathogens invade renal pelvis/parenchyma, triggering systemic cytokines, high fever, rigors, and CVA tenderness.', drugTarget: 'Fluoroquinolones (ciprofloxacin/levofloxacin) or Ceftriaxone!' },
      { stage: 'Biofilm/Comp', title: 'Complicated Host Factors (Catheter/Male/Stone)', detail: 'Obstruction, DM, pregnancy, or indwelling catheters harbor resistant Gram-negatives (Pseudomonas/ESBL).', drugTarget: 'Urine culture mandatory; remove/replace catheter; 7–14 d therapy' },
      { stage: 'Urosepsis', title: 'Bacteremia & Systemic Septic Shock', detail: 'Translocation across peritubular capillaries precipitates hypotension and multi-organ injury.', drugTarget: 'Immediate IV Cefepime/Meropenem + Sepsis Bundle!' }
    ],
    detailedPathoNarrative: 'The single highest-yield pharmacy pearl in UTI management is matching DRUG PENETRATION to the SITE of infection: nitrofurantoin and fosfomycin achieve high bactericidal concentrations ONLY in the lower urinary bladder — NEVER use them for pyelonephritis, bacteremia, or prostatitis! Conversely, treat asymptomatic bacteriuria (positive culture, zero symptoms) ONLY in pregnant patients and patients undergoing invasive urologic procedures with mucosal bleeding.',
    etiologyBullets: [
      'Uncomplicated Cystitis: E. coli (~80%), Staphylococcus saprophyticus (young women), Klebsiella, Proteus (alkaline urine/struvite stones!).',
      'Complicated / Healthcare UTI: Pseudomonas aeruginosa, Enterobacterales (ESBL), Enterococcus, Candida (rarely requires treatment unless symptomatic/neutropenic).',
      'Risk Factors: Female anatomy, sexual activity, spermicide use, indwelling catheter, BPH/obstruction, pregnancy, uncontrolled diabetes.'
    ],
    signsSymptoms: {
      classic: ['Uncomplicated Cystitis: dysuria, urinary urgency, frequency, suprapubic discomfort, NO fever/flank pain', 'Pyelonephritis: fever (>38°C), chills/rigors, CVA (flank) tenderness, nausea/vomiting'],
      severeOrRedFlags: ['Urosepsis: hypotension, altered mental status, tachycardia, elevated lactate!', 'Elderly: atypical acute delirium/confusion (avoid blaming UTI without systemic clues or pyuria!)']
    },
    dosingTable: [
      { drug: 'Nitrofurantoin (Macrobid)', drugClass: 'Urinary Antiseptic', initialDose: '100 mg PO BID', targetMaxDose: '5 days total', routeFreq: 'PO w/ food', keyNote: 'LOWER UTI ONLY! Avoid if CrCl <30 mL/min or pyelo!' },
      { drug: 'TMP-SMX (DS)', drugClass: 'Folate Antagonist', initialDose: '1 DS tab (160/800) BID', targetMaxDose: '3 days (cystitis)', routeFreq: 'PO BID', keyNote: 'Avoid if local E. coli resistance ≥20% or K+ high/sulfa allergy' },
      { drug: 'Fosfomycin', drugClass: 'Cell Wall Inhibitor', initialDose: '3 g sachet × 1 dose', targetMaxDose: 'Single dose', routeFreq: 'PO dissolved in water', keyNote: 'LOWER UTI ONLY! Convenient; minimal resistance' },
      { drug: 'Ciprofloxacin', drugClass: 'Fluoroquinolone', initialDose: '500 mg PO BID (400 IV)', targetMaxDose: '7 days (pyelo)', routeFreq: 'PO/IV q12h', keyNote: 'Reserve for pyelo/complicated; chelation w/ Ca/Fe/Mg!' },
      { drug: 'Ceftriaxone', drugClass: '3rd-Gen Cephalosporin', initialDose: '1 g IV q24h', targetMaxDose: 'Step down per culture', routeFreq: 'IV once daily', keyNote: 'Great inpatient/pregnancy pyelo empiric choice; NO renal adj.' }
    ],
    diagnosticThresholds: [
      'Uncomplicated Cystitis: Clinical diagnosis + urinalysis (nitrites = Gram-neg Enterobacterales; leukocyte esterase = pyuria).',
      'Always obtain urine culture BEFORE antibiotics in pyelonephritis, pregnancy, men, catheters, or recurrent/complicated UTI.',
      'Asymptomatic Bacteriuria: Do NOT treat except in PREGNANCY (risk of preterm labor/pyelo) and pre-urologic surgery!'
    ],
    pharmacistSafetyAlerts: [
      'Pregnancy: SAFE = beta-lactams (amox-clav, cephalexin, ceftriaxone), fosfomycin. AVOID fluoroquinolones (cartilage) & TMP-SMX (1st trim./near term)!',
      'Nitrofurantoin: CONTRAINDICATED in pyelonephritis, prostatitis, and CrCl <30 mL/min (poor urinary levels + pulmonary fibrosis risk chronic).',
      'Separate oral fluoroquinolones from divalent cations (Ca2+, Mg2+, Al3+, Fe2+, Zn2+) by 2 h before or 4–6 h after!'
    ]
  },

  meningitis: {
    pathoFlowTitle: 'BBB Translocation, CNS Inflammation & Elevated ICP in Bacterial Meningitis',
    pathoStages: [
      { stage: 'Invasion', title: 'Nasopharyngeal Colonization & Bacteremia', detail: 'Encapsulated pathogens (S. pneumoniae, N. meningitidis, H. influenzae) or L. monocytogenes evade complement and enter the bloodstream.' },
      { stage: 'BBB Cross', title: 'Blood-Brain Barrier Penetration into CSF', detail: 'Bacteria multiply rapidly inside subarachnoid CSF where complement, IgG, and neutrophils are virtually absent.' },
      { stage: 'Inflame', title: 'Cytokine Storm (IL-1, TNF-alpha) & Blood-Brain Leakage', detail: 'Peptidoglycan/LPS cell-wall lysis amplifies meningeal inflammation, vasogenic edema, and cerebral thrombosis.', drugTarget: 'Dexamethasone 10–20 min BEFORE or WITH 1st antibiotic (S. pneumo!)' },
      { stage: 'ICP / Edema', title: 'Rising Intracranial Pressure & Reduced CPP', detail: 'Impaired CSF resorption + cytotoxic edema cause herniation, cranial nerve palsies, sensorineural deafness, and seizures.' },
      { stage: 'Eradication', title: 'High-Dose CNS-Penetrant Bactericidal Therapy', detail: 'Standard systemic doses fail to achieve adequate CSF concentrations — meningeal doses are strictly REQUIRED.', drugTarget: 'Ceftriaxone 2 g IV q12h + Vancomycin (+ Ampicillin if ≥50y/immunocomp.)' }
    ],
    detailedPathoNarrative: 'Bacterial meningitis is a true time-critical medical emergency — NEVER delay empiric IV antibiotics for CT scan or lumbar puncture (draw blood cultures first, then start antibiotics immediately!). Every patient receives meningeal-dose ceftriaxone (2 g IV q12h — DOUBLE the standard CAP dose!) plus vancomycin (for resistant S. pneumoniae). Adding IV ampicillin (2 g q4h) is MANDATORY for Listeria monocytogenes coverage in neonates, adults >50 years old, pregnant patients, and immunocompromised hosts because cephalosporins have ZERO intrinsic activity against Listeria!',
    etiologyBullets: [
      'Adults 18–50 yr: Streptococcus pneumoniae (#1), Neisseria meningitidis (college/dorms/crowding).',
      'Adults >50 yr, Pregnancy, Immunocompromised: Add LISTERIA monocytogenes coverage (Ampicillin!).',
      'Post-Neurosurgery / CSF Shunt / Trauma: MRSA, Pseudomonas aeruginosa (Vancomycin + Cefepime or Meropenem!).',
      'Viral Mimic: Enterovirus, HSV-1 (focal encephalitis → ALWAYS add IV Acyclovir if altered behavior/temporal signs!).'
    ],
    signsSymptoms: {
      classic: ['Classic Triad (<50% have all 3): Fever, Nuchal Rigidity (neck stiffness), Altered Mental Status', 'Severe headache, photophobia, nausea/vomiting', 'Kernig sign (pain extending knee) & Brudzinski sign (hip/knee flexion on neck flexion)'],
      severeOrRedFlags: ['Petechial/purpuric non-blanching rash → Meningococcemia (N. meningitidis → droplet isolation + chemoprophylaxis!)', 'Papilledema, focal deficit, new seizure → head CT BEFORE lumbar puncture (herniation risk!)']
    },
    dosingTable: [
      { drug: 'Ceftriaxone', drugClass: '3rd-Gen Cephalosporin', initialDose: '2 g IV q12h', targetMaxDose: '4 g/day total (MENINGEAL!)', routeFreq: 'IV q12h', keyNote: 'DOUBLE standard dose for CSF penetration!' },
      { drug: 'Vancomycin', drugClass: 'Glycopeptide', initialDose: 'Load 25–30 mg/kg IV', targetMaxDose: '15–20 mg/kg IV q8–12h', routeFreq: 'IV (trough 15–20 / AUC)', keyNote: 'Covers drug-resistant S. pneumoniae & MRSA' },
      { drug: 'Ampicillin', drugClass: 'Aminopenicillin', initialDose: '2 g IV q4h', targetMaxDose: '12 g/day', routeFreq: 'IV q4h', keyNote: 'MANDATORY if age >50, pregnant, or immunocompromised (Listeria!)' },
      { drug: 'Dexamethasone', drugClass: 'Corticosteroid Adjunct', initialDose: '0.15 mg/kg IV q6h', targetMaxDose: '4 days total', routeFreq: 'IV BEFORE/WITH abx', keyNote: 'Reduces hearing loss & death in S. pneumoniae meningitis!' },
      { drug: 'Rifampin / Cipro / Ceftriaxone', drugClass: 'Close Contact Prophylaxis', initialDose: 'Cipro 500 mg PO × 1', targetMaxDose: 'Within 24 h exposure', routeFreq: 'Single dose', keyNote: 'Required for close contacts of N. meningitidis!' }
    ],
    diagnosticThresholds: [
      'Bacterial CSF Profile: Cloudy, WBC >1,000 (PMNs/neutrophils), HIGH protein (>100–200 mg/dL), LOW glucose (<40 mg/dL or <40% serum).',
      'Viral CSF Profile: Clear, lymphocytic WBC, normal-mildly high protein, NORMAL glucose.',
      'Fungal / TB CSF: Lymphocytic, VERY high protein, LOW glucose.'
    ],
    pharmacistSafetyAlerts: [
      'NEVER substitute oral antibiotics or underdose ceftriaxone (MUST be 2 g IV q12h, NOT 1 g q24h!).',
      'Cephalosporins DO NOT cover Listeria monocytogenes ("Listeria lacks PBP binding") — NEVER omit ampicillin in high-risk hosts!',
      'N. meningitidis requires immediate DROPLET isolation for 24 h of therapy + post-exposure prophylaxis (rifampin, ciprofloxacin, or ceftriaxone) for close contacts.'
    ]
  },

  'skin-soft-tissue-infections': {
    pathoFlowTitle: 'Cutaneous Barrier Breach to Purulent, Non-Purulent & Necrotizing SSTI',
    pathoStages: [
      { stage: 'Breach', title: 'Skin Barrier Disruption & Bacterial Entry', detail: 'Trauma, insect bites, venous stasis, tinea pedis, or surgical incisions allow surface flora into epidermis/dermis/subcutaneous tissue.' },
      { stage: 'Branch', title: 'Purulent (Staph/MRSA) vs Non-Purulent (Strep)', detail: 'Abscess/furuncle/carbuncle points strongly to S. aureus (MRSA); spreading diffuse erythema without pus points to beta-hemolytic Streptococcus!' },
      { stage: 'Invasion', title: 'Lymphatic & Dermal-Fascial Spread', detail: 'Streptococcal hyaluronidase/exotoxins rapidly expand cellulitis borders; deeper fascia invasion produces necrotizing fasciitis.', drugTarget: 'I&D for abscess! Beta-lactam (non-purulent) vs MRSA agent (purulent)' },
      { stage: 'Necrosis', title: 'Vascular Thrombosis & Gangrene (Necrotizing)', detail: 'Pain OUT OF PROPORTION to skin findings, crepitus, purple bullae, and rapid systemic shock demand emergent surgical debridement.', drugTarget: 'SURGERY STAT + Pip-Tazo/Meropenem + Vancomycin + Clindamycin (antitoxin!)' },
      { stage: 'Recovery', title: 'Source Control, Elevation & Targeted Step-Down', detail: 'Mark erythema borders with skin pen, elevate affected limb, treat tinea pedis portal, and narrow to culture results (typically 5–7 d).' }
    ],
    detailedPathoNarrative: 'IDSA classifies SSTIs along two practical axes: (1) Purulent (abscess, furuncle, carbuncle → S. aureus / MRSA → Incision & Drainage is PRIMARY treatment!) vs Non-Purulent (erysipelas, diffuse cellulitis → Group A Strep → Beta-lactams like cephalexin or cefazolin are FIRST-LINE!), and (2) Severity (Mild = oral; Moderate = IV/systemic signs; Severe = ICU/necrotizing). Notice that oral TMP-SMX and doxycycline cover MRSA well, yet TMP-SMX has poor beta-hemolytic Strep reliability — so dual coverage is sometimes needed if both purulence and spreading cellulitis coexist.',
    etiologyBullets: [
      'Non-Purulent Cellulitis / Erysipelas: Beta-hemolytic Streptococci (GAS — S. pyogenes), occasional MSSA.',
      'Purulent SSTI (Abscess / Furuncle): Staphylococcus aureus — high community-acquired MRSA prevalence.',
      'Special Exposures: Bite wounds (Pasteurella → amox-clav!), saltwater (Vibrio vulnificus → doxycycline + ceftriaxone), freshwater (Aeromonas), diabetic foot (polymicrobial + anaerobes ± Pseudomonas).'
    ],
    signsSymptoms: {
      classic: ['"Rubor, Calor, Tumor, Dolor": spreading erythema, warmth, edema/induration, tenderness', 'Erysipelas: sharply demarcated fiery raised border ("peau d’orange")', 'Abscess: fluctuant tender erythematous nodule with central pus'],
      severeOrRedFlags: ['NECROTIZING FASCIITIS: severe pain OUT OF PROPORTION to exam, rapid spread (hours), purple bullae, crepitus/gas, hypotension → SURGICAL EMERGENCY!', 'Lymphangitic streaking, high fever, rigors, tachycardia']
    },
    dosingTable: [
      { drug: 'Cephalexin', drugClass: '1st-Gen Cephalosporin', initialDose: '500 mg PO q6h', targetMaxDose: '5–7 days total', routeFreq: 'PO QID', keyNote: 'FIRST-LINE mild non-purulent cellulitis (Strep/MSSA)' },
      { drug: 'TMP-SMX (DS)', drugClass: 'MRSA Oral Agent', initialDose: '1–2 DS tabs PO BID', targetMaxDose: '5–7 days total', routeFreq: 'PO BID', keyNote: 'Excellent MRSA; poor standalone Strep reliability!' },
      { drug: 'Doxycycline', drugClass: 'Tetracycline', initialDose: '100 mg PO BID', targetMaxDose: '5–7 days total', routeFreq: 'PO BID', keyNote: 'Good MRSA; sunburn/esophagitis counseling; avoid <8y/preg' },
      { drug: 'Vancomycin', drugClass: 'IV Glycopeptide', initialDose: 'Load 25–30 mg/kg IV', targetMaxDose: 'AUC/MIC 400–600', routeFreq: 'IV q12h', keyNote: 'FIRST-LINE inpatient severe/purulent MRSA SSTI' },
      { drug: 'Clindamycin (Adjunct)', drugClass: '50S Ribosomal Inhibitor', initialDose: '600–900 mg IV q8h', targetMaxDose: 'Adjunct in necrotizing', routeFreq: 'IV q8h', keyNote: 'HALTS ribosomal bacterial EXOTOXIN synthesis (Eagle effect!)' }
    ],
    diagnosticThresholds: [
      'Simple small abscess (<2 cm, healthy host): Incision & Drainage (I&D) ALONE often cures without antibiotics.',
      'Typical SSTI Duration: 5 days is as effective as 10 days if clinical improvement occurs (IDSA guideline!).',
      'Always outline erythema borders with ink & timestamp to objectively measure improvement vs progression.'
    ],
    pharmacistSafetyAlerts: [
      'Add Clindamycin to broad-spectrum beta-lactam + vancomycin in suspected necrotizing fasciitis/toxic shock to shut down bacterial exotoxin production!',
      'Daptomycin is great for complicated MRSA SSTIs/bacteremia — monitor weekly CK & STOP statins if possible (NEVER use daptomycin in pneumonia — inactivated by surfactant!).',
      'Amoxicillin-clavulanate is FIRST-LINE for dog, cat, and human bite wounds (covers Pasteurella, anaerobes, Strep/Staph) + verify tetanus booster!'
    ]
  }
};
