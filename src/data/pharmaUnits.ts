import { PharmaUnit } from './pharmaUnitTypes';
import { PHARMA_UNITS_PART_1 } from './pharmaUnitsPart1';
import { PHARMA_UNITS_PART_2 } from './pharmaUnitsPart2';
import { getDiseaseTopicVisual, getPharmaModuleVisual, TopicVisualMeta } from './topicImages';

export type {
  PharmaClassificationRow,
  PharmaLineSection,
  PharmaUnitChapter,
  PharmaUnit,
} from './pharmaUnitTypes';

export const PHARMA_UNITS: PharmaUnit[] = [...PHARMA_UNITS_PART_1, ...PHARMA_UNITS_PART_2];

const DISEASE_VISUAL_MAP: Record<string, string> = {
  'renal-disorders': 'Renal Disorders',
  'gastrointestinal-disorders': 'Gastrointestinal Disorders',
  'psychiatric-disorders': 'Psychiatric Disorders',
};

export function getPharmaUnitVisual(unit: PharmaUnit): TopicVisualMeta {
  const diseaseCat = DISEASE_VISUAL_MAP[unit.visualKey];
  if (diseaseCat) {
    return getDiseaseTopicVisual(diseaseCat);
  }
  return getPharmaModuleVisual(unit.visualKey);
}

export function getPharmaCurriculumStats(): {
  totalUnits: number;
  totalChapters: number;
  totalClassRows: number;
  totalNotePoints: number;
} {
  let totalChapters = 0;
  let totalClassRows = 0;
  let totalNotePoints = 0;
  for (const unit of PHARMA_UNITS) {
    totalChapters += unit.chapters.length;
    for (const ch of unit.chapters) {
      totalClassRows += ch.classifications.length;
      for (const sec of ch.lineByLineNotes) {
        totalNotePoints += sec.points.length;
      }
    }
  }
  return {
    totalUnits: PHARMA_UNITS.length,
    totalChapters,
    totalClassRows,
    totalNotePoints,
  };
}
