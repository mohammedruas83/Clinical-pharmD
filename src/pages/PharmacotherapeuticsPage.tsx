import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Bookmark,
  BookMarked,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Download,
  ExternalLink,
  FlaskConical,
  Home,
  Printer,
  Search,
  ShieldAlert,
  Stethoscope,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DISEASE_CATEGORIES } from '../data/pharmacotherapeutics';
import { getDetailedChapterData } from '../data/detailedNotes';
import { getChapterExtras, toPointByPoint } from '../data/chapterExtras';
import { getChapterSupplement } from '../data/chapterExtrasMeta';
import { buildDiseaseMcqSession, TARGET_MCQS_PER_CHAPTER } from '../data/chapterMcqBank';
import { getDiseaseVideoResources } from '../data/youtubeResources';
import { getDiseaseTopicVisual } from '../data/topicImages';
import { downloadDiseaseChapterPdf } from '../utils/chapterPdf';
import {
  MoaFlowchart,
  PathophysiologyFlowchart,
  TreatmentAlgorithmFlow,
} from '../components/ClinicalFlowcharts';
import { HighlightedClinicalText, HighlightLegend } from '../components/HighlightedClinicalText';
import { PathologyImageCard } from '../components/PathologyImageCard';
import { ChapterMcqPractice } from '../components/ChapterMcqPractice';
import { ChapterMcqSession } from '../components/ChapterMcqSession';
import { VideoLecturesSection } from '../components/VideoLecturesSection';
import { QuestionBankSection } from '../components/QuestionBankSection';
import { HandbookEssentialsCard } from '../components/HandbookEssentialsCard';
import { ClinicalAppendicesModal } from '../components/ClinicalAppendicesModal';
import { getDiseaseHandbookEssential } from '../data/handbookClinicalEssentials';
import { buildDiseaseQuestionBank } from '../data/questionBank';
import { DiseaseTopic } from '../types';

const sourceLabel = (s: DiseaseTopic['sourceType']) =>
  s === 'textbook'
    ? 'Original textbook-depth reference summary'
    : s === 'guideline'
    ? 'Updated clinical practice guideline summary'
    : 'Original textbook-depth notes + current guidelines';

