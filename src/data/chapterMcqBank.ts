import { ChapterMcqItem } from '../components/ChapterMcqPractice';
import { DiseaseTopic, DrugMonograph, PharmacologyModuleTopic } from '../types';
import { DetailedChapterData } from './detailedNotesA';
import { ChapterExtras, toPointByPoint } from './chapterExtras';
import { ChapterSupplement } from './chapterExtrasMeta';
import { PHARMA_DETAILED } from './pharmaDetailed';
import { BUILTIN_MCQS } from './mcqs';
import { getDiseaseChapterMcqs, getPharmaModuleMcqs } from './chapterMcqs';

export const TARGET_MCQS_PER_CHAPTER = 60;

// Deterministic hash for stable shuffling without flickering across renders
function hash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function cleanText(s: string, maxLen = 180): string {
  const t = s.replace(/\s+/g, ' ').replace(/[;,]+$/, '').trim();
  if (t.length <= maxLen) return t;
  return t.slice(0, maxLen).replace(/\s+\S*$/, '') + '…';
}

function pickUniqueDistractors(
  correct: string,
  primaryPool: string[],
  fallbackPool: string[],
  seed: number
): string[] {
  const norm = correct.trim().toLowerCase();
  const seen = new Set<string>([norm]);
  const out: string[] = [];

  const scan = (pool: string[]) => {
    if (!pool.length) return;
    const offset = seed % pool.length;
    for (let i = 0; i < pool.length && out.length < 3; i++) {
      const cand = cleanText(pool[(offset + i) % pool.length], 150);
      const key = cand.toLowerCase();
      if (cand.length < 6 || seen.has(key)) continue;
      seen.add(key);
      out.push(cand);
    }
  };

  scan(primaryPool);
  scan(fallbackPool);

  const emergencies = [
    'None of the listed options apply to adult pharmacotherapy',
    'Oral vitamin D monotherapy alone without further workup',
    'Discontinue all monitoring permanently after the first dose',
  ];
  scan(emergencies);
  return out.slice(0, 3);
}

function placeOptions(
  correct: string,
  distractors: string[],
  seed: number
): { options: string[]; correctIndex: number } {
  const c = cleanText(correct, 155);
  const d = distractors.slice(0, 3);
  const idx = seed % (d.length + 1);
  const options = [...d];
  options.splice(idx, 0, c);
  return { options, correctIndex: idx };
}

const VIGNETTES = [
  'A 54-year-old man presenting for clinical pharmacy review',
  'A 63-year-old woman admitted to the internal medicine ward',
  'A 47-year-old outpatient evaluated during a Pharm.D clinic visit',
  'A 71-year-old patient undergoing medication therapy management (MTM)',
  'A 39-year-old patient presenting to the emergency department',
  'A 58-year-old patient newly referred for guideline-directed therapy',
  'A 66-year-old patient during interdisciplinary hospital rounds',
  'A 44-year-old patient assessed in an ambulatory care pharmacy',
];

const GENERIC_DISEASE_FALLBACKS = {
  etiology: [
    'Isolated congenital vitamin K deficiency in healthy adults',
    'Pure topical cosmetic exposure unrelated to systemic physiology',
    'Single transient dietary intake of purified distilled water',
    'Chronic excess intake of oral ascorbic acid (vitamin C) alone',
  ],
  patho: [
    'Direct isolated destruction of hair follicle melanin without organ involvement',
    'Unopposed skeletal muscle glycogenolysis causing instant bone resorption',
    'Purely mechanical obstruction of the external auditory canal',
    'Complete irreversible cessation of salivary gland amylase secretion',
  ],
  signs: [
    'Isolated green fingernail discoloration without systemic symptoms',
    'Benign transient earlobe tingling lasting under 2 seconds',
    'Pain-free bilateral eyebrow darkening with normal vital signs',
    'Isolated mild earwax buildup with normal clinical examination',
  ],
  diag: [
    'Routine hair-shaft mineral spectroscopy alone establishes the diagnosis',
    'Single resting fingertip temperature reading confirms the disorder',
    'Diagnosis requires withholding all clinical history and physical exam',
    'One normal baseline serum vitamin C level rules out the disease',
  ],
  safety: [
    'Always double the dose immediately whenever toxicity is suspected',
    'Never assess baseline renal function, pregnancy status, or allergies',
    'Combine multiple contraindicated agents deliberately for synergy',
    'Discontinue all patient counseling and laboratory follow-up permanently',
  ],
  dose: [
    '1,000 mg IV bolus every 30 minutes indefinitely',
    'Single lifetime topical application with no follow-up',
    '5 mg intrathecally once monthly for all adult patients',
    'Sublingual tablet placed every 15 minutes continuously',
  ],
  moa: [
    'Inhibits bacterial 30S ribosomal subunit preventing tRNA docking',
    'Selectively activates cutaneous histamine H1 receptors causing pruritus',
    'Directly destroys cochlear outer hair cells via osmotic lysis',
    'Irreversibly stimulates gastric parietal H+/K+-ATPase secretion',
  ],
  adr: [
    'Guaranteed lifelong immunity from drug-drug interactions',
    'Harmless permanent improvement in glomerular filtration rate',
    'Complete absence of adverse effects at any supratherapeutic dose',
    'Transient cosmetic freckling as the sole possible toxicity',
  ],
  monitor: [
    'Annual dental polish check only with zero lab evaluation',
    'Single baseline shoe-size measurement repeated every 5 years',
    'No vital signs, symptoms, or organ function labs are ever required',
    'Monthly serum gold levels regardless of the drug prescribed',
  ],
  algo: [
    'Skip diagnosis completely and initiate triple cytotoxic chemotherapy',
    'Avoid all non-pharmacological care and stop follow-up immediately',
    'Withhold indicated first-line therapy even during acute emergencies',
    'Prescribe high-dose systemic steroids indefinitely for every condition',
  ],
};

