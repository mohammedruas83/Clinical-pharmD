import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileText,
  FlaskConical,
  Search,
  Stethoscope,
  XCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { RxMortar3DCard } from '../components/RxMortar3DCard';
import { ORGAN_SYSTEM_GALLERY } from '../data/topicImages';
import { TARGET_MCQS_PER_CHAPTER } from '../data/chapterMcqBank';
import { PHARMA_UNITS } from '../data/pharmaUnits';
import { PHARMA_MODULE_TOPICS } from '../data/pharmacology';
import { ClinicalAppendicesModal } from '../components/ClinicalAppendicesModal';
import { HANDBOOK_APPENDICES } from '../data/handbookAppendices';

const THERAPEUTICS_IMG = '/src/assets/images/card_pharmacotherapeutics_1797701923706.jpg';
const PHARMA_IMG = '/src/assets/images/card_pharmacology_1797701925507.jpg';
const CASES_IMG = '/src/assets/images/card_clinical_cases_1797701924719.jpg';

export const HomePage: React.FC = () => {
  const {
    diseases,
    drugs,
    cases,
    mcqs,
    setRoute,
    openDisease,
    openDrug,
    openCase,
    recentlyViewed,
    globalSearchQuery,
    setGlobalSearchQuery,
  } = useApp();

  const [imgFailed, setImgFailed] = useState<Record<string, boolean>>({});
  const [dailyChoice, setDailyChoice] = useState<number | null>(null);
  const [dailySubmitted, setDailySubmitted] = useState(false);
  const [appendixId, setAppendixId] = useState<string | null>(null);

  // Pick a deterministic daily MCQ based on current calendar day
  const dailyMcq = useMemo(() => {
    const idx = new Date().getDate() % mcqs.length;
    return mcqs[idx];
  }, [mcqs]);

  // Global search results across diseases, drugs, and clinical cases
  const searchResults = useMemo(() => {
    const q = globalSearchQuery.trim().toLowerCase();
    if (!q) return null;
    const matchedDiseases = diseases
      .filter(
        (d) =>
          d.title.toLowerCase().includes(q) ||
          d.category.toLowerCase().includes(q) ||
          d.summary.toLowerCase().includes(q) ||
          d.firstLineTreatment.toLowerCase().includes(q)
      )
      .slice(0, 6);
    const matchedDrugs = drugs
      .filter(
        (d) =>
          d.genericName.toLowerCase().includes(q) ||
          d.drugClass.toLowerCase().includes(q) ||
          d.indications.toLowerCase().includes(q) ||
          d.mechanismOfAction.toLowerCase().includes(q)
      )
      .slice(0, 6);
    const matchedCases = cases
      .filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q) ||
          c.diagnosis.toLowerCase().includes(q)
      )
      .slice(0, 4);
    return { matchedDiseases, matchedDrugs, matchedCases };
  }, [globalSearchQuery, diseases, drugs, cases]);

  const totalMatches = searchResults
    ? searchResults.matchedDiseases.length +
      searchResults.matchedDrugs.length +
      searchResults.matchedCases.length
    : 0;

  return (
    <div className="space-y-20 pb-8">
      {/* 3D Clinical Pharmacist Dashboard Hero */}
      <section className="relative bg-gradient-to-br from-navy-950 via-navy-900 to-[#0c313f] text-white border-b border-slate-800 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-teal-500/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-1/4 w-80 h-64 rounded-full bg-teal-400/10 blur-3xl"
        />
        <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <p className="text-sm font-medium text-teal-300">
                Learn Drugs · Understand Diseases · Think Clinically
              </p>
              <h1 className="font-display font-bold text-white tracking-tight leading-[1.1] text-[clamp(2.25rem,4vw,3.5rem)] max-w-2xl">
                Master Clinical Pharmacy with Confidence.
              </h1>
              <p className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed">
                Free Pharmacology and Pharmacotherapeutics notes with pathophysiology illustrations,
                downloadable PDFs, clinical cases, and {TARGET_MCQS_PER_CHAPTER} MCQs per chapter.
              </p>

              {/* Global Search Bar */}
              <div className="relative max-w-xl pt-2">
                <div className="relative flex items-center">
                  <Search className="w-5 h-5 text-slate-400 absolute left-4 pointer-events-none" />
                  <input
                    type="search"
                    value={globalSearchQuery}
                    onChange={(e) => setGlobalSearchQuery(e.target.value)}
                    placeholder="Search diseases, drugs, topics and clinical cases."
                    aria-label="Search diseases, drugs, topics and clinical cases"
                    className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-sm text-navy-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 shadow-sm"
                  />
                </div>

                {searchResults && (
                  <div className="absolute left-0 right-0 mt-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl z-30 max-h-96 overflow-y-auto p-3 space-y-3">
                    {totalMatches === 0 ? (
                      <p className="text-sm text-slate-500 dark:text-slate-400 px-3 py-4 text-center">
                        No matching diseases, drugs, or clinical cases found for &ldquo;{globalSearchQuery}&rdquo;.
                      </p>
                    ) : (
                      <>
                        {searchResults.matchedDiseases.length > 0 && (
                          <div>
                            <p className="px-3 py-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
                              Pharmacotherapeutics
                            </p>
                            {searchResults.matchedDiseases.map((d) => (
                              <button
                                key={d.id}
                                onClick={() => {
                                  setGlobalSearchQuery('');
                                  openDisease(d.id);
                                }}
                                className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center justify-between gap-2"
                              >
                                <span className="text-sm font-medium text-navy-900 dark:text-white truncate">
                                  {d.title}
                                </span>
                                <span className="text-xs text-slate-500 dark:text-slate-400 shrink-0">
                                  {d.category}
                                </span>
                              </button>
                            ))}
                          </div>
                        )}
                        {searchResults.matchedDrugs.length > 0 && (
                          <div>
                            <p className="px-3 py-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
                              Drug Database
                            </p>
                            {searchResults.matchedDrugs.map((dr) => (
                              <button
                                key={dr.id}
                                onClick={() => {
                                  setGlobalSearchQuery('');
                                  openDrug(dr.id);
                                }}
                                className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center justify-between gap-2"
                              >
                                <span className="text-sm font-medium text-navy-900 dark:text-white truncate">
                                  {dr.genericName}
                                </span>
                                <span className="text-xs text-teal-700 dark:text-teal-400 shrink-0">
                                  {dr.drugClass}
                                </span>
                              </button>
                            ))}
                          </div>
                        )}
                        {searchResults.matchedCases.length > 0 && (
                          <div>
                            <p className="px-3 py-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
                              Clinical Cases
                            </p>
                            {searchResults.matchedCases.map((c) => (
                              <button
                                key={c.id}
                                onClick={() => {
                                  setGlobalSearchQuery('');
                                  openCase(c.id);
                                }}
                                className="w-full text-left px-3 py-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center justify-between gap-2"
                              >
                                <span className="text-sm font-medium text-navy-900 dark:text-white truncate">
                                  {c.title}
                                </span>
                                <span className="text-xs text-slate-500 dark:text-slate-400 shrink-0">
                                  {c.difficulty}
                                </span>
                              </button>
                            ))}
                          </div>
                        )}
                      </>
                    )}
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={() => setRoute('pharmacotherapeutics')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-teal-600 text-white text-sm font-semibold hover:bg-teal-500 transition-colors whitespace-nowrap shrink-0 shadow-md"
                >
                  Explore Disease Notes
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setRoute('mcq')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-slate-500/70 bg-white/5 text-white text-sm font-semibold hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
                >
                  Start {TARGET_MCQS_PER_CHAPTER}-MCQ Sessions
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <RxMortar3DCard />
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum Overview Metrics Row (Real Live Counts) */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-lg">
          <div className="space-y-1">
            <p className="font-mono tabular-nums text-2xl sm:text-3xl font-bold text-navy-900 dark:text-white">
              {diseases.length}
            </p>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Disease chapters · PDF + Patho images
            </p>
          </div>
          <div className="space-y-1">
            <p className="font-mono tabular-nums text-2xl sm:text-3xl font-bold text-navy-900 dark:text-white">
              {drugs.length}
            </p>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Drug database profiles · {PHARMA_UNITS.length} pharma units
            </p>
          </div>
          <div className="space-y-1">
            <p className="font-mono tabular-nums text-2xl sm:text-3xl font-bold text-navy-900 dark:text-white">
              {cases.length}
            </p>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Interactive clinical cases
            </p>
          </div>
          <div className="space-y-1">
            <p className="font-mono tabular-nums text-2xl sm:text-3xl font-bold text-teal-700 dark:text-teal-400">
              {(diseases.length + PHARMA_MODULE_TOPICS.length) * TARGET_MCQS_PER_CHAPTER}
            </p>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Chapter MCQs · {TARGET_MCQS_PER_CHAPTER} per chapter
            </p>
          </div>
        </div>
      </section>

      {/* Organ-System Pathophysiology Visual Atlas */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
              Visual Learning Atlas
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-white tracking-tight">
              3D Organ-System Chapter Atlas
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setRoute('pharmacotherapeutics')}
            className="text-sm font-semibold text-teal-700 dark:text-teal-400 hover:underline inline-flex items-center gap-1"
          >
            Browse All Chapters
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {ORGAN_SYSTEM_GALLERY.map((item) => (
            <button
              key={item.category}
              type="button"
              onClick={() => {
                const first = diseases.find((d) => d.category === item.category);
                if (first) openDisease(first.id);
                else setRoute('pharmacotherapeutics');
              }}
              className="group text-left rounded-2xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-teal-500/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="aspect-[16/9] bg-[#06111e] overflow-hidden">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="px-3.5 py-3 flex items-center justify-between gap-2">
                <p className="text-xs sm:text-sm font-bold text-navy-900 dark:text-white truncate">
                  {item.shortLabel}
                </p>
                <span className="text-[11px] font-medium text-teal-700 dark:text-teal-400 shrink-0">
                  Open →
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Two Main Subject Cards */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-white tracking-tight">
              Core Clinical Modules
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl">
              Systematic, original summaries organized by organ system and drug class to bridge
              foundational pharmacology with bedside decision-making.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Card 1: Pharmacotherapeutics */}
          <article className="group flex flex-col bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden hover:border-teal-500/60 transition-colors">
            <div className="aspect-[16/9] bg-slate-50 dark:bg-slate-800 overflow-hidden border-b border-slate-100 dark:border-slate-800">
              {!imgFailed.therapeutics ? (
                <img
                  src={THERAPEUTICS_IMG}
                  alt="Scientific medical illustration of heart and diagnostic clinical pathway lines"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed((f) => ({ ...f, therapeutics: true }))}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-navy-50 dark:bg-slate-800">
                  <Stethoscope className="w-12 h-12 text-navy-700 dark:text-teal-400" />
                </div>
              )}
            </div>
            <div className="p-7 flex-1 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
                  Subject 01 · 8 Organ Systems · 23-Section Format
                </p>
                <h3 className="text-2xl font-bold text-navy-900 dark:text-white">
                  Pharmacotherapeutics
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-slate-600 dark:text-slate-300">
                  <li>Disease-wise notes</li>
                  <li>Treatment algorithms</li>
                  <li>First-line and alternative treatments</li>
                  <li>Clinical guidelines</li>
                  <li>Drug selection</li>
                  <li>Patient monitoring</li>
                  <li>Clinical case discussions</li>
                  <li>Downloadable PDF notes</li>
                </ul>
              </div>
              <button
                onClick={() => setRoute('pharmacotherapeutics')}
                className="self-start inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-navy-900 dark:bg-teal-600 text-white text-sm font-semibold hover:bg-navy-800 dark:hover:bg-teal-500 transition-colors"
              >
                Open Pharmacotherapeutics
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </article>

          {/* Card 2: Pharmacology */}
          <article className="group flex flex-col bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden hover:border-teal-500/60 transition-colors">
            <div className="aspect-[16/9] bg-slate-50 dark:bg-slate-800 overflow-hidden border-b border-slate-100 dark:border-slate-800">
              {!imgFailed.pharma ? (
                <img
                  src={PHARMA_IMG}
                  alt="Isometric scientific rendering of molecular receptor binding pocket and navy pharmaceutical capsule"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed((f) => ({ ...f, pharma: true }))}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-teal-50 dark:bg-slate-800">
                  <FlaskConical className="w-12 h-12 text-teal-700 dark:text-teal-400" />
                </div>
              )}
            </div>
            <div className="p-7 flex-1 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
                  Subject 02 · 7 Drug Classes · 17-Field Monographs
                </p>
                <h3 className="text-2xl font-bold text-navy-900 dark:text-white">
                  Pharmacology
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-slate-600 dark:text-slate-300">
                  <li>Drug classifications</li>
                  <li>Mechanisms of action</li>
                  <li>Pharmacokinetics</li>
                  <li>Pharmacodynamics</li>
                  <li>Indications</li>
                  <li>Contraindications</li>
                  <li>Adverse drug reactions</li>
                  <li>Drug interactions</li>
                </ul>
              </div>
              <button
                onClick={() => setRoute('pharmacology')}
                className="self-start inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-teal-700 dark:bg-teal-600 text-white text-sm font-semibold hover:bg-teal-800 dark:hover:bg-teal-500 transition-colors"
              >
                Open Pharmacology
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </article>
        </div>
      </section>

      {/* Clinical Cases Spotlight & Daily MCQ */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Daily MCQ (Interactive — Never reveals before submit) */}
        <div className="lg:col-span-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-7 flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-semibold text-teal-700 dark:text-teal-400">
                Daily Practice Question
              </span>
              <span>
                {dailyMcq.subject} · {dailyMcq.examStyle}
              </span>
            </div>
            <h3 className="text-lg font-semibold text-navy-900 dark:text-white leading-snug">
              {dailyMcq.question}
            </h3>
            <div className="space-y-2">
              {dailyMcq.options.map((opt, idx) => {
                const selected = dailyChoice === idx;
                const isRight = idx === dailyMcq.correctIndex;
                let classes =
                  'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200';
                if (dailySubmitted) {
                  if (isRight) {
                    classes =
                      'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200';
                  } else if (selected && !isRight) {
                    classes =
                      'border-red-500 bg-red-50 dark:bg-red-950/40 text-red-900 dark:text-red-200';
                  }
                } else if (selected) {
                  classes =
                    'border-teal-600 dark:border-teal-400 bg-teal-50/70 dark:bg-teal-950/30 text-navy-900 dark:text-white';
                }
                return (
                  <button
                    key={idx}
                    disabled={dailySubmitted}
                    onClick={() => setDailyChoice(idx)}
                    className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-colors flex items-start gap-3 ${classes}`}
                  >
                    <span className="font-mono font-semibold shrink-0">
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    <span className="flex-1">{opt}</span>
                    {dailySubmitted && isRight && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    )}
                    {dailySubmitted && selected && !isRight && (
                      <XCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                    )}
                  </button>
                );
              })}
            </div>

            {dailySubmitted && (
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-sm text-slate-700 dark:text-slate-300 space-y-1">
                <p className="font-semibold text-navy-900 dark:text-white">
                  {dailyChoice === dailyMcq.correctIndex ? 'Correct!' : `Correct answer: ${String.fromCharCode(65 + dailyMcq.correctIndex)}`}
                </p>
                <p>{dailyMcq.explanation}</p>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            {!dailySubmitted ? (
              <button
                disabled={dailyChoice === null}
                onClick={() => setDailySubmitted(true)}
                className="px-5 py-2.5 rounded-lg bg-navy-900 dark:bg-teal-600 text-white text-sm font-semibold disabled:opacity-40 hover:bg-navy-800 dark:hover:bg-teal-500 transition-colors"
              >
                Submit Answer
              </button>
            ) : (
              <button
                onClick={() => {
                  setDailyChoice(null);
                  setDailySubmitted(false);
                }}
                className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-medium text-navy-900 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                Try Again
              </button>
            )}
            <button
              onClick={() => setRoute('mcq')}
              className="text-sm font-semibold text-teal-700 dark:text-teal-400 hover:underline inline-flex items-center gap-1"
            >
              Launch Full MCQ Exam Bank
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Clinical Cases Editorial Card */}
        <div className="lg:col-span-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden flex flex-col">
          <div className="h-56 sm:h-64 overflow-hidden bg-slate-100 dark:bg-slate-800">
            {!imgFailed.cases ? (
              <img
                src={CASES_IMG}
                alt="Clinical pharmacist reviewing digital patient care plan in modern sunlit hospital corridor"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed((f) => ({ ...f, cases: true }))}
                className="w-full h-full object-cover object-top"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <ClipboardCheck className="w-12 h-12 text-teal-600" />
              </div>
            )}
          </div>
          <div className="p-7 flex-1 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
                Interactive Ward-Round Reasoning · Fictional Patient Scenarios
              </p>
              <h3 className="text-2xl font-bold text-navy-900 dark:text-white">
                Clinical Case Discussions
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Practice identifying drug-related problems, interactions, dosing errors,
                renal/hepatic adjustments, contraindications, and patient counselling points before
                comparing against the pharmacist answer key.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => setRoute('cases')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-navy-900 dark:bg-teal-600 text-white text-sm font-semibold hover:bg-navy-800 dark:hover:bg-teal-500 transition-colors"
              >
                Solve Clinical Cases
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => setRoute('drugs')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-semibold text-navy-900 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                Drug Database & Compare
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Recently Viewed Strip (Only rendered when learner has viewed items) */}
      {recentlyViewed.length > 0 && (
        <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-navy-900 dark:text-white">
            <Clock className="w-4 h-4 text-teal-600 dark:text-teal-400" />
            Recently Viewed Topics
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {recentlyViewed.slice(0, 4).map((item) => (
              <button
                key={`${item.type}_${item.id}`}
                onClick={() =>
                  item.type === 'disease'
                    ? openDisease(item.id)
                    : item.type === 'drug'
                    ? openDrug(item.id)
                    : openCase(item.id)
                }
                className="text-left p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-teal-500/60 transition-colors space-y-1"
              >
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  {item.type === 'disease' ? (
                    <BookOpen className="w-3.5 h-3.5 text-navy-600 dark:text-teal-400" />
                  ) : item.type === 'drug' ? (
                    <FlaskConical className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                  ) : (
                    <FileText className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                  )}
                  <span className="truncate">{item.subtitle}</span>
                </div>
                <p className="text-sm font-semibold text-navy-900 dark:text-white truncate">
                  {item.title}
                </p>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Clinical Handbook Appendices Quick-Access Strip */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
                Rapid Bedside Reference · Highlighted Point-to-Point Edition
              </p>
              <h2 className="text-xl sm:text-2xl font-bold text-navy-900 dark:text-white tracking-tight">
                Clinical Appendices, Pregnancy &amp; Drug–Nutrient Guides
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setAppendixId(HANDBOOK_APPENDICES[0].id)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-navy-900 dark:bg-teal-600 text-white text-xs sm:text-sm font-semibold hover:bg-navy-800 dark:hover:bg-teal-500 transition-colors whitespace-nowrap shrink-0"
            >
              <BookMarked className="w-4 h-4" />
              Open Full Reference
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
            {HANDBOOK_APPENDICES.map((app) => (
              <button
                key={app.id}
                type="button"
                onClick={() => setAppendixId(app.id)}
                className="text-left p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 hover:border-teal-500 transition-colors space-y-0.5"
              >
                <p className="font-mono tabular-nums text-[11px] font-semibold text-teal-700 dark:text-teal-400">
                  {app.number}
                </p>
                <p className="text-xs sm:text-sm font-semibold text-navy-900 dark:text-white leading-snug">
                  {app.shortTitle}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      <ClinicalAppendicesModal
        open={Boolean(appendixId)}
        onClose={() => setAppendixId(null)}
        initialAppendixId={appendixId || undefined}
      />
    </div>
  );
};
