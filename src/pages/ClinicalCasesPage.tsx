import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Bookmark, CheckCircle2, Eye, RotateCcw } from 'lucide-react';
import { useApp } from '../context/AppContext';

const WORKSHEET_FIELDS: { key: keyof AnswerDraft; label: string; placeholder: string }[] = [
  { key: 'drugRelatedProblems', label: '1. Drug-Related Problems', placeholder: 'List untreated indications, improper drug selection, or adherence gaps...' },
  { key: 'adverseDrugReactions', label: '2. Potential Adverse Drug Reactions', placeholder: 'Note dose-related or idiosyncratic ADRs visible in symptoms/labs...' },
  { key: 'drugInteractions', label: '3. Drug-Drug Interactions', placeholder: 'Identify CYP450, P-gp, or pharmacodynamic interactions...' },
  { key: 'incorrectDoses', label: '4. Incorrect Doses', placeholder: 'Flag doses exceeding age/weight/indication caps...' },
  { key: 'contraindications', label: '5. Contraindications', placeholder: 'Highlight absolute or relative contraindications...' },
  { key: 'renalHepaticAdjustments', label: '6. Renal and Hepatic Dose Adjustments', placeholder: 'Specify drugs needing CrCl/eGFR or Child-Pugh modification...' },
  { key: 'pharmacistInterventions', label: '7. Appropriate Pharmacist Interventions', placeholder: 'Recommend specific therapy changes, holds, and monitoring...' },
  { key: 'patientCounselling', label: '8. Patient Counselling Points', placeholder: 'List key safety warnings, timing rules, and red-flag symptoms...' },
];

interface AnswerDraft {
  drugRelatedProblems: string;
  adverseDrugReactions: string;
  drugInteractions: string;
  incorrectDoses: string;
  contraindications: string;
  renalHepaticAdjustments: string;
  pharmacistInterventions: string;
  patientCounselling: string;
}

const EMPTY_DRAFT: AnswerDraft = {
  drugRelatedProblems: '',
  adverseDrugReactions: '',
  drugInteractions: '',
  incorrectDoses: '',
  contraindications: '',
  renalHepaticAdjustments: '',
  pharmacistInterventions: '',
  patientCounselling: '',
};

