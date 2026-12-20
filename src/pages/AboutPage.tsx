import React from 'react';
import { BookOpen, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const AboutPage: React.FC = () => {
  const { setRoute } = useApp();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <header className="space-y-3 pb-8 border-b border-slate-200 dark:border-slate-800">
        <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
          About Clinical PharmD
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-white tracking-tight">
          Learn Drugs. Understand Diseases. Think Clinically.
        </h1>
        <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          Clinical PharmD is a free educational platform built for Pharm.D students, pharmacy
          undergraduates, licensing exam candidates, and healthcare professionals seeking concise,
          clinically relevant reference summaries across Pharmacotherapeutics and Pharmacology.
        </p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-3">
          <BookOpen className="w-6 h-6 text-teal-700 dark:text-teal-400" />
          <h2 className="text-lg font-bold text-navy-900 dark:text-white">
            Editorial Methodology & References
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            All notes on this platform are original, concise educational summaries—no copyrighted
            textbook chapters, tables, or passages are reproduced. Study entries explicitly label
            whether content reflects textbook-based pharmacology principles, updated clinical
            practice guidelines, or both.
          </p>
          <ul className="text-sm text-slate-700 dark:text-slate-300 list-disc pl-5 space-y-1.5">
            <li>Foundational pharmacology principles aligned with standard medical pharmacology references (e.g., KD Tripathi, 8th Edition conceptual structure).</li>
            <li>Pharmacotherapy care concepts informed by standard pharmacy practice handbooks (e.g., Pharmacotherapy Handbook, 11th Edition scope).</li>
            <li>Updated treatment recommendations aligned with authoritative clinical guidelines and official regulatory drug labels.</li>
          </ul>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-3">
          <ShieldCheck className="w-6 h-6 text-navy-800 dark:text-teal-400" />
          <h2 className="text-lg font-bold text-navy-900 dark:text-white">
            Medical Safety & Disclaimer
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Clinical PharmD is intended strictly for educational study and exam preparation. It
            does NOT provide patient-specific medical advice, diagnosis, or prescribing directives,
            and never replaces professional clinical judgment, institutional protocols, or current
            official prescribing information.
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Always verify exact drug doses, renal/hepatic modifications, contraindications, and
            interactions against current authoritative clinical references prior to patient care.
            All patient cases presented on this site are fictional educational scenarios.
          </p>
        </div>
      </section>

      <section className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1.5 max-w-xl">
          <h2 className="text-lg font-bold text-navy-900 dark:text-white">
            Free Clinical Pharmacy Education
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            All disease chapters, pharmacology modules, drug profiles, PDF downloads, and 60-MCQ
            sessions are freely accessible once signed in.
          </p>
        </div>
        <button
          onClick={() => setRoute('pharmacotherapeutics')}
          className="px-5 py-2.5 rounded-lg bg-navy-900 dark:bg-teal-600 text-white text-sm font-semibold hover:bg-navy-800 dark:hover:bg-teal-500 transition-colors shrink-0"
        >
          Start Learning
        </button>
      </section>
    </div>
  );
};
