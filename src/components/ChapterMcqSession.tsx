import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Flag,
  RotateCcw,
  Timer,
  Trophy,
  XCircle,
} from 'lucide-react';
import { ChapterMcqItem } from './ChapterMcqPractice';
import { HighlightedClinicalText } from './HighlightedClinicalText';

type SessionMode = 'study' | 'exam';
type SessionSize = 15 | 30 | 60;

interface ChapterMcqSessionProps {
  title: string;
  subtitle: string;
  questions: ChapterMcqItem[];
  onExit: () => void;
  onCompleteAttempt?: (label: string, score: number, total: number) => void;
}

function formatTimer(totalSec: number): string {
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const ChapterMcqSession: React.FC<ChapterMcqSessionProps> = ({
  title,
  subtitle,
  questions,
  onExit,
  onCompleteAttempt,
}) => {
  const [mode, setMode] = useState<SessionMode>('study');
  const [sessionSize, setSessionSize] = useState<SessionSize>(60);
  const [topicFilter, setTopicFilter] = useState<string>('All');
  const [activeIdsOverride, setActiveIdsOverride] = useState<string[] | null>(null);

  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);

  // Scroll to top when entering the dedicated session
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Build topic list with counts across the full chapter bank
  const topicEntries = useMemo(() => {
    const map = new Map<string, number>();
    for (const q of questions) {
      map.set(q.topicTag, (map.get(q.topicTag) || 0) + 1);
    }
    return [
      { tag: 'All', count: questions.length },
      ...Array.from(map.entries()).map(([tag, count]) => ({ tag, count })),
    ];
  }, [questions]);

  // Compute active deck from overrides, topic filter, and session size
  const deck = useMemo(() => {
    if (activeIdsOverride) {
      const idSet = new Set(activeIdsOverride);
      return questions.filter((q) => idSet.has(q.id));
    }
    const filtered =
      topicFilter === 'All'
        ? questions
        : questions.filter((q) => q.topicTag === topicFilter);
    return filtered.slice(0, sessionSize === 60 ? filtered.length : Math.min(sessionSize, filtered.length));
  }, [questions, topicFilter, sessionSize, activeIdsOverride]);

  const currentQ = deck[currentIdx] || deck[0];

  // Live timer (runs while actively taking session, pauses on summary)
  useEffect(() => {
    if (showSummary || examSubmitted) return;
    const t = window.setInterval(() => {
      setElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(t);
  }, [showSummary, examSubmitted]);

  // Keyboard shortcuts: A/B/C/D to answer, ArrowLeft/ArrowRight to navigate
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (showSummary || !currentQ) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')) {
        return;
      }
      const key = e.key.toLowerCase();
      if (key === 'arrowright' && currentIdx + 1 < deck.length) {
        setCurrentIdx((i) => i + 1);
      } else if (key === 'arrowleft' && currentIdx > 0) {
        setCurrentIdx((i) => i - 1);
      } else if (['a', 'b', 'c', 'd'].includes(key)) {
        const optIdx = key.charCodeAt(0) - 97;
        const alreadyLocked = mode === 'study' && answers[currentQ.id] !== undefined;
        if (optIdx < currentQ.options.length && !alreadyLocked && !examSubmitted) {
          setAnswers((prev) => ({ ...prev, [currentQ.id]: optIdx }));
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showSummary, currentQ, currentIdx, deck.length, mode, answers, examSubmitted]);

  const resetProgress = (keepOverride = false) => {
    if (!keepOverride) setActiveIdsOverride(null);
    setCurrentIdx(0);
    setAnswers({});
    setFlagged({});
    setExamSubmitted(false);
    setShowSummary(false);
    setElapsedSec(0);
  };

  const handleModeChange = (nextMode: SessionMode) => {
    if (nextMode === mode) return;
    setMode(nextMode);
    resetProgress(true);
  };

  const handleSizeChange = (nextSize: SessionSize) => {
    setSessionSize(nextSize);
    setActiveIdsOverride(null);
    setCurrentIdx(0);
    setAnswers({});
    setFlagged({});
    setExamSubmitted(false);
    setShowSummary(false);
    setElapsedSec(0);
  };

  const handleTopicChange = (tag: string) => {
    setTopicFilter(tag);
    setActiveIdsOverride(null);
    setCurrentIdx(0);
    setAnswers({});
    setFlagged({});
    setExamSubmitted(false);
    setShowSummary(false);
    setElapsedSec(0);
  };

  const handleSelectOption = (qId: string, optIdx: number) => {
    if (examSubmitted) return;
    if (mode === 'study' && answers[qId] !== undefined) return;
    setAnswers((prev) => ({ ...prev, [qId]: optIdx }));
  };

  const toggleFlag = (qId: string) => {
    setFlagged((prev) => ({ ...prev, [qId]: !prev[qId] }));
  };

  const stats = useMemo(() => {
    let answered = 0;
    let correct = 0;
    const wrongIds: string[] = [];
    const byTopic = new Map<string, { total: number; answered: number; correct: number }>();

    for (const q of deck) {
      const entry = byTopic.get(q.topicTag) || { total: 0, answered: 0, correct: 0 };
      entry.total += 1;
      const chosen = answers[q.id];
      if (chosen !== undefined) {
        answered += 1;
        entry.answered += 1;
        if (chosen === q.correctIndex) {
          correct += 1;
          entry.correct += 1;
        } else {
          wrongIds.push(q.id);
        }
      } else {
        wrongIds.push(q.id);
      }
      byTopic.set(q.topicTag, entry);
    }

    const topicBreakdown = Array.from(byTopic.entries())
      .map(([tag, data]) => ({
        tag,
        ...data,
        pct: data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0,
      }))
      .sort((a, b) => a.pct - b.pct);

    return {
      total: deck.length,
      answered,
      correct,
      wrongIds,
      pct: deck.length > 0 ? Math.round((correct / deck.length) * 100) : 0,
      topicBreakdown,
    };
  }, [deck, answers]);

  const handleFinishSession = () => {
    setExamSubmitted(true);
    setShowSummary(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (onCompleteAttempt && stats.total > 0) {
      onCompleteAttempt(
        `${title} (${mode === 'exam' ? 'Exam' : 'Study'} · ${topicFilter === 'All' ? `${stats.total} Qs` : topicFilter})`,
        stats.correct,
        stats.total
      );
    }
  };

  const handleRetakeWrong = () => {
    if (stats.wrongIds.length === 0) return;
    setActiveIdsOverride(stats.wrongIds);
    setCurrentIdx(0);
    setAnswers({});
    setFlagged({});
    setExamSubmitted(false);
    setShowSummary(false);
    setElapsedSec(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRestartFull = () => {
    setTopicFilter('All');
    setSessionSize(60);
    setActiveIdsOverride(null);
    setCurrentIdx(0);
    setAnswers({});
    setFlagged({});
    setExamSubmitted(false);
    setShowSummary(false);
    setElapsedSec(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!currentQ) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center space-y-4">
        <p className="text-sm text-slate-600 dark:text-slate-400">
          No questions available for the selected filter.
        </p>
        <button
          onClick={handleRestartFull}
          className="px-4 py-2 rounded-lg bg-navy-900 dark:bg-teal-600 text-white text-sm font-semibold"
        >
          Reset to Full 60-MCQ Session
        </button>
      </div>
    );
  }

  const chosenForCurrent = answers[currentQ.id];
  const revealCurrent =
    examSubmitted || (mode === 'study' && chosenForCurrent !== undefined);
  const flaggedCount = Object.values(flagged).filter(Boolean).length;
  const progressPct = Math.round((stats.answered / Math.max(stats.total, 1)) * 100);

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      {/* Top Distraction-Free Session Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div className="space-y-1 min-w-0">
          <button
            onClick={onExit}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Chapter Notes
          </button>
          <h1 className="text-xl sm:text-2xl font-bold text-navy-900 dark:text-white truncate">
            {title} — Clinical MCQ Session
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {subtitle} · {questions.length} total questions across {topicEntries.length - 1} clinical topics
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Study vs Exam Toggle */}
          <div className="inline-flex rounded-lg border border-slate-200 dark:border-slate-700 p-0.5 bg-slate-50 dark:bg-slate-900">
            <button
              type="button"
              onClick={() => handleModeChange('study')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                mode === 'study'
                  ? 'bg-white dark:bg-slate-800 text-navy-900 dark:text-white shadow-xs'
                  : 'text-slate-500 dark:text-slate-400 hover:text-navy-900 dark:hover:text-white'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              Study Mode
            </button>
            <button
              type="button"
              onClick={() => handleModeChange('exam')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                mode === 'exam'
                  ? 'bg-teal-700 dark:bg-teal-600 text-white'
                  : 'text-slate-500 dark:text-slate-400 hover:text-navy-900 dark:hover:text-white'
              }`}
            >
              <Timer className="w-3.5 h-3.5" />
              Exam Mode
            </button>
          </div>

          {/* Live Timer */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-mono tabular-nums font-semibold text-navy-900 dark:text-slate-100">
            <Clock className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
            {formatTimer(elapsedSec)}
          </div>

          {!showSummary && (
            <button
              type="button"
              onClick={handleFinishSession}
              className="px-3.5 py-2 rounded-lg bg-navy-900 dark:bg-teal-600 text-white text-xs font-semibold hover:bg-navy-800 dark:hover:bg-teal-500 transition-colors"
            >
              {examSubmitted ? 'View Score Report' : mode === 'exam' ? 'Submit Exam' : 'Finish & Report'}
            </button>
          )}
        </div>
      </div>

      {/* Completion Summary Card */}
      {showSummary ? (
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-6 pb-6 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-400 flex items-center justify-center shrink-0">
                  <Trophy className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
                    Session Complete · {mode === 'exam' ? 'Exam Mode' : 'Study Mode'}
                  </p>
                  <h2 className="text-2xl font-bold text-navy-900 dark:text-white">
                    {title} Performance Report
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                    Time elapsed: {formatTimer(elapsedSec)} · Answered: {stats.answered}/{stats.total}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-3xl sm:text-4xl font-bold font-mono tabular-nums text-navy-900 dark:text-white">
                  {stats.correct}/{stats.total}
                </p>
                <p
                  className={`text-sm font-mono tabular-nums font-semibold ${
                    stats.pct >= 75
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : stats.pct >= 50
                      ? 'text-amber-700 dark:text-amber-400'
                      : 'text-red-700 dark:text-red-400'
                  }`}
                >
                  {stats.pct}% Accuracy
                </p>
              </div>
            </div>

            {/* Per-Topic Accuracy Breakdown */}
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-navy-900 dark:text-white">
                  Topic-Wise Accuracy Breakdown
                </h3>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Weakest topics listed first
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {stats.topicBreakdown.map((tb) => {
                  const barCls =
                    tb.pct >= 75
                      ? 'bg-emerald-600'
                      : tb.pct >= 50
                      ? 'bg-amber-500'
                      : 'bg-red-500';
                  return (
                    <div
                      key={tb.tag}
                      className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-navy-900 dark:text-slate-100 truncate">
                          {tb.tag}
                        </span>
                        <span className="font-mono tabular-nums text-slate-600 dark:text-slate-300 shrink-0">
                          {tb.correct}/{tb.total} ({tb.pct}%)
                        </span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${barCls}`}
                          style={{ width: `${tb.pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setShowSummary(false);
                  setCurrentIdx(0);
                }}
                className="px-4 py-2.5 rounded-lg bg-navy-900 dark:bg-teal-600 text-white text-xs font-semibold hover:bg-navy-800 dark:hover:bg-teal-500 transition-colors"
              >
                Review All Answers &amp; Rationales
              </button>
              {stats.wrongIds.length > 0 && (
                <button
                  type="button"
                  onClick={handleRetakeWrong}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-red-300 dark:border-red-800 text-red-700 dark:text-red-300 text-xs font-semibold hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Retake Wrong &amp; Skipped ({stats.wrongIds.length})
                </button>
              )}
              <button
                type="button"
                onClick={handleRestartFull}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-navy-900 dark:text-slate-100 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Restart Full 60-MCQ Session
              </button>
              <button
                type="button"
                onClick={onExit}
                className="px-4 py-2.5 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-400 hover:underline"
              >
                Return to Chapter
              </button>
            </div>
          </div>
        </div>
      ) : (
        <>
          {/* Controls Strip: Session Size & Topic Filter */}
          <div className="space-y-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 mr-1">
                  Session Size:
                </span>
                {([15, 30, 60] as const).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => handleSizeChange(sz)}
                    className={`px-3 py-1 rounded-md text-xs font-mono tabular-nums font-semibold transition-colors ${
                      !activeIdsOverride && sessionSize === sz
                        ? 'bg-teal-700 dark:bg-teal-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {sz === 60 ? `All ${questions.length}` : `${sz} Qs`}
                  </button>
                ))}
                {activeIdsOverride && (
                  <span className="text-xs font-medium text-amber-700 dark:text-amber-400 ml-2">
                    Retaking {activeIdsOverride.length} missed/skipped questions
                  </span>
                )}
              </div>

              <div className="flex items-center gap-4 text-xs text-slate-600 dark:text-slate-400 font-mono tabular-nums">
                <span>
                  Answered: <strong className="text-navy-900 dark:text-white">{stats.answered}/{stats.total}</strong>
                </span>
                {(mode === 'study' || examSubmitted) && (
                  <span>
                    Score: <strong className="text-teal-700 dark:text-teal-400">{stats.correct}/{stats.answered || 0}</strong>
                  </span>
                )}
                {flaggedCount > 0 && (
                  <span className="text-amber-700 dark:text-amber-400">
                    Flagged: {flaggedCount}
                  </span>
                )}
              </div>
            </div>

            {/* Topic Filter Row */}
            <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
              {topicEntries.map((entry) => {
                const active = !activeIdsOverride && topicFilter === entry.tag;
                return (
                  <button
                    key={entry.tag}
                    type="button"
                    onClick={() => handleTopicChange(entry.tag)}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                      active
                        ? 'bg-navy-900 dark:bg-teal-600 text-white'
                        : 'bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    {entry.tag} <span className="font-mono tabular-nums opacity-75">({entry.count})</span>
                  </button>
                );
              })}
            </div>

            {/* Thin Progress Bar */}
            <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-teal-600 transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          {/* Split Workspace: Active Question Card + 1–60 Navigator Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Active Question Card */}
            <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
                    Question <span className="font-mono tabular-nums font-bold">{currentIdx + 1}</span> /{' '}
                    <span className="font-mono tabular-nums">{deck.length}</span> · {currentQ.topicTag} ·{' '}
                    <span
                      className={
                        currentQ.difficulty === 'Hard'
                          ? 'text-red-700 dark:text-red-400 font-semibold'
                          : currentQ.difficulty === 'Moderate'
                          ? 'text-amber-700 dark:text-amber-400 font-semibold'
                          : 'text-emerald-700 dark:text-emerald-400 font-semibold'
                      }
                    >
                      {currentQ.difficulty}
                    </span>
                  </p>
                  <h2 className="text-base sm:text-lg font-semibold text-navy-900 dark:text-white leading-relaxed">
                    <HighlightedClinicalText text={currentQ.question} />
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => toggleFlag(currentQ.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium shrink-0 transition-colors ${
                    flagged[currentQ.id]
                      ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <Flag className="w-3.5 h-3.5" fill={flagged[currentQ.id] ? 'currentColor' : 'none'} />
                  {flagged[currentQ.id] ? 'Flagged' : 'Flag'}
                </button>
              </div>

              {/* A–D Options */}
              <div className="space-y-2.5">
                {currentQ.options.map((opt, idx) => {
                  const isSelected = chosenForCurrent === idx;
                  const isCorrect = idx === currentQ.correctIndex;
                  let cls =
                    'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200';
                  if (revealCurrent) {
                    if (isCorrect) {
                      cls =
                        'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-200';
                    } else if (isSelected && !isCorrect) {
                      cls =
                        'border-red-500 bg-red-50 dark:bg-red-950/40 text-red-950 dark:text-red-200';
                    } else {
                      cls =
                        'border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400';
                    }
                  } else if (isSelected) {
                    cls =
                      'border-teal-600 dark:border-teal-400 bg-teal-50/70 dark:bg-teal-950/40 text-navy-900 dark:text-white';
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={examSubmitted || (mode === 'study' && chosenForCurrent !== undefined)}
                      onClick={() => handleSelectOption(currentQ.id, idx)}
                      className={`w-full text-left p-4 rounded-xl border text-sm transition-colors flex items-start gap-3 ${cls}`}
                    >
                      <span className="font-mono font-bold shrink-0">
                        {String.fromCharCode(65 + idx)}.
                      </span>
                      <div className="flex-1 space-y-1">
                        <p className="leading-relaxed">
                          <HighlightedClinicalText text={opt} />
                        </p>
                        {revealCurrent && !isCorrect && currentQ.wrongExplanations?.[idx] && (
                          <p className="text-xs text-slate-600 dark:text-slate-400">
                            {currentQ.wrongExplanations[idx]}
                          </p>
                        )}
                      </div>
                      {revealCurrent && isCorrect && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                      )}
                      {revealCurrent && isSelected && !isCorrect && (
                        <XCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Clinical Explanation Box */}
              {revealCurrent && (
                <div className="p-4 rounded-xl bg-teal-50/60 dark:bg-teal-950/30 border border-teal-200 dark:border-teal-900/60 space-y-1.5 text-sm">
                  <p className="font-bold text-teal-900 dark:text-teal-200">
                    {chosenForCurrent === currentQ.correctIndex
                      ? 'Correct Answer!'
                      : chosenForCurrent === undefined
                      ? `Unanswered — Correct Answer: ${String.fromCharCode(65 + currentQ.correctIndex)}`
                      : `Correct Answer: ${String.fromCharCode(65 + currentQ.correctIndex)}`}
                  </p>
                  <p className="text-slate-800 dark:text-slate-200 leading-relaxed">
                    <HighlightedClinicalText text={currentQ.explanation} />
                  </p>
                </div>
              )}

              {/* Navigation Footer */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  disabled={currentIdx === 0}
                  onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-navy-900 dark:text-slate-100 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Previous
                </button>

                <span className="text-[11px] text-slate-400 dark:text-slate-500 hidden sm:inline">
                  Keys: A–D select · ← / → navigate
                </span>

                {currentIdx + 1 < deck.length ? (
                  <button
                    type="button"
                    onClick={() => setCurrentIdx((i) => Math.min(deck.length - 1, i + 1))}
                    className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-teal-700 dark:bg-teal-600 text-white text-xs font-semibold hover:bg-teal-800 dark:hover:bg-teal-500 transition-colors"
                  >
                    Next Question
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleFinishSession}
                    className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-navy-900 dark:bg-teal-600 text-white text-xs font-semibold hover:bg-navy-800 dark:hover:bg-teal-500 transition-colors"
                  >
                    Finish &amp; View Report
                    <Trophy className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* 1–60 Question Navigator Grid */}
            <aside className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-4 lg:sticky lg:top-24">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-navy-900 dark:text-white">
                  Question Navigator
                </h3>
                <button
                  type="button"
                  onClick={() => resetProgress(true)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-navy-900 dark:hover:text-white"
                >
                  <RotateCcw className="w-3 h-3" />
                  Reset
                </button>
              </div>

              <div className="grid grid-cols-6 sm:grid-cols-10 lg:grid-cols-6 gap-1.5">
                {deck.map((q, idx) => {
                  const chosen = answers[q.id];
                  const isCurrent = idx === currentIdx;
                  const isFlagged = Boolean(flagged[q.id]);
                  const showState = examSubmitted || (mode === 'study' && chosen !== undefined);

                  let cellCls =
                    'bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800';
                  if (showState && chosen !== undefined) {
                    cellCls =
                      chosen === q.correctIndex
                        ? 'bg-emerald-600 border-emerald-600 text-white'
                        : 'bg-red-500 border-red-500 text-white';
                  } else if (chosen !== undefined && mode === 'exam') {
                    cellCls = 'bg-teal-700 border-teal-700 text-white';
                  }
                  if (isFlagged) {
                    cellCls += ' ring-2 ring-amber-400 ring-offset-1 dark:ring-offset-slate-900';
                  }
                  if (isCurrent) {
                    cellCls += ' outline-2 outline-navy-900 dark:outline-white outline-offset-1';
                  }

                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setCurrentIdx(idx)}
                      className={`h-8 rounded-md border font-mono tabular-nums text-xs font-semibold transition-colors ${cellCls}`}
                      aria-label={`Question ${idx + 1}${isFlagged ? ' (flagged)' : ''}`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-400">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-xs bg-emerald-600 inline-block" /> Correct
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-xs bg-red-500 inline-block" /> Wrong
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-xs bg-teal-700 inline-block" /> Answered (Exam)
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-xs bg-slate-200 dark:bg-slate-700 inline-block" /> Unanswered
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-xs ring-2 ring-amber-400 inline-block" /> Flagged
                </span>
              </div>
            </aside>
          </div>
        </>
      )}
    </div>
  );
};
