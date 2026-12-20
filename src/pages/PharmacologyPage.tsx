import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookMarked,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Download,
  FlaskConical,
  Home,
  Search,
  ShieldAlert,
  Stethoscope,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PHARMA_MODULE_TOPICS } from '../data/pharmacology';
import { PHARMA_DETAILED } from '../data/pharmaDetailed';
import {
  getPharmaCurriculumStats,
  getPharmaUnitVisual,
  PHARMA_UNITS,
  PharmaUnit,
  PharmaUnitChapter,
} from '../data/pharmaUnits';
import { buildPharmaMcqSession, TARGET_MCQS_PER_CHAPTER } from '../data/chapterMcqBank';
import { getPharmaVideoResources } from '../data/youtubeResources';
import { downloadPharmaUnitPdf } from '../utils/chapterPdf';
import {
  MoaFlowchart,
  MoaFlowStep,
  PathophysiologyFlowchart,
} from '../components/ClinicalFlowcharts';
import { HighlightedClinicalText } from '../components/HighlightedClinicalText';
import { PathologyImageCard } from '../components/PathologyImageCard';
import { ChapterMcqPractice } from '../components/ChapterMcqPractice';
import { ChapterMcqSession } from '../components/ChapterMcqSession';
import { VideoLecturesSection } from '../components/VideoLecturesSection';
import { QuestionBankSection } from '../components/QuestionBankSection';
import { HandbookEssentialsCard } from '../components/HandbookEssentialsCard';
import { KdtUnitDeepDiveCard } from '../components/KdtUnitDeepDiveCard';
import { ClinicalAppendicesModal } from '../components/ClinicalAppendicesModal';
import { getPharmaUnitHandbookEssential } from '../data/handbookClinicalEssentials';
import { getKdtUnitEssential } from '../data/kdtPharmaEssentials';
import { buildPharmaUnitQuestionBank } from '../data/questionBank';
import { DrugMonograph } from '../types';

interface ChapterSearchHit {
  unit: PharmaUnit;
  chapter: PharmaUnitChapter;
  matchedIn: string;
}

function unitMatchesQuery(unit: PharmaUnit, q: string): boolean {
  if (!q) return true;
  const hay = [
    unit.unitNumber,
    unit.title,
    unit.shortTitle,
    unit.subtitle,
    unit.overview,
    ...unit.unitExamPearls,
    ...unit.chapters.flatMap((c) => [
      c.chapterNumber,
      c.title,
      c.summary,
      ...c.classifications.flatMap((r) => [r.group, r.drugs, r.keyDistinction]),
      ...c.lineByLineNotes.flatMap((s) => [s.heading, ...s.points]),
      ...(c.keyFormulasOrRules || []),
    ]),
  ]
    .join(' ')
    .toLowerCase();
  return hay.includes(q);
}

function chapterMatchesQuery(ch: PharmaUnitChapter, q: string): string | null {
  if (!q) return null;
  if (`${ch.chapterNumber} ${ch.title} ${ch.summary}`.toLowerCase().includes(q)) {
    return 'Title & Overview';
  }
  for (const r of ch.classifications) {
    if (`${r.group} ${r.drugs} ${r.keyDistinction}`.toLowerCase().includes(q)) {
      return `Class: ${r.group}`;
    }
  }
  for (const s of ch.lineByLineNotes) {
    if (s.heading.toLowerCase().includes(q) || s.points.some((p) => p.toLowerCase().includes(q))) {
      return s.heading;
    }
  }
  if ((ch.keyFormulasOrRules || []).some((f) => f.toLowerCase().includes(q))) {
    return 'Equations & Rules';
  }
  return null;
}

