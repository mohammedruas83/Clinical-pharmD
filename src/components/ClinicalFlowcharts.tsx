import React from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, Pill } from 'lucide-react';
import { HighlightedClinicalText } from './HighlightedClinicalText';

export interface PathoStage {
  stage: string;
  title: string;
  detail: string;
  drugTarget?: string;
}

interface PathophysiologyFlowchartProps {
  title: string;
  stages: PathoStage[];
}

export const PathophysiologyFlowchart: React.FC<PathophysiologyFlowchartProps> = ({
  title,
  stages,
}) => {
  return (
    <div className="bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-7 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
        <div>
          <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
            Pathophysiology Flowchart · Drug Action Sites Marked with Arrows
          </p>
          <h3 className="text-base sm:text-lg font-bold text-navy-900 dark:text-white">
            {title}
          </h3>
        </div>
        <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
          {stages.length} connected stages
        </span>
      </div>

      <div className="space-y-0">
        {stages.map((item, idx) => {
          const isBlocker =
            item.drugTarget &&
            /\b(block|inhibit|stop|avoid|hold|reduce|lower|antagonist|neutralize|prevent|suppress|bind|chel|acei|arb|statin|ppi|diuretic|mra|ccb|beta-blocker|sglt2|nsaids|thioamide|methimazole|ptu|vancomycin|ceftriaxone|cefepime|meropenem|rifampin|isoniazid|apixaban|warfarin|heparin|aspirin|clopidogrel|ticagrelor|tamoxifen|trastuzumab|bevacizumab|pembrolizumab|metformin|levothyroxine|insulin|norepinephrine|atropine)\b/i.test(
              item.drugTarget
            );

          return (
            <div key={idx} className="flex flex-col items-stretch">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-4 items-center">
                {/* Stage label & title */}
                <div className="lg:col-span-3 flex flex-col justify-center">
                  <span className="font-mono tabular-nums text-xs font-semibold text-teal-700 dark:text-teal-400">
                    Stage {String(idx + 1).padStart(2, '0')} · {item.stage}
                  </span>
                  <h4 className="text-sm font-bold text-navy-900 dark:text-white mt-0.5 leading-snug">
                    {item.title}
                  </h4>
                </div>

                {/* Mechanism description */}
                <div className="lg:col-span-5 flex items-center">
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    <HighlightedClinicalText text={item.detail} />
                  </p>
                </div>

                {/* Arrow pointing into this exact pathophysiology stage from the drug */}
                <div className="lg:col-span-4 flex items-center gap-2">
                  {item.drugTarget ? (
                    <>
                      <div
                        className="hidden lg:flex flex-col items-center justify-center shrink-0 text-teal-600 dark:text-teal-400"
                        aria-hidden="true"
                      >
                        <ArrowLeft className="w-5 h-5" />
                      </div>
                      <div
                        className={`w-full p-3 rounded-lg border text-xs flex items-start gap-2 ${
                          isBlocker
                            ? 'bg-rose-50/70 dark:bg-rose-950/30 border-rose-200 dark:border-rose-900/60 text-rose-950 dark:text-rose-100'
                            : 'bg-teal-50/80 dark:bg-teal-950/40 border-teal-200 dark:border-teal-800/60 text-teal-950 dark:text-teal-100'
                        }`}
                      >
                        <Pill
                          className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                            isBlocker
                              ? 'text-rose-700 dark:text-rose-400'
                              : 'text-teal-700 dark:text-teal-400'
                          }`}
                        />
                        <div className="space-y-0.5">
                          <span
                            className={`font-semibold block ${
                              isBlocker
                                ? 'text-rose-800 dark:text-rose-300'
                                : 'text-teal-800 dark:text-teal-300'
                            }`}
                          >
                            Drug Acts Here ←
                          </span>
                          <div className="leading-relaxed">
                            <HighlightedClinicalText text={item.drugTarget} />
                          </div>
                        </div>
                      </div>
                    </>
                  ) : (
                    <span className="text-xs text-slate-400 dark:text-slate-500 italic lg:pl-7">
                      Upstream trigger / natural progression
                    </span>
                  )}
                </div>
              </div>

              {idx < stages.length - 1 && (
                <div
                  className="flex justify-center py-1.5 text-teal-600 dark:text-teal-400"
                  aria-hidden="true"
                >
                  <ArrowDown className="w-5 h-5" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export interface MoaFlowStep {
  drugClass: string;
  target: string;
  pathway: string;
  effect: string;
}

interface MoaFlowchartProps {
  title: string;
  items: MoaFlowStep[];
}

export const MoaFlowchart: React.FC<MoaFlowchartProps> = ({ title, items }) => {
  return (
    <div className="bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-7 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
        <div>
          <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
            Mechanism of Action (MOA) Flowchart
          </p>
          <h3 className="text-base sm:text-lg font-bold text-navy-900 dark:text-white">
            {title}
          </h3>
        </div>
        <span className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
          {items.length} drug pathways
        </span>
      </div>

      {/* Column labels on desktop */}
      <div className="hidden lg:grid grid-cols-11 gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400 px-1">
        <div className="col-span-2">Drug Class / Agent</div>
        <div className="col-span-1 text-center" />
        <div className="col-span-2">Receptor / Enzyme</div>
        <div className="col-span-1 text-center" />
        <div className="col-span-3">Cellular / Signaling Effect</div>
        <div className="col-span-1 text-center" />
        <div className="col-span-2">Clinical Outcome</div>
      </div>

      <div className="space-y-3">
        {items.map((row, idx) => (
          <div
            key={idx}
            className="grid grid-cols-1 lg:grid-cols-11 gap-2 items-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-3.5"
          >
            <div className="lg:col-span-2 p-2.5 rounded-lg bg-navy-900 dark:bg-teal-900/60 text-white text-xs font-semibold leading-snug">
              <span className="block text-[10px] text-teal-300 lg:hidden mb-0.5">
                Drug Class / Agent
              </span>
              {row.drugClass}
            </div>

            <div className="lg:col-span-1 flex justify-center text-teal-600 dark:text-teal-400">
              <ArrowRight className="hidden lg:block w-4 h-4" />
              <ArrowDown className="lg:hidden w-4 h-4" />
            </div>

            <div className="lg:col-span-2 p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-navy-900 dark:text-slate-100 leading-snug">
              <span className="block text-[10px] text-teal-700 dark:text-teal-400 lg:hidden mb-0.5">
                Receptor / Enzyme Target
              </span>
              <HighlightedClinicalText text={row.target} />
            </div>

            <div className="lg:col-span-1 flex justify-center text-teal-600 dark:text-teal-400">
              <ArrowRight className="hidden lg:block w-4 h-4" />
              <ArrowDown className="lg:hidden w-4 h-4" />
            </div>

            <div className="lg:col-span-3 p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              <span className="block text-[10px] text-teal-700 dark:text-teal-400 lg:hidden mb-0.5">
                Cellular / Signaling Cascade
              </span>
              <HighlightedClinicalText text={row.pathway} />
            </div>

            <div className="lg:col-span-1 flex justify-center text-teal-600 dark:text-teal-400">
              <ArrowRight className="hidden lg:block w-4 h-4" />
              <ArrowDown className="lg:hidden w-4 h-4" />
            </div>

            <div className="lg:col-span-2 p-2.5 rounded-lg bg-teal-50/80 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800/60 text-xs font-semibold text-teal-900 dark:text-teal-200 leading-snug">
              <span className="block text-[10px] text-teal-700 dark:text-teal-400 lg:hidden mb-0.5">
                Clinical Outcome
              </span>
              <HighlightedClinicalText text={row.effect} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

interface AlgorithmFlowchartProps {
  title: string;
  steps: string[];
}

export const TreatmentAlgorithmFlow: React.FC<AlgorithmFlowchartProps> = ({ title, steps }) => {
  return (
    <div className="bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-7 space-y-5">
      <div className="pb-3 border-b border-slate-200 dark:border-slate-800">
        <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
          Clinical Decision Flowchart
        </p>
        <h3 className="text-base sm:text-lg font-bold text-navy-900 dark:text-white">{title}</h3>
      </div>

      <div className="space-y-2">
        {steps.map((step, i) => (
          <div key={i} className="flex flex-col items-stretch">
            <div className="flex items-start gap-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-4">
              <div className="w-8 h-8 rounded-lg bg-navy-900 dark:bg-teal-600 text-white font-mono tabular-nums text-xs font-bold flex items-center justify-center shrink-0">
                {String(i + 1).padStart(2, '0')}
              </div>
              <div className="flex-1 pt-0.5">
                <p className="text-sm font-medium text-navy-900 dark:text-slate-100 leading-relaxed">
                  <HighlightedClinicalText text={step} />
                </p>
              </div>
              <ArrowRight className="hidden sm:block w-4 h-4 text-slate-400 shrink-0 mt-2" />
            </div>
            {i < steps.length - 1 && (
              <div
                className="flex justify-center py-1 text-teal-600 dark:text-teal-400"
                aria-hidden="true"
              >
                <ArrowDown className="w-4 h-4" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