function pushUnique(
  list: ChapterMcqItem[],
  seenQuestions: Set<string>,
  item: ChapterMcqItem
): boolean {
  const key = item.question.trim().toLowerCase();
  if (seenQuestions.has(key)) return false;
  seenQuestions.add(key);
  list.push(item);
  return true;
}

/**
 * Builds a complete, dedicated 60-MCQ topic-wise clinical practice session
 * for ANY of the 46 Pharmacotherapeutics disease chapters.
 */
export function buildDiseaseMcqSession(
  disease: DiseaseTopic,
  detailed: DetailedChapterData,
  extras: ChapterExtras,
  supplement: ChapterSupplement,
  allDiseases: DiseaseTopic[],
  targetCount = TARGET_MCQS_PER_CHAPTER
): ChapterMcqItem[] {
  const items: ChapterMcqItem[] = [];
  const seen = new Set<string>();
  const otherDiseases = allDiseases.filter((d) => d.id !== disease.id);
  const sameCat = otherDiseases.filter((d) => d.category === disease.category);
  const peerPool = sameCat.length >= 4 ? sameCat : otherDiseases;
  const titleKw = disease.title.toLowerCase().split(' ')[0];

  const add = (
    idSuffix: string,
    topicTag: string,
    difficulty: ChapterMcqItem['difficulty'],
    question: string,
    correct: string,
    distractors: string[],
    explanation: string
  ) => {
    if (items.length >= targetCount) return;
    const { options, correctIndex } = placeOptions(correct, distractors, hash(disease.id + idSuffix));
    pushUnique(items, seen, {
      id: `${disease.id}-s-${idSuffix}`,
      topicTag,
      difficulty,
      question,
      options,
      correctIndex,
      explanation,
      wrongExplanations: options.map((opt, i) =>
        i === correctIndex
          ? 'Correct answer.'
          : `Incorrect for ${disease.title}. Review: ${cleanText(explanation, 130)}`
      ),
    });
  };

  // 1. Curated + core chapter MCQs first
  const core = getDiseaseChapterMcqs(disease, detailed, extras, allDiseases);
  for (const q of core) {
    pushUnique(items, seen, q);
  }

  // 2. Relevant questions from the 50-question master BUILTIN_MCQS bank
  for (const mq of BUILTIN_MCQS) {
    if (
      mq.question.toLowerCase().includes(disease.title.toLowerCase()) ||
      (titleKw.length >= 5 && mq.question.toLowerCase().includes(titleKw))
    ) {
      pushUnique(items, seen, {
        id: `${disease.id}-bank-${mq.id}`,
        topicTag: mq.examStyle + ' Board Case',
        difficulty: mq.difficulty,
        question: mq.question,
        options: mq.options,
        correctIndex: mq.correctIndex,
        explanation: mq.explanation,
        wrongExplanations: mq.wrongExplanations,
      });
    }
  }

  // Pools of authentic clinical distractors drawn from peer diseases in the same organ system
  const peerEtiology = peerPool.map((d) => toPointByPoint(d.etiologyAndRiskFactors)[0] || d.summary);
  const peerPatho = peerPool.map((d) => toPointByPoint(d.pathophysiology)[0] || d.summary);
  const peerSigns = peerPool.map((d) => toPointByPoint(d.clinicalManifestations)[0] || d.summary);
  const peerDiag = peerPool.map((d) => toPointByPoint(d.diagnosisAndCriteria)[0] || d.summary);
  const peerLabs = peerPool.map((d) => toPointByPoint(d.laboratoryInvestigations)[0] || d.summary);
  const peerGoals = peerPool.map((d) => toPointByPoint(d.treatmentGoals)[0] || d.summary);
  const peerNonPharm = peerPool.map((d) => toPointByPoint(d.nonPharmacologicalManagement)[0] || d.summary);
  const peerFirstLine = peerPool.map((d) => toPointByPoint(d.firstLineTreatment)[0] || d.summary);
  const peerAlt = peerPool.map((d) => toPointByPoint(d.alternativeTreatment)[0] || d.summary);
  const peerMoa = peerPool.map((d) => toPointByPoint(d.mechanismOfAction)[0] || d.summary);
  const peerAdr = peerPool.map((d) => toPointByPoint(d.adverseDrugReactions)[0] || d.summary);
  const peerInter = peerPool.map((d) => toPointByPoint(d.drugInteractions)[0] || d.summary);
  const peerRenal = peerPool.map((d) => toPointByPoint(d.renalHepaticAdjustment)[0] || d.summary);
  const peerCounsel = peerPool.map((d) => toPointByPoint(d.patientCounselling)[0] || d.summary);
  const peerMonitor = peerPool.map((d) => toPointByPoint(d.monitoringParameters)[0] || d.summary);
  const peerInterv = peerPool.map((d) => toPointByPoint(d.pharmacistInterventions)[0] || d.summary);

  // 3. Etiology & Risk Factors (up to 6 questions)
  const etioPts = [...detailed.etiologyBullets, ...toPointByPoint(disease.etiologyAndRiskFactors)];
  etioPts.slice(0, 6).forEach((pt, i) => {
    const v = VIGNETTES[(i + hash(disease.id)) % VIGNETTES.length];
    add(
      `etio-${i}`,
      'Etiology & Risk Factors',
      i % 2 === 0 ? 'Easy' : 'Moderate',
      `${v} is evaluated for ${disease.title}. Which etiology or risk factor is MOST strongly associated with this condition?`,
      pt,
      pickUniqueDistractors(pt, peerEtiology, GENERIC_DISEASE_FALLBACKS.etiology, hash(disease.id + i + 'e')),
      `Etiology of ${disease.title}: ${pt}`
    );
  });

  // 4. Pathophysiology & Exact Drug Target Arrows (up to 8 questions)
  detailed.pathoStages.forEach((st, i) => {
    const v = VIGNETTES[(i + 1) % VIGNETTES.length];
    add(
      `patho-st-${i}`,
      'Pathophysiology',
      'Moderate',
      `During Stage ${i + 1} (${st.stage}: ${st.title}) of ${disease.title}, which pathological mechanism occurs?`,
      st.detail,
      pickUniqueDistractors(
        st.detail,
        detailed.pathoStages.filter((_, idx) => idx !== i).map((s) => s.detail).concat(peerPatho),
        GENERIC_DISEASE_FALLBACKS.patho,
        hash(disease.id + i + 'p')
      ),
      `Stage ${i + 1} (${st.stage}) of ${disease.title}: ${st.detail}${st.drugTarget ? ` Drug target: ${st.drugTarget}.` : ''}`
    );

    if (st.drugTarget) {
      add(
        `patho-tgt-${i}`,
        'Pathophysiology',
        'Hard',
        `${v} has ${disease.title}. Which therapeutic intervention acts specifically at "${st.title}" (${st.stage}) in the pathophysiology cascade?`,
        st.drugTarget,
        pickUniqueDistractors(
          st.drugTarget,
          detailed.pathoStages.filter((_, idx) => idx !== i && _.drugTarget).map((s) => s.drugTarget!).concat(peerFirstLine),
          GENERIC_DISEASE_FALLBACKS.moa,
          hash(disease.id + i + 'pt')
        ),
        `At the "${st.title}" stage of ${disease.title}, the arrow-targeted therapy is: ${st.drugTarget}.`
      );
    }
  });

  // 5. Signs, Symptoms & Red Flags (up to 6 questions)
  detailed.signsSymptoms.classic.slice(0, 4).forEach((s, i) => {
    const v = VIGNETTES[(i + 2) % VIGNETTES.length];
    add(
      `sx-cl-${i}`,
      'Signs & Symptoms',
      'Easy',
      `${v} is suspected of having ${disease.title}. Which classic bedside clinical manifestation supports this diagnosis?`,
      s,
      pickUniqueDistractors(s, peerSigns, GENERIC_DISEASE_FALLBACKS.signs, hash(disease.id + i + 'sc')),
      `Classic clinical presentation of ${disease.title}: ${s}`
    );
  });
  detailed.signsSymptoms.severeOrRedFlags.slice(0, 3).forEach((s, i) => {
    add(
      `sx-rf-${i}`,
      'Emergency / Red Flag',
      'Hard',
      `Which severe clinical manifestation or RED FLAG in ${disease.title} requires immediate urgent escalation?`,
      s,
      pickUniqueDistractors(s, detailed.signsSymptoms.classic.concat(peerSigns), GENERIC_DISEASE_FALLBACKS.signs, hash(disease.id + i + 'rf')),
      `Severe red-flag warning in ${disease.title}: ${s}`
    );
  });

  // 6. Diagnosis & Labs (up to 6 questions)
  detailed.diagnosticThresholds.slice(0, 4).forEach((d, i) => {
    add(
      `diag-${i}`,
      'Diagnosis & Labs',
      'Moderate',
      `When confirming or staging ${disease.title}, which diagnostic threshold or classification criterion is clinically accurate?`,
      d,
      pickUniqueDistractors(d, peerDiag, GENERIC_DISEASE_FALLBACKS.diag, hash(disease.id + i + 'dg')),
      `Diagnostic threshold for ${disease.title}: ${d}`
    );
  });
  toPointByPoint(disease.laboratoryInvestigations).slice(0, 3).forEach((lab, i) => {
    add(
      `lab-${i}`,
      'Diagnosis & Labs',
      'Moderate',
      `Which laboratory investigation finding is MOST relevant during baseline workup or staging of ${disease.title}?`,
      lab,
      pickUniqueDistractors(lab, peerLabs, GENERIC_DISEASE_FALLBACKS.diag, hash(disease.id + i + 'lb')),
      `Laboratory evaluation for ${disease.title}: ${lab}`
    );
  });

  // 7. Drug Doses & Administration (up to 8 questions)
  detailed.dosingTable.forEach((row, i) => {
    const v = VIGNETTES[(i + 3) % VIGNETTES.length];
    add(
      `dose-init-${i}`,
      'Dosing & PK',
      'Moderate',
      `${v} requires ${row.drug} (${row.drugClass}) for ${disease.title}. What is the standard initial dose and route/frequency?`,
      `${row.initialDose} · ${row.routeFreq}`,
      pickUniqueDistractors(
        `${row.initialDose} · ${row.routeFreq}`,
        detailed.dosingTable.filter((_, idx) => idx !== i).map((r) => `${r.initialDose} · ${r.routeFreq}`),
        GENERIC_DISEASE_FALLBACKS.dose,
        hash(disease.id + i + 'di')
      ),
      `${row.drug} (${row.drugClass}) initial regimen: ${row.initialDose} (${row.routeFreq}); target/max: ${row.targetMaxDose}. Pearl: ${row.keyNote}.`
    );

    add(
      `dose-max-${i}`,
      'Dosing & PK',
      'Hard',
      `When titrating ${row.drug} in an adult patient with ${disease.title}, which target/maximum dose and key administration pearl applies?`,
      `${row.targetMaxDose} — ${row.keyNote}`,
      pickUniqueDistractors(
        `${row.targetMaxDose} — ${row.keyNote}`,
        detailed.dosingTable.filter((_, idx) => idx !== i).map((r) => `${r.targetMaxDose} — ${r.keyNote}`),
        GENERIC_DISEASE_FALLBACKS.dose,
        hash(disease.id + i + 'dm')
      ),
      `${row.drug} target/max dose is ${row.targetMaxDose}. Critical pearl: ${row.keyNote}.`
    );
  });

  // 8. Mechanism of Action (MOA Flowchart) (up to 6 questions)
  extras.moaFlow.forEach((m, i) => {
    add(
      `moa-tgt-${i}`,
      'Mechanism / MOA',
      'Moderate',
      `Which receptor, enzyme, or transporter is directly targeted by ${m.drugClass} in ${disease.title}?`,
      m.target,
      pickUniqueDistractors(
        m.target,
        extras.moaFlow.filter((_, idx) => idx !== i).map((x) => x.target).concat(peerMoa),
        GENERIC_DISEASE_FALLBACKS.moa,
        hash(disease.id + i + 'mt')
      ),
      `MOA of ${m.drugClass}: targets ${m.target} → ${m.pathway} → ${m.effect}.`
    );
    add(
      `moa-out-${i}`,
      'Mechanism / MOA',
      'Easy',
      `What is the primary downstream clinical effect produced by ${m.drugClass} via ${m.target}?`,
      m.effect,
      pickUniqueDistractors(
        m.effect,
        extras.moaFlow.filter((_, idx) => idx !== i).map((x) => x.effect),
        GENERIC_DISEASE_FALLBACKS.moa,
        hash(disease.id + i + 'mo')
      ),
      `${m.drugClass} modulates ${m.target} (${m.pathway}), resulting in: ${m.effect}.`
    );
  });

  // 9. Dedicated ADRs, Serious/Boxed Warnings & Management (up to 10 questions)
  extras.adrTable.forEach((a, i) => {
    add(
      `adr-com-${i}`,
      'ADRs & Safety',
      'Easy',
      `A patient initiated on ${a.drug} (${a.drugClass}) for ${disease.title} calls with side effects. Which common ADR profile is expected?`,
      a.commonAdrs,
      pickUniqueDistractors(
        a.commonAdrs,
        extras.adrTable.filter((_, idx) => idx !== i).map((x) => x.commonAdrs).concat(peerAdr),
        GENERIC_DISEASE_FALLBACKS.adr,
        hash(disease.id + i + 'ac')
      ),
      `Common ADRs of ${a.drug}: ${a.commonAdrs}. Mechanism: ${a.adrMechanism}.`
    );
    add(
      `adr-ser-${i}`,
      'ADRs & Safety',
      'Hard',
      `Which serious adverse drug reaction or boxed warning is specifically linked to ${a.drug}?`,
      a.seriousOrBoxed,
      pickUniqueDistractors(
        a.seriousOrBoxed,
        extras.adrTable.filter((_, idx) => idx !== i).map((x) => x.seriousOrBoxed).concat(peerAdr),
        GENERIC_DISEASE_FALLBACKS.adr,
        hash(disease.id + i + 'as')
      ),
      `Serious warning for ${a.drug}: ${a.seriousOrBoxed}. Management: ${a.management}.`
    );
    add(
      `adr-mgt-${i}`,
      'ADRs & Safety',
      'Moderate',
      `Which clinical pharmacist prevention or management strategy is MOST appropriate for ${a.drug} toxicity in ${disease.title}?`,
      a.management,
      pickUniqueDistractors(
        a.management,
        extras.adrTable.filter((_, idx) => idx !== i).map((x) => x.management),
        GENERIC_DISEASE_FALLBACKS.safety,
        hash(disease.id + i + 'am')
      ),
      `Preventive/management strategy for ${a.drug}: ${a.management}.`
    );
  });

  // 10. Safety Alerts, Drug Interactions, Renal/Hepatic, Counselling, Monitoring
  detailed.pharmacistSafetyAlerts.forEach((al, i) => {
    add(
      `safe-${i}`,
      'Drug Interactions & Safety',
      'Hard',
      `Which CRITICAL pharmacist safety alert must be verified BEFORE dispensing therapy for ${disease.title}?`,
      al,
      pickUniqueDistractors(al, peerInter, GENERIC_DISEASE_FALLBACKS.safety, hash(disease.id + i + 'sf')),
      `Safety Alert for ${disease.title}: ${al}`
    );
  });

  toPointByPoint(disease.drugInteractions).slice(0, 3).forEach((di, i) => {
    add(
      `ddi-${i}`,
      'Drug Interactions & Safety',
      'Moderate',
      `Which clinically significant drug-drug interaction should a pharmacist screen for in a patient treated for ${disease.title}?`,
      di,
      pickUniqueDistractors(di, peerInter, GENERIC_DISEASE_FALLBACKS.safety, hash(disease.id + i + 'dd')),
      `Drug interaction pearl for ${disease.title}: ${di}`
    );
  });

  toPointByPoint(disease.renalHepaticAdjustment).slice(0, 2).forEach((rh, i) => {
    add(
      `rh-${i}`,
      'Dosing & PK',
      'Hard',
      `Which renal or hepatic dosing precaution applies to pharmacotherapy for ${disease.title}?`,
      rh,
      pickUniqueDistractors(rh, peerRenal, GENERIC_DISEASE_FALLBACKS.dose, hash(disease.id + i + 'rh')),
      `Renal/hepatic dosing rule in ${disease.title}: ${rh}`
    );
  });

  // 11. Treatment Algorithm, Goals, Non-Pharm, Alternative Therapy
  disease.treatmentAlgorithm.forEach((step, i) => {
    add(
      `algo-${i}`,
      'First-Line & Algorithm',
      'Moderate',
      `In the stepwise treatment algorithm for ${disease.title}, which action corresponds to Step ${i + 1}?`,
      step,
      pickUniqueDistractors(
        step,
        disease.treatmentAlgorithm.filter((_, idx) => idx !== i).concat(peerFirstLine),
        GENERIC_DISEASE_FALLBACKS.algo,
        hash(disease.id + i + 'al')
      ),
      `Treatment Algorithm Step ${i + 1} for ${disease.title}: ${step}`
    );
  });

  toPointByPoint(disease.nonPharmacologicalManagement).slice(0, 2).forEach((np, i) => {
    add(
      `np-${i}`,
      'First-Line & Algorithm',
      'Easy',
      `Which non-pharmacological intervention complements drug therapy in ${disease.title}?`,
      np,
      pickUniqueDistractors(np, peerNonPharm, GENERIC_DISEASE_FALLBACKS.algo, hash(disease.id + i + 'np')),
      `Non-pharmacological care in ${disease.title}: ${np}`
    );
  });

  toPointByPoint(disease.treatmentGoals).slice(0, 2).forEach((tg, i) => {
    add(
      `goal-${i}`,
      'Monitoring & Exam Pearls',
      'Easy',
      `Which outcome represents a key therapeutic goal when managing ${disease.title}?`,
      tg,
      pickUniqueDistractors(tg, peerGoals, GENERIC_DISEASE_FALLBACKS.monitor, hash(disease.id + i + 'gl')),
      `Treatment goal in ${disease.title}: ${tg}`
    );
  });

  toPointByPoint(disease.alternativeTreatment).slice(0, 2).forEach((alt, i) => {
    add(
      `alt-${i}`,
      'First-Line & Algorithm',
      'Moderate',
      `If first-line therapy is intolerant or contraindicated in ${disease.title}, which alternative approach is guideline-appropriate?`,
      alt,
      pickUniqueDistractors(alt, peerAlt, GENERIC_DISEASE_FALLBACKS.algo, hash(disease.id + i + 'at')),
      `Alternative regimen for ${disease.title}: ${alt}`
    );
  });

  // 12. Special Populations (Pregnancy, Elderly, Pediatrics) & Differential Diagnosis
  add(
    'pop-preg',
    'Special Populations',
    'Hard',
    `A pregnant patient requires management for ${disease.title}. Which special-population pharmacotherapy rule is MOST accurate?`,
    supplement.specialPopulations.pregnancy,
    pickUniqueDistractors(supplement.specialPopulations.pregnancy, [supplement.specialPopulations.elderly, supplement.specialPopulations.pediatrics], GENERIC_DISEASE_FALLBACKS.safety, hash(disease.id + 'pp')),
    `Pregnancy & lactation guidance for ${disease.title}: ${supplement.specialPopulations.pregnancy}`
  );
  add(
    'pop-eld',
    'Special Populations',
    'Moderate',
    `An 80-year-old frail adult is evaluated for ${disease.title}. Which geriatric principle MUST guide prescribing?`,
    supplement.specialPopulations.elderly,
    pickUniqueDistractors(supplement.specialPopulations.elderly, [supplement.specialPopulations.pregnancy, supplement.specialPopulations.pediatrics], GENERIC_DISEASE_FALLBACKS.safety, hash(disease.id + 'pe')),
    `Elderly care guidance for ${disease.title}: ${supplement.specialPopulations.elderly}`
  );
  add(
    'pop-ped',
    'Special Populations',
    'Moderate',
    `Which pediatric pharmacotherapy principle applies when managing ${disease.title} in children?`,
    supplement.specialPopulations.pediatrics,
    pickUniqueDistractors(supplement.specialPopulations.pediatrics, [supplement.specialPopulations.pregnancy, supplement.specialPopulations.elderly], GENERIC_DISEASE_FALLBACKS.safety, hash(disease.id + 'pk')),
    `Pediatric guidance for ${disease.title}: ${supplement.specialPopulations.pediatrics}`
  );

  supplement.differentialDiagnosis.forEach((dd, i) => {
    add(
      `ddx-${i}`,
      'Diagnosis & Labs',
      'Moderate',
      `Before finalizing a diagnosis of ${disease.title}, which key differential diagnosis should the clinician exclude?`,
      dd,
      pickUniqueDistractors(dd, peerDiag, GENERIC_DISEASE_FALLBACKS.diag, hash(disease.id + i + 'dx')),
      `Important differential diagnosis for ${disease.title}: ${dd}`
    );
  });

  // 13. Monitoring, Counselling, Interventions & Key Exam Pearls
  toPointByPoint(disease.monitoringParameters).slice(0, 3).forEach((m, i) => {
    add(
      `mon-${i}`,
      'Monitoring & Exam Pearls',
      'Moderate',
      `Which parameter should be monitored routinely during follow-up of ${disease.title}?`,
      m,
      pickUniqueDistractors(m, peerMonitor, GENERIC_DISEASE_FALLBACKS.monitor, hash(disease.id + i + 'mn')),
      `Monitoring parameter for ${disease.title}: ${m}`
    );
  });
  toPointByPoint(disease.patientCounselling).slice(0, 3).forEach((c, i) => {
    add(
      `cnsl-${i}`,
      'Monitoring & Exam Pearls',
      'Easy',
      `Which patient counseling point is MOST important to reinforce at discharge for ${disease.title}?`,
      c,
      pickUniqueDistractors(c, peerCounsel, GENERIC_DISEASE_FALLBACKS.monitor, hash(disease.id + i + 'cn')),
      `Patient counseling pearl for ${disease.title}: ${c}`
    );
  });
  toPointByPoint(disease.pharmacistInterventions).slice(0, 3).forEach((iv, i) => {
    add(
      `intv-${i}`,
      'Monitoring & Exam Pearls',
      'Hard',
      `Which proactive clinical pharmacist intervention BEST optimizes outcomes in ${disease.title}?`,
      iv,
      pickUniqueDistractors(iv, peerInterv, GENERIC_DISEASE_FALLBACKS.safety, hash(disease.id + i + 'iv')),
      `Clinical pharmacist intervention for ${disease.title}: ${iv}`
    );
  });
  disease.keyExamPoints.forEach((pt, i) => {
    add(
      `exam-${i}`,
      'Monitoring & Exam Pearls',
      'Moderate',
      `Which high-yield board exam statement regarding ${disease.title} is TRUE?`,
      pt,
      pickUniqueDistractors(pt, peerGoals.concat(peerMonitor), GENERIC_DISEASE_FALLBACKS.diag, hash(disease.id + i + 'ex')),
      `High-yield exam pearl for ${disease.title}: ${pt}`
    );
  });

  // 14. Ensure strictly >= 60 distinct clinical MCQs per chapter via clinical scenario stems over chapter facts
  const allFactPool: { topic: string; qStem: string; fact: string; pool: string[]; diff: ChapterMcqItem['difficulty'] }[] = [
    ...detailed.dosingTable.map((r, i) => ({
      topic: 'Dosing & PK',
      qStem: `Board Review Case #${i + 1}: A patient with ${disease.title} is started on ${r.drug}. Identify the accurate clinical dosing detail:`,
      fact: `${r.drug} (${r.drugClass}): start ${r.initialDose}, target/max ${r.targetMaxDose}, ${r.routeFreq}.`,
      pool: detailed.dosingTable.filter((_, x) => x !== i).map((d) => `${d.drug}: start ${d.initialDose}, max ${d.targetMaxDose}`),
      diff: 'Moderate' as const,
    })),
    ...extras.adrTable.map((a, i) => ({
      topic: 'ADRs & Safety',
      qStem: `Pharmacovigilance Check #${i + 1}: For ${a.drug} in ${disease.title}, which mechanism best explains its adverse effect profile?`,
      fact: a.adrMechanism,
      pool: extras.adrTable.filter((_, x) => x !== i).map((d) => d.adrMechanism),
      diff: 'Hard' as const,
    })),
    ...supplement.guidelineUpdates.map((g, i) => ({
      topic: 'First-Line & Algorithm',
      qStem: `Guideline Update Check #${i + 1}: Which current practice update applies to ${disease.title}?`,
      fact: g,
      pool: peerFirstLine,
      diff: 'Moderate' as const,
    })),
    ...supplement.mnemonics.map((mn, i) => ({
      topic: 'Monitoring & Exam Pearls',
      qStem: `High-Yield Recall #${i + 1}: Which clinical memory aid accurately summarizes ${disease.title}?`,
      fact: mn,
      pool: peerGoals,
      diff: 'Easy' as const,
    })),
    ...toPointByPoint(disease.pharmacologicalTreatment).map((p, i) => ({
      topic: 'First-Line & Algorithm',
      qStem: `Therapeutic Selection #${i + 1}: Which pharmacotherapy statement accurately describes ${disease.title}?`,
      fact: p,
      pool: peerFirstLine,
      diff: 'Moderate' as const,
    })),
    ...toPointByPoint(disease.mechanismOfAction).map((m, i) => ({
      topic: 'Mechanism / MOA',
      qStem: `Mechanism Check #${i + 1}: Which pharmacological mechanism is utilized in treating ${disease.title}?`,
      fact: m,
      pool: peerMoa,
      diff: 'Moderate' as const,
    })),
    ...toPointByPoint(disease.adverseDrugReactions).map((a, i) => ({
      topic: 'ADRs & Safety',
      qStem: `ADR Identification #${i + 1}: Which toxicity should be anticipated during treatment of ${disease.title}?`,
      fact: a,
      pool: peerAdr,
      diff: 'Moderate' as const,
    })),
    ...toPointByPoint(disease.definition).map((df, i) => ({
      topic: 'Diagnosis & Labs',
      qStem: `Core Concept #${i + 1}: Which clinical statement accurately defines ${disease.title}?`,
      fact: df,
      pool: peerDiag,
      diff: 'Easy' as const,
    })),
    ...toPointByPoint(disease.clinicalCaseSummary).map((cs, i) => ({
      topic: 'Monitoring & Exam Pearls',
      qStem: `Clinical Case Application #${i + 1}: Which takeaway applies directly to the ${disease.title} patient vignette?`,
      fact: cs,
      pool: peerInterv,
      diff: 'Hard' as const,
    })),
  ];

  let extraIdx = 0;
  for (const f of allFactPool) {
    if (items.length >= targetCount) break;
    add(
      `fill-${extraIdx++}`,
      f.topic,
      f.diff,
      f.qStem,
      f.fact,
      pickUniqueDistractors(f.fact, f.pool, GENERIC_DISEASE_FALLBACKS.algo, hash(disease.id + 'f' + extraIdx)),
      f.fact
    );
  }

  // Final cycling with unique vignette prefixes ONLY if a sparse custom topic still has <60 items
  const cycleFacts = [
    ...detailed.dosingTable.map((r) => ({ t: 'Dosing & PK', a: `${r.drug}: ${r.initialDose} (${r.routeFreq}) — ${r.keyNote}` })),
    ...extras.adrTable.map((a) => ({ t: 'ADRs & Safety', a: `${a.drug} serious risk: ${a.seriousOrBoxed}` })),
    ...detailed.pharmacistSafetyAlerts.map((s) => ({ t: 'Drug Interactions & Safety', a: s })),
    ...detailed.pathoStages.map((p) => ({ t: 'Pathophysiology', a: `${p.stage}: ${p.detail}` })),
    ...disease.keyExamPoints.map((k) => ({ t: 'Monitoring & Exam Pearls', a: k })),
  ];
  let guard = 0;
  while (items.length < targetCount && cycleFacts.length > 0 && guard < 120) {
    const cf = cycleFacts[guard % cycleFacts.length];
    const v = VIGNETTES[guard % VIGNETTES.length];
    add(
      `vignette-${guard}`,
      cf.t,
      guard % 3 === 0 ? 'Hard' : guard % 2 === 0 ? 'Moderate' : 'Easy',
      `Clinical Scenario #${items.length + 1}: ${v} is being assessed for ${disease.title} (${cf.t}). Which clinical fact is CORRECT?`,
      cf.a,
      pickUniqueDistractors(cf.a, cycleFacts.filter((x) => x.a !== cf.a).map((x) => x.a), GENERIC_DISEASE_FALLBACKS.safety, hash(disease.id + 'cy' + guard)),
      cf.a
    );
    guard++;
  }

  return items.slice(0, targetCount);
}

