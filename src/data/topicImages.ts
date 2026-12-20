import imgCardio3d from '../assets/images/chapter_3d_cardiovascular_1797711959082.jpg';
import imgEndocrine3d from '../assets/images/chapter_3d_endocrine_1797711960097.jpg';
import imgRenal3d from '../assets/images/chapter_3d_renal_1797711959233.jpg';
import imgInfectious3d from '../assets/images/chapter_3d_infectious_1797711959763.jpg';
import imgGi3d from '../assets/images/chapter_3d_gastrointestinal_1797711960392.jpg';
import imgNeuro3d from '../assets/images/chapter_3d_neurological_1797711980460.jpg';
import imgPsych3d from '../assets/images/chapter_3d_psychiatric_1797711979971.jpg';
import imgOncology3d from '../assets/images/chapter_3d_oncology_1797711978107.jpg';
import imgGeneralPharma3d from '../assets/images/chapter_3d_general_pharma_1797711978684.jpg';
import imgAnsPharma3d from '../assets/images/chapter_3d_ans_pharma_1797711981731.jpg';
import imgRxMortar3d from '../assets/images/rx_mortar_pestle_3d_1797714689736.jpg';

export const RX_MORTAR_3D_SRC = imgRxMortar3d;

export interface TopicVisualMeta {
  src: string;
  alt: string;
  figureLabel: string;
  caption: string;
  keyStructures: string[];
}

