import React, { useMemo, useState } from 'react';
import { BookMarked, ChevronDown, ChevronUp, Eye, EyeOff } from 'lucide-react';
import { ExamQuestionItem, QuestionMarks } from '../data/questionBank';
import { HighlightedClinicalText } from './HighlightedClinicalText';

interface QuestionBankSectionProps {
  chapterTitle: string;
  questions: ExamQuestionItem[];
}

type FilterMode = 'all' | QuestionMarks;

const MARK_STYLES: Record<QuestionMarks, string> = {
  2: 'bg-teal-50 dark:bg-teal-950/50 text-teal-800 dark:text-teal-300 border-teal-200 dark:border-teal-800',
  5: 'bg-indigo-50 dark:bg-indigo-950/50 text-indigo-800 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800',
  10: 'bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-800',
};

export const QuestionBankSection: React.FC<QuestionBankSectionProps> = ({
  chapterTitle,
  questions,
}) => {
  const [filter, setFilter] = useState<FilterMode>('all');
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const counts = useMemo(
    () => ({
      all: questions.length,
      2: questions.filter((q) => q.marks === 2).length,
      5: questions.filter((q) => q.marks === 5).length,
      10: questions.filter((q) => q.marks === 10).length,
    }),
    [questions]
  );

  const visible = useMemo(
    () => (filter === 'all' ? questions : questions.filter((q) => q.marks === filter)),
    [questions, filter]
  );

  const allOpen = visible.length > 0 && visible.every((q) => openIds[q.id]);

  const toggleOne = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleAll = () => {
    if (allOpen) {
      setOpenIds((prev) => {
        const next = { ...prev };
        for (const q of visible) delete next[q.id];
        return next;
      });
    } else {
      setOpenIds((prev) => {
        const next = { ...prev };
        for (const q of visible) next[q.id] = true;
        return next;
      });
    }
  };

  return (
    <section
      id="sec-question-bank"
      className="no-print scroll-mt-20 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-7 space-y-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold text-teal-700 dark:text-teal-400 flex items-center gap-1.5">
            <BookMarked className="w-4 h-4" />
            University Exam Question Bank · Descriptive &amp; Essay Practice
          </p>
          <h2 className="text-xl font-bold text-navy-900 dark:text-white">
            2-Mark, 5-Mark &amp; 10-Mark Question Bank — {chapterTitle}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 tabular-nums">
            {counts[2]} Short (2M) · {counts[5]} Short Essay (5M) · {counts[10]} Long Essay (10M) —
            click any question to reveal its structured model answer key.
          </p>
        </div>

        <button
          type="button"
          onClick={toggleAll}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-navy-900 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shrink-0"
        >
          {allOpen ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          {allOpen ? 'Hide All Answers' : 'Show All Answers'}
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-1.5">
        {(
          [
            { key: 'all' as FilterMode, label: `All (${counts.all})` },
            { key: 2 as FilterMode, label: `2 Marks (${counts[2]})` },
            { key: 5 as FilterMode, label: `5 Marks (${counts[5]})` },
            { key: 10 as FilterMode, label: `10 Marks (${counts[10]})` },
          ] as const
        ).map((tab) => {
          const active = filter === tab.key;
          return (
            <button
              key={String(tab.key)}
              type="button"
              onClick={() => setFilter(tab.key)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold tabular-nums transition-colors ${
                active
                  ? 'bg-navy-900 dark:bg-teal-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Questions List */}
      <div className="space-y-3">
        {visible.map((item, idx) => {
          const isOpen = Boolean(openIds[item.id]);
          return (
            <div
              key={item.id}
              className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-50/40 dark:bg-slate-950/40"
            >
              <button
                type="button"
                onClick={() => toggleOne(item.id)}
                className="w-full text-left px-4 py-3.5 flex items-start justify-between gap-3 hover:bg-slate-50 dark:hover:bg-slate-900/70 transition-colors"
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold border tabular-nums ${MARK_STYLES[item.marks]}`}
                    >
                      {item.marks} Marks
                    </span>
                    <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                      Q{idx + 1} · {item.topicTag}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-navy-900 dark:text-white leading-snug">
                    {item.question}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 dark:text-teal-400 shrink-0 mt-1">
                  {isOpen ? (
                    <>
                      Hide <ChevronUp className="w-4 h-4" />
                    </>
                  ) : (
                    <>
                      Answer <ChevronDown className="w-4 h-4" />
                    </>
                  )}
                </span>
              </button>

              {isOpen && (
                <div className="px-4 pb-4 pt-3 border-t border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                    Model Answer Key ({item.marks} Marks)
                  </p>
                  <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5 leading-relaxed">
                    {item.answerPoints.map((pt, pIdx) => (
                      <li key={pIdx}>
                        <HighlightedClinicalText text={pt} />
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
