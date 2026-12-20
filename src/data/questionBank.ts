import { DiseaseTopic, DrugMonograph } from '../types';
import { DetailedChapterData } from './detailedNotesA';
import { ChapterExtras, toPointByPoint } from './chapterExtras';
import { ChapterSupplement } from './chapterExtrasMeta';
import { PharmaUnit } from './pharmaUnitTypes';

export type QuestionMarks = 2 | 5 | 10;

export interface ExamQuestionItem {
  id: string;
  marks: QuestionMarks;
  topicTag: string;
  question: string;
  answerPoints: string[];
}

function concise(text: string | undefined, fallback: string, maxLen = 240): string {
  const clean = (text || fallback).replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  return clean.slice(0, maxLen).replace(/\s+\S*$/, '') + '…';
}

function pickPoints(text: string | undefined, fallback: string, count = 4): string[] {
  const pts = toPointByPoint(text || fallback).filter(Boolean);
  if (pts.length > 0) return pts.slice(0, count);
  return [concise(text, fallback, 260)];
}

export function buildDiseaseQuestionBank(
  disease: DiseaseTopic,
  detailed: DetailedChapterData,
  extras: ChapterExtras,
  supplement: ChapterSupplement
): ExamQuestionItem[] {
  const topDoses = detailed.dosingTable.slice(0, 4).map(
    (r) => `${r.drug} (${r.drugClass}): ${r.initialDose} → target ${r.targetMaxDose} (${r.routeFreq})`
  );
  const topAdrs = extras.adrTable.slice(0, 4).map(
    (a) => `${a.drug}: Common — ${a.commonAdrs}; Serious/Boxed — ${a.seriousOrBoxed}`
  );
  const topDrugs = detailed.dosingTable.slice(0, 3).map((d) => d.drug).join(', ') || 'first-line agents';

  return [
    // ================= 2-MARK QUESTIONS (10) =================
    {
      id: `${disease.id}-2m-1`,
      marks: 2,
      topicTag: 'Definition',
      question: `Define ${disease.title}.`,
      answerPoints: [concise(disease.definition, disease.summary, 280)],
    },
    {
      id: `${disease.id}-2m-2`,
      marks: 2,
      topicTag: 'Etiology',
      question: `Enumerate four major etiological or risk factors for ${disease.title}.`,
      answerPoints:
        detailed.etiologyBullets.length > 0
          ? detailed.etiologyBullets.slice(0, 4)
          : pickPoints(disease.etiologyAndRiskFactors, disease.summary, 4),
    },
    {
      id: `${disease.id}-2m-3`,
      marks: 2,
      topicTag: 'Red Flags',
      question: `List two critical red-flag signs or severe manifestations of ${disease.title}.`,
      answerPoints:
        detailed.signsSymptoms.severeOrRedFlags.length > 0
          ? detailed.signsSymptoms.severeOrRedFlags.slice(0, 3)
          : pickPoints(disease.clinicalManifestations, 'Escalate acutely unstable presentations.', 2),
    },
    {
      id: `${disease.id}-2m-4`,
      marks: 2,
      topicTag: 'Diagnosis',
      question: `Mention key diagnostic criteria or threshold values used to diagnose ${disease.title}.`,
      answerPoints:
        detailed.diagnosticThresholds.length > 0
          ? detailed.diagnosticThresholds.slice(0, 3)
          : pickPoints(disease.diagnosisAndCriteria, 'Combine clinical findings with confirmatory labs.', 2),
    },
    {
      id: `${disease.id}-2m-5`,
      marks: 2,
      topicTag: 'Goals',
      question: `State two primary therapeutic goals in the management of ${disease.title}.`,
      answerPoints: pickPoints(disease.treatmentGoals, 'Control symptoms and prevent target-organ complications.', 2),
    },
    {
      id: `${disease.id}-2m-6`,
      marks: 2,
      topicTag: 'First-Line Rx',
      question: `Name the preferred first-line drug regimen for ${disease.title}.`,
      answerPoints: pickPoints(disease.firstLineTreatment, topDrugs, 2),
    },
    {
      id: `${disease.id}-2m-7`,
      marks: 2,
      topicTag: 'ADR',
      question: `Write two serious or boxed adverse drug reactions associated with drugs used in ${disease.title}.`,
      answerPoints:
        topAdrs.length > 0
          ? topAdrs.slice(0, 2)
          : pickPoints(disease.adverseDrugReactions, 'Monitor dose-limiting organ toxicity.', 2),
    },
    {
      id: `${disease.id}-2m-8`,
      marks: 2,
      topicTag: 'Contraindications',
      question: `List two important contraindications or precautions in ${disease.title} pharmacotherapy.`,
      answerPoints: pickPoints(disease.contraindicationsAndPrecautions, 'Screen renal/hepatic function and allergies.', 2),
    },
    {
      id: `${disease.id}-2m-9`,
      marks: 2,
      topicTag: 'Monitoring',
      question: `State two essential monitoring parameters (efficacy or safety) for patients treated for ${disease.title}.`,
      answerPoints: pickPoints(disease.monitoringParameters, 'Monitor symptom relief, vitals, and lab toxicity markers.', 2),
    },
    {
      id: `${disease.id}-2m-10`,
      marks: 2,
      topicTag: 'Differential Dx',
      question: `Name two conditions included in the differential diagnosis of ${disease.title}.`,
      answerPoints: supplement.differentialDiagnosis.slice(0, 3),
    },

    // ================= 5-MARK QUESTIONS (8) =================
    {
      id: `${disease.id}-5m-1`,
      marks: 5,
      topicTag: 'Pathophysiology',
      question: `Explain the stepwise pathophysiology of ${disease.title} highlighting key drug-action targets.`,
      answerPoints: [
        ...detailed.pathoStages.slice(0, 5).map(
          (st, i) => `Stage ${i + 1} — ${st.title}: ${st.detail}${st.drugTarget ? ` [Drug target: ${st.drugTarget}]` : ''}`
        ),
        concise(disease.pathophysiology, '', 200),
      ].filter(Boolean),
    },
    {
      id: `${disease.id}-5m-2`,
      marks: 5,
      topicTag: 'Clinical & Labs',
      question: `Describe the classic clinical manifestations and relevant laboratory investigations for ${disease.title}.`,
      answerPoints: [
        `Classic Signs & Symptoms: ${detailed.signsSymptoms.classic.slice(0, 3).join('; ') || concise(disease.clinicalManifestations, '', 180)}`,
        `Severe / Red Flags: ${detailed.signsSymptoms.severeOrRedFlags.slice(0, 2).join('; ') || 'Monitor hemodynamic/organ instability'}`,
        `Diagnostic Labs: ${pickPoints(disease.laboratoryInvestigations, '', 3).join('; ')}`,
      ],
    },
    {
      id: `${disease.id}-5m-3`,
      marks: 5,
      topicTag: 'Non-Pharm',
      question: `Write a short note on non-pharmacological management and patient counselling for ${disease.title}.`,
      answerPoints: [
        ...pickPoints(disease.nonPharmacologicalManagement, 'Implement lifestyle and preventive measures.', 3),
        `Counselling: ${pickPoints(disease.patientCounselling, 'Adherence, ADR warning signs, and follow-up.', 3).join('; ')}`,
      ],
    },
    {
      id: `${disease.id}-5m-4`,
      marks: 5,
      topicTag: 'Dosing Table',
      question: `Outline the adult starting doses, target/maximum doses, and routes of major drugs used in ${disease.title}.`,
      answerPoints:
        topDoses.length > 0
          ? topDoses
          : pickPoints(disease.drugDosesAndAdministration, topDrugs, 4),
    },
    {
      id: `${disease.id}-5m-5`,
      marks: 5,
      topicTag: 'MOA',
      question: `Discuss the mechanism of action (MOA) of major drug classes used in ${disease.title}.`,
      answerPoints:
        extras.moaFlow.length > 0
          ? extras.moaFlow.slice(0, 4).map(
              (m) => `${m.drugClass} — Target: ${m.target} → ${m.pathway} → Effect: ${m.effect}`
            )
          : pickPoints(disease.mechanismOfAction, '', 4),
    },
    {
      id: `${disease.id}-5m-6`,
      marks: 5,
      topicTag: 'ADRs & Safety',
      question: `Classify the adverse drug reactions and critical safety alerts associated with ${disease.title} therapy.`,
      answerPoints: [
        ...topAdrs.slice(0, 3),
        `Safety Alert: ${detailed.pharmacistSafetyAlerts.slice(0, 2).join('; ') || 'Verify drug interactions & organ dosing.'}`,
      ],
    },
    {
      id: `${disease.id}-5m-7`,
      marks: 5,
      topicTag: 'DDI & Organ Adj',
      question: `Describe clinically significant drug interactions and renal/hepatic dose adjustments in ${disease.title}.`,
      answerPoints: [
        `Drug Interactions: ${pickPoints(disease.drugInteractions, '', 3).join('; ')}`,
        `Renal / Hepatic Adjustment: ${pickPoints(disease.renalHepaticAdjustment, '', 2).join('; ')}`,
      ],
    },
    {
      id: `${disease.id}-5m-8`,
      marks: 5,
      topicTag: 'Special Populations',
      question: `Explain special population considerations (pregnancy, elderly, and pediatrics) in ${disease.title}.`,
      answerPoints: [
        `Pregnancy & Lactation: ${supplement.specialPopulations.pregnancy}`,
        `Elderly / Geriatrics: ${supplement.specialPopulations.elderly}`,
        `Pediatrics: ${supplement.specialPopulations.pediatrics}`,
      ],
    },

    // ================= 10-MARK QUESTIONS (5) =================
    {
      id: `${disease.id}-10m-1`,
      marks: 10,
      topicTag: 'Complete Disease',
      question: `Discuss the definition, etiology, pathophysiology, clinical manifestations, and diagnostic criteria of ${disease.title}.`,
      answerPoints: [
        `1. Definition (2M): ${concise(disease.definition, disease.summary, 220)}`,
        `2. Etiology & Risk Factors (2M): ${(detailed.etiologyBullets.slice(0, 4).join('; ')) || concise(disease.etiologyAndRiskFactors, '', 180)}`,
        `3. Pathophysiology (3M): ${detailed.pathoStages.slice(0, 4).map((s) => s.stage).join(' → ')} — ${concise(disease.pathophysiology, '', 180)}`,
        `4. Clinical Manifestations (1.5M): ${detailed.signsSymptoms.classic.slice(0, 3).join('; ') || concise(disease.clinicalManifestations, '', 160)}`,
        `5. Diagnosis & Labs (1.5M): ${detailed.diagnosticThresholds.slice(0, 2).join('; ') || concise(disease.diagnosisAndCriteria, '', 160)}`,
      ],
    },
    {
      id: `${disease.id}-10m-2`,
      marks: 10,
      topicTag: 'Full Management',
      question: `Write a comprehensive essay on the pharmacotherapeutic management of ${disease.title} including goals, non-drug measures, first-line and alternative regimens, and treatment algorithm.`,
      answerPoints: [
        `1. Treatment Goals (1.5M): ${pickPoints(disease.treatmentGoals, '', 2).join('; ')}`,
        `2. Non-Pharmacological Therapy (1.5M): ${pickPoints(disease.nonPharmacologicalManagement, '', 2).join('; ')}`,
        `3. First-Line Regimen (3M): ${pickPoints(disease.firstLineTreatment, '', 3).join('; ')}`,
        `4. Alternative / Second-Line Therapy (2M): ${pickPoints(disease.alternativeTreatment, '', 2).join('; ')}`,
        `5. Stepwise Algorithm (2M): ${disease.treatmentAlgorithm.slice(0, 5).join(' → ')}`,
      ],
    },
    {
      id: `${disease.id}-10m-3`,
      marks: 10,
      topicTag: 'Drugs, MOA & ADRs',
      question: `Classify the drugs used in ${disease.title}. Discuss their mechanisms of action, adult dosages, major adverse effects, and contraindications.`,
      answerPoints: [
        `1. Pharmacological Overview & Classes (2M): ${concise(disease.pharmacologicalTreatment, '', 220)}`,
        `2. Mechanisms of Action (3M): ${extras.moaFlow.slice(0, 3).map((m) => `${m.drugClass} (${m.target} → ${m.effect})`).join('; ') || concise(disease.mechanismOfAction, '', 200)}`,
        `3. Dosing & Routes (2.5M): ${topDoses.slice(0, 3).join('; ') || concise(disease.drugDosesAndAdministration, '', 180)}`,
        `4. ADRs & Contraindications (2.5M): ${topAdrs.slice(0, 3).join('; ') || concise(disease.adverseDrugReactions, '', 180)}`,
      ],
    },
    {
      id: `${disease.id}-10m-4`,
      marks: 10,
      topicTag: 'Clinical Case',
      question: `Evaluate the bedside clinical care plan for ${disease.title}: pharmacist interventions, drug interactions, renal/hepatic dose adjustments, monitoring, and counselling.`,
      answerPoints: [
        `1. Case Context (2M): ${concise(disease.clinicalCaseSummary, '', 220)}`,
        `2. Clinical Pharmacist Interventions (2M): ${pickPoints(disease.pharmacistInterventions, '', 2).join('; ')}`,
        `3. Drug Interactions & Organ Adjustments (3M): ${concise(disease.drugInteractions, '', 140)} | ${concise(disease.renalHepaticAdjustment, '', 140)}`,
        `4. Monitoring Parameters (1.5M): ${pickPoints(disease.monitoringParameters, '', 3).join('; ')}`,
        `5. Patient Counselling (1.5M): ${pickPoints(disease.patientCounselling, '', 3).join('; ')}`,
      ],
    },
    {
      id: `${disease.id}-10m-5`,
      marks: 10,
      topicTag: 'Guidelines & Pearls',
      question: `Discuss differential diagnosis, special population dosing, recent guideline updates, and critical safety traps in ${disease.title}.`,
      answerPoints: [
        `1. Differential Diagnosis (2M): ${supplement.differentialDiagnosis.slice(0, 3).join('; ')}`,
        `2. Special Populations (3M): Pregnancy (${concise(supplement.specialPopulations.pregnancy, '', 100)}); Elderly (${concise(supplement.specialPopulations.elderly, '', 100)}); Pediatrics (${concise(supplement.specialPopulations.pediatrics, '', 100)})`,
        `3. Recent Guideline Updates (2.5M): ${supplement.guidelineUpdates.slice(0, 3).join('; ')}`,
        `4. Safety Traps & Exam Pearls (2.5M): ${disease.keyExamPoints.slice(0, 3).join('; ')}`,
      ],
    },
  ];
}

