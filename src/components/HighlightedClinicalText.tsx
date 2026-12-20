import React from 'react';

const SAFETY_TERM_PATTERN =
  '(?:ALWAYS|NEVER|MUST|CONTRAINDICATED|BOXED WARNING|BLACK BOX|HOLD|STOP|AVOID|FATAL|EMERGENCY|TERATOGENIC|LIFE-THREATENING|ANAPHYLAXIS|AGRANULOCYTOSIS|RHABDOMYOLYSIS|ANGIOEDEMA|HYPERKALEMIA|HYPOKALEMIA|HYPONATREMIA|HYPOGLYCEMIA|LACTIC ACIDOSIS|NEPHROTOXIC(?:ITY)?|HEPATOTOXIC(?:ITY)?|CARDIOTOXIC(?:ITY)?|OTOTOXIC(?:ITY)?|TORSADES|SEROTONIN SYNDROME|NEUROLEPTIC MALIGNANT|CYANIDE|WASHOUT|SJS\\/TEN|DRESS|AGEP|BLEEDING|HEMORRHAGE|STEVENS-JOHNSON)';

const PREFERRED_TERM_PATTERN =
  '(?:FIRST-LINE|FIRST LINE|DRUG OF CHOICE|GOLD STANDARD|PREFERRED|MORTALITY BENEFIT|RECOMMENDED|PROPHYLACTIC|RESCUE|ANTIDOTE|REVERSAL|MANDATORY|KEY|CRITICAL|STRICT)';

const CLASS_TARGET_PATTERN =
  '(?:ARNI|SGLT2i|GLP-1|DPP-4|ACEi|ARB|MRA|CCB|PPI|H2RA|SSRI|SNRI|TCA|MAOI|DOAC|LMWH|UFH|DMARDs?|TNFi|NSAIDs?|COX-2|COX-1|CYP3A4|CYP2D6|CYP2C19|CYP2C9|CYP1A2|P-gp|MDR1|HLA-B\\*1502|PPCP|GDMT|KDIGO|GINA|GOLD|SOFA|MELD-Na|CURB-65|CHA2DS2-VASc|CIWA-Ar|COWS|FAST HUGS BID|PADIS|HbA1c|A1C|eGFR|CrCl|INR|aPTT|ANC|DXA|DEXA|FRAX|SAAG|MMSE|RASS|CAM-ICU|GABA-A|NMDA|5-HT3|NK-1|PDE-5i|PCSK9i|5α-RI|BTKi|JAKi|CDK4\\/6i|AChEI|GPCR|cAMP|cGMP|DAG|PKA|PKC|PKG|RTK|JAK-STAT|MLCK|MAC|PAE|MIC|MBC|AChE|BuChE|VMAT-2|SERT|NET|DAT|OATP|OCT|NAT2|TPMT|G6PD|DPD|eNOS|nNOS|iNOS|RANKL|DHFR|PABA|5-ASA|ACT|MDT|NTD|UGT1A1)';

const UNICODE_TARGET_PATTERN =
  '(?:IP₃|PGF₂α|TXA₂|PGI₂|PGE₂|PGE₁|M₁|M₂|M₃|Nₘ|Nₙ|D₁|D₂|H₁|H₂|α₁|α₂|β₁|β₂|β₃|B₁₂|B₆|¹³¹I)';

const DOSE_UNIT_PATTERN =
  '(?:[≤≥<>]=?\\s*)?\\d+(?:[.,–\\-/]\\d+)?\\s*(?:mg\\/kg\\/day|mg\\/kg|mcg\\/kg\\/day|mcg\\/kg|units\\/kg\\/day|units\\/kg\\/h|units\\/kg|mg\\/m²|mg\\/m2|mL\\/min\\/1\\.73\\s*m²|mL\\/min\\/1\\.73\\s*m2|mL\\/min\\/1\\.73m2|mL\\/min|mL\\/kg\\/h|mL\\/kg|mOsm\\/L|mEq\\/L|mEq\\/h|mEq|mmol\\/L|g\\/dL|mg\\/dL|pg\\/mL|ng\\/mL|mIU\\/L|mm\\s?Hg|bpm|mcg\\/min|mcg\\/kg\\/min|mcg|mg|g|units|IU|q\\d+h|q\\d+–\\d+h|hr|h|hours|wk|weeks|mo|months|days|yr|years|%)';

const TOKEN_REGEX = new RegExp(
  `\\*\\*[^*]+\\*\\*|\\b${SAFETY_TERM_PATTERN}\\b|\\b${PREFERRED_TERM_PATTERN}\\b|\\b${CLASS_TARGET_PATTERN}\\b|${UNICODE_TARGET_PATTERN}(?=\\s|[.,;:)/\\-]|$)|${DOSE_UNIT_PATTERN}(?=\\b|\\s|[.,;:)/]|$)`,
  'gi'
);

