import React, { useMemo, useState } from 'react';
import { CheckCircle2, ClipboardCheck, RotateCcw, XCircle } from 'lucide-react';
import { HighlightedClinicalText } from './HighlightedClinicalText';

export interface ChapterMcqItem {
  id: string;
  topicTag: string;
  difficulty: 'Easy' | 'Moderate' | 'Hard';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  wrongExplanations?: string[];
}

interface ChapterMcqPracticeProps {
  chapterTitle: string;
  questions: ChapterMcqItem[];
  onLaunchSession?: () => void;
}

export const ChapterMcqPractice: React.FC<ChapterMcqPracticeProps> = ({
  chapterTitle,
  questions,
  onLaunchSession,
}) => {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [topicFilter, setTopicFilter] = useState<string>('All');
  const [showJumpGrid, setShowJumpGrid] = useState(false);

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

  const visible = useMemo(
    () =>
      topicFilter === 'All'
        ? questions
        : questions.filter((q) => q.topicTag === topicFilter),
    [questions, topicFilter]
  );

  const answeredCount = visible.filter((q) => answers[q.id] !== undefined).length;
  const correctCount = visible.filter((q) => answers[q.id] === q.correctIndex).length;

  const selectOption = (qId: string, idx: number) => {
    if (answers[qId] !== undefined) return;
    setAnswers((prev) => ({ ...prev, [qId]: idx }));
  };

  const resetQuiz = () => {
    setAnswers({});
  };

  const jumpToQuestion = (qId: string) => {
    const el = document.getElementById(`inline-mcq-${qId}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  if (questions.length === 0) return null;

  return (
    <section
      id="sec-mcqs"
      className="no-print scroll-mt-20 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-7 space-y-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-teal-700 dark:text-teal-400 flex items-center gap-1.5">
            <ClipboardCheck className="w-4 h-4" />
            Topic-Wise Clinical MCQ Practice · All {questions.length} Questions Shown
          </p>
          <h2 className="text-xl font-bold text-navy-900 dark:text-white">
            Clinical Knowledge Check — {chapterTitle}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            All {questions.length} chapter MCQs are loaded below across {topicEntries.length - 1} topics. Click any option for instant explanation, or launch the full-screen timed exam mode.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <div className="text-right">
            <span className="block text-xs text-slate-500 dark:text-slate-400">Score</span>
            <span className="font-mono tabular-nums text-base font-bold text-navy-900 dark:text-white">
              {correctCount} / {answeredCount}
              <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
                {' '}({visible.length} total)
              </span>
            </span>
          </div>
          {onLaunchSession && (
            <button
              type="button"
              onClick={onLaunchSession}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-teal-700 dark:bg-teal-600 text-white text-xs font-semibold hover:bg-teal-800 dark:hover:bg-teal-500 transition-colors"
            >
              <ClipboardCheck className="w-3.5 h-3.5" />
              Timed Exam Mode
            </button>
          )}
          {answeredCount > 0 && (
            <button
              type="button"
              onClick={resetQuiz}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Retry
            </button>
          )}
        </div>
      </div>

      {/* Topic Filter Buttons with Counts */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {topicEntries.map((entry) => {
            const active = topicFilter === entry.tag;
            return (
              <button
                key={entry.tag}
                type="button"
                onClick={() => setTopicFilter(entry.tag)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-navy-900 dark:bg-teal-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {entry.tag}{' '}
                <span className="font-mono tabular-nums opacity-75">({entry.count})</span>
              </button>
            );
          })}
        </div>

        {visible.length > 15 && (
          <button
            type="button"
            onClick={() => setShowJumpGrid((v) => !v)}
            className="text-xs font-semibold text-teal-700 dark:text-teal-400 hover:underline shrink-0"
          >
            {showJumpGrid ? 'Hide Quick Jump Grid' : `Quick Jump (1–${visible.length})`}
          </button>
        )}
      </div>

      {showJumpGrid && visible.length > 15 && (
        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 flex flex-wrap gap-1.5">
          {visible.map((q, idx) => {
            const picked = answers[q.id];
            const isCorrect = picked !== undefined && picked === q.correctIndex;
            const isWrong = picked !== undefined && picked !== q.correctIndex;
            const cls = isCorrect
              ? 'bg-emerald-600 border-emerald-600 text-white'
              : isWrong
              ? 'bg-rose-500 border-rose-500 text-white'
              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-teal-500';
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => jumpToQuestion(q.id)}
                className={`w-8 h-7 rounded-md border font-mono tabular-nums text-[11px] font-semibold transition-colors ${cls}`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      )}

      {/* Question Cards — All Shown at Once */}
      <div className="space-y-5">
        {visible.map((q, qIdx) => {
          const picked = answers[q.id];
          const isAnswered = picked !== undefined;
          const isCorrect = picked === q.correctIndex;

          return (
            <div
              key={q.id}
              id={`inline-mcq-${q.id}`}
              className="p-5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-4 scroll-mt-24"
            >
              <div className="space-y-1.5">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  <span className="font-mono tabular-nums font-semibold text-navy-900 dark:text-slate-200">
                    Q{String(qIdx + 1).padStart(2, '0')} / {visible.length}
                  </span>{' '}
                  · {q.topicTag} · {q.difficulty}
                </p>
                <p className="text-sm sm:text-base font-semibold text-navy-900 dark:text-white leading-relaxed">
                  <HighlightedClinicalText text={q.question} />
                </p>
              </div>

              <div className="grid grid-cols-1 gap-2">
                {q.options.map((opt, idx) => {
                  const chosen = picked === idx;
                  const rightOpt = idx === q.correctIndex;

                  let style =
                    'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-teal-500';
                  if (isAnswered) {
                    if (rightOpt) {
                      style =
                        'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-950 dark:text-emerald-100';
                    } else if (chosen && !rightOpt) {
                      style =
                        'bg-rose-50 dark:bg-rose-950/40 border-rose-500 text-rose-950 dark:text-rose-100';
                    } else {
                      style =
                        'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      disabled={isAnswered}
                      onClick={() => selectOption(q.id, idx)}
                      className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-colors flex items-start gap-3 ${style}`}
                    >
                      <span className="font-mono font-bold text-xs mt-0.5 shrink-0">
                        {String.fromCharCode(65 + idx)}.
                      </span>
                      <span className="flex-1 leading-relaxed">
                        <HighlightedClinicalText text={opt} />
                      </span>
                      {isAnswered && rightOpt && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      )}
                      {isAnswered && chosen && !rightOpt && (
                        <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                      )}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div
                  className={`p-4 rounded-lg border text-sm space-y-1.5 ${
                    isCorrect
                      ? 'bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-900/60 text-emerald-950 dark:text-emerald-100'
                      : 'bg-amber-50/70 dark:bg-amber-950/30 border-amber-200 dark:border-amber-900/60 text-amber-950 dark:text-amber-100'
                  }`}
                >
                  <p className="text-xs font-bold">
                    {isCorrect ? 'Correct!' : 'Review Explanation'} — Option{' '}
                    {String.fromCharCode(65 + q.correctIndex)}
                  </p>
                  <p className="leading-relaxed">
                    <HighlightedClinicalText text={q.explanation} />
                  </p>
                  {q.wrongExplanations && !isCorrect && q.wrongExplanations[picked] && (
                    <p className="text-xs opacity-90 pt-1 border-t border-current/15">
                      Why option {String.fromCharCode(65 + picked)} was incorrect:{' '}
                      <HighlightedClinicalText text={q.wrongExplanations[picked]} />
                    </p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
