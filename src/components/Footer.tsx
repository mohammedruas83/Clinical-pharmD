import React from 'react';
import { useApp } from '../context/AppContext';
import { BrandLogo } from './BrandLogo';

export const Footer: React.FC = () => {
  const { setRoute } = useApp();

  return (
    <footer className="bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 mt-20 no-print">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-10 border-b border-slate-200 dark:border-slate-800">
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <BrandLogo className="w-8 h-8" />
              <span className="font-display font-bold text-lg text-navy-900 dark:text-white">
                Clinical PharmD
              </span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md leading-relaxed">
              Learn Drugs. Understand Diseases. Think Clinically. Free educational notes,
              interactive patient cases, practice questions, and structured drug monographs for
              Pharm.D students, pharmacy graduates, and healthcare professionals.
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-lg leading-relaxed">
              Medical Disclaimer: All content on Clinical PharmD is provided solely for educational
              purposes and does not replace professional medical judgment, institutional protocols,
              or current official prescribing information. Fictional patient scenarios are used
              strictly for learning.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-navy-900 dark:text-white">Modules</h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li><button onClick={() => setRoute('pharmacotherapeutics')} className="hover:text-teal-700 dark:hover:text-teal-400 transition-colors">Pharmacotherapeutics</button></li>
              <li><button onClick={() => setRoute('pharmacology')} className="hover:text-teal-700 dark:hover:text-teal-400 transition-colors">Pharmacology</button></li>
              <li><button onClick={() => setRoute('cases')} className="hover:text-teal-700 dark:hover:text-teal-400 transition-colors">Clinical Cases</button></li>
              <li><button onClick={() => setRoute('mcq')} className="hover:text-teal-700 dark:hover:text-teal-400 transition-colors">MCQ Practice</button></li>
              <li><button onClick={() => setRoute('drugs')} className="hover:text-teal-700 dark:hover:text-teal-400 transition-colors">Drug Database</button></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-navy-900 dark:text-white">References & Support</h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li><button onClick={() => setRoute('study-tools')} className="hover:text-teal-700 dark:hover:text-teal-400 transition-colors">Flashcards &amp; Progress</button></li>
              <li><button onClick={() => setRoute('about')} className="hover:text-teal-700 dark:hover:text-teal-400 transition-colors">About &amp; Editorial Policy</button></li>
              <li><button onClick={() => setRoute('admin')} className="hover:text-teal-700 dark:hover:text-teal-400 transition-colors">Admin Portal</button></li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>© {new Date().getFullYear()} Clinical PharmD · Educational use only</p>
          <p>Informed by standard pharmacology texts & current clinical practice guidelines</p>
        </div>
      </div>
    </footer>
  );
};
