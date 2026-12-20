import { HANDBOOK_DISEASE_PART_1 } from './handbookDiseasePart1';
import { HANDBOOK_DISEASE_PART_2 } from './handbookDiseasePart2';
import { HANDBOOK_PHARMA_UNITS } from './handbookPharmaUnits';
import { HandbookEssential } from './handbookTypes';

export const DISEASE_HANDBOOK_ESSENTIALS: Record<string, HandbookEssential> = {
  ...HANDBOOK_DISEASE_PART_1,
  ...HANDBOOK_DISEASE_PART_2,
};

export function getDiseaseHandbookEssential(diseaseId: string): HandbookEssential | null {
  return DISEASE_HANDBOOK_ESSENTIALS[diseaseId] ?? null;
}

export function getPharmaUnitHandbookEssential(unitId: string): HandbookEssential | null {
  return HANDBOOK_PHARMA_UNITS[unitId] ?? null;
}

export function getHandbookCoverageStats() {
  return {
    diseaseCount: Object.keys(DISEASE_HANDBOOK_ESSENTIALS).length,
    unitCount: Object.keys(HANDBOOK_PHARMA_UNITS).length,
    totalTables:
      Object.values(DISEASE_HANDBOOK_ESSENTIALS).filter((e) => e.compareTable).length +
      Object.values(HANDBOOK_PHARMA_UNITS).filter((e) => e.compareTable).length,
  };
}