export const PharmacotherapeuticsPage: React.FC = () => {
  const {
    diseases,
    selectedDiseaseId,
    setSelectedDiseaseId,
    setRoute,
    isBookmarked,
    toggleBookmark,
    progress,
    toggleComplete,
    savePersonalNote,
    recordRecentlyViewed,
    saveMcqAttempt,
  } = useApp();

  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [search, setSearch] = useState('');
  const [noteDraft, setNoteDraft] = useState('');
  const [activeMcqSession, setActiveMcqSession] = useState(false);
  const [downloadedId, setDownloadedId] = useState<string | null>(null);
  const [appendicesOpen, setAppendicesOpen] = useState(false);

  const handleDownloadDiseasePdf = (disease: DiseaseTopic) => {
    const det = getDetailedChapterData(disease);
    const ext = getChapterExtras(det.dosingTable, disease.title);
    const sup = getChapterSupplement(disease.id, disease.category);
    downloadDiseaseChapterPdf(disease, det, ext, sup);
    setDownloadedId(disease.id);
    window.setTimeout(() => setDownloadedId((cur) => (cur === disease.id ? null : cur)), 2000);
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return diseases.filter((d) => {
      const catOk = categoryFilter === 'All' || d.category === categoryFilter;
      if (!q) return catOk;
      const hay = [
        d.title,
        d.summary,
        d.category,
        d.definition,
        d.etiologyAndRiskFactors,
        d.clinicalManifestations,
        d.firstLineTreatment,
        d.pharmacologicalTreatment,
        d.drugDosesAndAdministration,
        ...d.keyExamPoints,
      ]
        .join(' ')
        .toLowerCase();
      return catOk && hay.includes(q);
    });
  }, [diseases, categoryFilter, search]);

  const activeDiseaseIndex = useMemo(
    () => (selectedDiseaseId ? diseases.findIndex((d) => d.id === selectedDiseaseId) : -1),
    [diseases, selectedDiseaseId]
  );
  const activeDisease = activeDiseaseIndex >= 0 ? diseases[activeDiseaseIndex] : null;
  const prevDisease = activeDiseaseIndex > 0 ? diseases[activeDiseaseIndex - 1] : null;
  const nextDisease =
    activeDiseaseIndex >= 0 && activeDiseaseIndex < diseases.length - 1
      ? diseases[activeDiseaseIndex + 1]
      : null;

  useEffect(() => {
    setActiveMcqSession(false);
    if (activeDisease) {
      setNoteDraft(progress[activeDisease.id]?.personalNote || '');
      recordRecentlyViewed({
        id: activeDisease.id,
        type: 'disease',
        title: activeDisease.title,
        subtitle: activeDisease.category,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeDisease?.id]);

  if (activeDisease) {
    const bookmarked = isBookmarked('disease', activeDisease.id);
    const completed = Boolean(progress[activeDisease.id]?.completed);
    const detailed = getDetailedChapterData(activeDisease);
    const extras = getChapterExtras(detailed.dosingTable, activeDisease.title);
    const supplement = getChapterSupplement(activeDisease.id, activeDisease.category);

    const chapterMcqs = buildDiseaseMcqSession(
      activeDisease,
      detailed,
      extras,
      supplement,
      diseases,
      TARGET_MCQS_PER_CHAPTER
    );

    if (activeMcqSession) {
      return (
        <ChapterMcqSession
          title={activeDisease.title}
          subtitle={`${activeDisease.category} · ${TARGET_MCQS_PER_CHAPTER}-MCQ Clinical Session`}
          questions={chapterMcqs}
          onExit={() => setActiveMcqSession(false)}
          onCompleteAttempt={(label, score, total) => void saveMcqAttempt(label, score, total)}
        />
      );
    }

    const videos = getDiseaseVideoResources(activeDisease.id, activeDisease.title);
    const topicVisual = getDiseaseTopicVisual(activeDisease.category);

    const sections: { num: string; id: string; title: string; body: string }[] = [
      { num: '01', id: 'sec-01', title: 'Definition', body: activeDisease.definition },
      { num: '02', id: 'sec-02', title: 'Etiology and Risk Factors', body: activeDisease.etiologyAndRiskFactors },
      { num: '03', id: 'sec-03', title: 'Pathophysiology (With Drug-Action Arrows)', body: activeDisease.pathophysiology },
      { num: '04', id: 'sec-04', title: 'Clinical Manifestations (Signs & Symptoms)', body: activeDisease.clinicalManifestations },
      { num: '05', id: 'sec-05', title: 'Diagnosis and Diagnostic Criteria', body: activeDisease.diagnosisAndCriteria },
      { num: '06', id: 'sec-06', title: 'Relevant Laboratory Investigations', body: activeDisease.laboratoryInvestigations },
      { num: '07', id: 'sec-07', title: 'Treatment Goals', body: activeDisease.treatmentGoals },
      { num: '08', id: 'sec-08', title: 'Non-Pharmacological Management', body: activeDisease.nonPharmacologicalManagement },
      { num: '09', id: 'sec-09', title: 'Pharmacological Treatment', body: activeDisease.pharmacologicalTreatment },
      { num: '10', id: 'sec-10', title: 'First-Line Treatment', body: activeDisease.firstLineTreatment },
      { num: '11', id: 'sec-11', title: 'Alternative Treatment', body: activeDisease.alternativeTreatment },
      { num: '12', id: 'sec-12', title: 'Drug Doses & Administration (Dedicated Section)', body: activeDisease.drugDosesAndAdministration },
      { num: '13', id: 'sec-13', title: 'Mechanism of Action (MOA Flowchart)', body: activeDisease.mechanismOfAction },
      { num: '14', id: 'sec-14', title: 'Contraindications and Precautions', body: activeDisease.contraindicationsAndPrecautions },
      { num: '15', id: 'sec-15', title: 'Adverse Drug Reactions (Dedicated Drug-by-Drug Section)', body: activeDisease.adverseDrugReactions },
      { num: '16', id: 'sec-16', title: 'Drug Interactions', body: activeDisease.drugInteractions },
      { num: '17', id: 'sec-17', title: 'Dose Adjustment in Renal and Hepatic Impairment', body: activeDisease.renalHepaticAdjustment },
      { num: '18', id: 'sec-18', title: 'Patient Counselling', body: activeDisease.patientCounselling },
      { num: '19', id: 'sec-19', title: 'Clinical Pharmacist Interventions', body: activeDisease.pharmacistInterventions },
      { num: '20', id: 'sec-20', title: 'Monitoring Parameters', body: activeDisease.monitoringParameters },
    ];

    const quickJump = [
      { label: '02 Etiology', href: '#sec-02' },
      { label: '03 Patho + Arrows', href: '#sec-03' },
      { label: '04 Signs & Symptoms', href: '#sec-04' },
      { label: '05 Diagnosis', href: '#sec-05' },
      { label: '12 Drug Doses', href: '#sec-12' },
      { label: '13 MOA Flowchart', href: '#sec-13' },
      { label: '15 Separate ADRs', href: '#sec-15' },
      { label: '21 Algorithm', href: '#sec-21' },
      { label: '22 Case', href: '#sec-22' },
      { label: '23 Exam Pearls', href: '#sec-23' },
      { label: 'Diff Dx & Pop.', href: '#sec-supp' },
      { label: 'Handbook Essentials', href: '#sec-handbook' },
      { label: 'Question Bank (2/5/10M)', href: '#sec-question-bank' },
      { label: 'Video Lectures', href: '#sec-videos' },
      { label: '60 Clinical MCQs', href: '#sec-mcqs' },
    ];

    const jumpTo = (href: string) => {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const renderPointList = (text: string) => {
      const points = toPointByPoint(text);
      if (points.length <= 1) {
        return (
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            <HighlightedClinicalText text={text} />
          </p>
        );
      }
      return (
        <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5 leading-relaxed">
          {points.map((pt, idx) => (
            <li key={idx}>
              <HighlightedClinicalText text={pt} />
            </li>
          ))}
        </ul>
      );
    };

    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="space-y-3 no-print pb-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setSelectedDiseaseId(null)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-navy-900 dark:text-white text-xs sm:text-sm font-semibold hover:border-teal-600 hover:text-teal-700 dark:hover:text-teal-300 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Chapters
              </button>
              <button
                onClick={() => {
                  setSelectedDiseaseId(null);
                  setRoute('home');
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 text-xs sm:text-sm font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              >
                <Home className="w-4 h-4" />
                Home
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {prevDisease && (
                <button
                  onClick={() => {
                    setSelectedDiseaseId(prevDisease.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  title={prevDisease.title}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-medium hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  Prev
                </button>
              )}
              {nextDisease && (
                <button
                  onClick={() => {
                    setSelectedDiseaseId(nextDisease.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  title={nextDisease.title}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-medium hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                >
                  Next
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                onClick={() => setRoute('pharmacology')}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-medium hover:border-teal-500 hover:text-teal-700 dark:hover:text-teal-300 transition-colors"
              >
                <FlaskConical className="w-3.5 h-3.5" />
                Pharmacology
              </button>
              <button
                onClick={() => setRoute('drugs')}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-medium hover:border-teal-500 hover:text-teal-700 dark:hover:text-teal-300 transition-colors"
              >
                Drug DB
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() =>
                void toggleBookmark({
                  itemType: 'disease',
                  itemId: activeDisease.id,
                  title: activeDisease.title,
                  subtitle: activeDisease.category,
                })
              }
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border text-xs font-semibold transition-colors ${
                bookmarked
                  ? 'border-teal-600 bg-teal-50 dark:bg-teal-950/40 text-teal-800 dark:text-teal-300'
                  : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" fill={bookmarked ? 'currentColor' : 'none'} />
              {bookmarked ? 'Bookmarked' : 'Bookmark'}
            </button>

            <button
              onClick={() => void toggleComplete(activeDisease.id, 'pharmacotherapeutics')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border text-xs font-semibold transition-colors ${
                completed
                  ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300'
                  : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              {completed ? 'Completed' : 'Mark Completed'}
            </button>

            <button
              onClick={() => setActiveMcqSession(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-teal-700 dark:bg-teal-600 text-white text-xs font-semibold hover:bg-teal-800 dark:hover:bg-teal-500 transition-colors"
            >
              <ClipboardCheck className="w-3.5 h-3.5" />
              Start {TARGET_MCQS_PER_CHAPTER}-MCQ Session
            </button>

            <button
              onClick={() => handleDownloadDiseasePdf(activeDisease)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-navy-900 dark:bg-slate-800 text-white text-xs font-semibold hover:bg-navy-800 dark:hover:bg-slate-700 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              {downloadedId === activeDisease.id ? 'PDF Downloaded!' : 'Download Chapter PDF'}
            </button>

            <button
              onClick={() => window.print()}
              title="Print page"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              Print
            </button>
          </div>
        </div>

        {/* 3D Chapter Hero Cover Banner */}
        <header className="rounded-2xl overflow-hidden bg-gradient-to-br from-[#06111e] via-[#091e2e] to-[#0a2b34] text-white border border-slate-800 shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-12 items-center">
            <div className="md:col-span-7 p-6 sm:p-8 space-y-3">
              <p className="text-xs font-medium text-teal-300">
                {activeDisease.category} · Point-by-Point 23-Section Reference · {activeDisease.readTime} read · {sourceLabel(activeDisease.sourceType)}
              </p>
              <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                {activeDisease.title}
              </h1>
              <p className="text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
                {activeDisease.summary}
              </p>
              <div className="pt-1">
                <HighlightLegend inverted />
              </div>
              {activeDisease.pdfUrl && (
                <a
                  href={activeDisease.pdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-teal-300 hover:underline no-print"
                >
                  Attached PDF Reference
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
            <div className="md:col-span-5 h-full">
              <div className="aspect-[16/10] md:aspect-auto md:h-full bg-[#06111e] overflow-hidden">
                <img
                  src={topicVisual.src}
                  alt={topicVisual.alt}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </header>

        {/* High-Yield Chapter Snapshot Strip */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
            <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
              Primary Etiology
            </p>
            <p className="text-xs text-slate-700 dark:text-slate-300 line-clamp-3 leading-relaxed">
              {detailed.etiologyBullets[0]}
            </p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
            <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
              Hallmark Features
            </p>
            <p className="text-xs text-slate-700 dark:text-slate-300 line-clamp-3 leading-relaxed">
              {detailed.signsSymptoms.classic[0]}
            </p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1">
            <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
              First-Line Focus
            </p>
            <p className="text-xs text-slate-700 dark:text-slate-300 line-clamp-3 leading-relaxed">
              <HighlightedClinicalText text={activeDisease.firstLineTreatment} />
            </p>
          </div>
          <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 space-y-1">
            <p className="text-xs font-semibold text-amber-800 dark:text-amber-300 flex items-center gap-1">
              <AlertTriangle className="w-3.5 h-3.5" />
              Key Safety Alert
            </p>
            <p className="text-xs text-amber-950 dark:text-amber-200 line-clamp-3 leading-relaxed">
              {detailed.pharmacistSafetyAlerts[0]}
            </p>
          </div>
        </section>

        {/* Quick-Jump Chapter Navigation */}
        <nav
          aria-label="Chapter sections"
          className="no-print flex flex-wrap items-center gap-1.5 pb-4 border-b border-slate-200 dark:border-slate-800"
        >
          {quickJump.map((item) => (
            <button
              key={item.href}
              onClick={() => jumpTo(item.href)}
              className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-teal-50 dark:hover:bg-teal-950/50 hover:text-teal-800 dark:hover:text-teal-300 transition-colors"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {activeDisease.diagramUrl && (
          <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
            <img
              src={activeDisease.diagramUrl}
              alt={`Diagram for ${activeDisease.title}`}
              referrerPolicy="no-referrer"
              className="w-full max-h-96 object-contain mx-auto rounded-lg"
            />
          </div>
        )}

        {/* Detailed Point-by-Point Textbook Sections 01–20 */}
        <div className="space-y-6">
          {sections.map((s) => {
            // Section 02: Etiology point-by-point
            if (s.num === '02') {
              return (
                <section
                  key={s.num}
                  id={s.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4 scroll-mt-20"
                >
                  <h2 className="text-lg font-bold text-navy-900 dark:text-white">
                    {s.num}. {s.title}
                  </h2>
                  {renderPointList(s.body)}
                  <div className="bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-2">
                    <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
                      Complete Etiologic Breakdown &amp; Risk Factors
                    </p>
                    <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5 leading-relaxed">
                      {detailed.etiologyBullets.map((item, i) => (
                        <li key={i}>
                          <HighlightedClinicalText text={item} />
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>
              );
            }

            // Section 03: Pathophysiology Flowchart showing WHICH DRUG ACTS WHERE with directional arrows
            if (s.num === '03') {
              return (
                <section
                  key={s.num}
                  id={s.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-5 scroll-mt-20"
                >
                  <div className="space-y-2">
                    <h2 className="text-lg font-bold text-navy-900 dark:text-white">
                      {s.num}. {s.title}
                    </h2>
                    {renderPointList(s.body)}
                  </div>

                  <PathologyImageCard
                    visual={topicVisual}
                    topicTitle={activeDisease.title}
                  />

                  <PathophysiologyFlowchart
                    title={detailed.pathoFlowTitle}
                    stages={detailed.pathoStages}
                  />

                  <div className="bg-teal-50/60 dark:bg-teal-950/30 border border-teal-200 dark:border-teal-900/60 rounded-xl p-4 space-y-2">
                    <p className="text-xs font-semibold text-teal-800 dark:text-teal-300">
                      Point-by-Point Mechanistic Explanation
                    </p>
                    {renderPointList(detailed.detailedPathoNarrative)}
                  </div>
                </section>
              );
            }

            // Section 04: Clinical Manifestations split into Classic vs Severe/Red Flags
            if (s.num === '04') {
              return (
                <section
                  key={s.num}
                  id={s.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4 scroll-mt-20"
                >
                  <h2 className="text-lg font-bold text-navy-900 dark:text-white">
                    {s.num}. {s.title}
                  </h2>
                  {renderPointList(s.body)}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2">
                      <p className="text-xs font-semibold text-teal-700 dark:text-teal-400 flex items-center gap-1.5">
                        <Stethoscope className="w-3.5 h-3.5" />
                        Classic Signs &amp; Symptoms
                      </p>
                      <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5 leading-relaxed">
                        {detailed.signsSymptoms.classic.map((item, i) => (
                          <li key={i}>
                            <HighlightedClinicalText text={item} />
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 space-y-2">
                      <p className="text-xs font-semibold text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        Severe Features &amp; Red Flags
                      </p>
                      <ul className="space-y-1.5 text-sm text-amber-950 dark:text-amber-100 list-disc pl-5 leading-relaxed">
                        {detailed.signsSymptoms.severeOrRedFlags.map((item, i) => (
                          <li key={i}>
                            <HighlightedClinicalText text={item} />
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </section>
              );
            }

            // Section 05: Diagnosis with structured thresholds box
            if (s.num === '05') {
              return (
                <section
                  key={s.num}
                  id={s.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4 scroll-mt-20"
                >
                  <h2 className="text-lg font-bold text-navy-900 dark:text-white">
                    {s.num}. {s.title}
                  </h2>
                  {renderPointList(s.body)}
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2">
                    <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
                      Diagnostic Thresholds &amp; Classification Cutoffs
                    </p>
                    <ul className="space-y-1.5 text-sm text-slate-800 dark:text-slate-200 list-disc pl-5 leading-relaxed">
                      {detailed.diagnosticThresholds.map((t, i) => (
                        <li key={i}>
                          <HighlightedClinicalText text={t} />
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>
              );
            }

            // Section 12: Dedicated Separate Drug Doses & Administration Section
            if (s.num === '12') {
              return (
                <section
                  key={s.num}
                  id={s.id}
                  className="bg-white dark:bg-slate-900 border-2 border-teal-200 dark:border-teal-800/70 rounded-2xl p-6 space-y-4 scroll-mt-20"
                >
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
                      Dedicated Reference Table · Complete Regimen &amp; Dosing Guide
                    </p>
                    <h2 className="text-xl font-bold text-navy-900 dark:text-white">
                      {s.num}. {s.title}
                    </h2>
                  </div>

                  {renderPointList(s.body)}

                  {detailed.dosingTable.length > 0 && (
                    <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                      <table className="w-full text-left border-collapse min-w-[700px]">
                        <thead>
                          <tr className="bg-navy-900 dark:bg-slate-950 text-white text-xs font-semibold">
                            <th className="py-3 px-4">Drug</th>
                            <th className="py-3 px-3">Class</th>
                            <th className="py-3 px-3">Initial Dose</th>
                            <th className="py-3 px-3">Target / Max Dose</th>
                            <th className="py-3 px-3">Route &amp; Freq</th>
                            <th className="py-3 px-4">Administration Pearl</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs sm:text-sm">
                          {detailed.dosingTable.map((row, idx) => (
                            <tr
                              key={idx}
                              className="bg-white dark:bg-slate-900 hover:bg-slate-50/60 dark:hover:bg-slate-800/40"
                            >
                              <td className="py-3 px-4 font-semibold text-navy-900 dark:text-white">
                                {row.drug}
                              </td>
                              <td className="py-3 px-3 text-teal-700 dark:text-teal-400">
                                {row.drugClass}
                              </td>
                              <td className="py-3 px-3 font-mono tabular-nums text-slate-800 dark:text-slate-200">
                                {row.initialDose}
                              </td>
                              <td className="py-3 px-3 font-mono tabular-nums text-slate-800 dark:text-slate-200">
                                {row.targetMaxDose}
                              </td>
                              <td className="py-3 px-3 text-slate-700 dark:text-slate-300">
                                {row.routeFreq}
                              </td>
                              <td className="py-3 px-4 text-slate-700 dark:text-slate-300">
                                <HighlightedClinicalText text={row.keyNote} />
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>
              );
            }

            // Section 13: Dedicated Visual MOA Flowchart
            if (s.num === '13') {
              return (
                <section
                  key={s.num}
                  id={s.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-5 scroll-mt-20"
                >
                  <div className="space-y-2">
                    <h2 className="text-lg font-bold text-navy-900 dark:text-white">
                      {s.num}. {s.title}
                    </h2>
                    {renderPointList(s.body)}
                  </div>

                  {extras.moaFlow.length > 0 && (
                    <MoaFlowchart title={extras.moaFlowTitle} items={extras.moaFlow} />
                  )}
                </section>
              );
            }

            // Section 14: Contraindications & Pharmacist Safety Alerts
            if (s.num === '14') {
              return (
                <section
                  key={s.num}
                  id={s.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4 scroll-mt-20"
                >
                  <h2 className="text-lg font-bold text-navy-900 dark:text-white">
                    {s.num}. {s.title}
                  </h2>
                  {renderPointList(s.body)}
                  <div className="p-4 rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 space-y-2">
                    <p className="text-xs font-semibold text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                      <ShieldAlert className="w-4 h-4" />
                      Critical Clinical Pharmacist Safety Alerts
                    </p>
                    <ul className="space-y-1.5 text-sm text-amber-950 dark:text-amber-100 list-disc pl-5 leading-relaxed">
                      {detailed.pharmacistSafetyAlerts.map((alert, i) => (
                        <li key={i}>
                          <HighlightedClinicalText text={alert} />
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>
              );
            }

            // Section 15: Dedicated Separate Drug-by-Drug ADR Table
            if (s.num === '15') {
              return (
                <section
                  key={s.num}
                  id={s.id}
                  className="bg-white dark:bg-slate-900 border-2 border-rose-200 dark:border-rose-900/70 rounded-2xl p-6 space-y-4 scroll-mt-20"
                >
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-rose-700 dark:text-rose-400 flex items-center gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      Dedicated Separate ADR Reference · Common, Serious &amp; Management
                    </p>
                    <h2 className="text-xl font-bold text-navy-900 dark:text-white">
                      {s.num}. {s.title}
                    </h2>
                  </div>

                  {renderPointList(s.body)}

                  {extras.adrTable.length > 0 && (
                    <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                      <table className="w-full text-left border-collapse min-w-[780px]">
                        <thead>
                          <tr className="bg-rose-950 dark:bg-rose-950/90 text-white text-xs font-semibold">
                            <th className="py-3 px-4">Drug / Class</th>
                            <th className="py-3 px-3">Common ADRs</th>
                            <th className="py-3 px-3">Serious / Boxed Warnings</th>
                            <th className="py-3 px-3">Mechanism of ADR</th>
                            <th className="py-3 px-4">Prevention &amp; Management</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs sm:text-sm">
                          {extras.adrTable.map((row, idx) => (
                            <tr
                              key={idx}
                              className="bg-white dark:bg-slate-900 hover:bg-rose-50/30 dark:hover:bg-rose-950/20"
                            >
                              <td className="py-3 px-4 align-top">
                                <span className="font-semibold text-navy-900 dark:text-white block">
                                  {row.drug}
                                </span>
                                <span className="text-xs text-teal-700 dark:text-teal-400">
                                  {row.drugClass}
                                </span>
                              </td>
                              <td className="py-3 px-3 align-top text-slate-700 dark:text-slate-300 leading-relaxed">
                                <HighlightedClinicalText text={row.commonAdrs} />
                              </td>
                              <td className="py-3 px-3 align-top text-rose-950 dark:text-rose-200 leading-relaxed font-medium">
                                <HighlightedClinicalText text={row.seriousOrBoxed} />
                              </td>
                              <td className="py-3 px-3 align-top text-slate-700 dark:text-slate-300 leading-relaxed">
                                <HighlightedClinicalText text={row.adrMechanism} />
                              </td>
                              <td className="py-3 px-4 align-top text-slate-800 dark:text-slate-200 leading-relaxed">
                                <HighlightedClinicalText text={row.management} />
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>
              );
            }

            // All other sections rendered cleanly point-by-point
            return (
              <section
                key={s.num}
                id={s.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-2.5 scroll-mt-20"
              >
                <h2 className="text-base font-bold text-navy-900 dark:text-white">
                  {s.num}. {s.title}
                </h2>
                {renderPointList(s.body)}
              </section>
            );
          })}
        </div>

        {/* 21. Treatment Algorithm Flowchart */}
        <section id="sec-21" className="scroll-mt-20 space-y-3">
          <h2 className="text-xl font-bold text-navy-900 dark:text-white">
            21. Treatment Algorithm
          </h2>
          <TreatmentAlgorithmFlow
            title={`Stepwise Clinical Management Pathway — ${activeDisease.title}`}
            steps={activeDisease.treatmentAlgorithm}
          />
        </section>

        {/* 22. Clinical Case Summary */}
        <section
          id="sec-22"
          className="scroll-mt-20 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-2.5"
        >
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Fictional educational vignette
          </p>
          <h2 className="text-lg font-bold text-navy-900 dark:text-white">
            22. Clinical Case Application
          </h2>
          {renderPointList(activeDisease.clinicalCaseSummary)}
        </section>

        {/* 23. Key Examination Points */}
        <section
          id="sec-23"
          className="scroll-mt-20 bg-navy-900 dark:bg-slate-900 dark:border dark:border-teal-800/60 text-white rounded-2xl p-6 space-y-3"
        >
          <h2 className="text-lg font-bold">23. Key Examination Points</h2>
          <ul className="space-y-2 text-sm text-slate-100 leading-relaxed list-disc pl-5">
            {activeDisease.keyExamPoints.map((pt, i) => (
              <li key={i}>{pt}</li>
            ))}
          </ul>
        </section>

        {/* Differential Diagnosis, Special Populations, Guideline Updates & Mnemonics */}
        <section
          id="sec-supp"
          className="scroll-mt-20 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-5"
        >
          <div className="space-y-1 pb-3 border-b border-slate-200 dark:border-slate-800">
            <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
              Additional Clinical Depth · Differential, Special Populations &amp; Memory Aids
            </p>
            <h2 className="text-lg font-bold text-navy-900 dark:text-white">
              24. Differential Diagnosis, Special Populations &amp; High-Yield Mnemonics
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2">
              <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
                Key Differential Diagnoses (Rule Out First)
              </p>
              <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5 leading-relaxed">
                {supplement.differentialDiagnosis.map((item, i) => (
                  <li key={i}>
                    <HighlightedClinicalText text={item} />
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-teal-50/60 dark:bg-teal-950/30 border border-teal-200 dark:border-teal-900/60 space-y-2">
              <p className="text-xs font-semibold text-teal-800 dark:text-teal-300">
                Recent Guideline Updates &amp; Exam Mnemonics
              </p>
              <ul className="space-y-1.5 text-sm text-slate-800 dark:text-slate-200 list-disc pl-5 leading-relaxed">
                {supplement.guidelineUpdates.map((item, i) => (
                  <li key={`g-${i}`}>
                    <HighlightedClinicalText text={item} />
                  </li>
                ))}
                {supplement.mnemonics.map((item, i) => (
                  <li key={`m-${i}`} className="font-medium">
                    <HighlightedClinicalText text={item} />
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-1.5">
              <p className="text-xs font-semibold text-navy-900 dark:text-white">
                Pregnancy &amp; Lactation
              </p>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                <HighlightedClinicalText text={supplement.specialPopulations.pregnancy} />
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-1.5">
              <p className="text-xs font-semibold text-navy-900 dark:text-white">
                Elderly / Geriatrics
              </p>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                <HighlightedClinicalText text={supplement.specialPopulations.elderly} />
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-1.5">
              <p className="text-xs font-semibold text-navy-900 dark:text-white">
                Pediatrics
              </p>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                <HighlightedClinicalText text={supplement.specialPopulations.pediatrics} />
              </p>
            </div>
          </div>
        </section>

        {/* Clinical Handbook Point-to-Point Essentials & Quick Comparison */}
        {(() => {
          const handbookEssential = getDiseaseHandbookEssential(activeDisease.id);
          if (!handbookEssential) return null;
          return (
            <HandbookEssentialsCard
              sectionId="sec-handbook"
              sectionLabel="Clinical Handbook Essentials"
              chapterTitle={activeDisease.title}
              essential={handbookEssential}
              onOpenAppendices={() => setAppendicesOpen(true)}
            />
          );
        })()}

        {/* University Exam Question Bank (2 Marks, 5 Marks & 10 Marks) */}
        <QuestionBankSection
          chapterTitle={activeDisease.title}
          questions={buildDiseaseQuestionBank(activeDisease, detailed, extras, supplement)}
        />

        {/* Personal Study Notes */}
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-3 no-print">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-base font-semibold text-navy-900 dark:text-white">
              Personal Study Notes
            </h3>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Synced with your account when signed in
            </span>
          </div>
          <textarea
            value={noteDraft}
            onChange={(e) => setNoteDraft(e.target.value)}
            rows={4}
            maxLength={5000}
            placeholder="Write your mnemonics, dose adjustments, or exam reminders for this disease..."
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-3 text-sm text-navy-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
          <button
            onClick={() => void savePersonalNote(activeDisease.id, 'pharmacotherapeutics', noteDraft)}
            className="px-4 py-2 rounded-lg bg-teal-700 dark:bg-teal-600 text-white text-xs font-semibold hover:bg-teal-800 dark:hover:bg-teal-500 transition-colors"
          >
            Save Study Note
          </button>
        </section>

        {/* YouTube Video Lectures (Verified Direct Ninja Nerd / Dr. Najeeb) */}
        <VideoLecturesSection
          topicTitle={activeDisease.title}
          ninjaNerd={videos.ninjaNerd}
          additionalLectures={videos.additionalLectures}
        />

        {/* Dedicated 60-MCQ Chapter Session Launch Card (Below YouTube Video Links) */}
        <section className="no-print bg-navy-900 dark:bg-slate-900 dark:border dark:border-teal-800/60 text-white rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1 max-w-2xl">
            <p className="text-xs font-semibold text-teal-300">
              Dedicated Clinical Exam Simulator · Topic-Wise Breakdown
            </p>
            <h3 className="text-lg font-bold">
              {activeDisease.title} — {TARGET_MCQS_PER_CHAPTER}-MCQ Clinical Session
            </h3>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              Practice all {TARGET_MCQS_PER_CHAPTER} topic-wise clinical MCQs in Study Mode or timed Exam Mode with a 1–60 navigator grid, topic filters, wrong-option rationales, and accuracy breakdown.
            </p>
          </div>
          <button
            onClick={() => setActiveMcqSession(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-teal-600 text-white text-sm font-semibold hover:bg-teal-500 transition-colors shrink-0"
          >
            <ClipboardCheck className="w-4 h-4" />
            Launch {TARGET_MCQS_PER_CHAPTER}-MCQ Session →
          </button>
        </section>

        {/* Interactive Topic-Wise 60 Clinical MCQs Inside Chapter (Below YouTube Video Links) */}
        <ChapterMcqPractice
          key={activeDisease.id}
          chapterTitle={activeDisease.title}
          questions={chapterMcqs}
          onLaunchSession={() => setActiveMcqSession(true)}
        />

        {/* Final Navigation, PDF Download & Mark Completed Bar */}
        <div className="no-print space-y-4 p-5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-slate-700 dark:text-slate-300">
              Finished reviewing this chapter? Jump back, go home, or continue to the next topic.
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                onClick={() => handleDownloadDiseasePdf(activeDisease)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-navy-900 dark:text-slate-100 text-sm font-semibold hover:bg-white dark:hover:bg-slate-800 transition-colors"
              >
                <Download className="w-4 h-4" />
                {downloadedId === activeDisease.id ? 'PDF Downloaded!' : 'Download PDF Notes'}
              </button>
              <button
                onClick={() => void toggleComplete(activeDisease.id, 'pharmacotherapeutics')}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                  completed
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                    : 'bg-navy-900 dark:bg-teal-600 text-white hover:bg-navy-800 dark:hover:bg-teal-500'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                {completed ? 'Chapter Completed' : 'Mark Chapter Completed'}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-200 dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setSelectedDiseaseId(null)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-navy-900 dark:text-white text-xs font-semibold hover:border-teal-600 transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Back to Chapters
              </button>
              <button
                onClick={() => {
                  setSelectedDiseaseId(null);
                  setRoute('home');
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-200/80 dark:bg-slate-800 text-navy-900 dark:text-white text-xs font-semibold hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors"
              >
                <Home className="w-3.5 h-3.5" />
                Home
              </button>
              <button
                onClick={() => setRoute('pharmacology')}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-medium hover:border-teal-500"
              >
                Pharmacology
              </button>
              <button
                onClick={() => setRoute('drugs')}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-medium hover:border-teal-500"
              >
                Drug Database
              </button>
            </div>
            <div className="flex items-center gap-2">
              {prevDisease && (
                <button
                  onClick={() => {
                    setSelectedDiseaseId(prevDisease.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-slate-200/70 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-semibold hover:bg-slate-300 dark:hover:bg-slate-700"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  Prev Chapter
                </button>
              )}
              {nextDisease && (
                <button
                  onClick={() => {
                    setSelectedDiseaseId(nextDisease.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-teal-700 text-white text-xs font-semibold hover:bg-teal-800"
                >
                  Next Chapter
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        <ClinicalAppendicesModal
          open={appendicesOpen}
          onClose={() => setAppendicesOpen(false)}
        />
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <header className="space-y-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setRoute('home')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-navy-900 dark:text-slate-100 text-xs font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              <Home className="w-3.5 h-3.5" />
              Home
            </button>
            <button
              onClick={() => setRoute('pharmacology')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-medium hover:border-teal-500"
            >
              <FlaskConical className="w-3.5 h-3.5" />
              Pharmacology Units
            </button>
            <button
              type="button"
              onClick={() => setAppendicesOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-700 dark:bg-teal-600 text-white text-xs font-semibold hover:bg-teal-800 dark:hover:bg-teal-500 transition-colors"
            >
              <BookMarked className="w-3.5 h-3.5" />
              Clinical Appendices
            </button>
          </div>
          <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
            Showing {filtered.length} of {diseases.length} chapters
          </span>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
            Subject 01 · Point-by-Point 23-Section Notes, MOA &amp; Drug-Target Flowcharts
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-white tracking-tight">
            Pharmacotherapeutics
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-3xl">
            Comprehensive point-by-point disease chapters across 8 organ systems featuring
            pathophysiology flowcharts with drug-action arrows, dedicated MOA flowcharts, separate
            drug dosing and drug-by-drug ADR tables, treatment algorithms, and end-of-chapter YouTube
            &amp; Ninja Nerd lectures.
          </p>
        </div>
      </header>

      {/* Search & Category Filter */}
      <div className="space-y-4">
        <div className="relative max-w-2xl">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search any disease, symptom, etiology, first-line drug, dose, or exam pearl..."
            aria-label="Search pharmacotherapeutics chapters"
            className="w-full pl-10 pr-10 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-sm text-navy-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch('')}
              aria-label="Clear pharmacotherapeutics search"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md text-slate-400 hover:text-navy-900 dark:hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {['All', ...DISEASE_CATEGORIES].map((cat) => {
            const active = categoryFilter === cat;
            return (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-navy-900 dark:bg-teal-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Disease Cards Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            No disease topics matched your filter.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((disease) => {
            const done = Boolean(progress[disease.id]?.completed);
            const saved = isBookmarked('disease', disease.id);
            return (
              <div
                key={disease.id}
                onClick={() => setSelectedDiseaseId(disease.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedDiseaseId(disease.id);
                  }
                }}
                className="group text-left rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-teal-500/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl flex flex-col justify-between overflow-hidden cursor-pointer"
              >
                <div>
                  <div className="aspect-[16/9] bg-[#06111e] overflow-hidden border-b border-slate-800/40">
                    <img
                      src={getDiseaseTopicVisual(disease.category).src}
                      alt={getDiseaseTopicVisual(disease.category).alt}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5 pb-3 space-y-2">
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="truncate">{disease.category}</span>
                      <span className="shrink-0 font-mono tabular-nums">
                        {done ? 'Done · ' : ''}
                        {disease.readTime}
                      </span>
                    </div>
                    <h2 className="text-lg font-bold text-navy-900 dark:text-white flex items-center justify-between gap-2">
                      <span>{disease.title}</span>
                      {saved && <Bookmark className="w-4 h-4 text-teal-600 shrink-0" fill="currentColor" />}
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                      {disease.summary}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-2 px-5 py-3 border-t border-slate-100 dark:border-slate-800">
                  <span className="text-xs font-medium text-teal-700 dark:text-teal-400">
                    Read notes + 60 MCQs →
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDownloadDiseasePdf(disease);
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-700 text-xs font-semibold text-navy-900 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shrink-0"
                  >
                    <Download className="w-3 h-3" />
                    {downloadedId === disease.id ? 'Saved!' : 'PDF'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <ClinicalAppendicesModal
        open={appendicesOpen}
        onClose={() => setAppendicesOpen(false)}
      />
    </div>
  );
};