export const ClinicalCasesPage: React.FC = () => {
  const {
    cases,
    selectedCaseId,
    setSelectedCaseId,
    isBookmarked,
    toggleBookmark,
    progress,
    toggleComplete,
    recordRecentlyViewed,
  } = useApp();

  const [draft, setDraft] = useState<AnswerDraft>(EMPTY_DRAFT);
  const [submitted, setSubmitted] = useState(false);

  const activeCase = useMemo(
    () => (selectedCaseId ? cases.find((c) => c.id === selectedCaseId) || null : null),
    [cases, selectedCaseId]
  );

  useEffect(() => {
    setDraft(EMPTY_DRAFT);
    setSubmitted(false);
    if (activeCase) {
      recordRecentlyViewed({
        id: activeCase.id,
        type: 'case',
        title: activeCase.title,
        subtitle: activeCase.category,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeCase?.id]);

  if (activeCase) {
    const bookmarked = isBookmarked('case', activeCase.id);
    const completed = Boolean(progress[activeCase.id]?.completed);

    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={() => setSelectedCaseId(null)}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-navy-900 dark:hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" />
            All Clinical Cases
          </button>
          <div className="flex items-center gap-2">
            <button
              onClick={() =>
                void toggleBookmark({
                  itemType: 'case',
                  itemId: activeCase.id,
                  title: activeCase.title,
                  subtitle: activeCase.category,
                })
              }
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border text-xs font-semibold transition-colors ${
                bookmarked
                  ? 'border-teal-600 bg-teal-50 dark:bg-teal-950/40 text-teal-800 dark:text-teal-300'
                  : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" fill={bookmarked ? 'currentColor' : 'none'} />
              {bookmarked ? 'Saved' : 'Save Case'}
            </button>
            <button
              onClick={() => void toggleComplete(activeCase.id, 'case')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border text-xs font-semibold transition-colors ${
                completed
                  ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300'
                  : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              {completed ? 'Completed' : 'Mark Complete'}
            </button>
          </div>
        </div>

        {/* Case Header */}
        <header className="space-y-2 pb-6 border-b border-slate-200 dark:border-slate-800">
          <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
            {activeCase.category} · {activeCase.difficulty} · Fictional Educational Scenario
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-white tracking-tight">
            {activeCase.title}
          </h1>
          <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
            {activeCase.patientAgeSex}
          </p>
        </header>

        {/* Patient Chart Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 space-y-4">
            <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3 text-sm">
              <div>
                <h2 className="font-semibold text-navy-900 dark:text-white">Chief Complaint</h2>
                <p className="text-slate-700 dark:text-slate-300 mt-1">{activeCase.chiefComplaint}</p>
              </div>
              <div>
                <h2 className="font-semibold text-navy-900 dark:text-white">Present Medical History</h2>
                <p className="text-slate-700 dark:text-slate-300 mt-1 leading-relaxed">{activeCase.presentMedicalHistory}</p>
              </div>
              <div>
                <h2 className="font-semibold text-navy-900 dark:text-white">Past Medical History</h2>
                <p className="text-slate-700 dark:text-slate-300 mt-1">{activeCase.pastMedicalHistory}</p>
              </div>
              <div>
                <h2 className="font-semibold text-navy-900 dark:text-white">Working Diagnosis</h2>
                <p className="text-teal-800 dark:text-teal-300 font-medium mt-1">{activeCase.diagnosis}</p>
              </div>
            </section>

            <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-2.5">
              <h2 className="text-sm font-semibold text-navy-900 dark:text-white">Current Medications</h2>
              <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5 font-mono">
                {activeCase.currentMedications.map((med, i) => (
                  <li key={i} className="font-sans">{med}</li>
                ))}
              </ul>
            </section>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
              <h2 className="text-sm font-semibold text-navy-900 dark:text-white">Vital Signs</h2>
              <div className="grid grid-cols-2 gap-3">
                {activeCase.vitalSigns.map((v, i) => (
                  <div key={i} className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/70">
                    <p className="text-xs text-slate-500 dark:text-slate-400">{v.label}</p>
                    <p className="text-sm font-mono tabular-nums font-semibold text-navy-900 dark:text-white">
                      {v.value}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3">
              <h2 className="text-sm font-semibold text-navy-900 dark:text-white">
                Laboratory Investigations
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400">
                      <th className="py-2 pr-2 font-medium">Test</th>
                      <th className="py-2 pr-2 font-medium">Result</th>
                      <th className="py-2 font-medium">Reference</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {activeCase.laboratoryInvestigations.map((lab, i) => (
                      <tr key={i}>
                        <td className="py-2 pr-2 text-slate-700 dark:text-slate-300 font-medium">{lab.test}</td>
                        <td className="py-2 pr-2 font-mono tabular-nums font-semibold text-navy-900 dark:text-white">{lab.result}</td>
                        <td className="py-2 font-mono tabular-nums text-slate-500 dark:text-slate-400">{lab.reference}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        </div>

        {/* Interactive Student Worksheet */}
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-navy-900 dark:text-white">
                Clinical Pharmacist Assessment Worksheet
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Complete your findings below, then submit to reveal the clinical answer key.
              </p>
            </div>
            {submitted && (
              <button
                onClick={() => {
                  setSubmitted(false);
                  setDraft(EMPTY_DRAFT);
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Worksheet
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {WORKSHEET_FIELDS.map((field) => (
              <div key={field.key} className="space-y-1.5">
                <label className="text-xs font-semibold text-navy-900 dark:text-slate-100 block">
                  {field.label}
                </label>
                <textarea
                  value={draft[field.key]}
                  onChange={(e) => setDraft((prev) => ({ ...prev, [field.key]: e.target.value }))}
                  rows={3}
                  disabled={submitted}
                  placeholder={field.placeholder}
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-3 text-sm text-navy-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500 disabled:opacity-75"
                />
                {submitted && (
                  <div className="p-3 rounded-lg bg-teal-50/70 dark:bg-teal-950/30 border border-teal-200 dark:border-teal-800/60 text-xs text-slate-800 dark:text-slate-200 leading-relaxed">
                    <span className="font-semibold text-teal-800 dark:text-teal-300 block mb-1">
                      Answer Key:
                    </span>
                    {activeCase.answerKey[field.key]}
                  </div>
                )}
              </div>
            ))}
          </div>

          {!submitted ? (
            <button
              onClick={() => setSubmitted(true)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-navy-900 dark:bg-teal-600 text-white text-sm font-semibold hover:bg-navy-800 dark:hover:bg-teal-500 transition-colors"
            >
              <Eye className="w-4 h-4" />
              Submit & Reveal Answer Key
            </button>
          ) : (
            <div className="p-5 rounded-xl bg-navy-900 dark:bg-slate-800 text-white space-y-2">
              <h3 className="text-sm font-bold">Clinical Synthesis</h3>
              <p className="text-sm text-slate-100 leading-relaxed">
                {activeCase.answerKey.summaryExplanation}
              </p>
            </div>
          )}
        </section>
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <header className="space-y-2 pb-6 border-b border-slate-200 dark:border-slate-800">
        <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
          Interactive Patient Scenarios · Clearly Labeled Fictional Cases
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-white tracking-tight">
          Clinical Case Discussions
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-3xl">
          Work through authentic hospital and ambulatory care vignettes. Identify drug-related
          problems, interactions, dosing errors, and pharmacist interventions before revealing the
          answer key.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cases.map((c) => {
          const done = Boolean(progress[c.id]?.completed);
          return (
            <button
              key={c.id}
              onClick={() => setSelectedCaseId(c.id)}
              className="text-left p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-teal-500/70 transition-colors flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {c.category} · {c.difficulty}
                  {done ? ' · Completed' : ''}
                </p>
                <h2 className="text-lg font-bold text-navy-900 dark:text-white">{c.title}</h2>
                <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
                  {c.patientAgeSex}
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                  {c.chiefComplaint}
                </p>
              </div>
              <p className="text-xs font-semibold text-navy-900 dark:text-teal-300">
                Open case worksheet →
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
};