/**
 * Builds a complete, dedicated 60-MCQ topic-wise clinical practice session
 * for ANY of the 7 Pharmacology module chapters.
 */
export function buildPharmaMcqSession(
  moduleTopic: PharmacologyModuleTopic,
  moduleDrugs: DrugMonograph[],
  allDrugs: DrugMonograph[],
  targetCount = TARGET_MCQS_PER_CHAPTER
): ChapterMcqItem[] {
  const items: ChapterMcqItem[] = [];
  const seen = new Set<string>();
  const detailed = PHARMA_DETAILED[moduleTopic.id];
  const otherDrugs = allDrugs.filter((d) => !moduleDrugs.some((m) => m.id === d.id));

  const add = (
    idSuffix: string,
    topicTag: string,
    difficulty: ChapterMcqItem['difficulty'],
    question: string,
    correct: string,
    distractors: string[],
    explanation: string
  ) => {
    if (items.length >= targetCount) return;
    const { options, correctIndex } = placeOptions(correct, distractors, hash(moduleTopic.id + idSuffix));
    pushUnique(items, seen, {
      id: `${moduleTopic.id}-s-${idSuffix}`,
      topicTag,
      difficulty,
      question,
      options,
      correctIndex,
      explanation,
      wrongExplanations: options.map((_, i) =>
        i === correctIndex ? 'Correct answer.' : `Incorrect. Key fact: ${cleanText(explanation, 130)}`
      ),
    });
  };

  // Start with curated + core module MCQs
  for (const q of getPharmaModuleMcqs(moduleTopic.id, moduleTopic.title, moduleDrugs)) {
    pushUnique(items, seen, q);
  }

  // Flowchart stages (target + drug arrows)
  if (detailed) {
    detailed.flowStages.forEach((st, i) => {
      add(
        `fl-st-${i}`,
        'Core Principles & Flow',
        'Moderate',
        `In ${moduleTopic.title}, which principle accurately describes "${st.title}" (${st.stage})?`,
        st.detail,
        pickUniqueDistractors(st.detail, detailed.flowStages.filter((_, x) => x !== i).map((s) => s.detail), GENERIC_DISEASE_FALLBACKS.patho, hash(moduleTopic.id + i + 'fs')),
        `${st.stage}: ${st.detail}`
      );
      if (st.drugTarget) {
        add(
          `fl-tgt-${i}`,
          'Drug Targets',
          'Hard',
          `Which prototype drugs or therapeutic strategy act specifically at "${st.title}" in ${moduleTopic.title}?`,
          st.drugTarget,
          pickUniqueDistractors(st.drugTarget, detailed.flowStages.filter((_, x) => x !== i && _.drugTarget).map((s) => s.drugTarget!), GENERIC_DISEASE_FALLBACKS.moa, hash(moduleTopic.id + i + 'ft')),
          `Target intervention at "${st.title}": ${st.drugTarget}.`
        );
      }
    });

    detailed.tableRows.forEach((row, i) => {
      add(
        `tbl-k-${i}`,
        'Classifications & PK',
        'Moderate',
        `Which hallmark feature describes ${row.item} (${row.targetOrClass})?`,
        row.keyFeature,
        pickUniqueDistractors(row.keyFeature, detailed.tableRows.filter((_, x) => x !== i).map((r) => r.keyFeature), GENERIC_DISEASE_FALLBACKS.moa, hash(moduleTopic.id + i + 'tk')),
        `${row.item}: ${row.keyFeature}. Pearl: ${row.clinicalNote}.`
      );
      add(
        `tbl-n-${i}`,
        'Clinical Safety & Antidotes',
        'Hard',
        `Which clinical pearl or antidote warning corresponds specifically to ${row.item}?`,
        row.clinicalNote,
        pickUniqueDistractors(row.clinicalNote, detailed.tableRows.filter((_, x) => x !== i).map((r) => r.clinicalNote), GENERIC_DISEASE_FALLBACKS.safety, hash(moduleTopic.id + i + 'tn')),
        `${row.item} clinical pearl: ${row.clinicalNote}.`
      );
    });

    detailed.safetyHighlights.forEach((sh, i) => {
      add(
        `sh-${i}`,
        'Clinical Safety & Antidotes',
        'Hard',
        `Which board-exam safety rule applies directly to ${moduleTopic.title}?`,
        sh,
        pickUniqueDistractors(sh, otherDrugs.map((d) => d.contraindications), GENERIC_DISEASE_FALLBACKS.safety, hash(moduleTopic.id + i + 'sh')),
        sh
      );
    });
  }

  // Every drug monograph in this class generates rich multi-topic MCQs!
  const peerPool = moduleDrugs.length >= 3 ? moduleDrugs : allDrugs;
  moduleDrugs.forEach((drug, idx) => {
    add(
      `d-moa-${idx}`,
      'Mechanism / MOA',
      'Moderate',
      `Which mechanism of action accurately describes ${drug.genericName} (${drug.drugClass})?`,
      drug.mechanismOfAction,
      pickUniqueDistractors(drug.mechanismOfAction, peerPool.filter((d) => d.id !== drug.id).map((d) => d.mechanismOfAction), GENERIC_DISEASE_FALLBACKS.moa, hash(drug.id + 'moa')),
      `${drug.genericName}: ${drug.mechanismOfAction}`
    );
    add(
      `d-eff-${idx}`,
      'Mechanism / MOA',
      'Easy',
      `What is the principal pharmacological effect of ${drug.genericName}?`,
      drug.pharmacologicalEffects,
      pickUniqueDistractors(drug.pharmacologicalEffects, peerPool.filter((d) => d.id !== drug.id).map((d) => d.pharmacologicalEffects), GENERIC_DISEASE_FALLBACKS.moa, hash(drug.id + 'eff')),
      `${drug.genericName} pharmacological effect: ${drug.pharmacologicalEffects}`
    );
    add(
      `d-ind-${idx}`,
      'Indications & Dosing',
      'Easy',
      `Which clinical indication list BEST matches ${drug.genericName} (${drug.drugClass})?`,
      drug.indications,
      pickUniqueDistractors(drug.indications, peerPool.filter((d) => d.id !== drug.id).map((d) => d.indications), GENERIC_DISEASE_FALLBACKS.algo, hash(drug.id + 'ind')),
      `${drug.genericName} indications: ${drug.indications}`
    );
    add(
      `d-dose-${idx}`,
      'Indications & Dosing',
      'Moderate',
      `Which adult dosage regimen accurately describes ${drug.genericName} (${drug.route})?`,
      drug.adultDosage,
      pickUniqueDistractors(drug.adultDosage, peerPool.filter((d) => d.id !== drug.id).map((d) => d.adultDosage), GENERIC_DISEASE_FALLBACKS.dose, hash(drug.id + 'ds')),
      `${drug.genericName} adult dosage: ${drug.adultDosage} (${drug.route}).`
    );
    add(
      `d-pk-${idx}`,
      'Classifications & PK',
      'Hard',
      `Which pharmacokinetic (ADME) profile correctly matches ${drug.genericName}?`,
      drug.pharmacokinetics,
      pickUniqueDistractors(drug.pharmacokinetics, peerPool.filter((d) => d.id !== drug.id).map((d) => d.pharmacokinetics), GENERIC_DISEASE_FALLBACKS.dose, hash(drug.id + 'pk')),
      `${drug.genericName} PK: ${drug.pharmacokinetics}`
    );
    add(
      `d-adr-${idx}`,
      'ADRs & Safety',
      'Moderate',
      `Which adverse drug reaction profile is classically associated with ${drug.genericName}?`,
      drug.adverseDrugReactions,
      pickUniqueDistractors(drug.adverseDrugReactions, peerPool.filter((d) => d.id !== drug.id).map((d) => d.adverseDrugReactions), GENERIC_DISEASE_FALLBACKS.adr, hash(drug.id + 'adr')),
      `${drug.genericName} ADRs: ${drug.adverseDrugReactions}`
    );
    add(
      `d-ci-${idx}`,
      'ADRs & Safety',
      'Hard',
      `Which contraindication MUST be screened before prescribing ${drug.genericName}?`,
      drug.contraindications,
      pickUniqueDistractors(drug.contraindications, peerPool.filter((d) => d.id !== drug.id).map((d) => d.contraindications), GENERIC_DISEASE_FALLBACKS.safety, hash(drug.id + 'ci')),
      `${drug.genericName} contraindications: ${drug.contraindications}`
    );
    add(
      `d-ddi-${idx}`,
      'Clinical Safety & Antidotes',
      'Hard',
      `Which drug interaction requires intervention or monitoring with ${drug.genericName}?`,
      drug.drugInteractions,
      pickUniqueDistractors(drug.drugInteractions, peerPool.filter((d) => d.id !== drug.id).map((d) => d.drugInteractions), GENERIC_DISEASE_FALLBACKS.safety, hash(drug.id + 'ddi')),
      `${drug.genericName} interactions: ${drug.drugInteractions}`
    );
    add(
      `d-mon-${idx}`,
      'Monitoring & Exam Pearls',
      'Moderate',
      `Which parameter must be monitored closely in patients taking ${drug.genericName}?`,
      drug.monitoringParameters,
      pickUniqueDistractors(drug.monitoringParameters, peerPool.filter((d) => d.id !== drug.id).map((d) => d.monitoringParameters), GENERIC_DISEASE_FALLBACKS.monitor, hash(drug.id + 'mon')),
      `${drug.genericName} monitoring: ${drug.monitoringParameters}`
    );
    add(
      `d-prl-${idx}`,
      'Monitoring & Exam Pearls',
      'Easy',
      `Which clinical pearl or counseling instruction belongs to ${drug.genericName}?`,
      drug.clinicalPearls,
      pickUniqueDistractors(drug.clinicalPearls, peerPool.filter((d) => d.id !== drug.id).map((d) => d.clinicalPearls), GENERIC_DISEASE_FALLBACKS.monitor, hash(drug.id + 'prl')),
      `${drug.genericName} clinical pearl: ${drug.clinicalPearls}`
    );
  });

  // Key concepts & exam pearls
  moduleTopic.keyConcepts.forEach((kc, i) => {
    add(
      `kc-${i}`,
      'Core Principles & Flow',
      'Moderate',
      `Which statement accurately explains "${kc.heading}" in ${moduleTopic.title}?`,
      kc.detail,
      pickUniqueDistractors(kc.detail, moduleTopic.keyConcepts.filter((_, x) => x !== i).map((k) => k.detail), GENERIC_DISEASE_FALLBACKS.moa, hash(moduleTopic.id + 'kc' + i)),
      `${kc.heading}: ${kc.detail}`
    );
  });
  moduleTopic.examPearls.forEach((ep, i) => {
    add(
      `ep-${i}`,
      'Monitoring & Exam Pearls',
      'Moderate',
      `Which high-yield pharmacology exam pearl applies to ${moduleTopic.title}?`,
      ep,
      pickUniqueDistractors(ep, moduleTopic.examPearls.filter((_, x) => x !== i), GENERIC_DISEASE_FALLBACKS.monitor, hash(moduleTopic.id + 'ep' + i)),
      ep
    );
  });

  // Fill to exact targetCount using rotating clinical vignette stems over class drug facts
  const backupFacts = moduleDrugs.flatMap((d) => [
    { t: 'ADRs & Safety', a: `${d.genericName} counseling: ${d.patientCounselling}` },
    { t: 'Indications & Dosing', a: `${d.genericName} renal adjustment: ${d.renalDoseAdjustment}` },
    { t: 'Clinical Safety & Antidotes', a: `${d.genericName} hepatic note: ${d.hepaticPrecautions}` },
  ]);
  let guard = 0;
  while (items.length < targetCount && backupFacts.length > 0 && guard < 120) {
    const bf = backupFacts[guard % backupFacts.length];
    const v = VIGNETTES[guard % VIGNETTES.length];
    add(
      `fill-${guard}`,
      bf.t,
      guard % 2 === 0 ? 'Moderate' : 'Hard',
      `Clinical Case #${items.length + 1}: ${v} is prescribed medication from ${moduleTopic.category}. Which statement is CORRECT?`,
      bf.a,
      pickUniqueDistractors(bf.a, backupFacts.filter((x) => x.a !== bf.a).map((x) => x.a), GENERIC_DISEASE_FALLBACKS.safety, hash(moduleTopic.id + 'bf' + guard)),
      bf.a
    );
    guard++;
  }

  return items.slice(0, targetCount);
}