const IS_SAFETY_REGEX = new RegExp(`^${SAFETY_TERM_PATTERN}$`, 'i');
const IS_PREFERRED_REGEX = new RegExp(`^${PREFERRED_TERM_PATTERN}$`, 'i');
const IS_CLASS_REGEX = new RegExp(`^(?:${CLASS_TARGET_PATTERN}|${UNICODE_TARGET_PATTERN})$`, 'i');

export function normalizeClinicalSymbols(input: string): string {
  return input
    .replace(/<=/g, '≤')
    .replace(/>=/g, '≥')
    .replace(/->/g, '→')
    .replace(/<->/g, '↔');
}

interface HighlightedClinicalTextProps {
  text: string;
}

export const HighlightedClinicalText: React.FC<HighlightedClinicalTextProps> = ({ text }) => {
  if (!text) return null;

  const clean = normalizeClinicalSymbols(text);
  const nodes: React.ReactNode[] = [];
  let lastIndex = 0;

  for (const match of clean.matchAll(TOKEN_REGEX)) {
    const start = match.index ?? 0;
    const token = match[0];

    if (start > lastIndex) {
      nodes.push(
        <React.Fragment key={`t-${lastIndex}`}>{clean.slice(lastIndex, start)}</React.Fragment>
      );
    }

    if (token.startsWith('**') && token.endsWith('**')) {
      const inner = token.slice(2, -2);
      nodes.push(
        <strong
          key={`b-${start}`}
          className="font-semibold text-navy-950 dark:text-white underline decoration-teal-500/45 decoration-2 underline-offset-2"
        >
          {inner}
        </strong>
      );
    } else if (IS_SAFETY_REGEX.test(token)) {
      nodes.push(
        <mark
          key={`s-${start}`}
          className="bg-amber-100/95 dark:bg-amber-900/45 text-amber-950 dark:text-amber-200 font-semibold px-1 py-0.5 rounded-[4px]"
        >
          {token}
        </mark>
      );
    } else if (IS_PREFERRED_REGEX.test(token)) {
      nodes.push(
        <mark
          key={`p-${start}`}
          className="bg-emerald-100/90 dark:bg-emerald-900/40 text-emerald-950 dark:text-emerald-200 font-semibold px-1 py-0.5 rounded-[4px]"
        >
          {token}
        </mark>
      );
    } else if (IS_CLASS_REGEX.test(token)) {
      nodes.push(
        <span
          key={`c-${start}`}
          className="font-semibold text-indigo-900 dark:text-indigo-300 bg-indigo-50/85 dark:bg-indigo-950/50 px-1 py-0.5 rounded-[4px]"
        >
          {token}
        </span>
      );
    } else {
      nodes.push(
        <span
          key={`d-${start}`}
          className="font-mono tabular-nums font-semibold text-teal-800 dark:text-teal-300 bg-teal-50/80 dark:bg-teal-950/55 px-1 py-0.5 rounded-[4px]"
        >
          {token}
        </span>
      );
    }

    lastIndex = start + token.length;
  }

  if (lastIndex < clean.length) {
    nodes.push(<React.Fragment key={`t-${lastIndex}`}>{clean.slice(lastIndex)}</React.Fragment>);
  }

  return <span>{nodes}</span>;
};

interface HighlightLegendProps {
  inverted?: boolean;
}

export const HighlightLegend: React.FC<HighlightLegendProps> = ({ inverted = false }) => {
  const baseText = inverted ? 'text-slate-300' : 'text-slate-600 dark:text-slate-400';
  return (
    <div className={`flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] ${baseText}`}>
      <span className="font-medium">Color key:</span>
      <span className="inline-flex items-center gap-1">
        <span
          aria-hidden="true"
          className={`inline-block w-2.5 h-2.5 rounded-sm ${
            inverted ? 'bg-amber-300' : 'bg-amber-300 dark:bg-amber-500/80'
          }`}
        />
        Safety / Avoid
      </span>
      <span className="inline-flex items-center gap-1">
        <span
          aria-hidden="true"
          className={`inline-block w-2.5 h-2.5 rounded-sm ${
            inverted ? 'bg-emerald-300' : 'bg-emerald-300 dark:bg-emerald-500/80'
          }`}
        />
        First-Line / Rescue
      </span>
      <span className="inline-flex items-center gap-1">
        <span
          aria-hidden="true"
          className={`inline-block w-2.5 h-2.5 rounded-sm ${
            inverted ? 'bg-teal-300' : 'bg-teal-300 dark:bg-teal-500/80'
          }`}
        />
        Doses &amp; Lab Cutoffs
      </span>
      <span className="inline-flex items-center gap-1">
        <span
          aria-hidden="true"
          className={`inline-block w-2.5 h-2.5 rounded-sm ${
            inverted ? 'bg-indigo-300' : 'bg-indigo-300 dark:bg-indigo-500/80'
          }`}
        />
        Class / Target / Score
      </span>
    </div>
  );
};
