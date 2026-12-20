import React, { useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import { TopicVisualMeta } from '../data/topicImages';

interface PathologyImageCardProps {
  visual: TopicVisualMeta;
  topicTitle: string;
}

export const PathologyImageCard: React.FC<PathologyImageCardProps> = ({
  visual,
  topicTitle,
}) => {
  const [zoomed, setZoomed] = useState(false);

  return (
    <>
      <figure className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
        <div className="relative bg-gradient-to-br from-[#06111e] via-[#091c2b] to-[#0a2730] overflow-hidden">
          <img
            src={visual.src}
            alt={visual.alt}
            loading="lazy"
            className="w-full aspect-[16/9] max-h-[420px] object-cover mx-auto cursor-zoom-in transition-transform duration-500 hover:scale-[1.03]"
            onClick={() => setZoomed(true)}
          />
          <button
            type="button"
            onClick={() => setZoomed(true)}
            aria-label={`Zoom 3D illustration for ${topicTitle}`}
            className="no-print absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-navy-950/75 border border-white/15 text-white text-[11px] font-semibold backdrop-blur-sm hover:bg-navy-950 transition-colors"
          >
            <Maximize2 className="w-3.5 h-3.5 text-teal-300" />
            Zoom 3D View
          </button>
        </div>

        <figcaption className="p-4 sm:p-5 space-y-2.5 border-t border-slate-200 dark:border-slate-800">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
              {visual.figureLabel} · {topicTitle}
            </p>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {visual.caption}
            </p>
          </div>
          {visual.keyStructures.length > 0 && (
            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 leading-snug">
              {visual.keyStructures.map((st, idx) => (
                <li key={idx} className="flex items-start gap-1.5">
                  <span className="font-mono font-bold text-teal-700 dark:text-teal-400 shrink-0">
                    {idx + 1}.
                  </span>
                  <span>{st}</span>
                </li>
              ))}
            </ul>
          )}
        </figcaption>
      </figure>

      {/* Lightbox Zoom Modal */}
      {zoomed && (
        <div
          className="fixed inset-0 z-50 bg-navy-950/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${topicTitle} 3D illustration enlarged view`}
          onClick={() => setZoomed(false)}
        >
          <div
            className="relative max-w-5xl w-full bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-700 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3 border-b border-slate-200 dark:border-slate-800">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-teal-700 dark:text-teal-400">
                  {visual.figureLabel}
                </p>
                <p className="text-sm font-bold text-navy-900 dark:text-white truncate">
                  {topicTitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setZoomed(false)}
                aria-label="Close enlarged diagram"
                className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-[#06111e] p-2 sm:p-4 max-h-[75vh] overflow-auto">
              <img
                src={visual.src}
                alt={visual.alt}
                className="w-full h-auto object-contain rounded-lg"
              />
            </div>
            <p className="px-5 py-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300 border-t border-slate-200 dark:border-slate-800">
              {visual.caption}
            </p>
          </div>
        </div>
      )}
    </>
  );
};
