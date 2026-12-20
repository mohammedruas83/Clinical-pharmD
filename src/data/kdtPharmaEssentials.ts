import { KDT_UNITS_PART_1, KdtUnitEssential } from './kdtUnitsPart1';
import { KDT_UNITS_PART_2 } from './kdtUnitsPart2';

export type { KdtUnitEssential };

export const KDT_UNIT_ESSENTIALS: Record<string, KdtUnitEssential> = {
  ...KDT_UNITS_PART_1,
  ...KDT_UNITS_PART_2,
};

export function getKdtUnitEssential(unitId: string): KdtUnitEssential | null {
  return KDT_UNIT_ESSENTIALS[unitId] ?? null;
}

export function getKdtCoverageStats() {
  const all = Object.values(KDT_UNIT_ESSENTIALS);
  return {
    unitCount: all.length,
    totalPoints: all.reduce((s, u) => s + u.pointToPoint.length + u.prototypePearls.length, 0),
    totalTables: all.reduce((s, u) => s + u.tables.length, 0),
  };
}