export const PharmacologyPage: React.FC = () => {
  const { drugs, openDrug, progress, toggleComplete, saveMcqAttempt, setRoute } = useApp();
  const [selectedUnitId, setSelectedUnitId] = useState<string | null>(null);
  const [focusedChapterId, setFocusedChapterId] = useState<string | null>(null);
  const [indexSearch, setIndexSearch] = useState('');
  const [unitSearch, setUnitSearch] = useState('');
  const [activeMcqSession, setActiveMcqSession] = useState(false);
  const [downloadedId, setDownloadedId] = useState<string | null>(null);
  const [appendicesOpen, setAppendicesOpen] = useState(false);
  const [initialAppendixId, setInitialAppendixId] = useState<string | undefined>(undefined);

  const openAppendicesAt = (id?: string) => {
    setInitialAppendixId(id);
    setAppendicesOpen(true);
  };

  const stats = useMemo(() => getPharmaCurriculumStats(), []);

  useEffect(() => {
    setActiveMcqSession(false);
  }, [selectedUnitId]);

  const selectedUnitIndex = useMemo(
    () => (selectedUnitId ? PHARMA_UNITS.findIndex((u) => u.id === selectedUnitId) : -1),
    [selectedUnitId]
  );
  const activeUnit: PharmaUnit | null =
    selectedUnitIndex >= 0 ? PHARMA_UNITS[selectedUnitIndex] : null;
  const prevUnit: PharmaUnit | null =
    selectedUnitIndex > 0 ? PHARMA_UNITS[selectedUnitIndex - 1] : null;
  const nextUnit: PharmaUnit | null =
    selectedUnitIndex >= 0 && selectedUnitIndex < PHARMA_UNITS.length - 1
      ? PHARMA_UNITS[selectedUnitIndex + 1]
      : null;

  const trimmedQuery = indexSearch.trim().toLowerCase();

  const filteredUnits = useMemo(() => {
    if (!trimmedQuery) return PHARMA_UNITS;
    return PHARMA_UNITS.filter((u) => unitMatchesQuery(u, trimmedQuery));
  }, [trimmedQuery]);

  const chapterSearchHits = useMemo<ChapterSearchHit[]>(() => {
    if (!trimmedQuery || trimmedQuery.length < 2) return [];
    const hits: ChapterSearchHit[] = [];
    for (const unit of PHARMA_UNITS) {
      for (const ch of unit.chapters) {
        const matchedIn = chapterMatchesQuery(ch, trimmedQuery);
        if (matchedIn) {
          hits.push({ unit, chapter: ch, matchedIn });
        }
      }
    }
    return hits.slice(0, 12);
  }, [trimmedQuery]);

  const matchingDrugs = useMemo(() => {
    if (!trimmedQuery || trimmedQuery.length < 2) return [];
    return drugs
      .filter((d) =>
        `${d.genericName} ${d.drugClass} ${d.prototype || ''} ${d.indications}`
          .toLowerCase()
          .includes(trimmedQuery)
      )
      .slice(0, 6);
  }, [drugs, trimmedQuery]);

  const handleOpenUnit = (unitId: string, chapterId: string | null = null) => {
    setSelectedUnitId(unitId);
    setFocusedChapterId(chapterId);
    setUnitSearch('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToUnits = () => {
    setSelectedUnitId(null);
    setFocusedChapterId(null);
    setUnitSearch('');
    setActiveMcqSession(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const buildUnitExtras = (unit: PharmaUnit) => {
    const moduleTopic =
      PHARMA_MODULE_TOPICS.find((t) => t.id === unit.linkedModuleId) || PHARMA_MODULE_TOPICS[0];
    const detailed = PHARMA_DETAILED[moduleTopic.id];
    const categoryDrugs = drugs.filter((d) => d.category === unit.linkedCategory);
    const moaSourceDrugs =
      categoryDrugs.length > 0
        ? categoryDrugs
        : moduleTopic.relatedDrugIds
            .map((rid) => drugs.find((d) => d.id === rid))
            .filter((d): d is DrugMonograph => Boolean(d));
    const moaItems: MoaFlowStep[] = moaSourceDrugs.slice(0, 6).map((drug) => ({
      drugClass: `${drug.genericName} (${drug.drugClass})`,
      target: drug.prototype ? `Prototype: ${drug.prototype}` : drug.drugClass,
      pathway: drug.mechanismOfAction,
      effect: drug.pharmacologicalEffects,
    }));
    return { moduleTopic, detailed, categoryDrugs, moaSourceDrugs, moaItems };
  };

  const handleDownloadUnitPdf = (unit: PharmaUnit, e?: React.MouseEvent) => {
    e?.stopPropagation();
    const { detailed, moaItems, moaSourceDrugs } = buildUnitExtras(unit);
    downloadPharmaUnitPdf(unit, detailed, moaItems, moaSourceDrugs);
    setDownloadedId(unit.id);
    window.setTimeout(() => setDownloadedId((cur) => (cur === unit.id ? null : cur)), 2000);
  };

  // =========================================================================
  // VIEW A — UNIT-WISE OVERVIEW & GLOBAL SEARCH
  // =========================================================================
  if (!activeUnit) {
    const completedUnits = PHARMA_UNITS.filter((u) => Boolean(progress[u.id]?.completed)).length;

    return (
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <header className="space-y-4 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setRoute('home')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-navy-900 dark:text-slate-100 text-xs font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              <Home className="w-3.5 h-3.5" />
              Home
            </button>
            <button
              onClick={() => setRoute('pharmacotherapeutics')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-medium hover:border-teal-500"
            >
              <Stethoscope className="w-3.5 h-3.5" />
              Pharmacotherapeutics
            </button>
            <button
              onClick={() => setRoute('drugs')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-medium hover:border-teal-500"
            >
              Drug Database
            </button>
            <button
              type="button"
              onClick={() => openAppendicesAt(undefined)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-700 dark:bg-teal-600 text-white text-xs font-semibold hover:bg-teal-800 dark:hover:bg-teal-500 transition-colors"
            >
              <BookMarked className="w-3.5 h-3.5" />
              Clinical Appendices
            </button>
          </div>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2 max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                Subject 02 · Complete Unit-Wise Medical Pharmacology
              </p>
              <h1 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-white tracking-tight">
                Pharmacology — All {stats.totalUnits} Units
              </h1>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                Structured unit-by-unit and chapter-by-chapter across the full medical pharmacology
                syllabus: drug classifications, prototypes, mechanisms, ADME/PK, doses, ADRs,
                interactions, antidotes, equations, and clinical exam pearls.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 shrink-0">
              <div className="px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <p className="text-lg font-bold text-navy-900 dark:text-white tabular-nums">
                  {stats.totalUnits}
                </p>
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Units</p>
              </div>
              <div className="px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <p className="text-lg font-bold text-teal-700 dark:text-teal-400 tabular-nums">
                  {stats.totalChapters}
                </p>
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Chapters
                </p>
              </div>
              <div className="px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <p className="text-lg font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
                  {completedUnits}/{stats.totalUnits}
                </p>
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Completed
                </p>
              </div>
            </div>
          </div>

          {/* Live Global Pharmacology Search Bar */}
          <div className="relative max-w-2xl pt-2">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-[calc(50%+4px)] -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={indexSearch}
              onChange={(e) => setIndexSearch(e.target.value)}
              placeholder="Search any unit, chapter, drug name, class, MOA, antidote, or pearl (e.g. atropine, zero-order, beta-lactam)..."
              aria-label="Search pharmacology units, chapters, and drugs"
              className="w-full pl-11 pr-10 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-sm text-navy-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600/30 focus:border-teal-600 transition-colors"
            />
            {indexSearch && (
              <button
                type="button"
                onClick={() => setIndexSearch('')}
                aria-label="Clear pharmacology search"
                className="absolute right-3 top-[calc(50%+4px)] -translate-y-1/2 p-1 rounded-md text-slate-400 hover:text-navy-900 dark:hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </header>

        {/* Instant Chapter & Drug Quick-Jump Results when Searching */}
        {trimmedQuery.length >= 2 && (chapterSearchHits.length > 0 || matchingDrugs.length > 0) && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {chapterSearchHits.length > 0 && (
              <section className="lg:col-span-8 p-5 rounded-2xl bg-teal-50/70 dark:bg-teal-950/25 border border-teal-200 dark:border-teal-900/60 space-y-3">
                <p className="text-xs font-semibold text-teal-800 dark:text-teal-300">
                  Direct Chapter Matches ({chapterSearchHits.length})
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {chapterSearchHits.map((hit) => (
                    <button
                      key={hit.chapter.id}
                      onClick={() => handleOpenUnit(hit.unit.id, hit.chapter.id)}
                      className="text-left p-3 rounded-xl bg-white dark:bg-slate-900 border border-teal-200/80 dark:border-slate-800 hover:border-teal-600 transition-colors space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-teal-700 dark:text-teal-400">
                        <span className="tabular-nums">
                          {hit.unit.unitNumber} · Ch {hit.chapter.chapterNumber}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                      </div>
                      <p className="text-xs font-bold text-navy-900 dark:text-white line-clamp-1">
                        {hit.chapter.title}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">
                        Match: {hit.matchedIn}
                      </p>
                    </button>
                  ))}
                </div>
              </section>
            )}

            {matchingDrugs.length > 0 && (
              <section className="lg:col-span-4 p-5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
                <p className="text-xs font-semibold text-navy-900 dark:text-white flex items-center gap-1.5">
                  <FlaskConical className="w-3.5 h-3.5 text-teal-600" />
                  Drug Monographs ({matchingDrugs.length})
                </p>
                <div className="space-y-2">
                  {matchingDrugs.map((dr) => (
                    <button
                      key={dr.id}
                      onClick={() => openDrug(dr.id)}
                      className="w-full text-left p-2.5 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-teal-500 transition-colors flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-navy-900 dark:text-white truncate">
                          {dr.genericName}
                        </p>
                        <p className="text-[11px] text-teal-700 dark:text-teal-400 truncate">
                          {dr.drugClass}
                        </p>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                    </button>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}

        {/* Quick Unit Jump Strip (Desktop / Tablet scan) */}
        {!trimmedQuery && (
          <div className="flex flex-wrap gap-1.5">
            {PHARMA_UNITS.map((unit) => {
              const done = Boolean(progress[unit.id]?.completed);
              return (
                <button
                  key={unit.id}
                  onClick={() => handleOpenUnit(unit.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors tabular-nums ${
                    done
                      ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300'
                      : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-teal-500 hover:text-teal-700 dark:hover:text-teal-300'
                  }`}
                >
                  {unit.unitNumber}: {unit.shortTitle}
                </button>
              );
            })}
          </div>
        )}

        {/* 13-Unit Responsive Grid */}
        {filteredUnits.length === 0 ? (
          <div className="p-10 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center space-y-3">
            <p className="text-base font-bold text-navy-900 dark:text-white">
              No pharmacology units matched &ldquo;{indexSearch}&rdquo;
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Try searching a drug class (statin, macrolide, SSRI), receptor (beta-1, M3), or topic
              (kinetics, glaucoma, antidote).
            </p>
            <button
              onClick={() => setIndexSearch('')}
              className="px-4 py-2 rounded-lg bg-teal-700 text-white text-xs font-semibold hover:bg-teal-800"
            >
              Show All {stats.totalUnits} Units
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredUnits.map((unit) => {
              const visual = getPharmaUnitVisual(unit);
              const done = Boolean(progress[unit.id]?.completed);
              const classCount = unit.chapters.reduce((s, c) => s + c.classifications.length, 0);

              return (
                <article
                  key={unit.id}
                  onClick={() => handleOpenUnit(unit.id)}
                  className="group cursor-pointer flex flex-col bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden hover:border-teal-500/80 transition-colors"
                >
                  {/* 3D Studio Visual Banner */}
                  <div className="relative h-44 bg-gradient-to-br from-[#06111e] via-[#091c2b] to-[#0a2730] overflow-hidden">
                    <img
                      src={visual.src}
                      alt={visual.alt}
                      className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#06111e]/90 via-[#06111e]/25 to-transparent" />
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold tracking-wider uppercase text-amber-300 bg-[#06111e]/80 px-2.5 py-1 rounded-md tabular-nums">
                        {unit.unitNumber}
                      </span>
                      {done && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-300 bg-emerald-950/85 px-2.5 py-1 rounded-md">
                          <CheckCircle2 className="w-3 h-3" />
                          Done
                        </span>
                      )}
                    </div>
                    <div className="absolute bottom-3 left-4 right-4">
                      <h2 className="text-lg font-bold text-white leading-snug line-clamp-2">
                        {unit.title}
                      </h2>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="flex-1 p-5 flex flex-col justify-between gap-4">
                    <div className="space-y-3">
                      <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
                        {unit.subtitle}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
                        {unit.overview}
                      </p>

                      {/* Chapter Preview List */}
                      <div className="pt-1 space-y-1">
                        {unit.chapters.slice(0, 3).map((ch) => (
                          <p
                            key={ch.id}
                            className="text-[11px] text-slate-700 dark:text-slate-300 truncate flex items-center gap-1.5"
                          >
                            <span className="font-mono font-semibold text-teal-700 dark:text-teal-400 tabular-nums">
                              {ch.chapterNumber}
                            </span>
                            <span className="truncate">{ch.title}</span>
                          </p>
                        ))}
                        {unit.chapters.length > 3 && (
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                            + {unit.chapters.length - 3} more chapter
                            {unit.chapters.length - 3 > 1 ? 's' : ''}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                      <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                        {unit.chapters.length} ch · {classCount} drug groups
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={(e) => handleDownloadUnitPdf(unit, e)}
                          title={`Download ${unit.unitNumber} PDF`}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                        >
                          <Download className="w-3.5 h-3.5" />
                          {downloadedId === unit.id ? 'Saved' : 'PDF'}
                        </button>
                        <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-teal-700 dark:bg-teal-600 text-white text-xs font-semibold group-hover:bg-teal-800 dark:group-hover:bg-teal-500 transition-colors">
                          Open
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <ClinicalAppendicesModal
          open={appendicesOpen}
          onClose={() => setAppendicesOpen(false)}
          initialAppendixId={initialAppendixId}
        />
      </div>
    );
  }

  // =========================================================================
  // VIEW B — OPENED UNIT READER (WITH BACK BUTTON, CHAPTER SEARCH & FULL NOTES)
  // =========================================================================
  const { moduleTopic, detailed, categoryDrugs, moaSourceDrugs, moaItems } =
    buildUnitExtras(activeUnit);
  const unitVisual = getPharmaUnitVisual(activeUnit);
  const completed = Boolean(progress[activeUnit.id]?.completed);
  const videos = getPharmaVideoResources(moduleTopic.id, `${activeUnit.unitNumber}: ${activeUnit.title}`);

  const moduleMcqs = buildPharmaMcqSession(
    moduleTopic,
    moaSourceDrugs,
    drugs,
    TARGET_MCQS_PER_CHAPTER
  );

  if (activeMcqSession) {
    return (
      <ChapterMcqSession
        title={`${activeUnit.unitNumber}: ${activeUnit.title}`}
        subtitle={`${activeUnit.shortTitle} · ${TARGET_MCQS_PER_CHAPTER}-MCQ Pharmacology Session`}
        questions={moduleMcqs}
        onExit={() => setActiveMcqSession(false)}
        onCompleteAttempt={(label, score, total) => void saveMcqAttempt(label, score, total)}
      />
    );
  }

  const trimmedUnitQuery = unitSearch.trim().toLowerCase();
  const visibleChapters = activeUnit.chapters.filter((ch) => {
    if (focusedChapterId && ch.id !== focusedChapterId) return false;
    if (!trimmedUnitQuery) return true;
    return Boolean(chapterMatchesQuery(ch, trimmedUnitQuery));
  });

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Top Navigation Bar: Prominent BACK + HOME + Unit Switcher + Cross-Subject */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleBackToUnits}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-navy-900 dark:text-white text-xs sm:text-sm font-semibold hover:border-teal-600 hover:text-teal-700 dark:hover:text-teal-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to All Units
          </button>
          <button
            onClick={() => setRoute('home')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 text-xs sm:text-sm font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <Home className="w-4 h-4" />
            Home
          </button>
          <button
            onClick={() => setRoute('pharmacotherapeutics')}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-medium hover:border-teal-500 transition-colors"
          >
            <Stethoscope className="w-3.5 h-3.5" />
            Therapeutics
          </button>
          <button
            onClick={() => setRoute('drugs')}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-medium hover:border-teal-500 transition-colors"
          >
            Drug DB
          </button>
        </div>

        <div className="flex items-center gap-2">
          {prevUnit && (
            <button
              onClick={() => handleOpenUnit(prevUnit.id)}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-medium hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              {prevUnit.unitNumber}
            </button>
          )}
          <span className="text-xs font-semibold text-teal-700 dark:text-teal-400 tabular-nums px-1">
            {activeUnit.unitNumber} / {PHARMA_UNITS.length}
          </span>
          {nextUnit && (
            <button
              onClick={() => handleOpenUnit(nextUnit.id)}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-medium hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              {nextUnit.unitNumber}
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Main Content + Linked Drug Monographs Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-6">
          {/* Unit Hero Header Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400 tabular-nums">
                  Pharmacology · {activeUnit.unitNumber} · {activeUnit.chapters.length} Chapters
                </p>
                <h1 className="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-white leading-tight">
                  {activeUnit.title}
                </h1>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {activeUnit.overview}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  onClick={() => handleDownloadUnitPdf(activeUnit)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-navy-900 dark:bg-slate-800 text-white text-xs font-semibold hover:bg-navy-800 dark:hover:bg-slate-700 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  {downloadedId === activeUnit.id ? 'PDF Downloaded!' : 'Download Unit PDF'}
                </button>
                <button
                  onClick={() => setActiveMcqSession(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-teal-700 dark:bg-teal-600 text-white text-xs font-semibold hover:bg-teal-800 dark:hover:bg-teal-500 transition-colors"
                >
                  <ClipboardCheck className="w-3.5 h-3.5" />
                  Start {TARGET_MCQS_PER_CHAPTER}-MCQ Session
                </button>
                <button
                  onClick={() => void toggleComplete(activeUnit.id, 'pharmacology')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border text-xs font-semibold transition-colors ${
                    completed
                      ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300'
                      : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {completed ? 'Completed' : 'Mark Completed'}
                </button>
              </div>
            </div>

            <PathologyImageCard visual={unitVisual} topicTitle={activeUnit.title} />

            {/* In-Unit Chapter Selector & Search */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs font-semibold text-navy-900 dark:text-white flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-teal-600" />
                  Jump to Chapter Inside {activeUnit.unitNumber}
                </p>
                <div className="relative w-full sm:w-72">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={unitSearch}
                    onChange={(e) => {
                      setUnitSearch(e.target.value);
                      if (e.target.value.trim()) setFocusedChapterId(null);
                    }}
                    placeholder={`Filter inside ${activeUnit.unitNumber}...`}
                    aria-label={`Search inside ${activeUnit.unitNumber}`}
                    className="w-full pl-8 pr-7 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs text-navy-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600/30"
                  />
                  {unitSearch && (
                    <button
                      type="button"
                      onClick={() => setUnitSearch('')}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-navy-900 dark:hover:text-white"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                <button
                  onClick={() => setFocusedChapterId(null)}
                  className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors ${
                    focusedChapterId === null
                      ? 'bg-teal-700 dark:bg-teal-600 text-white'
                      : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-teal-500'
                  }`}
                >
                  All ({activeUnit.chapters.length})
                </button>
                {activeUnit.chapters.map((ch) => (
                  <button
                    key={ch.id}
                    onClick={() => {
                      setUnitSearch('');
                      setFocusedChapterId(ch.id);
                    }}
                    className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors tabular-nums ${
                      focusedChapterId === ch.id
                        ? 'bg-teal-700 dark:bg-teal-600 text-white'
                        : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-teal-500'
                    }`}
                  >
                    {ch.chapterNumber} {ch.title.split(':')[0].split(',')[0].slice(0, 24)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* All Chapters — Complete Classification Tables & Line-by-Line Notes */}
          {visibleChapters.length === 0 ? (
            <div className="p-8 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center space-y-2">
              <p className="text-sm font-semibold text-navy-900 dark:text-white">
                No chapters matched &ldquo;{unitSearch}&rdquo; inside {activeUnit.unitNumber}.
              </p>
              <button
                onClick={() => {
                  setUnitSearch('');
                  setFocusedChapterId(null);
                }}
                className="text-xs font-semibold text-teal-700 dark:text-teal-400 underline"
              >
                Show all chapters in this unit
              </button>
            </div>
          ) : (
            visibleChapters.map((ch) => (
              <section
                key={ch.id}
                id={ch.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-7 space-y-5"
              >
                <div className="space-y-1.5 pb-4 border-b border-slate-100 dark:border-slate-800">
                  <p className="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400 tabular-nums">
                    Chapter {ch.chapterNumber}
                  </p>
                  <h2 className="text-xl font-bold text-navy-900 dark:text-white leading-snug">
                    {ch.title}
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {ch.summary}
                  </p>
                </div>

                {/* Drug Classification Table */}
                {ch.classifications.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-navy-900 dark:text-slate-200">
                      Complete Classification &amp; Representative Drugs
                    </p>
                    <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                      <table className="w-full text-left border-collapse min-w-[600px]">
                        <thead>
                          <tr className="bg-navy-900 dark:bg-slate-950 text-white text-xs font-semibold">
                            <th className="py-2.5 px-4 w-[24%]">Class / Group</th>
                            <th className="py-2.5 px-3 w-[38%]">Drugs &amp; Prototypes</th>
                            <th className="py-2.5 px-4 w-[38%]">Key Clinical Distinction</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs sm:text-sm">
                          {ch.classifications.map((row, idx) => (
                            <tr
                              key={idx}
                              className={
                                idx % 2 === 0
                                  ? 'bg-white dark:bg-slate-900'
                                  : 'bg-slate-50/70 dark:bg-slate-900/60'
                              }
                            >
                              <td className="py-3 px-4 align-top font-semibold text-navy-900 dark:text-white">
                                {row.group}
                              </td>
                              <td className="py-3 px-3 align-top text-slate-800 dark:text-slate-200 leading-relaxed">
                                <HighlightedClinicalText text={row.drugs} />
                              </td>
                              <td className="py-3 px-4 align-top text-slate-700 dark:text-slate-300 leading-relaxed">
                                <HighlightedClinicalText text={row.keyDistinction} />
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* Line-by-Line Detailed Notes */}
                <div className="space-y-3">
                  {ch.lineByLineNotes.map((sec, sIdx) => (
                    <div
                      key={sIdx}
                      className="p-4 rounded-xl bg-teal-50/45 dark:bg-teal-950/20 border border-teal-200/80 dark:border-teal-900/50 space-y-2"
                    >
                      <h3 className="text-sm font-bold text-teal-900 dark:text-teal-300">
                        {sec.heading}
                      </h3>
                      <ul className="space-y-1.5 text-sm text-slate-800 dark:text-slate-200 list-disc pl-5 leading-relaxed">
                        {sec.points.map((pt, pIdx) => (
                          <li key={pIdx}>
                            <HighlightedClinicalText text={pt} />
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {/* Equations / Formulas / Critical Rules */}
                {ch.keyFormulasOrRules && ch.keyFormulasOrRules.length > 0 && (
                  <div className="p-4 rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/60 space-y-2">
                    <p className="text-xs font-semibold text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                      <ShieldAlert className="w-4 h-4" />
                      Key Equations, Conversions &amp; High-Yield Rules
                    </p>
                    <ul className="space-y-1 text-sm font-mono text-amber-950 dark:text-amber-100 list-disc pl-5 leading-relaxed">
                      {ch.keyFormulasOrRules.map((eq, eIdx) => (
                        <li key={eIdx}>{eq}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>
            ))
          )}

          {/* High-Yield Unit Exam Pearls */}
          <section className="bg-navy-900 dark:bg-slate-900 dark:border dark:border-teal-800/60 text-white rounded-2xl p-6 space-y-3">
            <h3 className="text-base font-bold text-amber-300">
              {activeUnit.unitNumber} High-Yield Exam Pearls
            </h3>
            <ul className="space-y-2 text-sm text-slate-100 list-disc pl-5 leading-relaxed">
              {activeUnit.unitExamPearls.map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ul>
          </section>

          {/* System Flowchart & Dedicated MOA Flowchart */}
          {detailed && (
            <PathophysiologyFlowchart title={detailed.flowTitle} stages={detailed.flowStages} />
          )}

          {moaItems.length > 0 && (
            <MoaFlowchart
              title={`Prototype Drug Mechanism of Action (MOA) — ${activeUnit.shortTitle}`}
              items={moaItems}
            />
          )}

          {/* Dedicated Dosing & PK Reference Table */}
          {moaSourceDrugs.length > 0 && (
            <section className="bg-white dark:bg-slate-900 border-2 border-teal-200 dark:border-teal-800/70 rounded-2xl p-6 space-y-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
                  Linked Prototype Dosing &amp; PK Reference
                </p>
                <h3 className="text-lg font-bold text-navy-900 dark:text-white">
                  Drug Doses, Routes &amp; Pharmacokinetics
                </h3>
              </div>
              <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                <table className="w-full text-left border-collapse min-w-[660px]">
                  <thead>
                    <tr className="bg-navy-900 dark:bg-slate-950 text-white text-xs font-semibold">
                      <th className="py-3 px-4">Drug / Class</th>
                      <th className="py-3 px-3">Adult Dosage</th>
                      <th className="py-3 px-3">Route</th>
                      <th className="py-3 px-4">Pharmacokinetics (ADME)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs sm:text-sm">
                    {moaSourceDrugs.map((drug) => (
                      <tr key={drug.id} className="bg-white dark:bg-slate-900">
                        <td className="py-3 px-4 align-top">
                          <span className="font-semibold text-navy-900 dark:text-white block">
                            {drug.genericName}
                          </span>
                          <span className="text-xs text-teal-700 dark:text-teal-400">
                            {drug.drugClass}
                          </span>
                        </td>
                        <td className="py-3 px-3 align-top text-slate-800 dark:text-slate-200">
                          <HighlightedClinicalText text={drug.adultDosage} />
                        </td>
                        <td className="py-3 px-3 align-top font-medium text-slate-700 dark:text-slate-300">
                          {drug.route}
                        </td>
                        <td className="py-3 px-4 align-top text-slate-700 dark:text-slate-300 leading-relaxed">
                          <HighlightedClinicalText text={drug.pharmacokinetics} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* Dedicated Drug-by-Drug ADR Table */}
          {moaSourceDrugs.length > 0 && (
            <section className="bg-white dark:bg-slate-900 border-2 border-rose-200 dark:border-rose-900/70 rounded-2xl p-6 space-y-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-rose-700 dark:text-rose-400 flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  Dedicated Separate ADR Section
                </p>
                <h3 className="text-lg font-bold text-navy-900 dark:text-white">
                  Drug-by-Drug Adverse Reactions, Contraindications &amp; Monitoring
                </h3>
              </div>
              <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                <table className="w-full text-left border-collapse min-w-[700px]">
                  <thead>
                    <tr className="bg-rose-950 text-white text-xs font-semibold">
                      <th className="py-3 px-4">Drug</th>
                      <th className="py-3 px-3">Adverse Drug Reactions</th>
                      <th className="py-3 px-3">Contraindications</th>
                      <th className="py-3 px-4">Monitoring</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs sm:text-sm">
                    {moaSourceDrugs.map((drug) => (
                      <tr key={drug.id} className="bg-white dark:bg-slate-900">
                        <td className="py-3 px-4 align-top font-semibold text-navy-900 dark:text-white">
                          {drug.genericName}
                        </td>
                        <td className="py-3 px-3 align-top text-slate-700 dark:text-slate-300 leading-relaxed">
                          <HighlightedClinicalText text={drug.adverseDrugReactions} />
                        </td>
                        <td className="py-3 px-3 align-top text-rose-950 dark:text-rose-200 font-medium leading-relaxed">
                          <HighlightedClinicalText text={drug.contraindications} />
                        </td>
                        <td className="py-3 px-4 align-top text-slate-800 dark:text-slate-200 leading-relaxed">
                          <HighlightedClinicalText text={drug.monitoringParameters} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* Core Pharmacology Deep Dive (Point-to-Point Mastery Notes) */}
          {(() => {
            const kdtEssential = getKdtUnitEssential(activeUnit.id);
            if (!kdtEssential) return null;
            return (
              <KdtUnitDeepDiveCard
                unitNumber={activeUnit.unitNumber}
                unitTitle={activeUnit.shortTitle}
                essential={kdtEssential}
                onOpenPregnancySafety={() => openAppendicesAt('pregnancy-safety')}
              />
            );
          })()}

          {/* Clinical Handbook Point-to-Point Essentials */}
          {(() => {
            const unitEssential = getPharmaUnitHandbookEssential(activeUnit.id);
            if (!unitEssential) return null;
            return (
              <HandbookEssentialsCard
                sectionId="sec-unit-handbook"
                sectionLabel={`${activeUnit.unitNumber} · Clinical Handbook Link`}
                chapterTitle={activeUnit.shortTitle}
                essential={unitEssential}
                onOpenAppendices={() => openAppendicesAt(undefined)}
              />
            );
          })()}

          {/* University Exam Question Bank (2 Marks, 5 Marks & 10 Marks) */}
          <QuestionBankSection
            chapterTitle={`${activeUnit.unitNumber}: ${activeUnit.title}`}
            questions={buildPharmaUnitQuestionBank(activeUnit, moaSourceDrugs)}
          />

          {/* Web-Only Video Lectures (never included in PDF downloads!) */}
          <VideoLecturesSection
            topicTitle={`${activeUnit.unitNumber}: ${activeUnit.title}`}
            ninjaNerd={videos.ninjaNerd}
            additionalLectures={videos.additionalLectures}
          />

          {/* Dedicated 60-MCQ Session Launch (Below YouTube Video Links) */}
          <section className="bg-navy-900 dark:bg-slate-900 dark:border dark:border-teal-800/60 text-white rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1 max-w-xl">
              <p className="text-xs font-semibold text-teal-300">
                Dedicated Pharmacology Exam Simulator · {activeUnit.unitNumber}
              </p>
              <h3 className="text-base sm:text-lg font-bold">
                {activeUnit.title} — {TARGET_MCQS_PER_CHAPTER}-MCQ Clinical Session
              </h3>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                Practice prototypes, MOAs, classifications, ADME/PK, antidotes, and safety traps.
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

          <ChapterMcqPractice
            key={activeUnit.id}
            chapterTitle={`${activeUnit.unitNumber}: ${activeUnit.title}`}
            questions={moduleMcqs}
            onLaunchSession={() => setActiveMcqSession(true)}
          />

          {/* Bottom Navigation Bar: Back + Home + Prev/Next + PDF + Mark Complete */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={handleBackToUnits}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-navy-900 dark:text-white text-xs sm:text-sm font-semibold hover:border-teal-600 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Units
              </button>
              <button
                onClick={() => setRoute('home')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-200/80 dark:bg-slate-800 text-navy-900 dark:text-white text-xs sm:text-sm font-semibold hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors"
              >
                <Home className="w-4 h-4" />
                Home
              </button>
              <button
                onClick={() => setRoute('pharmacotherapeutics')}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-medium hover:border-teal-500"
              >
                Therapeutics
              </button>
              {prevUnit && (
                <button
                  onClick={() => handleOpenUnit(prevUnit.id)}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-slate-200/70 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-semibold hover:bg-slate-300 dark:hover:bg-slate-700"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  Prev
                </button>
              )}
              {nextUnit && (
                <button
                  onClick={() => handleOpenUnit(nextUnit.id)}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-slate-200/70 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-semibold hover:bg-slate-300 dark:hover:bg-slate-700"
                >
                  Next: {nextUnit.unitNumber}
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => handleDownloadUnitPdf(activeUnit)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-navy-900 dark:text-slate-100 text-xs sm:text-sm font-semibold hover:bg-white dark:hover:bg-slate-800"
              >
                <Download className="w-4 h-4" />
                {downloadedId === activeUnit.id ? 'PDF Downloaded!' : 'Download Unit PDF'}
              </button>
              <button
                onClick={() => void toggleComplete(activeUnit.id, 'pharmacology')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
                  completed
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                    : 'bg-navy-900 dark:bg-teal-600 text-white hover:bg-navy-800 dark:hover:bg-teal-500'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                {completed ? 'Unit Completed' : 'Mark Completed'}
              </button>
            </div>
          </div>
        </div>

        {/* Linked Drug Monographs Sidebar */}
        <aside className="lg:col-span-4 space-y-4">
          <div className="lg:sticky lg:top-24 space-y-4">
            <h3 className="text-base font-bold text-navy-900 dark:text-white">
              Drug Monographs — {activeUnit.linkedCategory}
            </h3>
            {categoryDrugs.length === 0 ? (
              <div className="p-5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm text-slate-600 dark:text-slate-400">
                Explore linked prototype monographs:
                <div className="mt-3 space-y-2">
                  {moaSourceDrugs.map((found) => (
                    <button
                      key={found.id}
                      onClick={() => openDrug(found.id)}
                      className="w-full text-left p-3 rounded-lg bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-teal-500 transition-colors flex items-center justify-between"
                    >
                      <span className="text-sm font-semibold text-navy-900 dark:text-white">
                        {found.genericName}
                      </span>
                      <ArrowRight className="w-4 h-4 text-teal-600" />
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-3 max-h-[70vh] overflow-y-auto pr-1">
                {categoryDrugs.map((drug) => (
                  <button
                    key={drug.id}
                    onClick={() => openDrug(drug.id)}
                    className="w-full text-left p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-teal-500/70 transition-colors space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-navy-900 dark:text-white">
                        {drug.genericName}
                      </span>
                      <ArrowRight className="w-4 h-4 text-teal-600 shrink-0" />
                    </div>
                    <p className="text-xs text-teal-700 dark:text-teal-400">{drug.drugClass}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                      {drug.indications}
                    </p>
                  </button>
                ))}
              </div>
            )}
          </div>
        </aside>
      </div>

      <ClinicalAppendicesModal
        open={appendicesOpen}
        onClose={() => setAppendicesOpen(false)}
        initialAppendixId={initialAppendixId}
      />
    </div>
  );
};
