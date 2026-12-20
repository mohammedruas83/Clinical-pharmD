export type NavRoute =
  | 'home'
  | 'pharmacotherapeutics'
  | 'pharmacology'
  | 'cases'
  | 'mcq'
  | 'drugs'
  | 'study-tools'
  | 'about'
  | 'admin';

export type SourceAttribution = 'textbook' | 'guideline' | 'combined';

export interface DiseaseTopic {
  id: string;
  category:
    | 'Cardiovascular Disorders'
    | 'Endocrine Disorders'
    | 'Renal Disorders'
    | 'Infectious Diseases'
    | 'Gastrointestinal Disorders'
    | 'Neurological Disorders'
    | 'Psychiatric Disorders'
    | 'Oncology';
  title: string;
  summary: string;
  sourceType: SourceAttribution;
  readTime: string;
  definition: string;
  etiologyAndRiskFactors: string;
  pathophysiology: string;
  clinicalManifestations: string;
  diagnosisAndCriteria: string;
  laboratoryInvestigations: string;
  treatmentGoals: string;
  nonPharmacologicalManagement: string;
  pharmacologicalTreatment: string;
  firstLineTreatment: string;
  alternativeTreatment: string;
  drugDosesAndAdministration: string;
  mechanismOfAction: string;
  contraindicationsAndPrecautions: string;
  adverseDrugReactions: string;
  drugInteractions: string;
  renalHepaticAdjustment: string;
  patientCounselling: string;
  pharmacistInterventions: string;
  monitoringParameters: string;
  treatmentAlgorithm: string[];
  clinicalCaseSummary: string;
  keyExamPoints: string[];
  published: boolean;
  isCustom?: boolean;
  pdfUrl?: string;
  diagramUrl?: string;
}

export interface DrugMonograph {
  id: string;
  genericName: string;
  drugClass: string;
  prototype: string;
  category:
    | 'General Pharmacology'
    | 'Autonomic Nervous System'
    | 'Cardiovascular Pharmacology'
    | 'Endocrine Pharmacology'
    | 'CNS Pharmacology'
    | 'Antimicrobial Pharmacology'
    | 'Oncology Pharmacology';
  mechanismOfAction: string;
  pharmacologicalEffects: string;
  indications: string;
  adultDosage: string;
  route: string;
  pharmacokinetics: string;
  adverseDrugReactions: string;
  contraindications: string;
  drugInteractions: string;
  renalDoseAdjustment: string;
  hepaticPrecautions: string;
  monitoringParameters: string;
  patientCounselling: string;
  clinicalPearls: string;
  sourceType: SourceAttribution;
  published: boolean;
  isCustom?: boolean;
}

export interface PharmacologyModuleTopic {
  id: string;
  category: DrugMonograph['category'];
  title: string;
  summary: string;
  keyConcepts: { heading: string; detail: string }[];
  relatedDrugIds: string[];
  sourceType: SourceAttribution;
  examPearls: string[];
}

export interface ClinicalCaseScenario {
  id: string;
  title: string;
  category: string;
  difficulty: 'Introductory' | 'Intermediate' | 'Advanced';
  patientAgeSex: string;
  chiefComplaint: string;
  presentMedicalHistory: string;
  pastMedicalHistory: string;
  currentMedications: string[];
  vitalSigns: { label: string; value: string }[];
  laboratoryInvestigations: { test: string; result: string; reference: string }[];
  diagnosis: string;
  answerKey: {
    drugRelatedProblems: string;
    adverseDrugReactions: string;
    drugInteractions: string;
    incorrectDoses: string;
    contraindications: string;
    renalHepaticAdjustments: string;
    pharmacistInterventions: string;
    patientCounselling: string;
    summaryExplanation: string;
  };
  published: boolean;
  isCustom?: boolean;
}

export interface McqItem {
  id: string;
  subject: 'Pharmacology' | 'Pharmacotherapeutics' | 'Clinical Case';
  examStyle: 'SPLE' | 'OPRA' | 'NAPLEX' | 'DHA' | 'General';
  difficulty: 'Easy' | 'Moderate' | 'Hard';
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  wrongExplanations: string[];
  published: boolean;
  isCustom?: boolean;
}

export interface FlashcardItem {
  id: string;
  category: string;
  subject: 'Pharmacotherapeutics' | 'Pharmacology';
  front: string;
  back: string;
}

export interface AssetResource {
  id: string;
  title: string;
  assetType: 'pdf' | 'diagram';
  category: string;
  url: string;
  published: boolean;
}

export interface BookmarkEntry {
  id: string;
  itemType: 'disease' | 'pharma' | 'drug' | 'case';
  itemId: string;
  title: string;
  subtitle?: string;
}

export interface StudyProgressEntry {
  topicId: string;
  subject: 'pharmacotherapeutics' | 'pharmacology' | 'case';
  completed: boolean;
  personalNote: string;
}

export interface McqAttemptRecord {
  id: string;
  examStyle: string;
  score: number;
  total: number;
  createdAtIso: string;
}

export interface UserProfileData {
  uid: string;
  displayName: string;
  email: string;
  college: string;
  studyYear: string;
  photoURL: string;
  provider: string;
  role: 'student' | 'professional' | 'admin';
  theme: 'light' | 'dark';
  createdAtIso?: string;
  lastLoginAtIso?: string;
}

export interface LoginLogEntry {
  id: string;
  uid: string;
  displayName: string;
  email: string;
  college: string;
  studyYear: string;
  eventType: 'login' | 'signup';
  device: string;
  createdAtIso: string;
}