const DISEASE_CATEGORY_VISUALS: Record<string, TopicVisualMeta> = {
  'Cardiovascular Disorders': {
    src: imgCardio3d,
    alt: '3D frosted glass human heart model with glowing clinical teal coronary arteries and brushed gold valve accents',
    figureLabel: '3D Cardiovascular Anatomy & Drug Targets',
    caption:
      'Translucent 3D myocardium and coronary arterial tree highlighting myocardial oxygen supply-demand balance, plaque remodeling, and hemodynamic drug sites.',
    keyStructures: [
      'Coronary plaque & thrombus targets (Statins, Antiplatelets, Anticoagulants)',
      'Myocardial preload & afterload (ACEi, ARB, ARNI, Nitrates, Diuretics)',
      'Heart rate & sympathetic drive (Beta-blockers, Non-DHP CCBs)',
    ],
  },
  'Endocrine Disorders': {
    src: imgEndocrine3d,
    alt: '3D porcelain pancreas and thyroid gland models surrounded by glowing teal insulin spheres and gold receptor rings',
    figureLabel: '3D Endocrine Axis & Hormone Signaling',
    caption:
      'Sculpted pancreatic islet and thyroid axis paired with floating insulin signaling spheres and receptor binding nodes governing metabolic homeostasis.',
    keyStructures: [
      'Beta-cell insulin exocytosis (Sulfonylureas, GLP-1 RAs, Exogenous Insulin)',
      'Peripheral insulin sensitivity & glucose uptake (Metformin, TZDs)',
      'Thyroid hormone synthesis axis (Levothyroxine, Methimazole, PTU)',
    ],
  },
  'Renal Disorders': {
    src: imgRenal3d,
    alt: '3D frosted glass kidney cutaway beside a glowing teal nephron loop and brushed gold glomerular filtration capsule',
    figureLabel: '3D Renal Nephron & Glomerular Filtration',
    caption:
      'Whole-kidney cutaway paired with the magnified functional nephron unit: brushed-gold glomerular filtration capsule, proximal tubule, loop of Henle, and collecting duct.',
    keyStructures: [
      'Efferent arteriole tone & GFR protection (ACEi, ARB, SGLT2i)',
      'Proximal tubule glucose/Na+ reabsorption (SGLT2i, Carbonic Anhydrase Inhibitors)',
      'Loop of Henle & DCT/collecting duct (Loop, Thiazide, MRA diuretics)',
    ],
  },
  'Infectious Diseases': {
    src: imgInfectious3d,
    alt: '3D glass lung alveoli beside a stylized bacterial cell capsule surrounded by teal antibiotic spheres and gold rings',
    figureLabel: '3D Microbial Targets & Host Barrier',
    caption:
      'Translucent alveolar host tissue beside a magnified bacterial envelope encircled by targeted antimicrobial spheres representing selective toxicity mechanisms.',
    keyStructures: [
      'Cell wall peptidoglycan synthesis (Beta-lactams, Vancomycin)',
      '30S & 50S ribosomal protein synthesis (Aminoglycosides, Macrolides, Linezolid)',
      'DNA gyrase / RNA polymerase & folate pathway (Fluoroquinolones, Rifampin, TMP-SMX)',
    ],
  },
  'Gastrointestinal Disorders': {
    src: imgGi3d,
    alt: '3D frosted glass stomach cutaway with glowing teal mucosal lining and floating white and gold ion spheres',
    figureLabel: '3D Gastric Mucosa & Proton-Pump Visual',
    caption:
      'Translucent gastric cutaway showcasing mucosal rugae and luminal acid/ion balance modulated by acid-suppressive, cytoprotective, and anti-inflammatory agents.',
    keyStructures: [
      'Parietal cell H+/K+-ATPase final acid step (PPIs: Omeprazole, Pantoprazole)',
      'Histamine H2 / Ach / Gastrin signaling (H2RAs, Prostaglandin analogs)',
      'Mucosal barrier & hepatic/enteric inflammation (Sucralfate, Bismuth, Mesalamine, Biologics)',
    ],
  },
  'Neurological Disorders': {
    src: imgNeuro3d,
    alt: '3D translucent frosted glass human brain with glowing clinical teal neural tracts and gold synaptic nodes',
    figureLabel: '3D CNS Neural Circuits & Ion Pathways',
    caption:
      'Translucent cerebral and cerebellar tract architecture illuminated with glowing neural pathways targeted by antiepileptic, dopaminergic, and neurovascular agents.',
    keyStructures: [
      'Presynaptic voltage-gated Na+/Ca2+ channels & SV2A (Levetiracetam, Phenytoin, Gabapentin)',
      'Dopamine & acetylcholine balance (Levodopa/Carbidopa, Donepezil)',
      'Serotonin/CGRP pain & inhibitory GABA signaling (Triptans, CGRP mAbs, Benzodiazepines)',
    ],
  },
  'Psychiatric Disorders': {
    src: imgPsych3d,
    alt: '3D magnified brain synapse showing porcelain neuron terminals releasing teal and gold neurotransmitter spheres across cleft',
    figureLabel: '3D Monoamine Synapse & Receptor Gates',
    caption:
      'Magnified 3D chemical synapse illustrating presynaptic vesicle release, neurotransmitter diffusion, and postsynaptic receptor gates modulated in mood and thought disorders.',
    keyStructures: [
      'Serotonin/NE reuptake transporters (SSRIs, SNRIs, TCAs)',
      'Dopamine D2 / 5-HT2A receptor balance (Typical & Atypical Antipsychotics)',
      'Inhibitory GABA-A receptor modulation & ion stabilizers (Lithium, Valproate, Lamotrigine)',
    ],
  },
  Oncology: {
    src: imgOncology3d,
    alt: '3D frosted glass DNA double helix intertwined with a white and teal Y-shaped antibody and brushed gold kinase spheres',
    figureLabel: '3D Precision Oncology & DNA Targets',
    caption:
      'Translucent DNA double helix alongside a targeted monoclonal antibody and gold kinase receptor spheres representing modern cytotoxic, biologic, and checkpoint therapy.',
    keyStructures: [
      'Receptor tyrosine kinases & HER2/EGFR axes (Trastuzumab, Osimertinib, TKIs)',
      'Cell-cycle DNA replication & mitotic spindle (Alkylators, Platinums, Taxanes)',
      'Checkpoint & supportive antiemetic receptors (PD-1/PD-L1 mAbs, 5-HT3/NK1 antagonists)',
    ],
  },
};

