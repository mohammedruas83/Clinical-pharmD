import { DetailedChapterData } from './detailedNotesA';

export const DETAILED_NOTES_D: Record<string, DetailedChapterData> = {
  gerd: {
    pathoFlowTitle: 'Lower Esophageal Sphincter Failure & Mucosal Acid Injury in GERD',
    pathoStages: [
      { stage: 'Barrier Loss', title: 'Transient LES Relaxation (TLESR) or Hiatal Hernia', detail: 'Inappropriate relaxation of the lower esophageal sphincter or weakened crural diaphragm eliminates the anti-reflux barrier.' },
      { stage: 'Reflux', title: 'Acid & Pepsin Backflow into Distal Esophagus', detail: 'Gastric HCl, pepsin, and bile acids reflux proximally—worsened by lying flat, large fatty meals, obesity, and drugs (CCBs, nitrates, anticholinergics).' },
      { stage: 'Injury', title: 'Esophageal Mucosal Inflammation & Erosions', detail: 'Prolonged acid contact time (pH <4.0) destroys stratified squamous epithelium, provoking sensory nerve pain and erosive esophagitis.', drugTarget: 'PPIs (omeprazole/pantoprazole — irreversible H+/K+-ATPase block!)' },
      { stage: 'Chronic', title: 'Stricture or Barrett Esophagus (Metaplasia)', detail: 'Chronic healing replaces squamous mucosa with intestinal columnar epithelium (Barrett esophagus), raising esophageal adenocarcinoma risk.' },
      { stage: 'Step-Down', title: 'Maintenance & Long-Term Deprescribing Audit', detail: 'After 8 weeks of healing therapy, step down to lowest effective dose or on-demand therapy when safe to limit long-term PPI risks.', drugTarget: 'Alginates / Antacids / H2RAs (famotidine) for mild/breakthrough' }
    ],
    detailedPathoNarrative: 'Proton pump inhibitors (PPIs) are prodrugs that require an acidic canalicular environment AND actively secreting parietal proton pumps to bind irreversibly. That pharmacokinetic rule drives the #1 counseling point: ALWAYS take PPIs 30–60 minutes BEFORE breakfast (or largest meal)! Unlike H2-receptor antagonists (famotidine), PPIs do NOT develop rapid tachyphylaxis and achieve far superior 8-week erosive esophagitis healing (~85–95% vs ~50%).',
    etiologyBullets: [
      'Lifestyle/Mechanical: Obesity (elevated intra-abdominal pressure), hiatal hernia, late-night/large fatty meals, smoking, alcohol, chocolate, peppermint, caffeine.',
      'Drug-Induced Reflux Triggers: Calcium channel blockers, nitrates, anticholinergics, benzodiazepines, theophylline, progesterone.',
      'Direct Pill-Esophagitis Causes: Bisphosphonates (alendronate), NSAIDs, doxycycline, potassium chloride, iron.'
    ],
    signsSymptoms: {
      classic: ['Retrosternal burning sensation (heartburn / pyrosis), worse post-prandial or supine', 'Acid regurgitation (sour taste in mouth)', 'Extra-esophageal: nocturnal dry cough, hoarseness, dental erosion, asthma flares'],
      severeOrRedFlags: ['ALARM FEATURES → Prompt Endoscopy (EGD)!: Dysphagia, odynophagia, unintentional weight loss, GI bleeding/anemia, persistent vomiting, age ≥60 w/ new symptoms']
    },
    dosingTable: [
      { drug: 'Omeprazole', drugClass: 'PPI (1st-line)', initialDose: '20 mg PO daily', targetMaxDose: '20–40 mg daily × 8 wk', routeFreq: '30–60 min pre-breakfast', keyNote: 'Strong CYP2C19 inhibitor — AVOID w/ clopidogrel!' },
      { drug: 'Pantoprazole', drugClass: 'PPI (1st-line)', initialDose: '40 mg PO daily', targetMaxDose: '40 mg BID severe', routeFreq: '30–60 min pre-breakfast', keyNote: 'Minimal CYP2C19 interaction — SAFE w/ clopidogrel!' },
      { drug: 'Famotidine', drugClass: 'H2RA', initialDose: '20 mg PO BID/QHS', targetMaxDose: '40 mg BID', routeFreq: 'PO', keyNote: 'Great for mild/nocturnal breakthrough; tachyphylaxis develops!' },
      { drug: 'Aluminum/Mg Hydroxide + Alginate', drugClass: 'Antacid / Raft', initialDose: '10–20 mL PRN', targetMaxDose: 'Max per label', routeFreq: 'PO after meals/HS', keyNote: 'Fastest symptom relief (<5 min); short duration!' }
    ],
    diagnosticThresholds: [
      'Classic heartburn + regurgitation WITHOUT alarm features → Empiric 8-week PPI trial.',
      'Erosive Esophagitis Grades: LA Class A/B (mild) vs C/D (severe — require indefinite maintenance PPI).',
      'Barrett Esophagus surveillance requires periodic endoscopy with biopsies.'
    ],
    pharmacistSafetyAlerts: [
      'Drug Interaction Alert: AVOID omeprazole/esomeprazole with clopidogrel (blocks CYP2C19 bioactivation!) — use PANTOPRAZOLE instead!',
      'Long-term PPI Risks: C. difficile infection, community-acquired pneumonia, hypomagnesemia, B12/Ca/Fe malabsorption, AIN/CKD, osteoporotic fractures — review indication annually!',
      'Always evaluate chest pain carefully before labeling it "heartburn" to avoid missing ACS!'
    ]
  },

  'peptic-ulcer-disease': {
    pathoFlowTitle: 'Aggressive vs Defensive Mucosal Imbalance in Peptic Ulcer Disease',
    pathoStages: [
      { stage: 'Imbalance', title: 'Loss of Prostaglandin Defense vs Excess Acid/Pepsin', detail: 'Healthy mucosa relies on PGE2/PGI2 to secrete mucus, bicarbonate, and maintain blood flow against HCl and pepsin.' },
      { stage: 'Two Culprits', title: 'H. pylori Infection OR NSAID/COX-1 Inhibition', detail: 'H. pylori urease neutralizes acid locally and triggers inflammation; NSAIDs systemically deplete cytoprotective prostaglandins.', drugTarget: 'H. pylori: Bismuth Quadruple Therapy (14 d)! / Stop NSAIDs' },
      { stage: 'Erosion', title: 'Submucosal Breach (>5 mm Ulcer Crater)', detail: 'Exposed submucosa undergoes enzymatic digestion in gastric or duodenal wall.' },
      { stage: 'Bleeding', title: 'Erosion into Submucosal Artery (Upper GI Bleed)', detail: 'Hematemesis, melena, or hemodynamic shock may develop abruptly.', drugTarget: 'High-dose IV PPI + Endoscopic hemostasis!' },
      { stage: 'Eradication', title: 'Confirm Eradication & Gastroprotection', detail: 'Verify H. pylori cure ≥4 weeks post-therapy to drop recurrence from ~80% to <10%.', drugTarget: 'Urea breath / stool antigen (HOLD PPI ≥2 wk prior!)' }
    ],
    detailedPathoNarrative: 'Over 90% of peptic ulcers stem from either Helicobacter pylori or NSAIDs. Empiric clarithromycin triple therapy is now discouraged in regions where macrolide resistance exceeds 15%; instead, 14-day Bismuth Quadruple Therapy (PPI + Bismuth subsalicylate + Metronidazole + Tetracycline) is the preferred FIRST-LINE regimen globally! For bleeding ulcers, PPIs keep intragastric pH >6.0 to stabilize platelet clots and inactivate pepsin.',
    etiologyBullets: [
      'H. pylori infection (~70–85% of duodenal, ~50–70% of gastric ulcers).',
      'NSAIDs & Aspirin (highest risk with elderly >65 y, prior PUD, dual antiplatelets, anticoagulants, or corticosteroids!).',
      'Critical illness stress ulcers (mechanical ventilation >48 h, coagulopathy) & rare Zollinger-Ellison syndrome (gastrinoma).'
    ],
    signsSymptoms: {
      classic: ['Gnawing/burning epigastric pain', 'Duodenal ulcer: BETTER with food (pain 2–5 h post-meal / nocturnal!)', 'Gastric ulcer: WORSE with food (weight loss, early satiety)'],
      severeOrRedFlags: ['Hematemesis (bright red or "coffee-ground" emesis) or Melena (black tarry foul-smelling stools)!', 'Sudden rigid "board-like" abdomen → Perforated ulcer (SURGICAL EMERGENCY!)']
    },
    dosingTable: [
      { drug: 'Bismuth Subsalicylate (Quad)', drugClass: 'Mucosal Protectant', initialDose: '300–524 mg QID', targetMaxDose: '14 days total', routeFreq: 'PO QID', keyNote: 'Darkens tongue & stool (benign! Counsel patients!)' },
      { drug: 'Tetracycline (Quad)', drugClass: '30S Protein Inhibitor', initialDose: '500 mg QID', targetMaxDose: '14 days total', routeFreq: 'PO QID', keyNote: 'Separate from dairy/bismuth? (take per quad pack); sun protection!' },
      { drug: 'Metronidazole (Quad)', drugClass: 'Nitroimidazole', initialDose: '250–500 mg QID/TID', targetMaxDose: '14 days total', routeFreq: 'PO TID–QID', keyNote: 'STRICT alcohol avoidance (disulfiram reaction!) during + 3 d post' },
      { drug: 'Pantoprazole (UGIB)', drugClass: 'IV/PO PPI', initialDose: '80 mg IV bolus', targetMaxDose: '8 mg/h drip or 40 BID × 72 h', routeFreq: 'IV → PO × 4–8 wk', keyNote: 'Maintains intragastric pH >6.0 for clot stability' }
    ],
    diagnosticThresholds: [
      'Gold Standard Diagnosis: Upper GI endoscopy (EGD) with biopsy to rule out gastric malignancy.',
      'Test-of-Cure (Urea Breath / Stool Antigen): Perform ≥4 wk after finishing antibiotics AND ≥2 wk OFF PPIs (prevents false negatives!).',
      'Serology IgG cannot distinguish past vs active infection — never use for test-of-cure!'
    ],
    pharmacistSafetyAlerts: [
      'NEVER stop aspirin post-stent without cardiology clearance — ADD a PPI instead for gastroprotection!',
      'Counsel Bismuth Quadruple patients explicitly: harmless black stool/tongue, strict NO alcohol (metronidazole), and finish ALL 14 days!',
      'Avoid stress-ulcer prophylaxis PPIs in low-risk non-ICU ward patients.'
    ]
  },

  'inflammatory-bowel-disease': {
    pathoFlowTitle: 'Mucosal Immune Dysregulation & Cytokine Cascade in IBD (CD & UC)',
    pathoStages: [
      { stage: 'Trigger', title: 'Genetic Susceptibility + Dysbiosis + Barrier Leak', detail: 'NOD2/ATG16L1 variants interact with altered gut microbiome and environmental factors (smoking worsens CD, paradoxically masks UC!).' },
      { stage: 'Immune', title: 'Aberrant Dendritic / T-Cell Activation', detail: 'Loss of tolerance to commensal flora unleashes Th1/Th17 (CD) or Th2/IL-13 (UC) mucosal infiltration.' },
      { stage: 'Cytokines', title: 'TNF-alpha, IL-12/23 & Alpha-4/Beta-7 Integrins', detail: 'Sustained inflammatory cytokines recruit neutrophils, generating crypt abscesses, ulcers, and fibrosis.', drugTarget: 'Anti-TNF (infliximab/adalimumab), Anti-IL-23, Vedolizumab (gut-selective!)' },
      { stage: 'Flare vs Remission', title: 'Induction vs Maintenance Strategy', detail: 'Rapid-acting corticosteroids induce remission during flares, while biologics/immunomodulators maintain steroid-free mucosal healing.', drugTarget: 'Short-term Steroids (NO maintenance!) + Biologics / 5-ASA / Thiopurines' },
      { stage: 'Complications', title: 'Strictures, Fistulas, Toxic Megacolon & Dysplasia', detail: 'Chronic inflammation raises colorectal cancer risk (>8–10 y disease), nutritional deficiencies (B12/iron), and extraintestinal flares.' }
    ],
    detailedPathoNarrative: 'IBD encompasses two distinct chronic immune-mediated disorders: Ulcerative Colitis (continuous colonic mucosal inflammation starting at rectum) and Crohn Disease (transmural "skip lesions" anywhere mouth-to-anus). Modern "treat-to-target" management aims beyond symptom relief toward objective endoscopic mucosal healing using a top-down approach (early biologics/small molecules) in moderate-to-severe disease rather than prolonged damaging corticosteroids!',
    etiologyBullets: [
      'Complex interplay of genetic risk (NOD2, family history), altered gut microbiota, and innate/adaptive immune hyperreactivity.',
      'Triggers of Flares: NSAIDs (strictly avoid!), enteric infections (always rule out C. difficile first!), smoking (in Crohn disease), stress.'
    ],
    signsSymptoms: {
      classic: ['Chronic diarrhea (>4 wk), abdominal cramping, urgency', 'Bloody stools (hallmark UC), weight loss, fatigue, fever', 'Extraintestinal: erythema nodosum, pyoderma gangrenosum, uveitis, primary sclerosing cholangitis, arthralgias'],
      severeOrRedFlags: ['Toxic Megacolon (fever, severe distension, tachycardia, colonic dilation >6 cm) → IV steroids + surgery alert!', 'Perianal fistulas, abscesses, or bowel obstruction symptoms (Crohn)']
    },
    dosingTable: [
      { drug: 'Mesalamine (5-ASA)', drugClass: 'Topical Anti-Inflammatory', initialDose: '2.4–4.8 g PO daily', targetMaxDose: 'Max 4.8 g/day + PR suppository', routeFreq: 'PO/PR', keyNote: 'FIRST-LINE mild-moderate UC; minimal role in Crohn!' },
      { drug: 'Infliximab', drugClass: 'Anti-TNF-alpha mAb', initialDose: '5 mg/kg IV wk 0, 2, 6', targetMaxDose: '5–10 mg/kg q8wk', routeFreq: 'IV infusion', keyNote: 'Screen TB (IGRA) & Hep B (HBsAg) BEFORE starting!' },
      { drug: 'Vedolizumab', drugClass: 'Gut-Selective Integrin mAb', initialDose: '300 mg IV wk 0, 2, 6', targetMaxDose: '300 mg IV q8wk', routeFreq: 'IV infusion', keyNote: 'Blocks alpha-4/beta-7 → minimal systemic infection risk!' },
      { drug: 'Prednisone / Budesonide', drugClass: 'Corticosteroid Induction', initialDose: 'Pred 40–60 mg/d (Budes 9 mg)', targetMaxDose: 'Taper over 6–12 wk', routeFreq: 'PO once daily', keyNote: 'INDUCTION ONLY — NEVER use for long-term maintenance!' }
    ],
    diagnosticThresholds: [
      'Always exclude infectious mimics (C. difficile toxin, stool cultures, CMV) before escalating immunosuppression!',
      'Fecal Calprotectin: Elevated neutrophil biomarker correlating strongly with active mucosal inflammation.',
      'Mandatory Pre-Biologic Screening: Latent TB (QuantiFERON/PPD), Hepatitis B (HBsAg, anti-HBc, anti-HBs), baseline CBC/LFTs.'
    ],
    pharmacistSafetyAlerts: [
      'Check TPMT/NUDT15 genotype BEFORE starting azathioprine or 6-MP (prevents lethal myelosuppression!).',
      'LIVE VACCINES (MMR, varicella, zoster live, yellow fever) are CONTRAINDICATED during biologic or high-dose steroid therapy!',
      'Avoid NSAIDs and limit prolonged opioids (mask perforation/toxic megacolon!).'
    ]
  },

  'crohns-disease': {
    pathoFlowTitle: 'Transmural Granulomatous Inflammation & Stricture/Fistula Progression',
    pathoStages: [
      { stage: 'Distribution', title: 'Mouth-to-Anus "Skip Lesions" (Terminal Ileum #1)', detail: 'Patchy sharply demarcated ulcers spare adjacent normal mucosa; ~80% involve the terminal ileum (B12/bile acid site!).' },
      { stage: 'Depth', title: 'Full-Thickness Transmural Wall Inflammation', detail: 'Non-caseating granulomas extend through submucosa and muscularis propria into serosal creeping fat.', drugTarget: 'Anti-TNF (infliximab/adalimumab), Ustekinumab/Risankizumab (IL-12/23)' },
      { stage: 'Stricturing', title: 'Fibrostenotic Scarring & Bowel Obstruction', detail: 'Repeated transmural healing deposits dense collagen narrowing the lumen (string sign on CT/MR enterography).' },
      { stage: 'Penetrating', title: 'Fistulas & Perianal Abscesses', detail: 'Deep linear ulcers burrow completely through the wall into bladder, skin, vagina, or adjacent bowel loops.', drugTarget: 'Infliximab + Metronidazole/Ciprofloxacin (+ surgical seton!)' },
      { stage: 'Malabsorb', title: 'B12, Iron, Folate & Fat-Soluble Vitamin Deficits', detail: 'Ileal resection/inflammation halts intrinsic-factor B12 uptake and bile-acid recycling (choleretic diarrhea + oxalate kidney stones!).', drugTarget: 'Monitor & replete B12, Fe, Vit D, Ca2+!' }
    ],
    detailedPathoNarrative: 'Unlike ulcerative colitis, surgery is NOT curative in Crohn disease — recurrence at anastomotic sites is frequent. Pharmacists must know two key distinctions: (1) oral 5-ASA/mesalamine is largely ineffective in Crohn disease (surface-acting only, fails transmural pathology!), and (2) smoking DOUBLES flare and surgical recurrence rates in Crohn disease, making cessation counseling a disease-modifying intervention!',
    etiologyBullets: [
      'Genetic risk (NOD2 gene polymorphisms, ~15% family history), Th1/Th17 cytokine predominance.',
      'Cigarette smoking is the strongest modifiable risk factor for worsening Crohn disease and fistula recurrence!'
    ],
    signsSymptoms: {
      classic: ['RLQ cramping abdominal pain (mimics appendicitis!), non-bloody or intermittent diarrhea', 'Unintentional weight loss, fatigue, growth delay in adolescents', 'Perianal skin tags, fissures, draining fistulas, oral aphthous ulcers'],
      severeOrRedFlags: ['Bilious vomiting, severe distension, absent flatus (bowel obstruction!)', 'High fever + tender fluctuant perianal/abdominal mass (abscess → hold biologics until drained!)']
    },
    dosingTable: [
      { drug: 'Budesonide (Ileal-Release)', drugClass: 'Topical Corticosteroid', initialDose: '9 mg PO daily × 8 wk', targetMaxDose: 'Taper to 6 → 3 mg', routeFreq: 'PO AM', keyNote: '90% first-pass metabolism → far fewer systemic steroid SEs!' },
      { drug: 'Adalimumab', drugClass: 'Anti-TNF-alpha SC mAb', initialDose: '160 mg wk 0 → 80 mg wk 2', targetMaxDose: '40 mg SC q2wk', routeFreq: 'SC injection', keyNote: 'Effective for luminal AND fistulizing Crohn!' },
      { drug: 'Risankizumab / Ustekinumab', drugClass: 'Anti-IL-23 / IL-12/23', initialDose: 'IV induction weight-based', targetMaxDose: 'SC q8–12wk maint.', routeFreq: 'IV → SC', keyNote: 'Low immunogenicity; great after anti-TNF failure' },
      { drug: 'Azathioprine', drugClass: 'Thiopurine Immunomodulator', initialDose: '1.5–2.5 mg/kg/day', targetMaxDose: 'Maint. / combo w/ IFX', routeFreq: 'PO once daily', keyNote: 'CHECK TPMT FIRST! Slow onset (8–12 wk) — not for flares!' }
    ],
    diagnosticThresholds: [
      'Colonoscopy with terminal ileal intubation + MR/CT enterography reveals cobblestone mucosa, skip lesions, and non-caseating granulomas.',
      'Active Perianal Disease / Fistulas: Verify NO undrained abscess via pelvic MRI before initiating anti-TNF!'
    ],
    pharmacistSafetyAlerts: [
      'Strongly counsel complete SMOKING CESSATION — literally as effective as adding an immunosuppressant!',
      'Avoid long-term corticosteroids and 5-ASA monotherapy in moderate-to-severe Crohn disease.',
      'Combine azathioprine with allopurinol? NEVER without cutting azathioprine dose to 25–33% (FATAL pancytopenia — xanthine oxidase inhibition!).'
    ]
  },

  'ulcerative-colitis': {
    pathoFlowTitle: 'Continuous Mucosal Inflammation & Rectal-to-Colonic Progression in UC',
    pathoStages: [
      { stage: 'Location', title: 'Rectum Always Involved → Continuous Proximal Spread', detail: 'Limited to colon (proctitis, left-sided, or pancolitis); spares upper GI tract and small intestine (except backwash ileitis).' },
      { stage: 'Depth', title: 'Superficial Mucosa & Submucosa ONLY', detail: 'Crypt abscesses, goblet cell depletion, and friable ulcerated mucosa cause classic bloody urgency.', drugTarget: 'Topical/Oral 5-ASA (Mesalamine) achieves high mucosal levels!' },
      { stage: 'Severity', title: 'Mild-Moderate vs Acute Severe UC (Truelove-Witts)', detail: '≥6 bloody stools/day plus fever, tachycardia, anemia, or elevated ESR/CRP mandates urgent inpatient escalation.', drugTarget: 'IV Methylprednisolone → Rescue Infliximab or Cyclosporine!' },
      { stage: 'Oral Small Mol', title: 'Modern Targeted Maintenance Options', detail: 'JAK inhibitors (tofacitinib, upadacitinib) and S1P modulators (ozanimod) offer rapid oral options in moderate-severe UC.', drugTarget: 'Screen VTE/CV/zoster risk before JAK inhibitors!' },
      { stage: 'Curative', title: 'Colectomy (Curative!) & Cancer Surveillance', detail: 'Pancolitis ≥8 years raises colorectal cancer risk, necessitating chromoendoscopy surveillance; total proctocolectomy cures colonic disease.' }
    ],
    detailedPathoNarrative: 'Because ulcerative colitis restricts inflammation to the colonic mucosa and submucosa, 5-aminosalicylates (mesalamine) ARE first-line and highly effective for mild-to-moderate disease! Combining ORAL + RECTAL (suppository/enema) mesalamine achieves higher remission than either alone because topical formulation directly bathes the inflamed rectosigmoid mucosa. For moderate-to-severe or steroid-dependent UC, advance swiftly to biologics (anti-TNF, vedolizumab, anti-IL-23) or small molecules (JAKi, S1P modulators) — never rely on chronic prednisone.',
    etiologyBullets: [
      'Immune-mediated colonic mucosal injury (Th2/IL-13 predominant); strong genetic/microbiome interaction.',
      'Triggers: Recent NSAID use, antibiotic disruption, C. difficile superinfection, abrupt smoking cessation.'
    ],
    signsSymptoms: {
      classic: ['Frequent bloody diarrhea with mucus (hallmark!)', 'Tenesmus (painful urgent feeling of incomplete evacuation)', 'Left lower quadrant cramping relieved after defecation'],
      severeOrRedFlags: ['Acute Severe UC: ≥6 bloody bowel movements/day + HR >90, Temp >37.8°C, Hgb <10.5, CRP/ESR high!', 'Toxic Megacolon: abdominal distension, absent bowel sounds, fever → urgent surgical consult!']
    },
    dosingTable: [
      { drug: 'Mesalamine Suppository / Enema', drugClass: 'Topical 5-ASA', initialDose: '1 g PR QHS (supp) / 4 g (enema)', targetMaxDose: 'Daily induction', routeFreq: 'Rectal (PR)', keyNote: 'FIRST-LINE ulcerative proctitis / distal left-sided UC!' },
      { drug: 'Mesalamine Oral (Lialda/Apriso)', drugClass: 'Oral 5-ASA', initialDose: '2.4–4.8 g PO daily', targetMaxDose: 'Maint. 1.2–2.4 g daily', routeFreq: 'PO once daily', keyNote: 'Combined PO + PR superior to monotherapy! Check SCr.' },
      { drug: 'Upadacitinib / Tofacitinib', drugClass: 'Oral JAK Inhibitor', initialDose: 'Upa 45 mg daily × 8 wk', targetMaxDose: '15–30 mg daily maint.', routeFreq: 'PO once daily', keyNote: 'Post-anti-TNF failure; BOXED WARNING: VTE/MACE/malignancy!' },
      { drug: 'IV Methylprednisolone', drugClass: 'Acute Severe Flare', initialDose: '60 mg/day (40–60 mg)', targetMaxDose: 'Assess response at Day 3!', routeFreq: 'IV', keyNote: 'Day 3 non-responder → Rescue Infliximab or Cyclosporine!' }
    ],
    diagnosticThresholds: [
      'Endoscopy: Continuous circumferential erythema, friability, loss of vascular pattern extending proximally from anal verge ("lead pipe" colon on X-ray).',
      'Always send C. diff toxin + CMV biopsy in severe hospitalized flares (CMV mimics steroid-refractory UC!).'
    ],
    pharmacistSafetyAlerts: [
      'Mesalamine rare adverse effect: acute interstitial nephritis — monitor SCr/urinalysis baseline and annually!',
      'JAK inhibitors (tofacitinib, upadacitinib): Give recombinant zoster vaccine (Shingrix) and screen lipids, CV risk, VTE history, and TB!',
      'AVOID antidiarrheals (loperamide) and anticholinergics in severe active UC flares (precipitate Toxic Megacolon!).'
    ]
  },

  pancreatitis: {
    pathoFlowTitle: 'Premature Trypsinogen Activation & Systemic Autodigestion in Pancreatitis',
    pathoStages: [
      { stage: 'Trigger', title: 'Gallstones, Alcohol, HyperTG (≥500–1000) or Drugs', detail: 'Ductal obstruction or acinar toxicity traps zymogen granules inside pancreatic acinar cells.' },
      { stage: 'Activation', title: 'Premature Trypsinogen → Trypsin Autodigestion', detail: 'Trypsin activates elastase, phospholipase A2, and kallikrein inside the gland itself, destroying acinar parenchyma and fat.' },
      { stage: 'Third-Space', title: 'Massive Retroperitoneal Fluid Leak & Hypovolemia', detail: 'Endothelial permeability shifts liters of plasma out of vessels into retroperitoneum, causing AKI and shock.', drugTarget: 'Goal-directed Lactated Ringer (LR) resuscitation!' },
      { stage: 'Cytokines', title: 'SIRS, ARDS & Multi-Organ Failure', detail: 'Systemic enzyme/cytokine spill injures lungs (ARDS), kidneys (ATN), and triggers hypocalcemia (saponification).' },
      { stage: 'Recovery', title: 'Analgesia, Early Oral Nutrition & Trigger Fix', detail: 'Early feeding (within 24–72 h as tolerated!) preserves gut barrier and lowers infection vs outdated prolonged NPO!', drugTarget: 'NO routine prophylactic antibiotics unless infected necrosis!' }
    ],
    detailedPathoNarrative: 'Acute pancreatitis management has shifted dramatically from dogmatic "strict NPO + aggressive saline + prophylactic antibiotics" to evidence-based supportive precision: (1) Moderate goal-directed Lactated Ringer (LR) resuscitation (avoid excessive fluid overload which triggers ARDS/abdominal compartment syndrome — WATERFALL trial!), (2) Early oral low-fat nutrition as soon as nausea/pain improve, (3) Pain control with IV hydromorphone/fentanyl (no proven superiority of meperidine — avoid meperidine neurotoxicity!), and (4) NO prophylactic antibiotics for sterile necrosis.',
    etiologyBullets: [
      '"I GET SMASHED": Idiopathic, Gallstones (#1 acute!), Ethanol (#1 chronic!), Trauma, Steroids, Mumps, Autoimmune, Scorpion, Hypercalcemia / Hypertriglyceridemia (≥1,000 mg/dL!), ERCP, Drugs.',
      'Common Culprit Drugs: Valproic acid, azathioprine/6-MP, GLP-1 RAs (rare), DPP-4i, didanosine, furosemide, thiazides, sulfonamides, estrogen.'
    ],
    signsSymptoms: {
      classic: ['Severe constant epigastric pain radiating straight through to the BACK (better leaning forward!)', 'Intractable nausea, vomiting, anorexia, mild fever/tachycardia'],
      severeOrRedFlags: ['Grey Turner sign (flank ecchymosis) or Cullen sign (periumbilical ecchymosis) → hemorrhagic pancreatitis!', 'Hypotension, oliguria, hypoxia/ARDS, severe hypocalcemia (<8.0 mg/dL)']
    },
    dosingTable: [
      { drug: 'Lactated Ringer (LR)', drugClass: 'Preferred Crystalloid', initialDose: '1.5 mL/kg/h (±10 mL/kg if hypovolemic)', targetMaxDose: 'Reassess q12–24 h', routeFreq: 'IV continuous', keyNote: 'Preferred over 0.9% NaCl (less acidosis/SIRS!)' },
      { drug: 'Hydromorphone / Fentanyl', drugClass: 'IV Analgesia', initialDose: '0.2–0.5 mg IV q2–4h', targetMaxDose: 'Titrate to comfort', routeFreq: 'IV PRN', keyNote: 'AVOID meperidine (normeperidine seizures/delirium!)' },
      { drug: 'Insulin Regular (HyperTG)', drugClass: 'Triglyceride Lowering', initialDose: '0.1–0.3 units/kg/h IV', targetMaxDose: 'Goal TG <500 mg/dL', routeFreq: 'IV infusion + dextrose', keyNote: 'Activates LPL to rapidly clear severe TG ≥1,000!' },
      { drug: 'Pancrelipase (Chronic)', drugClass: 'PERT Replacement', initialDose: '40,000–50,000 U lipase/meal', targetMaxDose: '½ dose w/ snacks', routeFreq: 'PO WITH meals', keyNote: 'NEVER crush/chew enteric microspheres; add PPI if needed' }
    ],
    diagnosticThresholds: [
      'Revised Atlanta Criteria (≥2 of 3): (1) Characteristic epigastric-to-back pain, (2) Serum Lipase or Amylase ≥3× ULN (lipase far more specific!), (3) Classic CT/MRI/US imaging.',
      'Infected Necrosis (gas on CT + worsening sepsis): Meropenem or imipenem (excellent pancreatic penetration!).'
    ],
    pharmacistSafetyAlerts: [
      'Review ENTIRE medication list immediately to identify & discontinue culprit pancreatitis-inducing drugs!',
      'DO NOT recommend routine prophylactic antibiotics in mild or sterile necrotizing pancreatitis (fuels fungal/resistant infections!).',
      'Always address root cause prior to discharge: cholecystectomy (gallstones), alcohol cessation, or fibrate/insulin therapy (TG ≥500–1,000).'
    ]
  },

  hepatitis: {
    pathoFlowTitle: 'Viral Hepatocyte Injury, Cirrhotic Fibrosis & Portal Hypertension',
    pathoStages: [
      { stage: 'Infection', title: 'Hepatotropic Virus (HAV/HBV/HCV) or Toxin/NASH', detail: 'HBV (dsDNA; vertical/blood) & HCV (ssRNA; blood) establish chronic infection; HAV/HEV cause acute self-limited hepatitis.' },
      { stage: 'Immune Lysis', title: 'CD8+ T-Cell Destruction of Infected Hepatocytes', detail: 'Host immune response clears virus while lysing hepatocytes (spiking AST/ALT >500–1,000 in acute injury).', drugTarget: 'HCV: DAA pan-genotypic cure (98%!); HBV: Entecavir / TAF!' },
      { stage: 'Fibrogenesis', title: 'Hepatic Stellate Cell Activation → Cirrhosis', detail: 'Chronic inflammation deposits collagen bands disrupting sinusoidal architecture and creating regenerative nodules.' },
      { stage: 'Decomp.', title: 'Portal Hypertension, Varices & Encephalopathy', detail: 'Impaired ammonia clearance (hepatic encephalopathy), hypoalbuminemia (ascites), coagulopathy (high INR), and variceal bleeding.', drugTarget: 'Lactulose + Rifaximin (HE); Spironolactone + Furosemide (ascites); Propranolol/Carvedilol (varices)' },
      { stage: 'Hepatotoxicity', title: 'Impaired Drug Metabolism & HCC Screening', detail: 'Loss of CYP capacity and albumin alters drug PK; monitor AFP/ultrasound q6 mo for hepatocellular carcinoma in cirrhosis!' }
    ],
    detailedPathoNarrative: 'Pharmacotherapy has revolutionized viral hepatitis: direct-acting antivirals (DAAs — e.g., glecaprevir/pibrentasvir or sofosbuvir/velpatasvir) CURE >95–98% of Chronic Hepatitis C in 8–12 weeks of well-tolerated oral pills! For Hepatitis B, potent nucleos(t)ide analogues (entecavir, TAF, TDF) suppress HBV DNA durably with high resistance barriers — though they rarely clear cccDNA, requiring long-term therapy. ALWAYS screen ALL patients for Hepatitis B (HBsAg + anti-HBc) before chemotherapy, rituximab, or biologics to prevent fatal HBV reactivation!',
    etiologyBullets: [
      'Viral: HAV (fecal-oral, acute), HBV (blood/sexual/perinatal — chronic risk), HCV (blood/IVDU — high chronicity!), HDV (coinfection w/ HBV), HEV.',
      'Non-Viral: Alcohol-associated liver disease (AST:ALT ≥2:1!), MASH/fatty liver, autoimmune hepatitis, Drug-Induced Liver Injury (DILI: acetaminophen >4 g/d, INH, amox-clav, valproate).'
    ],
    signsSymptoms: {
      classic: ['RUQ discomfort, fatigue, anorexia, nausea, dark tea-colored urine, clay stools', 'Jaundice / scleral icterus (bilirubin >2.5–3 mg/dL)', 'Cirrhosis: spider angiomata, palmar erythema, gynecomastia, ascites, asterixis'],
      severeOrRedFlags: ['Fulminant Acute Liver Failure: encephalopathy + INR ≥1.5 within weeks without prior cirrhosis → ICU / transplant alert!', 'Hematemesis (bleeding esophageal varices!) or fever + abdominal pain (SBP → PMNs ≥250!)']
    },
    dosingTable: [
      { drug: 'Sofosbuvir / Velpatasvir', drugClass: 'HCV Pan-Genotypic DAA', initialDose: '400/100 mg PO daily', targetMaxDose: '12 weeks total', routeFreq: 'PO once daily', keyNote: 'Cures ~98%; AVOID PPIs or strict timing w/ acid suppressants!' },
      { drug: 'Entecavir / TAF', drugClass: 'HBV NRTI (1st-line)', initialDose: 'Ent 0.5 mg / TAF 25 mg', targetMaxDose: 'Long-term suppression', routeFreq: 'PO once daily', keyNote: 'TAF safer for bone/renal than TDF; high resistance barrier' },
      { drug: 'Lactulose', drugClass: 'HE Ammonia Trapper', initialDose: '20–30 g PO q6–8h', targetMaxDose: 'Titrate to 2–3 soft stools/d', routeFreq: 'PO/PR', keyNote: 'Converts NH3 → non-absorbable NH4+; add Rifaximin 550 BID!' },
      { drug: 'Acetaminophen (Max Safe)', drugClass: 'Analgesic Ceiling', initialDose: '325–650 mg q6h', targetMaxDose: '≤2 g/day in cirrhosis!', routeFreq: 'PO', keyNote: 'Preferred over NSAIDs (AKI/GI bleed!), STRICTLY cap ≤2 g/d!' }
    ],
    diagnosticThresholds: [
      'Acute HBV: (+) HBsAg, (+) anti-HBc IgM. Immune via Vaccine: (+) anti-HBs ONLY. Past Resolved: (+) anti-HBc IgG + (+) anti-HBs.',
      'HCV: Screen anti-HCV antibody → confirm active viremia with quantitative HCV RNA PCR.',
      'Acetaminophen Toxicity (Rumack-Matthew nomogram): Treat w/ N-acetylcysteine (NAC) for toxic 4-h level (>150 mcg/mL).'
    ],
    pharmacistSafetyAlerts: [
      'BOXED WARNING (HCV DAAs): Risk of fatal HBV reactivation in co-infected patients — ALWAYS test HBsAg & anti-HBc before starting DAAs!',
      'Cirrhosis Drug Rule: AVOID NSAIDs completely, cap acetaminophen ≤2 g/day, avoid benzodiazepines (precipitate HE!), and dose-adjust high-extraction hepatic drugs.',
      'Acid suppressants dramatically cut velpatasvir/ledipasvir absorption — verify every OTC PPI/H2RA/antacid before dispensing HCV DAAs!'
    ]
  },

  'parkinsons-disease': {
    pathoFlowTitle: 'Substantia Nigra Dopamine Loss & Striatal Motor Circuit Imbalance',
    pathoStages: [
      { stage: 'Degenerate', title: 'Alpha-Synuclein Lewy Bodies in Substantia Nigra', detail: 'Progressive loss of dopaminergic neurons in the substantia nigra pars compacta (>60–80% lost before motor symptoms appear!).' },
      { stage: 'Imbalance', title: 'Dopamine Deficit → Relative Acetylcholine Excess', detail: 'Loss of D1/D2 striatal modulation overactivates the indirect inhibitory pathway, suppressing voluntary movement initiation.' },
      { stage: 'Replenish', title: 'Central Dopamine Restoration (Crosses BBB)', detail: 'Peripheral levodopa crosses the BBB via LAT-1 transporter; carbidopa blocks peripheral dopa decarboxylase to prevent nausea!', drugTarget: 'Carbidopa/Levodopa (gold standard!) + MAO-B/COMT inhibitors' },
      { stage: 'Fluctuations', title: 'Narrowing Buffering Window → Wearing-Off & Dyskinesias', detail: 'As storage neurons vanish, motor response mirrors fluctuating plasma levodopa peaks (dyskinesia) and troughs (off-time!).', drugTarget: 'Fractionate doses, add Entacapone (COMT) / Rasagiline (MAO-B) / Amantadine' },
      { stage: 'Non-Motor', title: 'Autonomic, Sleep & Neuropsychiatric Manifestations', detail: 'Orthostasis, constipation, REM sleep behavior disorder, hallucinations, and PD dementia emerge late.', drugTarget: 'Pimavanserin or Quetiapine (NEVER haloperidol/metoclopramide!)' }
    ],
    detailedPathoNarrative: 'Carbidopa/levodopa remains the most efficacious therapy for Parkinson motor symptoms at every stage. Combining carbidopa (75 mg/day minimum to saturate peripheral dopa decarboxylase) sharply reduces peripheral conversion of levodopa to dopamine, slashing nausea/orthostasis and delivering more levodopa to the brain. For wearing-off symptoms, COMT inhibitors (entacapone) and MAO-B inhibitors (rasagiline, selegiline) extend levodopa half-life; for peak-dose dyskinesias, lower/more frequent levodopa or add amantadine!',
    etiologyBullets: [
      'Mostly idiopathic neurodegenerative alpha-synucleinopathy (onset typically >60 yr).',
      'Drug-Induced Parkinsonism (Rule out FIRST!): First-gen antipsychotics (haloperidol), metoclopramide, prochlorperazine, valproate.'
    ],
    signsSymptoms: {
      classic: ['"TRAP" Motor Cardinal Features: Tremor (4–6 Hz resting "pill-rolling"), Rigidity (cogwheel), Akinesia/Bradykinesia (slow small steps!), Postural instability', 'Micrographia (tiny handwriting), masked facies (hypomimia), asymmetric onset'],
      severeOrRedFlags: ['Acute sudden withdrawal of levodopa → Parkinsonism-Hyperpyrexia Syndrome (NMS-like rigidity, fever, high CK = EMERGENCY!)', 'Impulse control disorders (gambling, hypersexuality) w/ dopamine agonists (pramipexole/ropinirole)!']
    },
    dosingTable: [
      { drug: 'Carbidopa / Levodopa', drugClass: 'Dopamine Precursor (Gold Std)', initialDose: '25/100 mg PO TID', targetMaxDose: 'Titrate to symptom control', routeFreq: 'PO 30–60 min pre-meal', keyNote: 'High-protein meals compete at BBB LAT-1 transporter!' },
      { drug: 'Pramipexole / Ropinirole', drugClass: 'D2/D3 Dopamine Agonist', initialDose: 'Pram 0.125 mg TID', targetMaxDose: '4.5 mg/day', routeFreq: 'PO TID (or ER daily)', keyNote: 'Sleep attacks, hallucinations, compulsive gambling/shopping!' },
      { drug: 'Rasagiline / Selegiline', drugClass: 'Selective MAO-B Inhibitor', initialDose: 'Ras 0.5–1 mg daily', targetMaxDose: '1 mg PO daily', routeFreq: 'PO once daily', keyNote: 'Extends ON-time; serotonin syndrome risk w/ meperidine/SSRIs!' },
      { drug: 'Entacapone', drugClass: 'Peripheral COMT Inhibitor', initialDose: '200 mg WITH each C/L', targetMaxDose: '1,600 mg/day max', routeFreq: 'PO w/ C/L dose', keyNote: 'Orange/brown urine (harmless!); worsens dyskinesias initially' },
      { drug: 'Amantadine', drugClass: 'NMDA Antagonist', initialDose: '100 mg PO BID', targetMaxDose: '300–400 mg/day', routeFreq: 'PO BID', keyNote: 'Uniquely reduces levodopa-induced DYSKINESIAS!' }
    ],
    diagnosticThresholds: [
      'Clinical Diagnosis: Bradykinesia PLUS ≥1 of resting tremor or rigidity, with robust response to dopaminergic therapy.',
      'Timing Is Everything: Hospitalized PD patients MUST receive levodopa doses on exact home schedule (within 15–30 min!) to prevent freezing/falls!'
    ],
    pharmacistSafetyAlerts: [
      'STRICTLY AVOID D2 blockers (haloperidol, risperidone, metoclopramide, prochlorperazine) — precipitate catastrophic worsening! Use ondansetron for nausea & pimavanserin/quetiapine for psychosis.',
      'Separate oral levodopa from high-protein meals (30–60 min before) AND iron supplements (chelation!).',
      'Never stop levodopa abruptly (risk of fatal Parkinsonism-Hyperpyrexia Syndrome).'
    ]
  },

  'alzheimers-disease': {
    pathoFlowTitle: 'Amyloid/Tau Neurodegeneration & Cholinergic Deficit in Alzheimer Disease',
    pathoStages: [
      { stage: 'Pathology', title: 'Extracellular Beta-Amyloid Plaques & Tau Tangles', detail: 'Impaired clearance of amyloid-beta42 forms plaques; hyperphosphorylated tau forms intracellular neurofibrillary tangles (NFTs).' },
      { stage: 'Neuron Loss', title: 'Basal Forebrain Cholinergic Atrophy (Meynert)', detail: 'Severe loss of acetylcholine (ACh) neurons disrupts hippocampal memory consolidation and cortical executive networks.', drugTarget: 'AChE Inhibitors (donepezil, rivastigmine, galantamine)' },
      { stage: 'Excitotox', title: 'Excess Glutamate / NMDA Overstimulation', detail: 'Chronic tonic calcium influx drives ongoing synaptic dysfunction and neuronal apoptosis.', drugTarget: 'Memantine (non-competitive NMDA antagonist — mod-severe!)' },
      { stage: 'Progression', title: 'Mild → Moderate → Severe Functional Decline', detail: 'Short-term memory loss progresses to apraxia, aphasia, impaired IADLs/ADLs, wandering, and behavioral symptoms (BPSD).' },
      { stage: 'Targeted mAb', title: 'Anti-Amyloid Immunotherapy (Early MCI/Mild AD)', detail: 'Lecanemab / donanemab remove aggregated amyloid plaques in biomarker-confirmed early AD with MRI monitoring for ARIA edema/bleed.', drugTarget: 'APOE e4 genotyping + serial MRI mandatory!' }
    ],
    detailedPathoNarrative: 'Always rule out REVERSIBLE causes of cognitive decline FIRST (delirium, depression "pseudodementia", hypothyroidism, vitamin B12 deficiency, normal-pressure hydrocephalus, and anticholinergic medications — Beers Criteria!). Traditional therapies (AChE inhibitors & memantine) provide modest symptomatic stabilization without halting underlying pathology; combine donepezil + memantine in moderate-to-severe disease for additive benefit.',
    etiologyBullets: [
      'Strongest risk factors: Advancing age (>65 y), APOE epsilon-4 allele, family history, vascular risk factors (HTN, diabetes, smoking, hearing loss, inactivity).',
      'Drugs that Worsen Cognition: Anticholinergics (diphenhydramine, oxybutynin, TCAs), benzodiazepines, sedating Z-drugs, opioids.'
    ],
    signsSymptoms: {
      classic: ['Insidious progressive short-term memory loss (repeats questions, misplaces items)', 'Word-finding difficulty (aphasia), getting lost in familiar places, impaired finances/med management (IADLs)', 'Behavioral/psychological symptoms (BPSD): apathy, agitation, sundowning, depression'],
      severeOrRedFlags: ['Acute rapid onset over hours-days → Delirium (infection/meds/stroke), NOT Alzheimer disease!', 'Headache/confusion/visual changes on anti-amyloid mAb → ARIA edema/microhemorrhage!']
    },
    dosingTable: [
      { drug: 'Donepezil', drugClass: 'AChE Inhibitor', initialDose: '5 mg PO QHS × 4–6 wk', targetMaxDose: '10 mg QHS (max 23 mg)', routeFreq: 'PO once daily', keyNote: 'ALL stages (mild-severe); vivid dreams, nausea, BRADYCARDIA!' },
      { drug: 'Rivastigmine Patch', drugClass: 'Dual AChE/BuChE Inh.', initialDose: '4.6 mg/24 h patch', targetMaxDose: '9.5–13.3 mg/24 h', routeFreq: 'Topical daily', keyNote: 'Far less GI nausea vs capsules; also PD dementia!' },
      { drug: 'Memantine', drugClass: 'NMDA Antagonist', initialDose: '5 mg PO daily', targetMaxDose: '10 mg PO BID', routeFreq: 'PO BID (or XR 28 mg)', keyNote: 'MOD-TO-SEVERE only; renally adjusted (CrCl <30 → 5 BID)!' },
      { drug: 'Lecanemab', drugClass: 'Anti-Amyloid mAb', initialDose: '10 mg/kg IV q2wk', targetMaxDose: 'Early AD w/ confirmed A-beta', routeFreq: 'IV infusion', keyNote: 'Monitor MRI for ARIA-E/H; avoid anticoagulants!' }
    ],
    diagnosticThresholds: [
      'Screen cognitive decline objectively (MoCA or MMSE) AND rule out reversible labs (TSH, B12, CBC, BMP, depression screen).',
      'Set realistic caregiver expectations: AChE inhibitors modestly slow decline (~6–12 mo benefit) — do NOT cure or reverse dementia!'
    ],
    pharmacistSafetyAlerts: [
      'BOXED WARNING (Antipsychotics in Dementia): Increased ALL-CAUSE MORTALITY & stroke — avoid for routine agitation; try non-drug behavioral approaches first!',
      'AVOID combining AChE inhibitors with strong anticholinergics (diphenhydramine, oxybutynin, benztropine) — direct pharmacologic antagonism ("prescribing cascade"!).',
      'AChE inhibitors cause vagotonic bradycardia, AV block, and syncope — screen resting HR/ECG!'
    ]
  },

  migraine: {
    pathoFlowTitle: 'Trigeminovascular Activation & CGRP-Mediated Migraine Cascade',
    pathoStages: [
      { stage: 'Trigger', title: 'Cortical Spreading Depression & Environmental Triggers', detail: 'Stress, sleep shifts, skipped meals, estrogen drops, red wine, or bright lights initiate neuronal/glial wave across cortex (aura).' },
      { stage: 'Trigeminal', title: 'Trigeminovascular Nerve Activation', detail: 'Trigeminal afferents release potent vasodilatory & nociceptive neuropeptides onto dural blood vessels.' },
      { stage: 'CGRP', title: 'CGRP, Substance P & Neurogenic Inflammation', detail: 'Calcitonin gene-related peptide (CGRP) causes dural vasodilation, mast cell degranulation, and pain sensitization.', drugTarget: 'Gepants (ubrogepant/rimegepant), Anti-CGRP mAbs (erenumab), Triptans (5-HT1B/1D)!' },
      { stage: 'Abortive', title: 'Acute Attack Termination (Give EARLY!)', detail: 'Early dosing before central sensitization peaks maximizes pain-free rate at 2 hours.', drugTarget: 'NSAIDs/Acetaminophen (mild) or Triptans / Gepants (mod-severe)' },
      { stage: 'Preventive', title: 'Lower Threshold (≥4 Headache Days/Mo)', detail: 'Daily or monthly preventive therapy halves attack frequency and prevents medication-overuse headache (MOH).', drugTarget: 'Propranolol, Topiramate, Candesartan, Amitriptyline, CGRP mAbs!' }
    ],
    detailedPathoNarrative: 'Triptans (5-HT1B/1D agonists) inhibit presynaptic CGRP release and constrict dilated dural vessels, making them classic first-line abortives for moderate-to-severe migraine. HOWEVER, because 5-HT1B receptors also sit on coronary and cerebral arteries, triptans are CONTRAINDICATED in CAD, prior MI/stroke, uncontrolled HTN, and hemiplegic migraine — where modern non-vasoconstrictive CGRP receptor antagonists ("gepants": rimegepant, ubrogepant) or lasmiditan (5-HT1F agonist) fill the gap safely!',
    etiologyBullets: [
      'Genetic predisposition + trigeminovascular/CGRP dysfunction; 3× higher prevalence in women (estrogen withdrawal).',
      'Common Triggers: Sleep irregularity, dehydration, caffeine withdrawal, aged cheese/MSG, nitrates, menstrual cycle.'
    ],
    signsSymptoms: {
      classic: ['"POUND" Features: Pulsatile throbbing, 4–72 h duration (One day), Unilateral location, Nausea/vomiting, Disabling intensity (worse w/ activity)', 'Photophobia, phonophobia; ~25% have reversible visual aura (flashing zigzag lines) lasting 5–60 min'],
      severeOrRedFlags: ['"SNOOP10" Red Flags → Neuroimaging!: Thunderclap sudden onset, fever/stiff neck, focal weakness, papilledema, new onset age >50, immunosuppressed/cancer!']
    },
    dosingTable: [
      { drug: 'Sumatriptan', drugClass: 'Triptan (5-HT1B/1D Agonist)', initialDose: '50–100 mg PO (6 mg SC)', targetMaxDose: 'Max 200 mg PO/24 h', routeFreq: 'PO / Nasal / SC', keyNote: 'CONTRAINDICATED in CAD, stroke, PVD, uncontrolled HTN!' },
      { drug: 'Rimegepant / Ubrogepant', drugClass: 'Oral CGRP Antagonist (Gepant)', initialDose: 'Rim 75 mg ODT / Ubro 50–100 mg', targetMaxDose: 'Dual acute/prev. (Rim)', routeFreq: 'PO PRN (qOD prev.)', keyNote: 'NO vasoconstriction! Safe in CVD; NO MOH risk!' },
      { drug: 'Erenumab / Fremanezumab', drugClass: 'Anti-CGRP mAb (Preventive)', initialDose: 'Eren 70–140 mg SC monthly', targetMaxDose: 'Monthly or quarterly', routeFreq: 'SC auto-injector', keyNote: 'Very well tolerated; mild constipation/injection site rxn' },
      { drug: 'Propranolol / Topiramate', drugClass: 'Oral Preventives', initialDose: 'Prop 40–80 mg / Top 25 mg', targetMaxDose: 'Prop 160–240 / Top 100 mg', routeFreq: 'PO daily/BID', keyNote: 'Topiramate: weight loss, paresthesias, TERATOGENIC, kidney stones!' }
    ],
    diagnosticThresholds: [
      'Start Preventive Therapy if: ≥4 migraine days/month, severe disability, or abortives failing/overused.',
      'Medication-Overuse Headache (MOH) Limits: Triptans/opioids/combo analgesics ≤9 days/month; simple NSAIDs/APAP ≤14 days/month!'
    ],
    pharmacistSafetyAlerts: [
      'NEVER recommend triptans within 24 hours of ergotamines or another triptan (severe coronary/cerebral vasospasm!).',
      'Migraine WITH aura + estrogen combined oral contraceptives = CONTRAINDICATED (sharply elevated ischemic stroke risk! Use progestin-only!).',
      'Avoid opioids & butalbital for routine migraine (high dependence + rebound MOH!).'
    ]
  },

  'stroke-neuro': {
    pathoFlowTitle: 'Neuroanatomical Localization & Post-Stroke Neuro-Recovery Pathway',
    pathoStages: [
      { stage: 'Vascular', title: 'Anterior vs Posterior Circulation Territory', detail: 'MCA occlusion causes contralateral face/arm weakness & aphasia (dominant); ACA affects leg; posterior/vertebrobasilar causes vertigo, diplopia, ataxia.' },
      { stage: 'Acute Window', title: 'Reperfusion & Neuroprotection (<24 h)', detail: 'CT excludes hemorrhage immediately; IV alteplase/tenecteplase (≤4.5 h) and mechanical thrombectomy (≤24 h LVO) salvage penumbra.', drugTarget: 'IV tPA/TNK + Permissive HTN (<185/110 pre-lysis!)' },
      { stage: 'Complications', title: 'Dysphagia, DVT, Spasticity & Seizure Prophylaxis', detail: 'Keep strictly NPO until bedside swallow screen passes (aspiration pneumonia!), mobilize, and start pharmacologic VTE prophylaxis.', drugTarget: 'LMWH/UFH prophylaxis (wait 24 h post-tPA!) + Baclofen/BoNT spasticity' },
      { stage: 'Secondary', title: 'Long-Term Antiplatelet/OAC + Statin + BP Control', detail: 'Match antithrombotic precisely to TOAST etiology (AF → DOAC; non-cardioembolic → antiplatelet + statin).', drugTarget: 'BP <130/80, LDL <55–70 mg/dL, HbA1c <7%' },
      { stage: 'Rehab', title: 'Neuroplasticity, Depression Screen & Adherence', detail: 'Post-stroke depression affects ~30% and impairs recovery; SSRIs improve mood and functional rehab outcomes.', drugTarget: 'Physical/OT/Speech rehab + screen post-stroke depression' }
    ],
    detailedPathoNarrative: 'This neurological companion chapter focuses on vascular localization, acute dysphagia/complication prevention, and long-term neuro-rehabilitation after stroke. Matching vascular territory clarifies bedside findings immediately (dominant left MCA = aphasia + right arm/face weakness; right MCA = left neglect). Pharmacists prevent secondary disability by ensuring exact antithrombotic selection, managing post-stroke spasticity/neuropathic pain/depression, and checking every drug against bleeding risk and swallowing safety (crushable vs liquid formulations!).',
    etiologyBullets: [
      'Ischemic (87%): Cardioembolic (AF), large-artery stenosis, small-vessel lacunar, cryptogenic.',
      'Hemorrhagic (13%): Hypertensive intracerebral bleed (putamen/thalamus/pons/cerebellum), amyloid angiopathy, ruptured berry aneurysm.'
    ],
    signsSymptoms: {
      classic: ['Hemiparesis/hemisensory loss, dysarthria/aphasia (expressive Broca vs receptive Wernicke)', 'Homonymous hemianopia, ataxia, dysphagia, unilateral spatial neglect'],
      severeOrRedFlags: ['Worsening drowsiness/anisocoria 24–72 h post-large MCA stroke → Malignant cerebral edema / herniation!', 'Fever/cough after feeding → Aspiration pneumonia!']
    },
    dosingTable: [
      { drug: 'Aspirin / Clopidogrel', drugClass: 'Antiplatelet Prevention', initialDose: 'ASA 81 mg or Clop 75 mg', targetMaxDose: 'Short DAPT × 21 d if minor', routeFreq: 'PO daily', keyNote: 'Verify dysphagia safety (crush/rectal if NPO!)' },
      { drug: 'Baclofen', drugClass: 'Spasticity (GABA-B Agonist)', initialDose: '5 mg PO TID', targetMaxDose: 'Max 80 mg/day', routeFreq: 'PO TID', keyNote: 'NEVER stop abruptly (severe withdrawal/seizures!)' },
      { drug: 'Sertraline / Escitalopram', drugClass: 'Post-Stroke Depression', initialDose: 'Sert 50 mg / Esc 10 mg', targetMaxDose: 'Titrate per response', routeFreq: 'PO once daily', keyNote: 'Improves rehab participation; watch mild bleed risk w/ ASA' },
      { drug: 'Enoxaparin (Prophylaxis)', drugClass: 'VTE Prophylaxis', initialDose: '40 mg SC daily', targetMaxDose: '30 mg if CrCl <30', routeFreq: 'SC daily', keyNote: 'Wait ≥24 h post-tPA & confirm stable head CT!' }
    ],
    diagnosticThresholds: [
      'NIHSS Score: Quantifies acute deficit severity (0 = normal; ≤3–5 minor stroke; ≥6+ potential LVO thrombectomy evaluation).',
      'Mandatory Swallow Screen BEFORE ANY oral meds, food, or water!'
    ],
    pharmacistSafetyAlerts: [
      'DO NOT dispense oral pills until swallow screening clears the patient — switch critical drugs to IV, liquid, or rectal forms!',
      'Hold statins/high-risk anticoagulants? NO — continue statin; stop ALL anticoagulants in acute hemorrhagic stroke!',
      'Remember post-stroke epilepsy does NOT warrant prophylactic ASMs unless a clinical seizure actually occurs.'
    ]
  },

  'bipolar-disorder': {
    pathoFlowTitle: 'Mood Oscillation Cycles & Mood Stabilizer Mechanisms in Bipolar Disorder',
    pathoStages: [
      { stage: 'Phase', title: 'Mania / Hypomania vs Bipolar Depression', detail: 'Bipolar I = ≥1 manic episode (≥7 d or hospitalized); Bipolar II = hypomania (≥4 d) + major depressive episode.' },
      { stage: 'Acute Mania', title: 'Hyperexcitable Intracellular Signaling (IP3/Ca2+/PKC)', detail: 'Elevated energy, grandiosity, and sleeplessness carry high psychosis/harm risk.', drugTarget: 'Lithium, Valproate, or SGA (quetiapine, olanzapine, risperidone, aripiprazole)!' },
      { stage: 'Depressive', title: 'Bipolar Depression (AVOID Unopposed Antidepressant!)', detail: 'Antidepressants alone can trigger dangerous manic switching or rapid cycling!', drugTarget: 'Quetiapine, Lurasidone, Cariprazine, Lumateperone, Lamotrigine!' },
      { stage: 'Maint.', title: 'Long-Term Relapse & Suicide Prevention', detail: 'Lithium uniquely carries the strongest evidence for reducing SUICIDE mortality in bipolar disorder.', drugTarget: 'Lithium (target 0.6–0.8 mEq/L maint.) or Lamotrigine (depressive prev.)' },
      { stage: 'TDM Safety', title: 'Narrow Therapeutic Index Monitoring', detail: 'Renal clearance, hydration, Na+ balance, and drug interactions directly alter lithium toxicity risk.', drugTarget: '12-h trough! Check TSH, SCr, Ca2+, ECG, pregnancy!' }
    ],
    detailedPathoNarrative: 'The #1 clinical pharmacy rule in bipolar disorder is: NEVER prescribe antidepressant monotherapy (SSRI/SNRI) to a bipolar patient — it precipitates acute mania and rapid cycling! Always anchor treatment with a mood stabilizer (lithium, valproate, lamotrigine) or approved second-generation antipsychotic. Lithium is uniquely cleared 100% unchanged by the kidneys and competes directly with sodium for proximal tubular reabsorption: dehydration, low-sodium diets, NSAIDs, ACEi/ARBs, and thiazide diuretics ALL spike lithium levels into fatal toxicity!',
    etiologyBullets: [
      'Highest heritability of major psychiatric disorders (~70–85%); dysregulation of monoamines, GSK-3beta, circadian rhythm genes.',
      'Mania Triggers: Sleep deprivation, antidepressants, stimulants, systemic corticosteroids, heavy substance use.'
    ],
    signsSymptoms: {
      classic: ['"DIGFAST" Mania: Distractibility, Indiscretion/risky behavior, Grandiosity, Flight of ideas, Activity surge, Decreased need for Sleep, Talkativeness', 'Bipolar Depression: anhedonia, hypersomnia, leaden paralysis, worthlessness, suicidal ideation'],
      severeOrRedFlags: ['Lithium Toxicity (>1.5 mEq/L): coarse tremor, ataxia, slurred speech, vomiting/diarrhea → >2.5 mEq/L: seizures, arrhythmias, coma (DIALYSIS!)']
    },
    dosingTable: [
      { drug: 'Lithium Carbonate', drugClass: 'Gold-Std Mood Stabilizer', initialDose: '300 mg PO BID–TID', targetMaxDose: 'Acute 0.8–1.2 | Maint 0.6–0.8', routeFreq: 'PO (12-h trough!)', keyNote: 'THYROID (hypo), RENAL (NDI), Ca2+, Ebstein anomaly (preg)!' },
      { drug: 'Valproate (Divalproex)', drugClass: 'Broad Mood Stabilizer', initialDose: '500–750 mg/day (20–30 mg/kg load)', targetMaxDose: 'Trough 50–125 mcg/mL', routeFreq: 'PO daily (ER) / BID', keyNote: 'Great mixed/rapid cycling; BOXED: TERATOGENIC, liver, pancreas!' },
      { drug: 'Lamotrigine', drugClass: 'Depressive Prevention', initialDose: '25 mg/day (SLOW titration!)', targetMaxDose: '200 mg/day (100 w/ VPA!)', routeFreq: 'PO daily', keyNote: 'NO efficacy in acute mania! SJS/TEN rash boxed warning!' },
      { drug: 'Quetiapine / Lurasidone', drugClass: 'Approved Bipolar SGA', initialDose: 'Quet 50→300 / Lura 20 mg', targetMaxDose: 'Quet 300–800 / Lura 120 mg', routeFreq: 'PO daily (Lura w/ food!)', keyNote: 'Take lurasidone WITH ≥350 kcal meal for 2–3× absorption!' }
    ],
    diagnosticThresholds: [
      'Draw Lithium TROUGH precisely 12 HOURS post-dose, 5 days after initiation/change (steady state ~5 d).',
      'Baseline & Periodic Lithium Labs: SCr/eGFR, TSH, Ca2+/PTH, Na+, pregnancy test, weight, ECG (if >40 y or cardiac disease).'
    ],
    pharmacistSafetyAlerts: [
      'CLASSIC LITHIUM DRUG INTERACTIONS ("LITH-TAN"): Thiazides, ACEi/ARBs, NSAIDs (except low-dose ASA/sulindac?) — ALL elevate lithium levels! Use acetaminophen instead of NSAIDs!',
      'Valproate: AVOID in childbearing potential (neural tube defects + neurodevelopmental drop!).',
      'Lithium toxicity >2.5 mEq/L (or >4.0 any symptoms) mandates emergent hemodialysis!'
    ]
  },

  'anxiety-disorders': {
    pathoFlowTitle: 'Amygdala Hyperreactivity & GABA/Serotonin Dysregulation in Anxiety',
    pathoStages: [
      { stage: 'Circuit', title: 'Hyperactive Amygdala & Weakened Prefrontal Braking', detail: 'Exaggerated threat appraisal triggers sustained HPA axis (CRH/cortisol) and locus coeruleus norepinephrine surges.' },
      { stage: 'Transmitter', title: 'Low Serotonin (5-HT) & Reduced GABA Inhibition', detail: 'Persistent autonomic arousal produces tension, worry, palpitations, insomnia, and avoidance behavior.' },
      { stage: 'First-Line', title: 'Gradual Serotonergic Remodeling (SSRIs / SNRIs)', detail: 'Downregulate stress circuits over 4–8 weeks (start LOW to prevent early jitteriness/activation!).', drugTarget: 'Escitalopram, Sertraline, Venlafaxine ER, Duloxetine + CBT!' },
      { stage: 'Short Bridge', title: 'Rapid Symptom Control While Waiting for SSRI', detail: 'Benzodiazepines suppress panic acutely via GABA-A Cl- influx — strictly short-term (2–4 wk) due to dependence!', drugTarget: 'Hydroxyzine, Buspirone (GAD; no abuse!), Propranolol (performance!)' },
      { stage: 'Remission', title: 'Full Trial (8–12 wk) & Long-Term Maintenance', detail: 'Continue ≥12 months after remission before slow taper to prevent relapse and discontinuation syndrome.' }
    ],
    detailedPathoNarrative: 'SSRIs and SNRIs — NOT benzodiazepines — are the indisputable FIRST-LINE pharmacotherapy for Generalized Anxiety Disorder (GAD), Panic Disorder, Social Anxiety Disorder, and PTSD (paired with Cognitive Behavioral Therapy!). Because anxious patients are hyper-sensitive to physical side effects, ALWAYS start at HALF the usual antidepressant dose for the first 1–2 weeks to avoid paradoxical jitteriness or panic provocation. Buspirone (5-HT1A partial agonist) is an excellent non-sedating, non-addictive GAD option, yet takes 2–4 weeks to work and does NOT treat acute panic attacks or benzo withdrawal!',
    etiologyBullets: [
      'Neurobiological imbalance (serotonin, GABA, norepinephrine) + genetic vulnerability + adverse childhood trauma.',
      'Mimics to Rule Out FIRST: Hyperthyroidism, caffeine/energy drinks, stimulants, asthma inhalers, corticosteroids, hypoglycemia, alcohol/BZD withdrawal.'
    ],
    signsSymptoms: {
      classic: ['GAD: excessive uncontrollable worry ≥6 mo, restlessness, muscle tension, fatigue, irritability, insomnia', 'Panic Disorder: abrupt peak-in-minutes surges of palpitations, choking, chest tightness, fear of dying', 'Social Anxiety / PTSD: fear of scrutiny; intrusive flashbacks, nightmares, hypervigilance'],
      severeOrRedFlags: ['Acute chest pain / dyspnea → rule out ACS/PE before labeling panic attack!', 'Suicidal ideation, severe functional paralysis, benzodiazepine/alcohol withdrawal seizures!']
    },
    dosingTable: [
      { drug: 'Escitalopram / Sertraline', drugClass: 'SSRI (1st-line)', initialDose: 'Esc 5 mg / Sert 25 mg daily', targetMaxDose: 'Esc 20 mg / Sert 200 mg', routeFreq: 'PO once daily', keyNote: 'START LOW (half depression dose!) × 1–2 wk!' },
      { drug: 'Venlafaxine ER / Duloxetine', drugClass: 'SNRI (1st-line)', initialDose: 'Ven 37.5 / Dulox 30 mg', targetMaxDose: 'Ven 225 / Dulox 120 mg', routeFreq: 'PO once daily', keyNote: 'Monitor BP (venlafaxine); great if comorbid neuropathic pain' },
      { drug: 'Buspirone', drugClass: '5-HT1A Partial Agonist', initialDose: '7.5 mg PO BID', targetMaxDose: '60 mg/day max', routeFreq: 'PO BID–TID', keyNote: 'NO dependence/sedation; GAD ONLY — slow onset (2–4 wk)!' },
      { drug: 'Hydroxyzine', drugClass: 'Antihistamine (PRN)', initialDose: '25–50 mg PO q6h PRN', targetMaxDose: 'Short-term PRN', routeFreq: 'PO PRN', keyNote: 'Fast non-controlled bridge; anticholinergic/sedating (avoid elderly!)' },
      { drug: 'Lorazepam / Clonazepam', drugClass: 'Benzodiazepine (Short-Term)', initialDose: 'Loraz 0.5–1 mg PRN', targetMaxDose: 'Limit ≤2–4 wk bridge', routeFreq: 'PO', keyNote: 'BOXED: Fatal w/ opioids! Dependence, falls, delirium!' }
    ],
    diagnosticThresholds: [
      'GAD-7 Screening Tool: ≥10 indicates moderate-to-severe anxiety warranting treatment.',
      'Full SSRI/SNRI Trial: 4–6 weeks for onset; 8–12 weeks for full response!'
    ],
    pharmacistSafetyAlerts: [
      'BOXED WARNING (Benzodiazepines): Concomitant use with OPIOIDS causes fatal respiratory depression — avoid combination & check PDMP!',
      'NEVER combine benzodiazepines abruptly off long-term therapy (risk of rebound insomnia, seizures, delirium — taper slowly!).',
      'Propranolol (10–40 mg 1 h pre-event) is ideal for isolated performance anxiety (tremor/tachycardia) without cognitive sedation.'
    ]
  },

  'breast-cancer': {
    pathoFlowTitle: 'Receptor-Driven Subtypes & Targeted Therapy Pathways in Breast Cancer',
    pathoStages: [
      { stage: 'Subtyping', title: 'Mandatory Biomarker Profiling (ER / PR / HER2)', detail: 'Every invasive breast tumor is classified: HR+/HER2- (~70%), HER2+ (~15–20%), or Triple-Negative (ER-/PR-/HER2-, ~10–15%).' },
      { stage: 'HR+ Path', title: 'Estrogen Drives Nuclear Proliferation (+CDK4/6)', detail: 'Estrogen binds ER triggering cyclin D-CDK4/6 cell-cycle entry.', drugTarget: 'Pre-meno: Tamoxifen | Post-meno: AI (letrozole/anastrozole) + CDK4/6i!' },
      { stage: 'HER2+ Path', title: 'HER2 Receptor Overexpression → PI3K/MAPK Surge', detail: 'Amplified ERBB2 gene drives aggressive growth and brain/visceral metastasis.', drugTarget: 'Trastuzumab + Pertuzumab + Chemo (or T-DXd ADC)!' },
      { stage: 'TNBC Path', title: 'No Hormonal or HER2 Targets → Immune/DNA Repair', detail: 'High mutational burden and BRCA associations guide chemotherapy + immunotherapy + PARP inhibitors.', drugTarget: 'Pembrolizumab + Chemo; Olaparib (if germline BRCA+!)' },
      { stage: 'Adjuvant', title: 'Long-Term Recurrence Prevention & Toxicity Care', detail: '5–10 years of endocrine therapy cuts recurrence nearly in half; bone density & LVEF surveillance protect survivorship.' }
    ],
    detailedPathoNarrative: 'Breast cancer exemplifies modern precision oncology: the EXACT drug regimen is dictated by ER, PR, HER2, BRCA, and menopausal status! In hormone-receptor positive (HR+) disease, aromatase inhibitors (letrozole, anastrozole, exemestane) work ONLY in postmenopausal women (they cannot block ovarian estrogen synthesis!), while tamoxifen (SERM) works in both pre- and postmenopausal women. Watch the classic CYP2D6 trap: strong CYP2D6 inhibitors (paroxetine, fluoxetine, bupropion) BLOCK conversion of tamoxifen into its active metabolite endoxifen — choose venlafaxine or escitalopram for hot flashes/depression instead!',
    etiologyBullets: [
      'Non-modifiable: Female sex, age, germline BRCA1/BRCA2/PALB2 mutations, dense breasts, early menarche/late menopause.',
      'Modifiable: Postmenopausal obesity, alcohol, sedentary lifestyle, combined HRT.'
    ],
    signsSymptoms: {
      classic: ['Painless firm irregular breast lump (upper outer quadrant #1)', 'Skin dimpling ("peau d’orange"), nipple inversion, bloody nipple discharge, axillary lymphadenopathy'],
      severeOrRedFlags: ['Metastatic cues: new bone pain/pathologic fracture, persistent cough/dyspnea, focal neuro deficit/seizure, jaundice!']
    },
    dosingTable: [
      { drug: 'Tamoxifen', drugClass: 'SERM (HR+)', initialDose: '20 mg PO daily', targetMaxDose: '5–10 years', routeFreq: 'PO once daily', keyNote: 'VTE, endometrial cancer, hot flashes; AVOID CYP2D6 inh.!' },
      { drug: 'Letrozole / Anastrozole', drugClass: 'Aromatase Inhibitor (AI)', initialDose: 'Let 2.5 mg / Ana 1 mg', targetMaxDose: '5–10 years', routeFreq: 'PO once daily', keyNote: 'POST-MENOPAUSAL ONLY! Arthralgias & OSTEOPOROSIS (DEXA!)' },
      { drug: 'Trastuzumab', drugClass: 'Anti-HER2 mAb', initialDose: '8 mg/kg load → 6 mg/kg', targetMaxDose: '1 year adjuvant', routeFreq: 'IV q3wk', keyNote: 'REVERSIBLE cardiotoxicity → ECHO q3 mo! (Contrast w/ doxorubicin!)' },
      { drug: 'Palbociclib / Ribociclib', drugClass: 'CDK4/6 Inhibitor', initialDose: 'Palbo 125 mg / Ribo 600 mg', targetMaxDose: '21 d ON / 7 d OFF', routeFreq: 'PO daily', keyNote: 'Neutropenia (monitor CBC); QTc prolongation w/ ribociclib!' }
    ],
    diagnosticThresholds: [
      'Mandatory pathology: ER/PR (IHC), HER2 (IHC 3+ or ISH+), Ki-67, and germline BRCA testing when indicated.',
      'LVEF Surveillance: Baseline + every 3 months on trastuzumab / HER2-directed therapy (hold if drop ≥10% to <50%).'
    ],
    pharmacistSafetyAlerts: [
      'NEVER combine strong CYP2D6 inhibitors (paroxetine, fluoxetine, bupropion) with tamoxifen — destroys active endoxifen formation!',
      'Doxorubicin causes IRREVERSIBLE dose-dependent cardiomyopathy (max lifetime ~450–550 mg/m2); trastuzumab causes REVERSIBLE LVEF decline — NEVER co-administer simultaneously!',
      'Monitor DEXA scan + Ca/Vit D (+ bisphosphonate/denosumab) in all women on long-term aromatase inhibitors!'
    ]
  },

  'lung-cancer': {
    pathoFlowTitle: 'Molecular Driver Mutations vs Immunotherapy Pathways in Lung Cancer',
    pathoStages: [
      { stage: 'Histology', title: 'NSCLC (~85%) vs SCLC (~15%, Aggressive/Smoking)', detail: 'NSCLC splits into adenocarcinoma (peripheral, EGFR/ALK/ROS1!), squamous (central), and large cell; SCLC is strongly neuroendocrine/tobacco-linked.' },
      { stage: 'Testing', title: 'Next-Gen Sequencing (NGS) & PD-L1 Mandatory (NSCLC)', detail: 'Test EGFR, ALK, ROS1, KRAS G12C, BRAF, MET, RET, HER2, NTRK + PD-L1 TPS BEFORE starting systemic therapy in advanced NSCLC!' },
      { stage: 'Targeted', title: 'Driver-Mutation Oral Tyrosine Kinase Inhibitors (TKIs)', detail: 'Oncogene-addicted tumors respond dramatically (~60–80%) to oral TKIs with superior survival & QoL vs chemo.', drugTarget: 'EGFR: Osimertinib | ALK: Alectinib/Lorlatinib | KRAS: Sotorasib!' },
      { stage: 'Immune', title: 'PD-1 / PD-L1 Checkpoint Blockade (No Driver!)', detail: 'Blocks tumor PD-L1 cloaking so host CD8+ T-cells destroy cancer cells (PD-L1 ≥50% → monotherapy possible!).', drugTarget: 'Pembrolizumab, Atezolizumab, Durvalumab (± Platinum doublet)' },
      { stage: 'SCLC', title: 'Platinum-Etoposide + Anti-PD-L1 / Chemo-Radiation', detail: 'SCLC responds initially to cisplatin/carboplatin + etoposide, yet relapses rapidly; limited stage gets concurrent RT + chemo.' }
    ],
    detailedPathoNarrative: 'Non-Small Cell Lung Cancer (NSCLC) requires comprehensive molecular biomarker testing BEFORE initiating systemic therapy — giving immunotherapy first to an EGFR- or ALK-positive patient wastes efficacy AND sharply triggers fatal immune pneumonitis/hepatitis when later starting osimertinib! Always remember the classic chemotherapy supportive pairings: pemetrexed (non-squamous NSCLC ONLY!) REQUIRES vitamin B12 + folic acid + dexamethasone premedication to slash lethal myelosuppression and rash, while cisplatin requires aggressive IV hydration + antiemetics!',
    etiologyBullets: [
      'Tobacco smoking (~80–90% of cases; ~99% of SCLC!).',
      'Never-smokers (often adenocarcinoma w/ EGFR/ALK mutations!): radon gas, asbestos, secondhand smoke, air pollution.'
    ],
    signsSymptoms: {
      classic: ['Persistent cough, hemoptysis, dyspnea, unintentional weight loss, chest pain', 'Hoarseness (recurrent laryngeal nerve), SVC syndrome (facial/arm swelling), Pancoast tumor (Horner + shoulder pain)'],
      severeOrRedFlags: ['Paraneoplastic syndromes (SCLC!): SIADH (hyponatremia), Cushing (ectopic ACTH), Lambert-Eaton myasthenia; Hypercalcemia (PTHrP → Squamous!)', 'Immune checkpoint pneumonitis (new dry cough/hypoxia!) → hold ICI & start high-dose steroids!']
    },
    dosingTable: [
      { drug: 'Osimertinib', drugClass: '3rd-Gen EGFR TKI', initialDose: '80 mg PO daily', targetMaxDose: 'First-line EGFR+', routeFreq: 'PO once daily', keyNote: 'Covers T790M & CNS mets; monitor QTc, ILD, rash, diarrhea!' },
      { drug: 'Alectinib', drugClass: 'ALK TKI', initialDose: '600 mg PO BID', targetMaxDose: 'First-line ALK+', routeFreq: 'PO BID WITH food', keyNote: 'Superior CNS penetration; bradycardia, LFTs, myalgia' },
      { drug: 'Pembrolizumab', drugClass: 'Anti-PD-1 ICI', initialDose: '200 mg IV q3wk (400 q6wk)', targetMaxDose: 'PD-L1 ≥1–50%+', routeFreq: 'IV infusion', keyNote: 'Autoimmune irAEs (colitis, thyroid, pneumonitis, hepatitis)!' },
      { drug: 'Pemetrexed (Non-Sq)', drugClass: 'Antifolate Chemo', initialDose: '500 mg/m2 IV q3wk', targetMaxDose: 'Nonsquamous ONLY!', routeFreq: 'IV q3wk', keyNote: 'MANDATORY Folic acid + Vit B12 + Dexamethasone premed!' }
    ],
    diagnosticThresholds: [
      'Low-dose CT annual screening: Ages 50–80 with ≥20 pack-year history who currently smoke or quit ≤15 yr ago.',
      'PD-L1 ≥50% WITHOUT driver mutation → Single-agent pembrolizumab is a category-1 standard.'
    ],
    pharmacistSafetyAlerts: [
      'NEVER skip Vitamin B12 (1,000 mcg IM q9wk) + Folic acid (400–1,000 mcg daily) + Dexamethasone with pemetrexed (prevents severe neutropenia/mucositis/death!).',
      'Watch immune-related adverse events (irAEs) from PD-1/PD-L1 inhibitors: ANY organ can develop "-itis" even months after stopping — treated with corticosteroids!',
      'Avoid PPIs/acid suppressants with erlotinib/gefitinib (cuts absorption!) and check strong CYP3A4 inducers w/ osimertinib.'
    ]
  },

  'colorectal-cancer': {
    pathoFlowTitle: 'Adenoma–Carcinoma Sequence & Fluoropyrimidine Synergy in CRC',
    pathoStages: [
      { stage: 'Polyp', title: 'APC → KRAS → p53 Stepwise Mutations (10–15 yr)', detail: 'Normal colonic epithelium progresses sequentially from tubular adenoma to invasive adenocarcinoma (target of screening colonoscopy!).' },
      { stage: 'Molecular', title: 'Mandatory MSI/MMR, KRAS/NRAS & BRAF Testing', detail: 'Determines eligibility for immunotherapy (dMMR/MSI-H!) vs anti-EGFR mAbs (RAS WILD-TYPE left-sided tumors ONLY!).' },
      { stage: '5-FU Base', title: 'Fluoropyrimidine (5-FU / Capecitabine) + Leucovorin', detail: '5-FU metabolite FdUMP blocks thymidylate synthase (DNA synthesis); leucovorin locks the ternary complex!', drugTarget: 'FOLFOX (5-FU + LV + Oxaliplatin) or CAPOX!' },
      { stage: 'Biologics', title: 'Anti-VEGF vs Anti-EGFR Additions (Metastatic)', detail: 'Bevacizumab blocks tumor angiogenesis; cetuximab/panitumumab block EGFR ONLY in left-sided RAS/BRAF wild-type tumors!', drugTarget: 'KRAS mutation → NEVER give anti-EGFR!' },
      { stage: 'Immune', title: 'dMMR / MSI-High Tumor Microenvironment', detail: 'Defect in DNA mismatch repair (e.g., Lynch syndrome) generates neoantigens exquisitely sensitive to checkpoint blockade.', drugTarget: 'Pembrolizumab / Nivolumab (1st-line dMMR metastatic CRC!)' }
    ],
    detailedPathoNarrative: 'Fluorouracil (5-FU) and its oral prodrug capecitabine form the universal backbone of colorectal cancer regimens (FOLFOX, FOLFIRI, CAPOX). Screen mentally for TWO high-yield toxicities: (1) DPD (dihydropyrimidine dehydrogenase) deficiency causes sudden life-threatening diarrhea/mucositis/pancytopenia from standard 5-FU doses (antidote for overdose: uridine triacetate!), and (2) Oxaliplatin causes bizarre COLD-TRIGGERED acute laryngospasm/dysesthesia (counsel strictly: NO cold drinks/ice/freezer air for 5–7 days post-infusion!).',
    etiologyBullets: [
      'Sporadic (~70–80%): Age >45–50, processed/red meat, obesity, alcohol, smoking, low fiber.',
      'Hereditary / High Risk: Lynch syndrome (HNPCC — MMR/MSI-H!), FAP (APC), longstanding UC/Crohn pancolitis.'
    ],
    signsSymptoms: {
      classic: ['Right-sided tumors: occult blood loss, iron-deficiency anemia, fatigue', 'Left-sided/rectal: hematochezia, change in bowel caliber ("pencil-thin"), tenesmus, cramping'],
      severeOrRedFlags: ['Acute bowel obstruction (vomiting, absent flatus), perforation, liver mets (hepatomegaly/jaundice)']
    },
    dosingTable: [
      { drug: 'FOLFOX (Oxaliplatin + 5-FU/LV)', drugClass: 'Adjuvant / Metastatic Backbone', initialDose: 'Oxaliplatin 85 mg/m2 q2wk', targetMaxDose: '5-FU bolus + 46 h CI', routeFreq: 'IV q14 days', keyNote: 'COLD-induced neuropathy! NO cold drinks/ice × 5–7 d!' },
      { drug: 'Capecitabine', drugClass: 'Oral 5-FU Prodrug', initialDose: '1,000–1,250 mg/m2 BID', targetMaxDose: '14 d ON / 7 d OFF', routeFreq: 'PO within 30 min of meal', keyNote: 'Hand-foot syndrome (palmar-plantar erythema); renally adj.!' },
      { drug: 'Irinotecan (FOLFIRI)', drugClass: 'Topoisomerase I Inhibitor', initialDose: '180 mg/m2 IV q2wk', targetMaxDose: 'Check UGT1A1*28', routeFreq: 'IV q14 days', keyNote: 'Early cholinergic diarrhea → ATROPINE! Late → HIGH-dose Loperamide!' },
      { drug: 'Bevacizumab', drugClass: 'Anti-VEGF mAb', initialDose: '5 mg/kg IV q2wk', targetMaxDose: 'Wait 4–6 wk pre/post-op!', routeFreq: 'IV infusion', keyNote: 'HTN, proteinuria, GI perforation, hemorrhage, impaired wound healing!' }
    ],
    diagnosticThresholds: [
      'Routine Screening (USPSTF): Begin at AGE 45 for average-risk adults (colonoscopy q10 yr or annual FIT).',
      'Anti-EGFR Rule (Cetuximab/Panitumumab): CONTRAINDICATED if KRAS or NRAS mutated (ineffective & harmful!).'
    ],
    pharmacistSafetyAlerts: [
      'Capecitabine + Warfarin = BOXED WARNING (wild INR spikes and fatal bleeding!) — switch to DOAC/LMWH or monitor INR closely!',
      'Oxaliplatin: Counsel patients explicitly to avoid icy beverages, touching cold metal, and cold air for 5–7 days after every infusion!',
      'Irinotecan TWO diarrheas: Acute (<24 h, sweating/salivation) = IV atropine; Delayed (>24 h) = aggressive loperamide (4 mg then 2 mg q2h)!'
    ]
  },

  'chemo-adverse-effects': {
    pathoFlowTitle: 'Rapidly Dividing Tissue Toxicity & Organ-Specific Chemo Rescue Map',
    pathoStages: [
      { stage: 'Marrow', title: 'Myelosuppression Nadir (Day 7–14 Post-Chemo)', detail: 'Neutropenia (infection), thrombocytopenia (bleeding), and anemia drop sharply, recovering by day 21–28.', drugTarget: 'G-CSF (pegfilgrastim 24–72 h post-chemo) if FN risk ≥20%!' },
      { stage: 'GI / Emesis', title: '5-HT3, NK-1 & Dopamine Trigger Zone Activation', detail: 'Enterochromaffin cells flood serotonin acutely; substance P drives delayed vomiting (days 2–5).', drugTarget: 'HEC: NK-1 (aprepitant) + 5-HT3 (palonosetron) + Dex + Olanzapine!' },
      { stage: 'Extravasation', title: 'Vesicant Leakage (Doxorubicin, Vincristine, Taxanes)', detail: 'Tissue necrosis if infused outside a vein — STOP immediately, leave catheter, aspirate, apply specific antidote/temperature!', drugTarget: 'Anthracyclines: COLD + Dexrazoxane | Vincas: WARM + Hyaluronidase!' },
      { stage: 'Organ Shield', title: 'Signature Cumulative Organ Toxicities & Cytoprotectors', detail: 'Free-radical, acrolein, or DNA damage harms heart, kidneys, bladder, and lungs.', drugTarget: 'Mesna (bladder), Leucovorin (MTX), Dexrazoxane (heart), Hydration (cisplatin)!' },
      { stage: 'Oncologic Emerg', title: 'Febrile Neutropenia & Tumor Lysis Syndrome (TLS)', detail: 'High K+, high Phos, high Uric Acid, LOW Ca2+ (TLS!) or ANC <500 + fever ≥38.3°C (FN!).', drugTarget: 'FN: Cefepime STAT <1 h! TLS: Fluids + Allopurinol/Rasburicase!' }
    ],
    detailedPathoNarrative: 'Pharmacists are the final safety firewall in oncology! Every board exam tests classic "Chemo → Signature Toxicity → Cytoprotectant/Antidote" pairings AND fatal route traps (vincristine given INTRATHECALLY is 100% FATAL — must ALWAYS be dispensed in a mini-bag, NEVER a syringe!). Mastering emetogenicity prophylaxis (HEC 4-drug regimen!) and febrile neutropenia antibiotic urgency (<60 min door-to-antibiotic!) directly saves lives on inpatient oncology rounds.',
    etiologyBullets: [
      'Cell-cycle non-specific cytotoxics harm bone marrow, GI mucosa, hair follicles, and germ cells rapidly.',
      'High-Risk Tumor Lysis Syndrome (TLS): Burkitt lymphoma, ALL, high-WBC AML, bulky chemosensitive tumors.'
    ],
    signsSymptoms: {
      classic: ['Alopecia, oral mucositis, fatigue, nausea/vomiting (acute <24 h vs delayed 2–5 d)', 'Peripheral stocking-glove neuropathy (taxanes, platinum, vincristine, bortezomib)'],
      severeOrRedFlags: ['Febrile Neutropenia: single temp ≥38.3°C (101°F) OR ≥38.0°C for 1 h WITH ANC <500/mm3 = EMERGENCY!', 'TLS: oliguria, arrhythmias, tetany (hypocalcemia), uric acid >8 mg/dL, K+ >6, Phos >4.5!']
    },
    dosingTable: [
      { drug: 'Cefepime (Febrile Neutropenia)', drugClass: 'Antipseudomonal Beta-Lactam', initialDose: '2 g IV q8h STAT', targetMaxDose: 'Give within 60 min!', routeFreq: 'IV q8h', keyNote: 'Add vancomycin ONLY if line/skin/MRSA/hemodynamic instability!' },
      { drug: 'Mesna', drugClass: 'Acrolein Binder', initialDose: 'Matched to ifosfamide/CYC', targetMaxDose: 'IV/PO schedule', routeFreq: 'IV/PO + hydration', keyNote: 'PREVENTS hemorrhagic cystitis from cyclophosphamide/ifosfamide!' },
      { drug: 'Leucovorin (Folinic Acid)', drugClass: 'Folate Rescue', initialDose: '15–100 mg/m2 q6h', targetMaxDose: 'Until MTX <0.05–0.1', routeFreq: 'IV/PO q6h', keyNote: 'High-dose MTX rescue! Also urine alkalinization (pH ≥7.0)!' },
      { drug: 'Rasburicase', drugClass: 'Recombinant Urate Oxidase', initialDose: '0.2 mg/kg (or 3–6 mg fixed)', targetMaxDose: 'Single dose oft enough', routeFreq: 'IV over 30 min', keyNote: 'CONTRAINDICATED in G6PD deficiency (hemolysis!)' },
      { drug: 'Dexrazoxane', drugClass: 'Iron Chelator', initialDose: '10:1 ratio to doxorubicin', targetMaxDose: '30 min prior to dox', routeFreq: 'IV', keyNote: 'Reduces anthracycline cardiotoxicity & treats extravasation!' }
    ],
    diagnosticThresholds: [
      'Lifetime Cumulative Anthracycline Cap: ~450–550 mg/m2 doxorubicin equivalent (lower if chest RT/elderly!).',
      'Cisplatin vs Carboplatin: Cisplatin = nephro/oto/emeto-toxic (hydrate!); Carboplatin = myelosuppression (dosed by Calvert AUC formula!).',
      'Pulmonary Fibrosis Hallmarks: Bleomycin (avoid high FiO2!) & Busulfan.'
    ],
    pharmacistSafetyAlerts: [
      'FATAL ERROR TRAP: Vincristine is for IV USE ONLY — ALWAYS dispense in a small IV piggyback bag labeled "FATAL IF GIVEN INTRATHECALLY"!',
      'Hold/avoid NSAIDs, TMP-SMX, and PPIs with high-dose methotrexate (delay clearance → lethal renal/marrow failure!).',
      'NEVER administer pegfilgrastim/G-CSF within 24 h BEFORE or same day as myelosuppressive chemo (wait 24–72 h post-chemo!).'
    ]
  },

  'supportive-cancer-care': {
    pathoFlowTitle: 'Integrated Supportive Care: Pain, Emesis, Bone & Thrombosis Control',
    pathoStages: [
      { stage: 'WHO Pain', title: 'Scheduled Opioid Titration + Universal Bowel Regimen', detail: 'Around-the-clock long-acting opioid for continuous cancer pain PLUS 10–15% TDD short-acting breakthrough dose.', drugTarget: 'ALWAYS pair EVERY opioid w/ Senna + PEG/Docusate (NOT bulk fiber!)' },
      { stage: 'CINV', title: 'Prophylaxis BEFORE Every Infusion (Never Rescue Only!)', detail: 'Match prophylaxis strictly to regimen emetic risk: High (>90%), Moderate (30–90%), Low (10–30%).', drugTarget: 'HEC: NK-1 + 5-HT3 + Dexamethasone + Olanzapine!' },
      { stage: 'Bone / Ca2+', title: 'SRE Prevention & Hypercalcemia of Malignancy', detail: 'Osteoclast inhibition lowers fractures, spinal cord compression, and hypercalcemia in bone metastases/multiple myeloma.', drugTarget: 'Zoledronic acid or Denosumab (+ Ca/Vit D + dental check!)' },
      { stage: 'VTE / Inf', title: 'Cancer-Associated Thrombosis & Infection Prevention', detail: 'Active malignancy raises VTE risk 4–7×; tailor prophylaxis and avoid live vaccines during immunosuppression.', drugTarget: 'Apixaban/Edoxaban/LMWH (check luminal GI bleed risk!)' },
      { stage: 'Psych/QoL', title: 'Fatigue, Mucositis, Cachexia & Advance Care Goals', detail: 'Cryotherapy (ice chips during bolus 5-FU/melphalan) prevents oral mucositis; address depression and sleep early.' }
    ],
    detailedPathoNarrative: 'Exceptional supportive oncology care keeps patients safely on life-prolonging therapy! Two rules every PharmD student must memorize cold: (1) Tolerance develops to opioid sedation and nausea — it NEVER develops to opioid-induced constipation! Start a stimulant laxative (senna ± PEG 3350) on DAY 1 of every opioid prescription, and avoid bulk-forming fiber (psyllium) which worsens impacted stool. (2) For Cancer-Associated VTE, Xa-inhibitor DOACs (apixaban, edoxaban, rivaroxaban) rival LMWH — just favor LMWH over edoxaban/rivaroxaban in un-resected luminal GI/GU cancers due to higher mucosal bleeding!',
    etiologyBullets: [
      'Cancer Pain: Tumor invasion (visceral/somatic/bone), nerve compression (neuropathic), chemo neuropathy, post-surgical pain.',
      'Hypercalcemia of Malignancy: PTHrP secretion (squamous lung/breast/renal) or osteolytic bone destruction (multiple myeloma!).'
    ],
    signsSymptoms: {
      classic: ['Severe bone pain, fatigue, anorexia/cachexia, dry mouth/mucositis, constipation', 'Anxiety, insomnia, distress, nausea (anticipatory/acute/delayed)'],
      severeOrRedFlags: ['Spinal Cord Compression (new back pain + leg weakness + urinary incontinence!) → High-dose IV Dexamethasone + emergent MRI/RT!', 'Hypercalcemia ("stones, bones, groans, psychiatric overtones"): confusion, polyuria, constipation, short QT → IV 0.9% NaCl + Zoledronic Acid + Calcitonin!']
    },
    dosingTable: [
      { drug: 'Morphine (WHO Conversion)', drugClass: 'Mu-Opioid Agonist', initialDose: '10 mg IV = 30 mg PO', targetMaxDose: 'BT dose = 10–15% TDD q4h', routeFreq: 'PO/IV', keyNote: 'AVOID morphine in severe CKD/ESRD (toxic M3G/M6G!) — use Fentanyl/Hydromorphone!' },
      { drug: 'Senna + PEG 3350', drugClass: 'OIC Prophylaxis', initialDose: 'Senna 1–2 tabs QHS–BID', targetMaxDose: 'Target 1 soft BM q1–2 d', routeFreq: 'PO daily', keyNote: 'NO bulk fiber! Consider methylnaltrexone if refractory OIC' },
      { drug: 'Zoledronic Acid / Denosumab', drugClass: 'Bone-Modifying Agent', initialDose: 'Zol 4 mg IV / Deno 120 mg SC', targetMaxDose: 'q4–12 wk (bone mets)', routeFreq: 'IV / SC', keyNote: 'DENTAL EXAM FIRST (ONJ risk!); Denosumab safe in CKD (watch low Ca2+!)' },
      { drug: 'Olanzapine (CINV)', drugClass: 'Antiemetic Adjunct', initialDose: '5–10 mg PO QHS d1–4', targetMaxDose: 'With HEC 4-drug', routeFreq: 'PO daily × 4 d', keyNote: 'Dramatically reduces delayed nausea & vomiting!' }
    ],
    diagnosticThresholds: [
      'Oral Morphine Milligram Equivalents (MME) Ratio: 30 mg PO Morphine = 10 mg IV Morphine = 20 mg PO Oxycodone = 7.5 mg PO Hydromorphone = 1.5 mg IV Hydromorphone.',
      'Reduce equianalgesic dose by 25–50% when rotating opioids to account for incomplete cross-tolerance!'
    ],
    pharmacistSafetyAlerts: [
      'Morphine & Codeine/Tramadol: AVOID in severe CKD/ESRD (active neurotoxic/sedative metabolites accumulate!). Prefer hydromorphone or fentanyl.',
      'ALWAYS check baseline dental clearance + calcium/vitamin D BEFORE zoledronic acid or denosumab (Osteonecrosis of Jaw & severe hypocalcemia!).',
      'Co-prescribe rescue naloxone (4 mg nasal spray) for high-dose opioids (≥50 MME/day) or concurrent sedatives!'
    ]
  }
};
