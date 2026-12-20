import React, { useEffect, useMemo, useState } from 'react';
import { BookMarked, Search, X } from 'lucide-react';
import { HANDBOOK_APPENDICES } from '../data/handbookAppendices';
import { HighlightedClinicalText, HighlightLegend } from './HighlightedClinicalText';

interface ClinicalAppendicesModalProps {
  open: boolean;
  onClose: () => void;
  initialAppendixId?: string;
}

export const ClinicalAppendicesModal: React.FC<ClinicalAppendicesModalProps> = ({
  open,
  onClose,
  initialAppendixId,
}) => {
  const [selectedId, setSelectedId] = useState(
    initialAppendixId || HANDBOOK_APPENDICES[0].id
  );
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (initialAppendixId) {
      setSelectedId(initialAppendixId);
    }
  }, [initialAppendixId]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const filteredAppendices = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return HANDBOOK_APPENDICES;
    return HANDBOOK_APPENDICES.filter((app) => {
      const hay = [
        app.number,
        app.title,
        app.shortTitle,
        app.summary,
        ...app.keyRules,
        ...app.tables.flatMap((t) => [t.title, ...t.columns, ...t.rows.flat()]),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [query]);

  const active = useMemo(() => {
    return (
      filteredAppendices.find((a) => a.id === selectedId) ||
      filteredAppendices[0] ||
      null
    );
  }, [filteredAppendices, selectedId]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/75 backdrop-blur-sm no-print"
      role="dialog"
      aria-modal="true"
      aria-label="Clinical Appendices and Drug-Nutrient Reference"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl max-h-[90vh] flex flex-col bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 bg-gradient-to-r from-[#07182d] via-[#0c2740] to-[#0f3a44] text-white shrink-0">
          <div className="space-y-0.5 min-w-0">
            <p className="text-xs font-medium text-teal-300 flex items-center gap-1.5">
              <BookMarked className="w-3.5 h-3.5 shrink-0" />
              Quick Bedside Reference · Clinical Appendices, Pregnancy &amp; Special Guides
            </p>
            <h2 className="text-lg sm:text-xl font-bold tracking-tight truncate">
              Clinical Handbook Appendices
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close clinical appendices"
            className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search + Interactive Tab Strip */}
        <div className="px-5 sm:px-6 py-3.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 space-y-3 shrink-0">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Beers, FAST HUGS, anaphylaxis, HIT, Hy's Law, tube holds..."
                className="w-full pl-9 pr-8 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs sm:text-sm text-navy-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear appendix search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-navy-900 dark:hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            <HighlightLegend />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {filteredAppendices.map((app) => {
              const isActive = active?.id === app.id;
              return (
                <button
                  key={app.id}
                  type="button"
                  onClick={() => setSelectedId(app.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'bg-navy-900 dark:bg-teal-600 text-white shadow-sm'
                      : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-teal-500'
                  }`}
                >
                  {app.number} · {app.shortTitle}
                </button>
              );
            })}
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5 space-y-6">
          {!active ? (
            <div className="text-center py-12 space-y-2">
              <p className="text-sm font-semibold text-navy-900 dark:text-white">
                No matching appendix found
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Try searching for &ldquo;anaphylaxis&rdquo;, &ldquo;Beers&rdquo;, &ldquo;R-value&rdquo;, &ldquo;crystal&rdquo;, or &ldquo;grapefruit&rdquo;.
              </p>
            </div>
          ) : (
            <>
              <div className="space-y-1.5 pb-4 border-b border-slate-200 dark:border-slate-800">
                <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
                  {active.number} · Concise Point-to-Point Summary
                </p>
                <h3 className="text-xl sm:text-2xl font-bold text-navy-900 dark:text-white">
                  {active.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
                  {active.summary}
                </p>
              </div>

              <div className="space-y-2.5">
                <h4 className="text-sm font-bold text-navy-900 dark:text-white">
                  Key Clinical Rules &amp; Safety Pearls
                </h4>
                <ul className="space-y-2.5">
                  {active.keyRules.map((rule, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 text-sm text-slate-800 dark:text-slate-200 leading-relaxed"
                    >
                      <span className="font-mono tabular-nums text-xs font-bold text-teal-700 dark:text-teal-400 mt-0.5 shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="flex-1">
                        <HighlightedClinicalText text={rule} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {active.tables.map((tbl, tIdx) => (
                <div key={tIdx} className="space-y-2.5">
                  <h4 className="text-sm font-bold text-navy-900 dark:text-white">
                    {tbl.title}
                  </h4>
                  <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                    <table className="w-full text-left border-collapse min-w-[580px]">
                      <thead>
                        <tr className="bg-navy-900 dark:bg-slate-950 text-white text-xs font-semibold">
                          {tbl.columns.map((col, cIdx) => (
                            <th key={cIdx} className="py-2.5 px-3.5 whitespace-nowrap">
                              {col}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs sm:text-sm">
                        {tbl.rows.map((row, rIdx) => (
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
            </>
          )}
        </div>
      </div>
    </div>
  );
};