const PHARMA_MODULE_VISUALS: Record<string, TopicVisualMeta> = {
  'general-pharmacology': {
    src: imgGeneralPharma3d,
    alt: '3D white and teal pharmaceutical capsule hovering above a frosted glass lock-and-key receptor with gold orbital rings',
    figureLabel: '3D Receptor Binding & Pharmacokinetics',
    caption:
      'High-precision capsule and frosted lock-and-key receptor model framed by orbital pharmacokinetic rings illustrating EC50 potency, Emax efficacy, and ADME clearance.',
    keyStructures: [
      'Orthosteric vs allosteric receptor binding pockets',
      'Free unbound drug fraction driving tissue distribution & effect',
      'First-pass CYP450 metabolism & Phase II conjugation clearance',
    ],
  },
  'ans-pharmacology': {
    src: imgAnsPharma3d,
    alt: '3D translucent autonomic nerve ganglion branching into glowing teal sympathetic and gold parasympathetic fibers',
    figureLabel: '3D Autonomic Ganglion & Dual Pathways',
    caption:
      'Central autonomic ganglion dividing into glowing teal sympathetic and brushed-gold parasympathetic fiber networks lined with muscarinic, nicotinic, alpha, and beta receptor nodes.',
    keyStructures: [
      'Cholinergic M1–M3 & Nm/Nn junctions (Atropine, Pilocarpine, Neostigmine)',
      'Adrenergic alpha-1/alpha-2/beta-1/beta-2 selectivity (Epinephrine, Phenylephrine, Propranolol)',
      'Vesicular storage & reuptake blockade targets',
    ],
  },
  'cardiovascular-pharmacology': {
    src: imgCardio3d,
    alt: '3D frosted glass human heart with glowing teal coronary arteries and brushed gold valve accents',
    figureLabel: '3D Cardiovascular Hemodynamic Targets',
    caption:
      'Cardiac chambers, coronary vessels, and valvular ring geometry highlighting major anti-hypertensive, anti-anginal, anti-arrhythmic, and heart-failure drug sites.',
    keyStructures: [
      'Myocardial beta-1 & cardiac conduction nodes (Beta-blockers, Class I–IV antiarrhythmics)',
      'Arterial & venous smooth muscle tone (DHP CCBs, Nitrates, Hydralazine)',
      'Plaque stabilization & thrombosis cascade (Statins, P2Y12 inhibitors, DOACs)',
    ],
  },
  'endocrine-pharmacology': {
    src: imgEndocrine3d,
    alt: '3D porcelain pancreas and thyroid gland surrounded by glowing teal insulin spheres and gold orbital nodes',
    figureLabel: '3D Hormone Secretion & Receptor Axes',
    caption:
      'Endocrine feedback axes linking islet beta-cell insulin release, membrane/nuclear hormone receptors, and thyroid gland synthesis modulation.',
    keyStructures: [
      'Insulin receptor tyrosine-kinase cascade & GLUT4 translocation',
      'Incretin & SGLT2 glycemic homeostasis axes',
      'Antithyroid TPO inhibition & hormone replacement therapy',
    ],
  },
  'cns-pharmacology': {
    src: imgNeuro3d,
    alt: '3D translucent frosted glass brain with glowing clinical teal neural pathways and brushed gold synaptic sparks',
    figureLabel: '3D CNS Neural & Ion-Channel Targets',
    caption:
      'Translucent neural tract architecture reflecting blood-brain barrier penetration and neurotransmitter modulation across sedatives, antiepileptics, and analgesics.',
    keyStructures: [
      'GABA-A Cl- channel complex & glutamate/NMDA excitation',
      'Monoamine transporters (SERT, NET, DAT) & autoreceptors',
      'Voltage-gated Na+/Ca2+ channels & opioid mu-receptor analgesia',
    ],
  },
  'antimicrobial-pharmacology': {
    src: imgInfectious3d,
    alt: '3D glass lung alveoli beside a bacterial cell capsule encircled by teal antibiotic spheres and gold shield rings',
    figureLabel: '3D Antimicrobial Mechanisms of Action',
    caption:
      'Selective toxicity targets distinguishing prokaryotic cell walls, 70S ribosomes, and nucleic acid enzymes from host human alveolar tissues.',
    keyStructures: [
      'Cell wall synthesis & membrane integrity (Beta-lactams, Glycopeptides, Daptomycin)',
      'Protein synthesis inhibitors (30S Tetracyclines/Aminoglycosides; 50S Macrolides)',
      'Nucleic acid & metabolic inhibitors (Fluoroquinolones, Rifampin, Sulfonamides)',
    ],
  },
  'oncology-pharmacology': {
    src: imgOncology3d,
    alt: '3D frosted glass DNA helix intertwined with a targeted Y-shaped antibody and brushed gold kinase spheres',
    figureLabel: '3D Cytotoxic & Targeted Oncology Binding',
    caption:
      'High-specificity monoclonal antibody and gold kinase blockade beside a translucent DNA double helix targeted by classic cytotoxic antineoplastic classes.',
    keyStructures: [
      'Tyrosine kinase ATP-binding pockets & receptor extracellular domains',
      'S-phase antimetabolites & M-phase microtubule stabilizers',
      'Supportive care receptor blockers (5-HT3, NK1, G-CSF)',
    ],
  },
};

