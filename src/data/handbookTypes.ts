export interface HandbookKeyMetric {
  label: string;
  value: string;
  detail: string;
}

export interface HandbookPPCP {
  collect: string;
  assess: string;
  plan: string;
  followUp: string;
}

export interface HandbookCompareTable {
  title: string;
  columns: string[];
  rows: string[][];
}

export interface HandbookEssential {
  id: string;
  focusLine: string;
  keyMetrics: HandbookKeyMetric[];
  ppcp: HandbookPPCP;
  pointToPoint: string[];
  monitoring: string[];
  compareTable?: HandbookCompareTable;
}

export interface HandbookAppendix {
  id: string;
  number: string;
  shortTitle: string;
  title: string;
  summary: string;
  keyRules: string[];
  tables: HandbookCompareTable[];
}
