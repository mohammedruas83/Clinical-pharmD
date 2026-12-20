import { HandbookEssential } from './handbookTypes';

export const HANDBOOK_DISEASE_PART_2: Record<string, HandbookEssential> = {
  gerd: {
    id: 'gerd',
    focusLine: 'PPI Timing Rules, Alarm Symptoms & Long-Term Risks',
    keyMetrics: [
      { label: 'PPI Pre-Meal Timing', value: '30–60 min', detail: 'Before breakfast for peak H⁺/K⁺ block' },
      { label: 'Initial PPI Trial', value: '8 wk', detail: 'Step down to lowest effective dose' },
      { label: 'On-Demand Option', value: 'H2RA / Antacid', detail: 'Famotidine develops tachyphylaxis' },
      { label: 'Endoscopy Trigger', value: 'Alarm Sx', detail: 'Dysphagia, bleed, wt loss, anemia' },
    ],
    ppcp: {
      collect: 'Frequency/severity of heartburn & regurgitation, **alarm symptoms**, nocturnal symptoms, offending meds (NSAIDs, bisphosphonates, CCBs, nitrates, iron).',
      assess: 'Separate intermittent mild symptoms vs erosive esophagitis / Barrett risk; verify PPI indication for deprescribing.',
      plan: 'Lifestyle (elevate HOB 6–8 in, no meals <3 h pre-bed, wt loss) + **PPI 8-wk trial** for frequent/erosive disease.',
      followUp: 'Assess relief at **4–8 wk**; taper off slowly after 8 wk if non-erosive to prevent rebound hypersecretion.',
    },
    pointToPoint: [
      '**Optimal PPI rule**: Give **30–60 min before breakfast** (blocks active proton pumps). **Pantoprazole** preferred with **clopidogrel** (avoid omeprazole/esomeprazole — **CYP2C19** inhibition!).',
      '**Long-term PPI risks**: **C. difficile**, hip/spine fractures (↓Ca²⁺ absorption), **↓B₁₂ & ↓Mg²⁺**, AIN, and pneumonia.',
      '**Avoid metoclopramide chronically**: **Boxed warning — Tardive Dyskinesia** (cap ≤12 wk).',
      '**Pregnancy**: Lifestyle → **Ca-carbonate antacids / sucralfate** → **famotidine** → **omeprazole** if refractory.',
    ],
    monitoring: [
      'Periodic **Mg²⁺, B₁₂**, and bone health review in chronic high-dose PPI users.',
    ],
  },
  'peptic-ulcer-disease': {
    id: 'peptic-ulcer-disease',
    focusLine: 'H. pylori Quadruple Regimens, NSAID Prevention & Test-of-Cure',
    keyMetrics: [
      { label: 'H. pylori Duration', value: '14 days', detail: 'Bismuth quadruple PREFERRED' },
      { label: 'Test-of-Cure Wait', value: '≥4 wk post-Abx', detail: 'Hold PPI ≥2 wk before test!' },
      { label: 'Duodenal Ulcer PPI', value: '4 wk', detail: 'Gastric ulcer: 8 wk (+ EGD check)' },
      { label: 'High-Risk GI Bleed', value: 'PPI + NSAID', detail: 'Or switch to COX-2 + PPI' },
    ],
    ppcp: {
      collect: 'NSAID/aspirin/steroid/anticoagulant use, **H. pylori** test (urea breath/stool Ag/biopsy), prior ulcer/bleed, penicillin allergy.',
      assess: 'Determine ulcer etiology (H. pylori vs NSAID vs stress-related) and stratify GI bleed risk (age ≥65, prior bleed, dual antiplatelet, steroid).',
      plan: 'Eradicate **H. pylori ×14 days**; discontinue NSAIDs if possible or add **PPI** (preferred over H2RA for NSAID-ulcer protection!).',
      followUp: 'Confirm eradication **≥4 wk after finishing Abx** (stop PPI ≥2 wk, bismuth ≥4 wk before breath/stool test).',
    },
    pointToPoint: [
      '**STOP using old clarithromycin triple** unless local resistance is proven **<15%** and no prior macrolide exposure!',
      '**Bismuth quadruple (FIRST-LINE, PCN-allergic safe)**: **PPI BID + bismuth subsalicylate + metronidazole + tetracycline** ×14 days.',
      '**Counseling traps**: **Metronidazole** → avoid alcohol (disulfiram reaction!); **Bismuth** → harmless **black tongue & black stool**; **Tetracycline** → avoid dairy/cations & sun.',
      '**Sucralfate**: Requires acidic pH — take **1 h before meals**; avoid taking simultaneously with PPI/H2RA.',
    ],
    monitoring: [
      'Urea breath or stool Ag test-of-cure (never serology — stays positive!).',
      'Watch Hgb, melena, and severe abdominal pain (perforation).',
    ],
    compareTable: {
      title: '14-Day H. pylori Eradication Regimens',
      columns: ['Regimen', 'Components', 'When Preferred'],
      rows: [
        ['Bismuth Quadruple', 'PPI + Bismuth + Tetracycline + Metronidazole', 'FIRST-LINE (all patients & PCN allergy)'],
        ['Concomitant Quadruple', 'PPI + Amoxicillin + Clarithromycin + Metronidazole', 'No PCN allergy; low dual resistance'],
        ['Clarithromycin Triple', 'PPI + Clarithromycin + Amoxicillin', 'ONLY if local clarithro resistance <15%'],
        ['Levofloxacin Triple', 'PPI + Levofloxacin + Amoxicillin', 'Salvage after failed 1st-line therapy'],
      ],
    },
  },
  'inflammatory-bowel-disease': {
    id: 'inflammatory-bowel-disease',
    focusLine: 'UC vs Crohn Differentiation, Biologic Screening & TPMT Safety',
    keyMetrics: [
      { label: 'Thiopurine Screen', value: 'TPMT / NUDT15', detail: 'Check BEFORE azathioprine/6-MP' },
      { label: 'Pre-Biologic Screen', value: 'TB + Hep B', detail: 'Mandatory before anti-TNF/JAKi' },
      { label: 'Acute Severe Flare', value: 'IV Steroids', detail: 'Bridge to biologic; NOT maintenance' },
      { label: 'Live Vaccines', value: 'AVOID', detail: 'During biologic / immunosuppression' },
    ],
    ppcp: {
      collect: 'Endoscopy/histology (continuous vs skip lesions), stool frequency/bleeding, fecal calprotectin, CRP/ESR, **TB/Hep B/TPMT**, vaccination status.',
      assess: 'Separate **induce remission** vs **maintain remission** and identify fistulas, strictures, or *C. difficile* superinfection.',
      plan: 'Use **corticosteroids ONLY for short induction flares**; maintain remission with **5-ASAs** (UC), **anti-TNF** (infliximab/adalimumab), **vedolizumab** (gut-selective), **ustekinumab**, or **thiopurine/MTX**.',
      followUp: 'Monitor fecal calprotectin, CBC, LFTs, TB/infection signs, and colorectal cancer surveillance (8 yr post-diagnosis).',
    },
    pointToPoint: [
      '**UC vs Crohn**: **UC** = continuous mucosal disease starting at rectum, bloody diarrhea, **5-ASA (mesalamine) FIRST-LINE**. **Crohn** = transmural skip lesions mouth-to-anus, fistulas/strictures; 5-ASA largely ineffective!',
      '**TPMT/NUDT15**: Low activity + azathioprine/6-MP = **FATAL myelosuppression**; avoid **allopurinol** with azathioprine/6-MP unless dose slashed **75%**!',
      '**Anti-TNF warnings**: Reactivation of **latent TB & Hep B**, serious infections, **AVOID in NYHA III–IV HF**, rare hepatosplenic T-cell lymphoma.',
    ],
    monitoring: [
      'CBC/LFTs q1–3 mo on azathioprine/MTX; **pancreatitis** warning on 6-MP/AZA.',
      'Therapeutic drug monitoring (trough + anti-drug antibodies) if losing response to anti-TNF.',
    ],
  },
  'crohns-disease': {
    id: 'crohns-disease',
    focusLine: 'Transmural Induction, Ileal Budesonide & Fistula Biologics',
    keyMetrics: [
      { label: 'Ileal Mild Flare', value: 'Budesonide 9 mg', detail: 'High 1st-pass → ↓systemic SEs' },
      { label: 'Steroid Goal', value: 'Taper Off', detail: 'NEVER use for maintenance' },
      { label: 'Fistulizing CD', value: 'Infliximab', detail: 'Preferred over 5-ASA (ineffective)' },
      { label: 'Post-Op Prevention', value: 'Stop Smoking', detail: 'Strongest modifiable CD risk!' },
    ],
    ppcp: {
      collect: 'Disease location (ileal, colonic, perianal), stricturing/penetrating behavior, **CDAI/calprotectin**, B₁₂/Fe/Vit D/folate, smoking status, TB/Hep B.',
      assess: 'Assess risk of rapid progression (young age, perianal fistula, deep ulcers, steroid dependence).',
      plan: 'Mild ileal → **budesonide 9 mg/d ×8 wk**; Moderate–severe/fistula → **early anti-TNF (± thiopurine), vedolizumab, ustekinumab, or risankizumab**.',
      followUp: 'Screen **B₁₂, iron, Vit D**, bone density, skin cancer (on thiopurines/anti-TNF), and endoscopic mucosal healing.',
    },
    pointToPoint: [
      '**Smoking cessation is #1 lifestyle intervention** in Crohn (doubles flare & surgery risk!).',
      '**Avoid NSAIDs**: Trigger mucosal ulceration & disease flares.',
      '**Oral **budesonide** (ER)**: ~90% hepatic first-pass metabolism → far fewer Cushingoid side effects than prednisone for terminal ileal CD.',
      '**MTX in Crohn**: Parenteral **25 mg/wk SC/IM** (+ **folic acid**) for steroid-sparing maintenance; strictly **TERATOGENIC**.',
    ],
    monitoring: [
      'CBC, LFTs, albumin, CRP, fecal calprotectin, Vit B₁₂ (terminal ileum disease!), and DEXA.',
    ],
  },
  'ulcerative-colitis': {
    id: 'ulcerative-colitis',
    focusLine: 'Topical 5-ASA Rule, Pancolitis Stepping & Toxic Megacolon',
    keyMetrics: [
      { label: 'Proctitis 1st-Line', value: 'Mesalamine PR', detail: 'Suppository/enema beats PO alone' },
      { label: 'Acute Severe UC', value: 'IV Steroids', detail: 'Rescue w/ infliximab/cyclosporine' },
      { label: 'Sulfa Allergy Trap', value: 'Avoid Sulfasalazine', detail: 'Use mesalamine/balsalazide instead' },
      { label: 'CRC Screening', value: '8 yr post-Dx', detail: 'Colonoscopy q1–3 yr' },
    ],
    ppcp: {
      collect: 'Extent (proctitis, left-sided, pancolitis), bloody stools/day (**Truelove-Witts**), ESR/CRP/albumin, rule out *C. diff* & CMV, TB/Hep B.',
      assess: 'Separate mild–moderate outpatient UC vs **acute severe UC (≥6 bloody stools/d + fever/tachycardia/anemia)**.',
      plan: 'Distal mild-mod → **rectal + oral mesalamine**; Mod-severe → **anti-TNF, vedolizumab, ustekinumab, or JAKi (tofacitinib/upadacitinib)** after steroid induction.',
      followUp: 'Monitor renal function (rare **mesalamine interstitial nephritis**!), VTE/lipids (JAKi), and mucosal healing.',
    },
    pointToPoint: [
      '**Sulfasalazine vs Mesalamine**: Sulfasalazine adds **sulfapyridine** → sulfa rash, **reversible oligospermia**, folate depletion (supplement **folic acid 1 mg/d**); **mesalamine** avoids sulfa SEs!',
      '**VTE prophylaxis**: All hospitalized UC flares require **LMWH/UFH** (even with mild rectal bleeding!).',
      '**JAK inhibitors (tofacitinib/upadacitinib)**: Reserve after anti-TNF failure — **boxed warnings: MACE, VTE, malignancy, serious infections & shingles** (give **RZV/Shingrix**!).',
    ],
    monitoring: [
      'SCr annually on 5-ASAs; lipid panel + CBC/LFTs on JAKi; stool calprotectin q3–6 mo.',
    ],
  },
  pancreatitis: {
    id: 'pancreatitis',
    focusLine: 'Balanced Fluid Resuscitation, Early Feeding & Enzyme Replacement',
    keyMetrics: [
      { label: 'Diagnostic Criteria', value: '2 of 3', detail: 'Pain · Lipase ≥3× ULN · Imaging' },
      { label: 'Preferred Fluid', value: 'Lactated Ringer’s', detail: '5–10 mL/kg/h (avoid overload!)' },
      { label: 'Early Nutrition', value: 'Within 24–48 h', detail: 'PO/EN beats prolonged NPO + PN!' },
      { label: 'Prophy Antibiotics', value: 'NOT Indicated', detail: 'Unless proven infected necrosis' },
    ],
    ppcp: {
      collect: 'Lipase/amylase (≥3× ULN), gallstones/RUQ US, **triglycerides**, alcohol history, Ca²⁺, **drug triggers**, severity (BISAP/organ failure).',
      assess: 'Screen common **drug-induced culprits**: valproate, azathioprine/6-MP, **GLP-1 RAs**, didanosine, thiazides, furosemide, sulfonamides, estrogens.',
      plan: 'Goal-directed **LR hydration** + multimodal analgesia (acetaminophen/IV opioids) + **early low-fat oral/enteral feeding**; chronic EPI → **pancreatic enzymes (Creon)** WITH meals.',
      followUp: 'Stop offending drugs, address alcohol/gallstones (early cholecystectomy), manage TG <500 mg/dL.',
    },
    pointToPoint: [
      '**No prophylactic antibiotics** in sterile severe or necrotizing pancreatitis! Reserve **carbapenem** only for confirmed/strongly suspected **infected necrosis**.',
      '**Hypertriglyceridemic pancreatitis (TG >1,000 mg/dL)**: Acute **IV regular insulin drip** ± plasmapheresis + long-term fibrate/omega-3.',
      '**Chronic Pancreatitis / EPI**: Dose **pancrelipase WITH every meal & snack** (never crush/chew!); add PPI if using non-enteric-coated tablets.',
    ],
    monitoring: [
      'Urine output, hematocrit, BUN trend (falling = good perfusion), blood glucose, Ca²⁺, and stool steatorrhea.',
    ],
  },
  hepatitis: {
    id: 'hepatitis',
    focusLine: 'HBV Serology Interpretation, HCV DAA Cure & Cirrhosis Traps',
    keyMetrics: [
      { label: 'HCV DAA Cure (SVR12)', value: '>95%', detail: '8–12 wk pan-genotypic oral regimens' },
      { label: 'HBV High-Barrier', value: 'Entecavir / TDF', detail: 'Or TAF (safer renal/bone profile)' },
      { label: 'SBP Fluid Threshold', value: 'PMN ≥250/mm³', detail: 'Cefotaxime 2 g IV q8h + albumin!' },
      { label: 'Ascites Diuretic Ratio', value: '100 : 40 mg', detail: 'Spironolactone : Furosemide daily' },
    ],
    ppcp: {
      collect: 'HBV panel (**HBsAg, anti-HBs, anti-HBc IgM/IgG**), HCV Ab + **RNA viral load**, FIB-4/elastography, Child-Pugh & **MELD-Na**, meds/alcohol/HIV.',
      assess: 'Separate acute vs chronic HBV, **reactivation risk before chemo/anti-TNF**, and screen **PPI/acid-reducer DDIs** before starting HCV DAAs!',
      plan: 'HCV → pan-genotypic DAA (**sofosbuvir/velpatasvir** or **glecaprevir/pibrentasvir**). HBV → **TAF, TDF, or entecavir** (lifetime if cirrhosis!).',
      followUp: 'HCV SVR12 check at **12 wk post-treatment**; HCC ultrasound **q6 mo** if cirrhotic; check **Hep A/B vaccines**.',
    },
    pointToPoint: [
      '**Cirrhosis Ascites**: Restrict Na⁺ <2 g/d + **spironolactone 100 mg : furosemide 40 mg** ratio. **SBP** (PMN ≥250) → **IV cefotaxime 2 g q8h** + **albumin (1.5 g/kg d1, 1 g/kg d3)**!',
      '**Hepatic Encephalopathy (HE)**: **Lactulose** titrated to **2–3 soft stools/day** + **rifaximin 550 mg BID** to prevent recurrence.',
      '**Variceal bleeding**: **Octreotide + ceftriaxone 1 g/d ×7 d** + banding; prophylaxis w/ **non-selective β-blocker** (nadolol/propranolol/carvedilol).',
      '**Fatal HCV DAA trap**: **Amiodarone + sofosbuvir** → **FATAL severe bradycardia**! Avoid **PPIs** with velpatasvir/ledipasvir if feasible; **HOLD statins** with glecaprevir/pibrentasvir.',
    ],
    monitoring: [
      'HBV: DNA viral load, ALT, eGFR (TDF), HBsAg q3–6 mo; Cirrhosis: **AFP/US q6 mo**, MELD-Na.',
    ],
    compareTable: {
      title: 'High-Yield Hepatitis B Serology Decoder',
      columns: ['Status', 'HBsAg', 'anti-HBs', 'anti-HBc'],
      rows: [
        ['Susceptible', '−', '−', '−'],
        ['Vaccinated (Immune)', '−', '+', '−'],
        ['Prior Resolved Infection', '−', '+', '+ (IgG)'],
        ['Acute Infection', '+', '−', '+ (IgM)'],
        ['Chronic Infection', '+', '−', '+ (IgG)'],
      ],
    },
  },
  epilepsy: {
    id: 'epilepsy',
    focusLine: 'ASM Therapeutic Ranges, HLA-B*1502 & Status Epilepticus',
    keyMetrics: [
      { label: 'GCSE Step 1 (0–5 m)', value: 'IV Lorazepam', detail: '0.1 mg/kg (max 4 mg) or IM midazolam' },
      { label: 'Phenytoin Range', value: '10–20 mcg/mL', detail: 'Free phenytoin: 1–2 mcg/mL!' },
      { label: 'SJS Genetic Screen', value: 'HLA-B*1502', detail: 'Asians before carbamazepine/phenytoin' },
      { label: 'Lamotrigine Rash', value: 'Slow Titration', detail: 'Cut dose 50% with valproate!' },
    ],
    ppcp: {
      collect: 'Seizure semiology (focal vs generalized), EEG/MRI, pregnancy plan, Asian ancestry (**HLA-B*1502**), liver/renal labs, baseline **CYP/OCPs/anticoagulants**.',
      assess: 'Differentiate provoked vs unprovoked seizure; verify **free phenytoin** correction when albumin is low (`C_adj = C_meas / (0.2×Alb + 0.1)`).',
      plan: 'Match spectrum: Focal → **levetiracetam, lamotrigine, oxcarbazepine**; Generalized → **valproate** (AVOID pregnancy!), **lamotrigine, levetiracetam**; Absence → **ethosuximide**.',
      followUp: 'Seizure diary, mood/bone health (Vit D/Ca²⁺ on inducers!), drug levels only at steady-state/toxicity/non-adherence.',
    },
    pointToPoint: [
      '**Strong CYP Inducers (cut OCPs/warfarin/DOACs/statins)**: **Phenytoin, carbamazepine, phenobarbital, primidone** (auto-induction with carbamazepine!).',
      '**Strong CYP Inhibitor**: **Valproate** (**doubles lamotrigine levels → SJS/TEN!**); causes **neural tube defects** (supplement **folic acid 4 mg/d** if reproductive age & avoid if possible!).',
      '**Phenytoin non-linear PK**: Small dose jumps → huge toxicity (nystagmus → ataxia → lethargy); **gingival hyperplasia**, osteomalacia, teratogenic.',
      '**Levetiracetam**: Minimal DDIs, renal adjust, **behavioral irritability/depression** (often improved with Vit B₆).',
      '**GCSE Step 2 (20–40 min)**: IV **levetiracetam (60 mg/kg)**, **fosphenytoin (20 mg PE/kg)**, or **valproate (40 mg/kg)** — all equally effective!',
    ],
    monitoring: [
      'Serum levels if toxic/breakthrough: **Carbamazepine 4–12**, **Valproate 50–100**, **Phenytoin 10–20 mcg/mL**.',
      'CBC/LFTs/Na⁺ (oxcarbazepine/CBZ → SIADH hyponatremia!), **DEXA** for chronic enzyme inducers.',
    ],
  },
  'parkinsons-disease': {
    id: 'parkinsons-disease',
    focusLine: 'Levodopa Timing, Motor Fluctuations & Safe Antipsychotics',
    keyMetrics: [
      { label: 'Gold Standard', value: 'Carbi/Levodopa', detail: 'Most effective motor control' },
      { label: 'Carbidopa Min / Day', value: '≥75 mg/day', detail: 'Blocks peripheral L-dopa nausea' },
      { label: 'Meal Separation', value: '30–60 min', detail: 'High-protein competes at BBB!' },
      { label: 'Safe Psychosis Drug', value: 'Pimavanserin', detail: 'Or low-dose quetiapine / clozapine' },
    ],
    ppcp: {
      collect: 'Motor symptoms (tremor, bradykinesia, rigidity), wearing-off / dyskinesias, orthostasis, hallucinations, impulse-control behaviors, **protein intake**.',
      assess: 'Screen offending **D₂-blocker culprits** (metoclopramide, haloperidol, prochlorperazine) mimicking/worsening PD!',
      plan: 'Early mild → **MAO-B inhibitor** (rasagiline/selegiline) or dopamine agonist (<65 yr). Disabling/older → **carbidopa/levodopa** FIRST-LINE.',
      followUp: 'Optimize "on-time" with **COMT-i (entacapone/opicapone)**, MAO-Bi, or extended-release; prevent falls & constipation.',
    },
    pointToPoint: [
      '**Protein competition**: High-protein meals block levodopa absorption — dose **30–60 min BEFORE meals** (take w/ crackers only if nauseated!).',
      '**Dopamine agonists (pramipexole, ropinirole)**: Warn of **sleep attacks** & **impulse-control disorders** (gambling, hypersexuality, shopping).',
      '**Entacapone (COMT-i)**: Extends L-dopa "on" time, causes **harmless orange-brown urine** & diarrhea; **tolcapone = fatal hepatotoxicity**.',
      '**PD Psychosis**: **AVOID typicals & risperidone/olanzapine**! Use **pimavanserin** (5-HT₂A inverse agonist), **quetiapine**, or **clozapine**.',
      '**NEVER stop L-dopa abruptly**: Triggers fatal **Parkinsonism-Hyperpyrexia Syndrome** (NMS-like).',
    ],
    monitoring: [
      'Orthostatic BP, falls, hallucinations, sleepiness, dyskinesia vs wearing-off diary.',
    ],
  },
  'alzheimers-disease': {
    id: 'alzheimers-disease',
    focusLine: 'AChEI vs Memantine Stages & Anticholinergic Deprescribing',
    keyMetrics: [
      { label: 'Mild–Mod 1st-Line', value: 'AChEI', detail: 'Donepezil, rivastigmine, galantamine' },
      { label: 'Mod–Severe Add-On', value: 'Memantine', detail: 'NMDA antagonist (target 10 mg BID)' },
      { label: 'MMSE Mild Range', value: '20–24 / 30', detail: 'Mod: 10–19 · Severe: <10' },
      { label: 'Dosing Trap', value: 'Deprescribe', detail: 'Stop diphenhydramine, TCAs, benzos' },
    ],
    ppcp: {
      collect: 'MMSE/MoCA baseline, ADL/IADL function, caregiver burden, reversible causes (B₁₂, TSH, depression, delirium), **anticholinergic burden**.',
      assess: 'Eliminate cognitive-impairing meds (**Beers Criteria**) before initiating symptomatic dementia drugs.',
      plan: 'Mild–mod → **donepezil 5 → 10 mg QHS** (or rivastigmine patch/galantamine); Mod–severe → add **memantine** (synergistic!).',
      followUp: 'Assess realistic goals (modest stabilization, NOT cure) at **3–6 mo**; avoid antipsychotic overuse for wandering.',
    },
    pointToPoint: [
      '**AChEI adverse effects**: GI nausea/diarrhea (take w/ meals!), vivid dreams/insomnia (switch to AM), **bradycardia / AV block / syncope**.',
      '**Rivastigmine transdermal patch**: Fewer GI side effects; rotate site daily (NEVER cut!).',
      '**Memantine**: Renal adjust (**max 5 mg BID** if CrCl <30 mL/min); dizziness, headache, constipation — well tolerated!',
      '**Antipsychotic Boxed Warning**: **↑Mortality & stroke** in dementia-related psychosis — prioritize non-pharmacologic behavioral care!',
    ],
    monitoring: [
      'Pulse/syncope (AChEI), weight/appetite, caregiver stress, and MMSE trend q6–12 mo.',
    ],
  },
  migraine: {
    id: 'migraine',
    focusLine: 'Triptan Contraindications, MOH Caps & Prophylaxis Triggers',
    keyMetrics: [
      { label: 'Preventive Trigger', value: '≥4 days/mo', detail: 'Or severe disability/acute overuse' },
      { label: 'Triptan Max / Mo', value: '<10 days/mo', detail: 'Prevent Medication Overuse HA' },
      { label: 'NSAID/APAP Cap', value: '<15 days/mo', detail: 'Limit rebound headache cycle' },
      { label: 'Prophylaxis Trial', value: '8–12 wk', detail: 'Before declaring failure' },
    ],
    ppcp: {
      collect: 'Headache days/mo, aura/red flags (**SNOOP10**), acute drug days/mo, CV risk/CAD/uncontrolled HTN, pregnancy status.',
      assess: 'Distinguish mild–mod (NSAID/APAP) vs mod–severe (triptan/gepant/lasmiditan) and check **CV contraindications** before triptans.',
      plan: 'Acute → give early in attack (+ metoclopramide if nauseated!). Prophylaxis → **propranolol, topiramate, amitriptyline, valproate, candesartan, or CGRP mAb/gepant**.',
      followUp: 'Goal = **≥50% reduction** in monthly migraine days within 2–3 mo; track trigger diary.',
    },
    pointToPoint: [
      '**Triptan absolute CONTRAINDICATIONS**: **Ischemic heart disease/MI, stroke/TIA, uncontrolled HTN, hemiplegic/basilar migraine, peripheral vascular disease**! (Use **gepants [rimegepant/ubrogepant]** or **lasmiditan** instead!)',
      '**Ergotamine / DHE**: Do **NOT give within 24 h of a triptan** (severe vasospasm!).',
      '**Topiramate pearls**: Great for **obese patients** (wt loss!), causes **paresthesias, kidney stones, cognitive fog ("dopamax"), & cleft palate** (teratogenic!).',
      '**Lasmiditan**: **8-hour driving restriction** post-dose (5-HT₁F agonist, zero vasoconstriction).',
    ],
    monitoring: [
      'Monthly headache calendar, BP/HR (β-blocker), acute-rescue frequency, pregnancy test (topiramate/valproate).',
    ],
  },
  'stroke-neuro': {
    id: 'stroke-neuro',
    focusLine: 'Neurovascular Recovery, Spasticity & Post-Stroke Prevention',
    keyMetrics: [
      { label: 'Post-Stroke BP', value: '<130/80 mmHg', detail: 'ACEi/ARB + thiazide preferred' },
      { label: 'LDL Target', value: '<70 mg/dL', detail: 'High-intensity statin for ASCVD' },
      { label: 'Minor Stroke DAPT', value: '21 days', detail: 'ASA + clopidogrel, then mono' },
      { label: 'DOAC Restart (AFib)', value: '1–14 days', detail: 'Delay longer if large infarct' },
    ],
    ppcp: {
      collect: 'Stroke subtype (small-vessel, large-artery, cardioembolic), dysphagia/aspiration risk, mobility/spasticity, post-stroke depression, adherence.',
      assess: 'Verify anticoagulation vs antiplatelet indication, swallow-safe formulations, and fall/bleeding hazards.',
      plan: 'Long-term **BP + statin + antithrombotic** + glycemic/smoking control; treat post-stroke depression (SSRI) & spasticity (baclofen/tizanidine).',
      followUp: 'Screen cognition, PHQ-9 mood, dysphagia, bleeding, and home BP log at every clinic visit.',
    },
    pointToPoint: [
      '**STOP short-term DAPT after 21 days** in minor stroke/high-risk TIA (longer DAPT ↑major bleeding without extra stroke protection!).',
      '**Depression post-stroke**: **SSRIs** improve mood & may aid motor rehab (monitor hyponatremia & bleeding with antiplatelets).',
      '**Spasticity**: **Baclofen** (taper slowly — abrupt stop → rebound seizures/hyperthermia!) or **tizanidine** (CYP1A2; **AVOID ciprofloxacin/fluvoxamine**).',
    ],
    monitoring: [
      'BP, lipids (4–12 wk), HbA1c, PHQ-9 depression screen, fall risk & swallowing safety.',
    ],
  },
  schizophrenia: {
    id: 'schizophrenia',
    focusLine: 'FGA vs SGA Side-Effect Matrix, Clozapine ANC & NMS/TD',
    keyMetrics: [
      { label: 'Clozapine Stop ANC', value: '<1,000 /μL', detail: 'General pop (<500 if BEN)' },
      { label: 'NMS Classic Clue', value: 'Lead-Pipe Rigidity', detail: '+ Fever, ↑CK, autonomic instability' },
      { label: 'Adequate Trial', value: '4–6 wk', detail: 'Clozapine after 2 failed trials' },
      { label: 'Metabolic Check', value: 'Wt / BG / Lipid', detail: 'Baseline, 12 wk, then annually' },
    ],
    ppcp: {
      collect: 'Positive/negative/cognitive symptoms, adherence (**LAI candidacy!**), BMI/waist/A1C/lipids, ECG/QTc, **EPS/AIMS** score, smoking status.',
      assess: 'Identify **treatment-resistant schizophrenia** (≥2 adequate trials → **clozapine**!) and monitor severe metabolic/extrapyramidal risks.',
      plan: 'Start single **SGA** (avoid polypharmacy!) matching side-effect profile; convert non-adherent patients to **long-acting injectable (LAI)**.',
      followUp: 'Fasting BG/lipids at **12 wk & yearly**, AIMS exam q6–12 mo, **REMS ANC** tracking for clozapine.',
    },
    pointToPoint: [
      '**Clozapine (ONLY drug reducing suicidality + gold standard in TRS)**: Boxed warnings — **AGRANULOCYTOSIS**, **seizures**, **myocarditis**, **orthostasis**, severe **constipation/ileus**. **Smoking ↑CYP1A2** — stopping smoking causes toxicity!',
      '**High metabolic risk**: **Clozapine & olanzapine** (worst!) > quetiapine/risperidone > **aripiprazole/ziprasidone/lurasidone** (weight-neutral!).',
      '**Prolactin elevation**: **Risperidone & paliperidone** (highest!) + FGAs → galactorrhea, amenorrhea, osteoporosis.',
      '**NMS (EMERGENCY)**: Stop antipsychotic, cool, IV fluids, **dantrolene or bromocriptine**.',
      '**Tardive Dyskinesia**: Lip-smacking/tongue movements — treat with **VMAT2 inhibitors (valbenazine, deutetrabenazine)**.',
    ],
    monitoring: [
      'AIMS scale q6mo (FGA) / q12mo (SGA); weight at baseline/4/8/12 wk; QTc (ziprasidone/haloperidol IV).',
    ],
    compareTable: {
      title: 'Antipsychotic Side-Effect Matrix (Relative Risk)',
      columns: ['Drug', 'EPS', 'Metabolic / Wt', 'Prolactin', 'QTc / Sedation'],
      rows: [
        ['Haloperidol (FGA)', '+++', '+', '+++', '++ / Low'],
        ['Risperidone (SGA)', '++', '++', '+++', '+ / Mod'],
        ['Olanzapine (SGA)', '+', '+++', '+', '+ / High'],
        ['Quetiapine (SGA)', '0/+', '++', '0', '+ / High'],
        ['Aripiprazole (SGA)', '+', '0/+', '↓', '0 / Low'],
        ['Clozapine (SGA)', '0', '+++', '0', '+ / High (ANC!)'],
      ],
    },
  },
  depression: {
    id: 'depression',
    focusLine: 'Full-Trial Duration, MAOI Washout & Serotonin Syndrome',
    keyMetrics: [
      { label: 'Onset of Response', value: '4–6 wk', detail: 'Max benefit at 6–12 wk' },
      { label: '1st-Episode Duration', value: '6–9 mo', detail: 'Continue past remission (≥2 yr recurrent)' },
      { label: 'SSRI → MAOI Washout', value: '14 days', detail: '5 WEEKS for FLUOXETINE!' },
      { label: 'Suicide Black Box', value: 'Age ≤24 yr', detail: 'Close monitoring wks 1–4' },
    ],
    ppcp: {
      collect: 'PHQ-9 / **SIGECAPS**, **suicide risk**, bipolar screen (**MDQ** — avoid unopposed antidepressant!), prior response, sexual/weight prefs, interacting drugs.',
      assess: 'Rule out hypothyroidism, anemia, substance use, **bipolar disorder**, and CYP2D6/QTc traps.',
      plan: 'FIRST-LINE: **SSRI, SNRI, bupropion, or mirtazapine** (+ CBT!). Reserve TCAs & MAOIs for refractory cases.',
      followUp: 'Assess **safety/suicidality at 1–2 wk**, efficacy at **4–6 wk**, and taper slowly (esp. **paroxetine/venlafaxine**) on stop.',
    },
    pointToPoint: [
      '**MANDATORY Washouts**: Most SSRIs/SNRIs ↔ MAOIs = **14 days**; **FLUOXETINE → MAOI = 5 WEEKS** (active norfluoxetine t½ ~7–16 d!).',
      '**Bupropion**: Zero sexual SEs & weight-neutral/loss; **CONTRAINDICATED in seizures, bulimia/anorexia, abrupt alcohol/benzo withdrawal**!',
      '**Mirtazapine**: Sedation + **↑appetite/weight** (great for elderly/cancer cachexia!).',
      '**Citalopram max dose**: **40 mg/d** (**20 mg/d** if >60 yr or hepatic impairment) — **QT prolongation**!',
      '**Serotonin syndrome** (clonus + hyperreflexia + agitation + hyperthermia): Stop serotonergic drugs, give benzos ± **cyproheptadine**.',
    ],
    monitoring: [
      'PHQ-9, suicidal ideation (wks 1–4!), BP (venlafaxine/duloxetine), Na⁺ (elderly SSRI SIADH).',
    ],
  },
  'bipolar-disorder': {
    id: 'bipolar-disorder',
    focusLine: 'Lithium Window, Lamotrigine Titration & Lab Schedules',
    keyMetrics: [
      { label: 'Lithium Acute Range', value: '0.8–1.2 mEq/L', detail: 'Maintenance: 0.6–0.8 (12 h trough)' },
      { label: 'Lithium Toxic Level', value: '>1.5 mEq/L', detail: '>2.5 mEq/L = dialysis / EMERGENCY' },
      { label: 'Valproate Range', value: '50–125 mcg/mL', detail: 'Acute mania 80–125; avoid preg' },
      { label: 'Lamotrigine Role', value: 'Depression Maint', detail: 'Poor for acute mania!' },
    ],
    ppcp: {
      collect: 'Mood polarity (mania vs depression vs mixed), suicide risk, **TSH/SCr/Ca²⁺/ECG** (Li), **CBC/LFTs/pregnancy** (valproate), baseline BMI/lipids.',
      assess: 'Differentiate Bipolar I vs II and screen **antidepressant-induced mania switching**.',
      plan: 'Acute mania → **lithium, valproate, or SGA** (quetiapine/aripiprazole/risperidone). Bipolar depression → **quetiapine, lurasidone, lamotrigine, or cariprazine**.',
      followUp: 'Lithium trough **5 days after start/change (drawn 12 h post-dose)**, then q3–6 mo; TSH/SCr/Ca²⁺ q6–12 mo.',
    },
    pointToPoint: [
      '**Lithium Toxicity Triggers (AVOID!)**: **NSAIDs** (aspirin/sulindac safer), **ACEi/ARB**, **thiazides** (strongest ↑Li!), **dehydration / low Na⁺ diet**. Maintain consistent Na⁺ & water intake!',
      '**Lithium organ pearls**: **Gold standard anti-suicidal**; causes **fine tremor, nephrogenic DI (treat w/ amiloride!), hypothyroidism, hyperparathyroidism, Ebstein anomaly** (pregnancy).',
      '**Lamotrigine SJS titration**: Start **25 mg/d ×2 wk → 50 mg/d ×2 wk** (cut in **HALF** with valproate; **DOUBLE** with carbamazepine!). Stop immediately on new rash!',
      '**Valproate traps**: Pancreatitis, **hepatotoxicity**, **thrombocytopenia**, weight gain, **PCOS**, and **severe neural tube defects**.',
    ],
    monitoring: [
      'Lithium: **12 h trough**, SCr/eGFR, TSH, Ca²⁺, weight; Valproate: trough, CBC/Plt, LFTs, NH₃ (if confused).',
    ],
  },
  'anxiety-disorders': {
    id: 'anxiety-disorders',
    focusLine: 'SSRI/SNRI Foundation, Start-Low Rule & Benzodiazepine Traps',
    keyMetrics: [
      { label: '1st-Line Chronic Tx', value: 'SSRI / SNRI', detail: '+ CBT (start at ½ usual dose!)' },
      { label: 'Full Anxiolytic Trial', value: '8–12 wk', detail: 'Early jitteriness resolves in 1–2 wk' },
      { label: 'Benzo Role', value: '≤2–4 wk Bridge', detail: 'AVOID long-term (dependence/falls)' },
      { label: 'PTSD Nightmares', value: 'Prazosin', detail: 'α₁-blocker (monitor orthostasis)' },
    ],
    ppcp: {
      collect: 'GAD-7 score, panic/PTSD/OCD subtype, substance/alcohol history, caffeine/stimulants, sleep hygiene, thyroid status.',
      assess: 'Separate episodic performance anxiety (propranolol) from chronic GAD/PD/SAD/PTSD needing maintenance therapy.',
      plan: 'FIRST-LINE: **Sertraline, escitalopram, paroxetine, venlafaxine ER, duloxetine** (**start low to prevent jitteriness!**); add **buspirone** for non-sedating GAD.',
      followUp: 'Continue **≥12 mo post-remission**; taper SSRIs/SNRIs & benzos slowly to avoid withdrawal/rebound.',
    },
    pointToPoint: [
      '**Buspirone**: Non-habit forming, zero sedation/respiratory depression; **takes 2–4 wk** to work — useless PRN & poor after heavy benzo use!',
      '**Benzodiazepines**: **AVOID in elderly (Beers), PTSD (worsens outcomes!), and AUD/OUD**; always taper slowly to prevent **withdrawal seizures**.',
      '**Beta-blocker (propranolol 10–40 mg)**: For **performance/stage-fright anxiety only** (take 30–60 min pre-event).',
      '**Hydroxyzine**: Short-term PRN option, but **strong anticholinergic/sedating** — avoid in ≥65 yr.',
    ],
    monitoring: [
      'GAD-7 trend, initial activation/suicidality (wks 1–4), falls/sedation if benzo bridge used.',
    ],
  },
  'breast-cancer': {
    id: 'breast-cancer',
    focusLine: 'Receptor Subtypes, Cardiotoxicity & Endocrine Therapy',
    keyMetrics: [
      { label: 'HER2+ Targeted', value: 'Trastuzumab', detail: 'Monitor LVEF q3 mo (reversible)' },
      { label: 'Doxorubicin Lifetime', value: '≤450–550 mg/m²', detail: 'Irreversible free-radical HF!' },
      { label: 'Tamoxifen CYP Trap', value: 'Avoid CYP2D6i', detail: 'NO paroxetine/fluoxetine!' },
      { label: 'Adjuvant Endocrine', value: '5–10 years', detail: 'AI (post-men) vs tamoxifen' },
    ],
    ppcp: {
      collect: 'ER/PR/HER2 receptor status, menopausal status, BRCA1/2, baseline **LVEF (echo/MUGA)**, **DEXA**, CBC/LFTs, CYP2D6 antidepressants.',
      assess: 'Verify receptor-driven regimen + cardiac/bone/thromboembolic risk profile.',
      plan: 'ER+/PR+ pre-menopausal → **tamoxifen**; post-menopausal → **aromatase inhibitor (anastrozole/letrozole/exemestane)** (± **CDK4/6i**). HER2+ → **trastuzumab/pertuzumab**.',
      followUp: 'LVEF q3 mo on HER2 therapy; DEXA on AIs (+ bisphosphonate/denosumab); gynecologic check on tamoxifen.',
    },
    pointToPoint: [
      '**Tamoxifen** (needs **CYP2D6** → endoxifen!): **AVOID strong CYP2D6 inhibitors (paroxetine, fluoxetine, bupropion)** — use **venlafaxine** for hot flashes! Risks: **VTE, endometrial cancer, cataracts**.',
      '**Aromatase inhibitors (AI)**: **Post-menopausal ONLY**! Cause **arthralgias & accelerated osteoporosis** (give Ca²⁺ + Vit D ± bisphosphonate).',
      '**Anthracyclines (doxorubicin)**: Cumulative **irreversible HF** (protect w/ **dexrazoxane**); **red urine**, extravasation vesicant!',
      '**CDK4/6 inhibitors (palbociclib/ribociclib)**: **Neutropenia** (hold/reduce per ANC); **ribociclib = QTc prolongation**.',
    ],
    monitoring: [
      'Echo/MUGA q3 mo (HER2/anthracycline), DEXA (AI), CBC (CDK4/6i), annual pelvic exam (tamoxifen).',
    ],
  },
  'lung-cancer': {
    id: 'lung-cancer',
    focusLine: 'NSCLC Driver Mutations, Immunotherapy irAEs & Cisplatin Rules',
    keyMetrics: [
      { label: 'Actionable Drivers', value: 'EGFR / ALK / ROS1', detail: 'Test ALL non-squamous NSCLC!' },
      { label: 'Pemetrexed Guard', value: 'B₁₂ + Folate + Dex', detail: 'Prevents fatal cytopenia & rash' },
      { label: 'Osimertinib Side FX', value: 'Rash / QTc / ILD', detail: '3rd-gen EGFR (covers T790M)' },
      { label: 'Cisplatin Toxicity', value: 'Nephro + Oto + N/V', detail: 'Aggressive IV NS hydration!' },
    ],
    ppcp: {
      collect: 'Histology (NSCLC vs SCLC), molecular panel (**EGFR, ALK, ROS1, BRAF, PD-L1**), smoking history, renal/hepatic/PFTs, autoimmune history.',
      assess: 'Determine driver-mutation targeted oral therapy vs PD-1/PD-L1 immunotherapy vs platinum doublet.',
      plan: 'SCLC → **etoposide + platinum** (+ anti-PD-L1 in extensive). NSCLC driver+ → **oral TKI** (e.g., osimertinib, alectinib).',
      followUp: 'Screen **immune-related adverse events (irAEs)** across EVERY organ (thyroid, lung, colon, liver, adrenal) on ICIs!',
    },
    pointToPoint: [
      '**Cisplatin vs Carboplatin**: **Cisplatin** = severe **nephro/oto/neurotoxicity & high CINV** (dose by mg/m² + aggressive hydration!). **Carboplatin** = **myelosuppression/thrombocytopenia** (dose by **Calvert AUC formula**).',
      '**Checkpoint inhibitors (pembrolizumab, nivolumab, atezolizumab)**: Treat Grade 2–4 **irAEs** (pneumonitis, colitis, hepatitis, thyroiditis) with **drug hold + systemic corticosteroids** (NOT antibiotics unless infection!).',
      '**Pemetrexed**: **MANDATORY Vitamin B₁₂ IM + folic acid PO** (start 7 d prior) + dexamethasone to prevent severe toxicity.',
    ],
    monitoring: [
      'CBC, SCr/Mg²⁺/K⁺, TSH/FT4 & LFTs before every ICI cycle; audiometry (cisplatin); ECG (osimertinib).',
    ],
  },
  'colorectal-cancer': {
    id: 'colorectal-cancer',
    focusLine: 'FOLFOX/FOLFIRI Toxicity Traps, DPYD/UGT1A1 & Biologics',
    keyMetrics: [
      { label: 'Oxaliplatin Classic', value: 'Cold Neuropathy', detail: 'Avoid cold drinks/touch ×3–5 d' },
      { label: 'Irinotecan Diarrhea', value: 'Atropine / Lop', detail: 'Early cholinergic vs late severe' },
      { label: 'Anti-EGFR Rule', value: 'KRAS/NRAS WT', detail: 'Ineffective if RAS-mutated!' },
      { label: '5-FU Toxicity Enzyme', value: 'DPD (DPYD)', detail: 'Deficiency → fatal mucositis/ANC' },
    ],
    ppcp: {
      collect: 'Stage, **RAS/BRAF/MSI-H** status, sidedness (left vs right colon!), CBC/LFTs/CrCl, baseline neuropathy, **warfarin** (capecitabine ↑↑INR!).',
      assess: 'Verify **MSI-H/dMMR** (responds to immunotherapy!) and **left-sided RAS wild-type** before cetuximab/panitumumab.',
      plan: 'Adjuvant Stage III → **FOLFOX** or **CAPEOX**. Metastatic → **FOLFOX/FOLFIRI ± bevacizumab or anti-EGFR**.',
      followUp: 'Screen **hand-foot syndrome** (capecitabine), acneiform rash (anti-EGFR), and BP/proteinuria/wound healing (**bevacizumab**).',
    },
    pointToPoint: [
      '**Capecitabine + Warfarin (BOXED WARNING)**: Massive **↑INR / FATAL BLEEDING** — switch to LMWH or check INR q3–7 d!',
      '**Oxaliplatin**: **Acute cold-triggered laryngospasm/dysesthesia** + cumulative peripheral sensory neuropathy.',
      '**Irinotecan**: **Early diarrhea** (<24 h, cholinergic → **IV/SC atropine**) vs **late diarrhea** (>24 h → aggressive **high-dose loperamide**!). **UGT1A1*28** → ↑neutropenia.',
      '**Bevacizumab (anti-VEGF)**: **HOLD 4–6 wk before/after surgery** (wound dehiscence, GI perforation, HTN, proteinuria, arterial VTE!).',
    ],
    monitoring: [
      'BP/urine protein (bevacizumab), INR (capecitabine+warfarin), neuropathy, palms/soles (hand-foot), diarrhea.',
    ],
  },
  'chemo-adverse-effects': {
    id: 'chemo-adverse-effects',
    focusLine: 'Antidotes, Dose-Limiting Toxicities & Extravasation',
    keyMetrics: [
      { label: 'Febrile Neutropenia', value: 'T ≥38.3°C', detail: 'OR ≥38°C ×1 h + ANC <500/μL!' },
      { label: 'MTX Rescue Window', value: '24 h (Leucovorin)', detail: 'Also alkalinize urine + hydrate' },
      { label: 'Cyclophosphamide Guard', value: 'MESNA + Fluids', detail: 'Prevents hemorrhagic cystitis' },
      { label: 'Bleomycin O₂ Trap', value: 'Limit FiO₂', detail: 'Prevents fatal pulmonary fibrosis' },
    ],
    ppcp: {
      collect: 'Regimen/cycle day, nadir window (**7–14 d** most drugs; late 4–6 wk for nitrosoureas/mitomycin), temp, ANC, cumulative anthracycline/bleomycin dose.',
      assess: 'Identify **oncologic emergencies** (febrile neutropenia, TLS, hypercalcemia, spinal cord compression, extravasation).',
      plan: 'Febrile neutropenia → **IV anti-pseudomonal β-lactam (cefepime, pip/tazo, meropenem) ≤1 h**! Add vancomycin only for catheter/skin/instability/MRSA.',
      followUp: 'Document cumulative lifetime doses and apply **rescue antidotes / protectants** proactively.',
    },
    pointToPoint: [
      '**Cytoprotectants**: **Dexrazoxane** (doxorubicin cardiotoxicity & extravasation), **MESNA** (ifosfamide/cyclophosphamide acrolein cystitis), **Leucovorin** (methotrexate), **Rasburicase** (TLS uric acid — **screen G6PD!**).',
      '**Vinca alkaloids (vincristine)**: **FATAL IF GIVEN INTRATHECALLY** (dispense in minibag only, never syringe!); **dose-limiting neuropathy + severe constipation**.',
      '**Extravasation**: **Anthracyclines** → **COLD compress + dexrazoxane**; **Vinca alkaloids** → **WARM compress + hyaluronidase**.',
    ],
    monitoring: [
      'CBC/ANC before each cycle; uric acid/PO₄³⁻/K⁺/Ca²⁺ daily during high-risk **tumor lysis syndrome (TLS)**.',
    ],
    compareTable: {
      title: 'Classic Chemotherapy Organ Toxicities & Antidotes',
      columns: ['Drug', 'Signature Toxicity', 'Protective Agent / Antidote'],
      rows: [
        ['Doxorubicin', 'Irreversible CHF (dilated CM)', 'Dexrazoxane (max 450–550 mg/m²)'],
        ['Cyclophosphamide / Ifosfamide', 'Hemorrhagic cystitis (acrolein)', 'MESNA + aggressive hydration'],
        ['Methotrexate (high-dose)', 'Myelosuppression, mucositis, AKI', 'Leucovorin + NaHCO₃ alkalinization'],
        ['Cisplatin', 'Nephro-/oto-/neurotoxicity', 'IV 0.9% NaCl hydration (amifostine rare)'],
        ['Bleomycin', 'Pulmonary fibrosis', 'Keep FiO₂ low; monitor DLCO'],
        ['Vincristine', 'Peripheral neuropathy / ileus', 'Bowel regimen; NEVER intrathecal!'],
      ],
    },
  },
  'supportive-cancer-care': {
    id: 'supportive-cancer-care',
    focusLine: 'CINV Risk Tiers, Equianalgesic Opioids & Pain/Bone Care',
    keyMetrics: [
      { label: 'High Emetic CINV', value: '4-Drug Regimen', detail: 'NK-1 + 5-HT₃ + Dex + Olanzapine' },
      { label: 'Morphine PO : IV', value: '3 : 1 Ratio', detail: '30 mg PO ≈ 10 mg IV' },
      { label: 'Opioid Cross-Tol.', value: 'Reduce 25–50%', detail: 'When rotating between opioids' },
      { label: 'G-CSF Trigger', value: '≥20% FN Risk', detail: 'Start 24–72 h post-chemo' },
    ],
    ppcp: {
      collect: 'Emetogenic risk (HEC/MEC/LEC), pain type (nociceptive vs neuropathic), **bowel status**, renal/hepatic function, FN risk, bone metastases.',
      assess: 'Separate **acute (<24 h)** vs **delayed (24–120 h)** CINV and screen opioid-induced constipation (**OIC**) + respiratory risk.',
      plan: 'Match CINV prophylaxis **30–60 min pre-chemo**; treat severe cancer pain with scheduled + breakthrough opioid (**10–20% of 24 h TDD**) + **standing laxative**!',
      followUp: 'Reassess pain score, sedation, bowel movements (≥1 q1–2 d), and osteonecrosis of jaw (**ONJ** dental check before zoledronate/denosumab!).',
    },
    pointToPoint: [
      '**HEC CINV (e.g., cisplatin, AC)**: **NK-1 RA** (aprepitant/fosaprepitant) + **5-HT₃ RA** (palonosetron/ondansetron) + **dexamethasone** + **olanzapine (2.5–10 mg)**. (**Dolasetron IV** contraindicated — QTc!)',
      '**Standing bowel regimen (ALWAYS w/ opioids!)**: **Senna/bisacodyl (stimulant) + PEG 3350 (osmotic)**. **Docusate alone is ineffective!** For refractory OIC → **PAMORA (methylnaltrexone, naloxegol)**.',
      '**Bone-modifying agents (metastatic)**: **Zoledronic acid** or **denosumab** (+ Ca²⁺/Vit D) — screen **hypocalcemia & ONJ** (dental exam first!).',
      '**Avoid meperidine & mixed agonists** for chronic cancer pain (normeperidine neurotoxicity/seizures!).',
    ],
    monitoring: [
      'Pain/sedation, RR, bowel movements, serum Ca²⁺/SCr (bisphosphonates), QTc (5-HT₃/olanzapine).',
    ],
    compareTable: {
      title: 'Quick Opioid Equianalgesic Conversion Table',
      columns: ['Opioid', 'IV / SC Dose', 'PO Dose', 'Clinical Pearl'],
      rows: [
        ['Morphine', '10 mg', '30 mg', 'Active M6G builds in CKD — avoid in severe AKI/CKD!'],
        ['Hydromorphone', '1.5 mg', '7.5 mg', 'Safer choice in renal impairment'],
        ['Oxycodone', '—', '20 mg', 'Preferred oral alternative to morphine'],
        ['Fentanyl', '0.1 mg (100 mcg)', 'Patch (25 mcg/h ≈ 60 mg OME)', 'Safest in ESRD; heat ↑release; not opioid-naive!'],
      ],
    },
  },
};
