import React from 'react';
import { Layers, ShieldCheck, Sparkles, Table2 } from 'lucide-react';
import { KdtUnitEssential } from '../data/kdtPharmaEssentials';
import { HighlightedClinicalText, HighlightLegend } from './HighlightedClinicalText';

interface KdtUnitDeepDiveCardProps {
  unitNumber: string;
  unitTitle: string;
  essential: KdtUnitEssential;
  onOpenPregnancySafety?: () => void;
}

export const KdtUnitDeepDiveCard: React.FC<KdtUnitDeepDiveCardProps> = ({
  unitNumber,
  unitTitle,
  essential,
  onOpenPregnancySafety,
}) => {
  return (
    <section
      id="sec-unit-core-deepdive"
      className="scroll-mt-20 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden"
    >
      {/* Distinctive Burgundy–Navy–Slate Editorial Header */}
      <div className="px-6 py-5 bg-gradient-to-r from-[#24101c] via-[#13223b] to-[#0c313f] text-white space-y-2.5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <p className="text-xs font-medium text-rose-200 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              {unitNumber} · Core Pharmacology Deep Dive · {essential.chapterSpan}
            </p>
            <h2 className="text-lg sm:text-xl font-bold tracking-tight text-white">
              {unitTitle} — Point-to-Point Mastery Notes
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
              {essential.editionSubtitle}
            </p>
          </div>
          {onOpenPregnancySafety && (
            <button
              type="button"
              onClick={onOpenPregnancySafety}
              className="no-print inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-rose-700/90 hover:bg-rose-600 text-white text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              Pregnancy &amp; Lactation Safety
            </button>
          )}
        </div>
        <HighlightLegend inverted />
      </div>

      <div className="p-6 space-y-6">
        {/* 4-Column Signature Numbers & Benchmarks */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {essential.signatureStats.map((stat, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800 space-y-1"
            >
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {stat.label}
              </p>
              <p className="font-mono tabular-nums text-base sm:text-lg font-bold text-[#6e1c3a] dark:text-rose-300 leading-snug">
                {stat.value}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-snug">
                {stat.note}
              </p>
            </div>
          ))}
        </div>

        {/* Point-to-Point Core Pharmacology Facts */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold text-navy-900 dark:text-white">
            Point-to-Point Mechanism, PK/PD &amp; Exam Essentials
          </h3>
          <ul className="space-y-2.5">
            {essential.pointToPoint.map((pt, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-sm text-slate-800 dark:text-slate-200 leading-relaxed"
              >
                <span className="font-mono tabular-nums text-[11px] font-bold text-[#8b2248] dark:text-rose-300 mt-1 w-5 shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="flex-1">
                  <HighlightedClinicalText text={pt} />
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Prototype Distinctions & Classic Exam Traps */}
        {essential.prototypePearls.length > 0 && (
          <div className="space-y-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
            <p className="flex items-center gap-1.5 text-xs font-semibold text-navy-900 dark:text-slate-200">
              <Sparkles className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
              Prototype Distinctions &amp; Classic Viva Traps
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {essential.prototypePearls.map((pearl, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-amber-50/45 dark:bg-amber-950/20 border border-amber-200/75 dark:border-amber-900/45 text-xs sm:text-[13px] text-slate-800 dark:text-slate-200 leading-relaxed"
                >
                  <HighlightedClinicalText text={pearl} />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* High-Yield Comparison Tables */}
        {essential.tables.length > 0 && (
          <div className="space-y-5 pt-2">
            {essential.tables.map((table, tIdx) => (
              <div key={tIdx} className="space-y-2">
                <h3 className="flex items-center gap-2 text-sm font-bold text-navy-900 dark:text-white">
                  <Table2 className="w-4 h-4 text-[#8b2248] dark:text-rose-300 shrink-0" />
                  {table.title}
                </h3>
                <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                  <table className="w-full text-left border-collapse min-w-[600px]">
                    <thead>
                      <tr className="bg-[#1c1a2e] dark:bg-slate-950 text-white text-xs font-semibold">
                        {table.columns.map((col, cIdx) => (
                          <th key={cIdx} className="py-2.5 px-3.5 whitespace-nowrap">
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs sm:text-sm">
                      {table.rows.map((row, rIdx) => (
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
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
