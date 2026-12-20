import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  Columns,
  Download,
  Search,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DrugMonograph } from '../types';

export const DrugDatabasePage: React.FC = () => {
  const {
    drugs,
    selectedDrugId,
    setSelectedDrugId,
    isBookmarked,
    toggleBookmark,
    recordRecentlyViewed,
  } = useApp();

  const [search, setSearch] = useState('');
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [showCompareModal, setShowCompareModal] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return drugs;
    return drugs.filter(
      (d) =>
        d.genericName.toLowerCase().includes(q) ||
        d.drugClass.toLowerCase().includes(q) ||
        d.indications.toLowerCase().includes(q) ||
        d.mechanismOfAction.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q)
    );
  }, [drugs, search]);

  const activeDrug = useMemo(
    () => (selectedDrugId ? drugs.find((d) => d.id === selectedDrugId) || null : null),
    [drugs, selectedDrugId]
  );

  useEffect(() => {
    if (activeDrug) {
      recordRecentlyViewed({
        id: activeDrug.id,
        type: 'drug',
        title: activeDrug.genericName,
        subtitle: activeDrug.drugClass,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeDrug?.id]);

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  const comparedDrugs = compareIds
    .map((id) => drugs.find((d) => d.id === id))
    .filter((d): d is DrugMonograph => Boolean(d));

  if (activeDrug) {
    const fav = isBookmarked('drug', activeDrug.id);
    const fields: { label: string; value: string }[] = [
      { label: '01. Generic Name', value: activeDrug.genericName },
      { label: '02. Drug Class', value: activeDrug.drugClass },
      { label: '03. Prototype Drug', value: activeDrug.prototype },
      { label: '04. Mechanism of Action', value: activeDrug.mechanismOfAction },
      { label: '05. Pharmacological Effects', value: activeDrug.pharmacologicalEffects },
      { label: '06. Indications', value: activeDrug.indications },
      { label: '07. Usual Adult Dosage', value: activeDrug.adultDosage },
      { label: '08. Route of Administration', value: activeDrug.route },
      { label: '09. Pharmacokinetics', value: activeDrug.pharmacokinetics },
      { label: '10. Adverse Drug Reactions', value: activeDrug.adverseDrugReactions },
      { label: '11. Contraindications', value: activeDrug.contraindications },
      { label: '12. Drug Interactions', value: activeDrug.drugInteractions },
      { label: '13. Renal Dose Adjustment', value: activeDrug.renalDoseAdjustment },
      { label: '14. Hepatic Precautions', value: activeDrug.hepaticPrecautions },
      { label: '15. Monitoring Parameters', value: activeDrug.monitoringParameters },
      { label: '16. Patient Counselling', value: activeDrug.patientCounselling },
      { label: '17. Important Clinical Pearls', value: activeDrug.clinicalPearls },
    ];

    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3 no-print">
          <button
            onClick={() => setSelectedDrugId(null)}
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-navy-900 dark:hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Drug Database
          </button>
          <div className="flex items-center gap-2">
            <button
              onClick={() =>
                void toggleBookmark({
                  itemType: 'drug',
                  itemId: activeDrug.id,
                  title: activeDrug.genericName,
                  subtitle: activeDrug.drugClass,
                })
              }
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border text-xs font-semibold transition-colors ${
                fav
                  ? 'border-teal-600 bg-teal-50 dark:bg-teal-950/40 text-teal-800 dark:text-teal-300'
                  : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" fill={fav ? 'currentColor' : 'none'} />
              {fav ? 'Saved Favourite' : 'Save Favourite'}
            </button>
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-navy-900 dark:bg-teal-600 text-white text-xs font-semibold"
            >
              <Download className="w-3.5 h-3.5" />
              Print / PDF
            </button>
          </div>
        </div>

        <header className="space-y-2 pb-6 border-b border-slate-200 dark:border-slate-800">
          <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
            {activeDrug.category} · {activeDrug.drugClass}
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-white tracking-tight">
            {activeDrug.genericName}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {activeDrug.indications}
          </p>
        </header>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl divide-y divide-slate-100 dark:divide-slate-800">
          {fields.map((f) => (
            <div key={f.label} className="p-5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6">
              <dt className="md:col-span-4 text-xs font-semibold text-navy-900 dark:text-slate-100">
                {f.label}
              </dt>
              <dd className="md:col-span-8 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {f.value || '—'}
              </dd>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <header className="space-y-2 pb-6 border-b border-slate-200 dark:border-slate-800">
        <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
          Structured 17-Field Monographs & Side-by-Side Comparison
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-white tracking-tight">
          Drug Database
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-3xl">
          Search by generic drug name, drug class, therapeutic indication, or mechanism of action.
          Select up to 3 drugs to compare side by side.
        </p>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="relative flex-1 min-w-[260px] max-w-xl">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search generic name, drug class, indication, or MOA..."
            className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-sm text-navy-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>

        <button
          disabled={compareIds.length < 2}
          onClick={() => setShowCompareModal(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-teal-700 dark:bg-teal-600 text-white text-xs font-semibold disabled:opacity-40 hover:bg-teal-800 dark:hover:bg-teal-500 transition-colors"
        >
          <Columns className="w-4 h-4" />
          Compare Selected ({compareIds.length}/3)
        </button>
      </div>

      {/* Table View */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400">
              <tr>
                <th className="py-3.5 px-4 font-semibold">Compare</th>
                <th className="py-3.5 px-4 font-semibold">Generic Name</th>
                <th className="py-3.5 px-4 font-semibold">Drug Class</th>
                <th className="py-3.5 px-4 font-semibold">Route</th>
                <th className="py-3.5 px-4 font-semibold">Primary Indications</th>
                <th className="py-3.5 px-4 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filtered.map((drug) => {
                const checked = compareIds.includes(drug.id);
                const fav = isBookmarked('drug', drug.id);
                return (
                  <tr
                    key={drug.id}
                    className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
                  >
                    <td className="py-3.5 px-4">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleCompare(drug.id)}
                        aria-label={`Select ${drug.genericName} for comparison`}
                        className="w-4 h-4 rounded accent-teal-600 cursor-pointer"
                      />
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-navy-900 dark:text-white whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <span>{drug.genericName}</span>
                        {fav && <Bookmark className="w-3.5 h-3.5 text-teal-600" fill="currentColor" />}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-teal-700 dark:text-teal-400 whitespace-nowrap text-xs font-medium">
                      {drug.drugClass}
                    </td>
                    <td className="py-3.5 px-4 text-slate-600 dark:text-slate-400 text-xs whitespace-nowrap">
                      {drug.route}
                    </td>
                    <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300 text-xs max-w-md truncate">
                      {drug.indications}
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <button
                        onClick={() => setSelectedDrugId(drug.id)}
                        className="text-xs font-semibold text-navy-900 dark:text-teal-300 hover:underline"
                      >
                        View Profile →
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Side-by-Side Drug Comparison Modal */}
      {showCompareModal && comparedDrugs.length >= 2 && (
        <div className="fixed inset-0 z-50 bg-navy-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-5xl w-full max-h-[85vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800">
              <h2 className="text-lg font-bold text-navy-900 dark:text-white">
                Side-by-Side Drug Comparison
              </h2>
              <button
                onClick={() => setShowCompareModal(false)}
                className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="overflow-auto p-6">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-700">
                    <th className="py-3 pr-4 font-semibold text-slate-500 dark:text-slate-400 w-44">
                      Attribute
                    </th>
                    {comparedDrugs.map((d) => (
                      <th key={d.id} className="py-3 px-4 font-bold text-sm text-navy-900 dark:text-white">
                        {d.genericName}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {[
                    { k: 'drugClass', label: 'Drug Class' },
                    { k: 'mechanismOfAction', label: 'Mechanism of Action' },
                    { k: 'indications', label: 'Indications' },
                    { k: 'adultDosage', label: 'Adult Dosage' },
                    { k: 'pharmacokinetics', label: 'Pharmacokinetics' },
                    { k: 'adverseDrugReactions', label: 'Key ADRs' },
                    { k: 'contraindications', label: 'Contraindications' },
                    { k: 'drugInteractions', label: 'Drug Interactions' },
                    { k: 'renalDoseAdjustment', label: 'Renal Adjustment' },
                    { k: 'monitoringParameters', label: 'Monitoring' },
                  ].map((row) => (
                    <tr key={row.k} className="align-top">
                      <td className="py-3 pr-4 font-semibold text-slate-700 dark:text-slate-300">
                        {row.label}
                      </td>
                      {comparedDrugs.map((d) => (
                        <td key={d.id} className="py-3 px-4 text-slate-600 dark:text-slate-300 leading-relaxed">
                          {d[row.k as keyof DrugMonograph] as string}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