export const FALLBACK_PATHO_VISUAL: TopicVisualMeta = {
  src: imgRxMortar3d,
  alt: '3D frosted glass mortar and pestle with brushed gold Rx pharmacy emblem and glowing teal capsules',
  figureLabel: '3D Clinical Pharmacy Rx & Mortar Emblem',
  caption: 'High-yield 3D visual reference linking disease pathophysiology to targeted pharmacotherapy.',
  keyStructures: ['Review etiology, receptor/organ target, and stepwise clinical management.'],
};

export function getDiseaseTopicVisual(category: string): TopicVisualMeta {
  return DISEASE_CATEGORY_VISUALS[category] || FALLBACK_PATHO_VISUAL;
}

export function getPharmaModuleVisual(moduleId: string): TopicVisualMeta {
  return PHARMA_MODULE_VISUALS[moduleId] || FALLBACK_PATHO_VISUAL;
}

export const ORGAN_SYSTEM_GALLERY: { category: string; shortLabel: string; src: string; alt: string }[] = [
  { category: 'Cardiovascular Disorders', shortLabel: 'Cardiovascular', src: imgCardio3d, alt: '3D cardiovascular frosted glass heart render' },
  { category: 'Endocrine Disorders', shortLabel: 'Endocrine', src: imgEndocrine3d, alt: '3D endocrine pancreas and thyroid render' },
  { category: 'Renal Disorders', shortLabel: 'Renal & Nephron', src: imgRenal3d, alt: '3D renal kidney and gold glomerulus render' },
  { category: 'Infectious Diseases', shortLabel: 'Infectious', src: imgInfectious3d, alt: '3D lung alveoli and bacterial target render' },
  { category: 'Gastrointestinal Disorders', shortLabel: 'Gastrointestinal', src: imgGi3d, alt: '3D stomach mucosa and ion spheres render' },
  { category: 'Neurological Disorders', shortLabel: 'Neurological', src: imgNeuro3d, alt: '3D translucent brain neural tracts render' },
  { category: 'Psychiatric Disorders', shortLabel: 'Psychiatric', src: imgPsych3d, alt: '3D chemical synapse neurotransmitter render' },
  { category: 'Oncology', shortLabel: 'Oncology', src: imgOncology3d, alt: '3D DNA helix and targeted antibody render' },
];
