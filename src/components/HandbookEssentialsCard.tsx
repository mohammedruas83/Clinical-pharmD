import React from 'react';
import { BookMarked, ClipboardList, Eye } from 'lucide-react';
import { HandbookEssential } from '../data/handbookTypes';
import { HighlightedClinicalText, HighlightLegend } from './HighlightedClinicalText';

interface HandbookEssentialsCardProps {
  sectionId?: string;
  sectionLabel?: string;
  chapterTitle: string;
  essential: HandbookEssential;
  onOpenAppendices?: () => void;
}

export const HandbookEssentialsCard: React.FC<HandbookEssentialsCardProps> = ({
  sectionId = 'sec-handbook',
  sectionLabel = 'Clinical Handbook Quick-Reference',
  chapterTitle,
  essential,
  onOpenAppendices,
}) => {
  const ppcpSteps = [
    { step: '01 · Collect', text: essential.ppcp.collect },
    { step: '02 · Assess', text: essential.ppcp.assess },
    { step: '03 · Plan', text: essential.ppcp.plan },
    { step: '04 · Follow-Up', text: essential.ppcp.followUp },
  ];

  return (
    <section
      id={sectionId}
      className="scroll-mt-20 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden"
    >
      {/* Editorial Header Band */}
      <div className="px-6 py-5 bg-gradient-to-r from-[#07182d] via-[#0c2740] to-[#0f3a44] text-white space-y-2.5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <p className="text-xs font-medium text-teal-300">
              {sectionLabel} · Point-to-Point Edition
            </p>
            <h2 className="text-lg sm:text-xl font-bold tracking-tight text-white">
              {chapterTitle} — High-Yield Handbook Essentials
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
              {essential.focusLine}
            </p>
          </div>
          {onOpenAppendices && (
            <button
              type="button"
              onClick={onOpenAppendices}
              className="no-print inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-teal-600 hover:bg-teal-500 text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
            >
              <BookMarked className="w-3.5 h-3.5" />
              Clinical Appendices
            </button>
          )}
        </div>
        <HighlightLegend inverted />
      </div>

      <div className="p-6 space-y-6">
        {/* 4-Column Key Numbers & Cutoffs Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {essential.keyMetrics.map((m, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800 space-y-1"
            >
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {m.label}
              </p>
              <p className="font-mono tabular-nums text-base sm:text-lg font-bold text-teal-800 dark:text-teal-300 leading-snug">
                {m.value}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-snug">
                {m.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Pharmacists' Patient Care Process (PPCP) 4-Step Framework */}
        <div className="space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-navy-900 dark:text-slate-200">
            <ClipboardList className="w-4 h-4 text-teal-700 dark:text-teal-400 shrink-0" />
            Pharmacists&rsquo; Patient Care Process (PPCP)
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
            {ppcpSteps.map((s) => (
              <div
                key={s.step}
                className="p-3.5 rounded-xl bg-teal-50/45 dark:bg-teal-950/25 border border-teal-200/70 dark:border-teal-900/50 space-y-1.5"
              >
                <p className="font-mono tabular-nums text-xs font-bold text-teal-800 dark:text-teal-300">
                  {s.step}
                </p>
                <p className="text-xs sm:text-[13px] text-slate-800 dark:text-slate-200 leading-relaxed">
                  <HighlightedClinicalText text={s.text} />
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Point-to-Point Clinical Pearls */}
        <div className="space-y-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
          <h3 className="text-sm font-bold text-navy-900 dark:text-white">
            Point-to-Point Clinical Essentials &amp; Safety Rules
          </h3>
          <ul className="space-y-2.5">
            {essential.pointToPoint.map((pt, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-sm text-slate-800 dark:text-slate-200 leading-relaxed"
              >
                <span className="font-mono tabular-nums text-[11px] font-bold text-teal-700 dark:text-teal-400 mt-1 w-5 shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="flex-1">
                  <HighlightedClinicalText text={pt} />
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Monitoring & Follow-Up Strip */}
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 space-y-2">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-navy-900 dark:text-white">
            <Eye className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400 shrink-0" />
            Monitoring Schedule &amp; Follow-Up Checks
          </p>
          <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 list-disc pl-5 leading-relaxed">
            {essential.monitoring.map((item, idx) => (
              <li key={idx}>
                <HighlightedClinicalText text={item} />
              </li>
            ))}
          </ul>
        </div>

        {/* Optional High-Yield Comparison Table */}
        {essential.compareTable && (
          <div className="space-y-2.5 pt-2">
            <h3 className="text-sm font-bold text-navy-900 dark:text-white">
              {essential.compareTable.title}
            </h3>
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left border-collapse min-w-[580px]">
                <thead>
                  <tr className="bg-navy-900 dark:bg-slate-950 text-white text-xs font-semibold">
                    {essential.compareTable.columns.map((col, idx) => (
                      <th key={idx} className="py-2.5 px-3.5 whitespace-nowrap">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs sm:text-sm">
                  {essential.compareTable.rows.map((row, rIdx) => (
                    <tr
                      key={rIdx}
                      className={
                        rIdx % 2 === 0
                          ? 'bg-white dark:bg-slate-900'
                          : 'bg-slate-50/75 dark:bg-slate-900/60'
                      }
                    >
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`py-2.5 px-3.5 align-top leading-relaxed ${
                            cIdx === 0
                              ? 'font-semibold text-navy-900 dark:text-white'
                              : 'text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          <HighlightedClinicalText text={cell} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
