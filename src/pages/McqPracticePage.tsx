import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  RotateCcw,
  Search,
  Trophy,
  XCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { McqItem } from '../types';
import { DISEASE_CATEGORIES } from '../data/pharmacotherapeutics';
import { PHARMA_MODULE_TOPICS } from '../data/pharmacology';
import { getDetailedChapterData } from '../data/detailedNotes';
import { getChapterExtras } from '../data/chapterExtras';
import { getChapterSupplement } from '../data/chapterExtrasMeta';
import {
  buildDiseaseMcqSession,
  buildPharmaMcqSession,
  TARGET_MCQS_PER_CHAPTER,
} from '../data/chapterMcqBank';
import { ChapterMcqItem } from '../components/ChapterMcqPractice';
import { ChapterMcqSession } from '../components/ChapterMcqSession';
import { getDiseaseTopicVisual, getPharmaModuleVisual } from '../data/topicImages';

type SelectedChapterDeck = {
  title: string;
  subtitle: string;
  questions: ChapterMcqItem[];
};

export const McqPracticePage: React.FC = () => {
  const { mcqs, mcqAttempts, saveMcqAttempt, diseases, drugs } = useApp();

  const [hubTab, setHubTab] = useState<'chapters' | 'mock'>('chapters');
  const [chapterSubject, setChapterSubject] = useState<'All' | 'Pharmacotherapeutics' | 'Pharmacology'>('All');
  const [chapterCategory, setChapterCategory] = useState<string>('All');
  const [chapterSearch, setChapterSearch] = useState('');
  const [activeChapterDeck, setActiveChapterDeck] = useState<SelectedChapterDeck | null>(null);

  const [subjectFilter, setSubjectFilter] = useState<string>('All');
  const [examFilter, setExamFilter] = useState<string>('All');
  const [lengthChoice, setLengthChoice] = useState<10 | 20 | 50>(10);

  const [sessionActive, setSessionActive] = useState(false);
  const [sessionQuestions, setSessionQuestions] = useState<McqItem[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [submittedCurrent, setSubmittedCurrent] = useState(false);
  const [answersMap, setAnswersMap] = useState<Record<string, { choice: number; correct: boolean }>>({});
  const [finished, setFinished] = useState(false);

  const availablePool = useMemo(() => {
    return mcqs.filter((q) => {
      const subOk = subjectFilter === 'All' || q.subject === subjectFilter;
      const exOk = examFilter === 'All' || q.examStyle === examFilter;
      return subOk && exOk;
    });
  }, [mcqs, subjectFilter, examFilter]);

  const chapterList = useMemo(() => {
    const q = chapterSearch.trim().toLowerCase();
    const diseaseCards = diseases.map((d) => ({
      id: `disease:${d.id}`,
      rawId: d.id,
      subject: 'Pharmacotherapeutics' as const,
      title: d.title,
      category: d.category,
      summary: d.summary,
    }));
    const pharmaCards = PHARMA_MODULE_TOPICS.map((m) => ({
      id: `pharma:${m.id}`,
      rawId: m.id,
      subject: 'Pharmacology' as const,
      title: m.title,
      category: m.category,
      summary: m.summary,
    }));
    return [...diseaseCards, ...pharmaCards].filter((c) => {
      const subOk = chapterSubject === 'All' || c.subject === chapterSubject;
      const catOk = chapterCategory === 'All' || c.category === chapterCategory;
      const qOk =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.summary.toLowerCase().includes(q);
      return subOk && catOk && qOk;
    });
  }, [diseases, chapterSubject, chapterCategory, chapterSearch]);

  const launchChapterSession = (item: { id: string; rawId: string; subject: 'Pharmacotherapeutics' | 'Pharmacology'; title: string; category: string }) => {
    if (item.subject === 'Pharmacotherapeutics') {
      const disease = diseases.find((d) => d.id === item.rawId);
      if (!disease) return;
      const detailed = getDetailedChapterData(disease);
      const extras = getChapterExtras(detailed.dosingTable, disease.title);
      const supplement = getChapterSupplement(disease.id, disease.category);
      const qs = buildDiseaseMcqSession(
        disease,
        detailed,
        extras,
        supplement,
        diseases,
        TARGET_MCQS_PER_CHAPTER
      );
      setActiveChapterDeck({
        title: disease.title,
        subtitle: `${disease.category} · ${TARGET_MCQS_PER_CHAPTER}-MCQ Clinical Session`,
        questions: qs,
      });
    } else {
      const mod = PHARMA_MODULE_TOPICS.find((m) => m.id === item.rawId);
      if (!mod) return;
      const catDrugs = drugs.filter((d) => d.category === mod.category);
      const srcDrugs =
        catDrugs.length > 0
          ? catDrugs
          : mod.relatedDrugIds
              .map((rid) => drugs.find((d) => d.id === rid))
              .filter((d): d is typeof drugs[number] => Boolean(d));
      const qs = buildPharmaMcqSession(mod, srcDrugs, drugs, TARGET_MCQS_PER_CHAPTER);
      setActiveChapterDeck({
        title: mod.title,
        subtitle: `${mod.category} · ${TARGET_MCQS_PER_CHAPTER}-MCQ Pharmacology Session`,
        questions: qs,
      });
    }
  };

  const startExam = () => {
    const basePool = availablePool.length > 0 ? availablePool : mcqs;
    // Shuffle deterministically with Math.random() inside click handler
    const shuffled = [...basePool].sort(() => Math.random() - 0.5);
    const chosen = shuffled.slice(0, Math.min(lengthChoice, shuffled.length));
    setSessionQuestions(chosen);
    setCurrentIdx(0);
    setSelectedOption(null);
    setSubmittedCurrent(false);
    setAnswersMap({});
    setFinished(false);
    setSessionActive(true);
  };

  const currentQuestion = sessionQuestions[currentIdx];

  const handleSubmitAnswer = () => {
    if (selectedOption === null || !currentQuestion) return;
    const isCorrect = selectedOption === currentQuestion.correctIndex;
    setAnswersMap((prev) => ({
      ...prev,
      [currentQuestion.id]: { choice: selectedOption, correct: isCorrect },
    }));
    setSubmittedCurrent(true);
  };

  const handleNext = () => {
    if (currentIdx + 1 >= sessionQuestions.length) {
      const totalScore = Object.values(answersMap).filter((a) => a.correct).length;
      setFinished(true);
      void saveMcqAttempt(
        `${examFilter === 'All' ? 'Mixed' : examFilter} (${subjectFilter})`,
        totalScore,
        sessionQuestions.length
      );
    } else {
      setCurrentIdx((i) => i + 1);
      setSelectedOption(null);
      setSubmittedCurrent(false);
    }
  };

  if (activeChapterDeck) {
    return (
      <ChapterMcqSession
        title={activeChapterDeck.title}
        subtitle={activeChapterDeck.subtitle}
        questions={activeChapterDeck.questions}
        onExit={() => setActiveChapterDeck(null)}
        onCompleteAttempt={(label, score, total) => void saveMcqAttempt(label, score, total)}
      />
    );
  }

  if (sessionActive && finished) {
    const score = Object.values(answersMap).filter((a) => a.correct).length;
    const total = sessionQuestions.length;
    const pct = Math.round((score / Math.max(total, 1)) * 100);

    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-teal-50 dark:bg-teal-950/50 text-teal-700 dark:text-teal-400 flex items-center justify-center mx-auto">
            <Trophy className="w-7 h-7" />
          </div>
          <h1 className="text-3xl font-bold text-navy-900 dark:text-white">
            Practice Test Complete
          </h1>
          <p className="font-mono tabular-nums text-4xl font-bold text-teal-700 dark:text-teal-400">
            {score} / {total} ({pct}%)
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {pct >= 75
              ? 'Strong clinical command. Keep reinforcing your weak categories.'
              : 'Review the detailed rationales below and revisit the linked disease/drug notes.'}
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-4">
            <button
              onClick={startExam}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-navy-900 dark:bg-teal-600 text-white text-sm font-semibold hover:bg-navy-800 dark:hover:bg-teal-500"
            >
              <RotateCcw className="w-4 h-4" />
              Retake Test
            </button>
            <button
              onClick={() => setSessionActive(false)}
              className="px-5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-semibold text-navy-900 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              Back to Exam Builder
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (sessionActive && currentQuestion) {
    const progressPct = Math.round(((currentIdx + (submittedCurrent ? 1 : 0)) / sessionQuestions.length) * 100);
    const liveScore = Object.values(answersMap).filter((a) => a.correct).length;

    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        <div className="flex items-center justify-between gap-4 text-xs text-slate-600 dark:text-slate-400">
          <span className="font-mono tabular-nums font-semibold">
            Question {currentIdx + 1} of {sessionQuestions.length}
          </span>
          <span className="font-mono tabular-nums">
            Score so far: {liveScore}
          </span>
          <button
            onClick={() => setSessionActive(false)}
            className="text-red-600 dark:text-red-400 font-medium hover:underline"
          >
            Exit Exam
          </button>
        </div>

        <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-teal-600 transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
              {currentQuestion.subject} · {currentQuestion.examStyle} · {currentQuestion.difficulty}
            </p>
            <h2 className="text-lg sm:text-xl font-semibold text-navy-900 dark:text-white leading-snug">
              {currentQuestion.question}
            </h2>
          </div>

          <div className="space-y-2.5">
            {currentQuestion.options.map((opt, idx) => {
              const selected = selectedOption === idx;
              const isCorrect = idx === currentQuestion.correctIndex;
              let cls =
                'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200';
              if (submittedCurrent) {
                if (isCorrect) {
                  cls =
                    'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200';
                } else if (selected && !isCorrect) {
                  cls =
                    'border-red-500 bg-red-50 dark:bg-red-950/40 text-red-900 dark:text-red-200';
                } else {
                  cls =
                    'border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400';
                }
              } else if (selected) {
                cls =
                  'border-teal-600 dark:border-teal-400 bg-teal-50/70 dark:bg-teal-950/30 text-navy-900 dark:text-white';
              }

              return (
                <button
                  key={idx}
                  disabled={submittedCurrent}
                  onClick={() => setSelectedOption(idx)}
                  className={`w-full text-left p-4 rounded-xl border text-sm transition-colors flex items-start gap-3 ${cls}`}
                >
                  <span className="font-mono font-bold shrink-0">
                    {String.fromCharCode(65 + idx)}.
                  </span>
                  <div className="flex-1 space-y-1">
                    <p className="leading-relaxed">{opt}</p>
                    {submittedCurrent && currentQuestion.wrongExplanations[idx] && !isCorrect && (
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        Why incorrect: {currentQuestion.wrongExplanations[idx]}
                      </p>
                    )}
                  </div>
                  {submittedCurrent && isCorrect && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  )}
                  {submittedCurrent && selected && !isCorrect && (
                    <XCircle className="w-5 h-5 text-red-600 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {submittedCurrent && (
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-1.5 text-sm">
              <p className="font-bold text-navy-900 dark:text-white">
                {selectedOption === currentQuestion.correctIndex
                  ? 'Correct Answer!'
                  : `Correct Answer: ${String.fromCharCode(65 + currentQuestion.correctIndex)}`}
              </p>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                {currentQuestion.explanation}
              </p>
            </div>
          )}

          <div className="flex items-center justify-end gap-3 pt-2">
            {!submittedCurrent ? (
              <button
                disabled={selectedOption === null}
                onClick={handleSubmitAnswer}
                className="px-6 py-2.5 rounded-lg bg-navy-900 dark:bg-teal-600 text-white text-sm font-semibold disabled:opacity-40 hover:bg-navy-800 dark:hover:bg-teal-500 transition-colors"
              >
                Submit Answer
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-teal-700 dark:bg-teal-600 text-white text-sm font-semibold hover:bg-teal-800 dark:hover:bg-teal-500 transition-colors"
              >
                {currentIdx + 1 >= sessionQuestions.length ? 'Finish & View Score' : 'Next Question'}
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <header className="space-y-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div className="space-y-2">
          <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
            SPLE · OPRA · NAPLEX · DHA Style Practice Bank
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-white tracking-tight">
            MCQ &amp; Examination Practice
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-3xl">
            Launch a dedicated {TARGET_MCQS_PER_CHAPTER}-MCQ topic-wise clinical session for any of the {diseases.length} Pharmacotherapeutics or {PHARMA_MODULE_TOPICS.length} Pharmacology chapters, or take a mixed board mock test.
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="inline-flex rounded-xl border border-slate-200 dark:border-slate-800 p-1 bg-slate-50 dark:bg-slate-900">
          <button
            type="button"
            onClick={() => setHubTab('chapters')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
              hubTab === 'chapters'
                ? 'bg-navy-900 dark:bg-teal-600 text-white'
                : 'text-slate-600 dark:text-slate-300 hover:text-navy-900 dark:hover:text-white'
            }`}
          >
            <ClipboardCheck className="w-3.5 h-3.5" />
            Chapter-Wise {TARGET_MCQS_PER_CHAPTER}-MCQ Sessions ({diseases.length + PHARMA_MODULE_TOPICS.length})
          </button>
          <button
            type="button"
            onClick={() => setHubTab('mock')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
              hubTab === 'mock'
                ? 'bg-navy-900 dark:bg-teal-600 text-white'
                : 'text-slate-600 dark:text-slate-300 hover:text-navy-900 dark:hover:text-white'
            }`}
          >
            Board Mock Test (10 / 20 / 50)
          </button>
        </div>
      </header>

      {hubTab === 'chapters' ? (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="relative flex-1 min-w-[240px] max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={chapterSearch}
                onChange={(e) => setChapterSearch(e.target.value)}
                placeholder="Search chapter by disease, drug class, or system..."
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-sm text-navy-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(['All', 'Pharmacotherapeutics', 'Pharmacology'] as const).map((sub) => (
                <button
                  key={sub}
                  type="button"
                  onClick={() => {
                    setChapterSubject(sub);
                    setChapterCategory('All');
                  }}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors ${
                    chapterSubject === sub
                      ? 'bg-teal-700 dark:bg-teal-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {sub}
                </button>
              ))}
            </div>
          </div>

          {chapterSubject === 'Pharmacotherapeutics' && (
            <div className="flex flex-wrap items-center gap-1.5">
              {['All', ...DISEASE_CATEGORIES].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setChapterCategory(cat)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                    chapterCategory === cat
                      ? 'bg-navy-900 dark:bg-teal-600 text-white'
                      : 'bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}

          {chapterList.length === 0 ? (
            <div className="text-center py-14 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm text-slate-600 dark:text-slate-400">
              No chapters matched your search filter.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {chapterList.map((item) => {
                const visual =
                  item.subject === 'Pharmacotherapeutics'
                    ? getDiseaseTopicVisual(item.category)
                    : getPharmaModuleVisual(item.rawId);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => launchChapterSession(item)}
                    className="group text-left rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-teal-500/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg flex flex-col justify-between overflow-hidden"
                  >
                    <div>
                      <div className="aspect-[16/9] bg-[#06111e] overflow-hidden border-b border-slate-800/40">
                        <img
                          src={visual.src}
                          alt={visual.alt}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-5 pb-3 space-y-1.5">
                        <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                          {item.subject} · {item.category}
                        </p>
                        <h2 className="text-base font-bold text-navy-900 dark:text-white leading-snug">
                          {item.title}
                        </h2>
                        <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                          {item.summary}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between gap-2 px-5 py-3 border-t border-slate-100 dark:border-slate-800 text-xs">
                      <span className="font-mono tabular-nums font-semibold text-teal-700 dark:text-teal-400">
                        {TARGET_MCQS_PER_CHAPTER} Clinical MCQs · Topic-wise
                      </span>
                      <span className="font-semibold text-navy-900 dark:text-slate-200 inline-flex items-center gap-1">
                        Start
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      ) : (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 block">
              Subject Area
            </label>
            <div className="flex flex-wrap gap-2">
              {['All', 'Pharmacology', 'Pharmacotherapeutics', 'Clinical Case'].map((sub) => (
                <button
                  key={sub}
                  onClick={() => setSubjectFilter(sub)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors ${
                    subjectFilter === sub
                      ? 'bg-navy-900 dark:bg-teal-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {sub}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 block">
              Examination Style
            </label>
            <div className="flex flex-wrap gap-2">
              {['All', 'SPLE', 'OPRA', 'NAPLEX', 'DHA', 'General'].map((ex) => (
                <button
                  key={ex}
                  onClick={() => setExamFilter(ex)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors ${
                    examFilter === ex
                      ? 'bg-teal-700 dark:bg-teal-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {ex}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 block">
              Practice Test Length
            </label>
            <div className="grid grid-cols-3 gap-3 max-w-sm">
              {([10, 20, 50] as const).map((len) => (
                <button
                  key={len}
                  onClick={() => setLengthChoice(len)}
                  className={`py-3 rounded-xl border font-mono tabular-nums text-sm font-bold transition-colors ${
                    lengthChoice === len
                      ? 'border-teal-600 bg-teal-50 dark:bg-teal-950/40 text-teal-800 dark:text-teal-300'
                      : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  {len} Qs
                </button>
              ))}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {availablePool.length > 0
                ? `${availablePool.length} matching questions available in this filter.`
                : `0 exact matches for this narrow filter — exam will draw from all ${mcqs.length} questions.`}
            </p>
          </div>

          <button
            onClick={startExam}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-navy-900 dark:bg-teal-600 text-white text-sm font-semibold hover:bg-navy-800 dark:hover:bg-teal-500 transition-colors"
          >
            Start Practice Test
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Attempt History */}
        <aside className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
          <h2 className="text-base font-bold text-navy-900 dark:text-white">
            Recent Exam Scores
          </h2>
          {mcqAttempts.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              No practice exams completed yet. Finish a test to track your accuracy over time.
            </p>
          ) : (
            <ul className="divide-y divide-slate-100 dark:divide-slate-800">
              {mcqAttempts.slice(0, 8).map((att) => {
                const pct = Math.round((att.score / Math.max(att.total, 1)) * 100);
                return (
                  <li key={att.id} className="py-3 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-navy-900 dark:text-white truncate">
                        {att.examStyle}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {new Date(att.createdAtIso).toLocaleDateString()}
                      </p>
                    </div>
                    <span className="font-mono tabular-nums text-sm font-bold text-teal-700 dark:text-teal-400 shrink-0">
                      {att.score}/{att.total} ({pct}%)
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </aside>
      </div>
      )}
    </div>
  );
};
