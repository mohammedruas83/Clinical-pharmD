import { DiseaseTopic } from '../types';
import { DISEASES_PART_A } from './diseasesCoreA';
import { DISEASES_PART_B } from './diseasesCoreB';

export const DISEASE_CATEGORIES: DiseaseTopic['category'][] = [
  'Cardiovascular Disorders',
  'Endocrine Disorders',
  'Renal Disorders',
  'Infectious Diseases',
  'Gastrointestinal Disorders',
  'Neurological Disorders',
  'Psychiatric Disorders',
  'Oncology',
];

export const BUILTIN_DISEASES: DiseaseTopic[] = [
  ...DISEASES_PART_A,
  ...DISEASES_PART_B,
];
