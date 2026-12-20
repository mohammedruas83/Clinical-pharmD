import { DrugMonograph } from '../types';

export interface PharmaClassificationRow {
  group: string;
  drugs: string;
  keyDistinction: string;
}

export interface PharmaLineSection {
  heading: string;
  points: string[];
}

export interface PharmaUnitChapter {
  id: string;
  chapterNumber: string;
  title: string;
  summary: string;
  classifications: PharmaClassificationRow[];
  lineByLineNotes: PharmaLineSection[];
  keyFormulasOrRules?: string[];
}

export interface PharmaUnit {
  id: string;
  unitNumber: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  overview: string;
  /** Maps to an existing PHARMA_MODULE_TOPICS id for 60-MCQ sessions, flowcharts & video lectures */
  linkedModuleId: string;
  /** Maps to an existing DrugMonograph category for linked monograph sidebar & dosing/ADR tables */
  linkedCategory: DrugMonograph['category'];
  /** Visual key mapped to bundled 3D studio renders */
  visualKey: string;
  chapters: PharmaUnitChapter[];
  unitExamPearls: string[];
}
