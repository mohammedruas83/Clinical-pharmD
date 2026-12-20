import { DiseaseTopic } from '../types';
import { DetailedChapterData, DETAILED_NOTES_A } from './detailedNotesA';
import { DETAILED_NOTES_B } from './detailedNotesB';
import { DETAILED_NOTES_C } from './detailedNotesC';
import { DETAILED_NOTES_D } from './detailedNotesD';

export type { DetailedChapterData, DosingRow } from './detailedNotesA';

export const ALL_DETAILED_NOTES: Record<string, DetailedChapterData> = {
  ...DETAILED_NOTES_A,
  ...DETAILED_NOTES_B,
  ...DETAILED_NOTES_C,
  ...DETAILED_NOTES_D,
};

const splitSentences = (text: string): string[] =>
  text
    .split(/(?<=[.!?])\s+|\s*;\s*/)
    .map((s) => s.trim())
    .filter((s) => s.length > 6);

export function getDetailedChapterData(disease: DiseaseTopic): DetailedChapterData {
  const explicit = ALL_DETAILED_NOTES[disease.id];
  if (explicit) return explicit;

  // Dynamic fallback for custom admin-added topics so every chapter always has rich structure
  const pathoParts = splitSentences(disease.pathophysiology);
  const etioParts = splitSentences(disease.etiologyAndRiskFactors);
  const symptomParts = splitSentences(disease.clinicalManifestations);
  const diagParts = splitSentences(disease.diagnosisAndCriteria);
  const safetyParts = splitSentences(disease.contraindicationsAndPrecautions);

  const stages = (pathoParts.length >= 2 ? pathoParts : [disease.pathophysiology]).slice(0, 5).map(
    (detail, idx, arr) => ({
      stage: idx === 0 ? 'Trigger' : idx === arr.length - 1 ? 'Clinical Impact' : `Mechanism ${idx}`,
      title: idx === 0 ? 'Initiating Factor' : idx === arr.length - 1 ? 'Manifestation & Target' : 'Progression Step',
      detail,
      drugTarget: idx === arr.length - 1 ? disease.firstLineTreatment.slice(0, 80) : undefined,
    })
  );

  return {
    pathoFlowTitle: `Pathophysiology Cascade of ${disease.title}`,
    pathoStages: stages,
    detailedPathoNarrative: disease.pathophysiology,
    etiologyBullets: etioParts.length > 0 ? etioParts : [disease.etiologyAndRiskFactors],
    signsSymptoms: {
      classic: symptomParts.length > 0 ? symptomParts : [disease.clinicalManifestations],
      severeOrRedFlags: safetyParts.slice(0, 2),
    },
    dosingTable: [
      {
        drug: disease.firstLineTreatment,
        drugClass: 'First-Line Regimen',
        initialDose: 'See dosing notes',
        targetMaxDose: disease.drugDosesAndAdministration.slice(0, 60),
        routeFreq: 'Per guideline',
        keyNote: disease.monitoringParameters.slice(0, 80),
      },
    ],
    diagnosticThresholds: diagParts.length > 0 ? diagParts : [disease.diagnosisAndCriteria],
    pharmacistSafetyAlerts: safetyParts.length > 0 ? safetyParts : [disease.contraindicationsAndPrecautions],
  };
}