export function buildPharmaUnitQuestionBank(
  unit: PharmaUnit,
  linkedDrugs: DrugMonograph[]
): ExamQuestionItem[] {
  const chapters = unit.chapters;
  const allClassRows = chapters.flatMap((c) => c.classifications);
  const allFormulas = chapters.flatMap((c) => c.keyFormulasOrRules || []);

  const pickCh = (idx: number) => chapters[idx % chapters.length];
  const pickCls = (idx: number) => allClassRows[idx % Math.max(1, allClassRows.length)];

  const twoMark: ExamQuestionItem[] = [];
  for (let i = 0; i < 10; i++) {
    const ch = pickCh(i);
    const cls = pickCls(i);
    if (i < 4 && allFormulas[i]) {
      twoMark.push({
        id: `${unit.id}-2m-${i + 1}`,
        marks: 2,
        topicTag: `Ch ${ch.chapterNumber} · Rule`,
        question: `State the key rule or equation from ${ch.title} and explain its clinical importance.`,
        answerPoints: [allFormulas[i], ch.summary],
      });
    } else if (cls) {
      twoMark.push({
        id: `${unit.id}-2m-${i + 1}`,
        marks: 2,
        topicTag: `Ch ${ch.chapterNumber} · Class`,
        question: `Name representative drugs belonging to "${cls.group}" and state one key distinguishing feature.`,
        answerPoints: [`Drugs: ${cls.drugs}`, `Distinction: ${cls.keyDistinction}`],
      });
    } else {
      twoMark.push({
        id: `${unit.id}-2m-${i + 1}`,
        marks: 2,
        topicTag: `Ch ${ch.chapterNumber}`,
        question: `Briefly define the main pharmacological focus of ${ch.title}.`,
        answerPoints: [ch.summary],
      });
    }
  }

  const fiveMark: ExamQuestionItem[] = [];
  for (let i = 0; i < 8; i++) {
    const ch = pickCh(i);
    const noteSec = ch.lineByLineNotes[0];
    if (i % 2 === 0 && ch.classifications.length > 0) {
      fiveMark.push({
        id: `${unit.id}-5m-${i + 1}`,
        marks: 5,
        topicTag: `Ch ${ch.chapterNumber} · Classify`,
        question: `Classify the drugs covered in "${ch.title}" with prototypes and key clinical distinctions.`,
        answerPoints: ch.classifications
          .slice(0, 5)
          .map((r) => `${r.group}: ${r.drugs} — ${r.keyDistinction}`),
      });
    } else if (noteSec) {
      fiveMark.push({
        id: `${unit.id}-5m-${i + 1}`,
        marks: 5,
        topicTag: `Ch ${ch.chapterNumber} · Notes`,
        question: `Write a short note on "${noteSec.heading}" (${ch.title}).`,
        answerPoints: noteSec.points.slice(0, 5),
      });
    } else {
      fiveMark.push({
        id: `${unit.id}-5m-${i + 1}`,
        marks: 5,
        topicTag: `Ch ${ch.chapterNumber}`,
        question: `Summarize the mechanism, uses, and clinical safety points of ${ch.title}.`,
        answerPoints: [
          ch.summary,
          ...ch.classifications.slice(0, 3).map((r) => `${r.group}: ${r.keyDistinction}`),
        ],
      });
    }
  }

  const tenMark: ExamQuestionItem[] = [
    {
      id: `${unit.id}-10m-1`,
      marks: 10,
      topicTag: `${unit.unitNumber} Essay`,
      question: `Give a comprehensive classification of drugs in ${unit.title} (${unit.shortTitle}) with examples and distinguishing clinical features.`,
      answerPoints: allClassRows
        .slice(0, 6)
        .map((r, idx) => `${idx + 1}. ${r.group}: ${r.drugs} (${r.keyDistinction})`),
    },
    {
      id: `${unit.id}-10m-2`,
      marks: 10,
      topicTag: `Ch ${pickCh(0).chapterNumber} Long`,
      question: `Discuss in detail: "${pickCh(0).title}" — classification, mechanism of action, pharmacokinetics, therapeutic uses, and adverse effects.`,
      answerPoints: [
        `1. Overview: ${pickCh(0).summary}`,
        ...pickCh(0).classifications.slice(0, 3).map((r) => `Class — ${r.group}: ${r.drugs}`),
        ...(pickCh(0).lineByLineNotes[0]?.points.slice(0, 3) || []),
      ],
    },
    {
      id: `${unit.id}-10m-3`,
      marks: 10,
      topicTag: `Ch ${pickCh(1).chapterNumber} Long`,
      question: `Describe the pharmacology of "${pickCh(1).title}" covering drug groups, key distinctions, and clinical safety rules.`,
      answerPoints: [
        `1. Overview: ${pickCh(1).summary}`,
        ...pickCh(1).classifications.slice(0, 3).map((r) => `${r.group}: ${r.keyDistinction}`),
        ...(pickCh(1).lineByLineNotes[0]?.points.slice(0, 3) || []),
      ],
    },
    {
      id: `${unit.id}-10m-4`,
      marks: 10,
      topicTag: 'Dosing & ADRs',
      question: `Compare the mechanism of action, adult dosing, major adverse drug reactions, contraindications, and monitoring parameters of key prototype drugs in ${unit.shortTitle}.`,
      answerPoints:
        linkedDrugs.length > 0
          ? linkedDrugs.slice(0, 4).map(
              (dr) =>
                `${dr.genericName} (${dr.drugClass}): MOA — ${concise(dr.mechanismOfAction, '', 90)} | Dose: ${dr.adultDosage} | ADR: ${concise(dr.adverseDrugReactions, '', 90)}`
            )
          : unit.unitExamPearls.slice(0, 5),
    },
    {
      id: `${unit.id}-10m-5`,
      marks: 10,
      topicTag: 'Exam Pearls',
      question: `Summarize the critical clinical pearls, boxed warnings, antidotes/reversals, and board exam traps across ${unit.unitNumber}: ${unit.title}.`,
      answerPoints: unit.unitExamPearls.slice(0, 6),
    },
  ];

  return [...twoMark, ...fiveMark, ...tenMark];
}
