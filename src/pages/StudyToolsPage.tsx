import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  ExternalLink,
  Pencil,
  RotateCw,
  User as UserIcon,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FLASHCARDS } from '../data/flashcards';

export const StudyToolsPage: React.FC = () => {
  const {
    diseases,
    drugs,
    cases,
    assets,
    bookmarks,
    progress,
    mcqAttempts,
    user,
    userProfile,
    profileSyncWarning,
    retryProfileSync,
    updateUserProfile,
    openDisease,
    openDrug,
    openCase,
    toggleBookmark,
  } = useApp();

  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [editingProfile, setEditingProfile] = useState(false);
  const [profName, setProfName] = useState('');
  const [profCollege, setProfCollege] = useState('');
  const [profYear, setProfYear] = useState('Pharm.D Student');
  const [profError, setProfError] = useState<string | null>(null);
  const [profSaving, setProfSaving] = useState(false);

  const startEditProfile = () => {
    setProfName(userProfile?.displayName || user?.displayName || '');
    setProfCollege(userProfile?.college || '');
    setProfYear(userProfile?.studyYear || 'Pharm.D Student');
    setProfError(null);
    setEditingProfile(true);
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfError(null);
    setProfSaving(true);
    const res = await updateUserProfile({
      displayName: profName,
      college: profCollege,
      studyYear: profYear,
    });
    setProfSaving(false);
    if (res.ok) {
      setEditingProfile(false);
    } else if (res.error) {
      setProfError(res.error);
    }
  };

  const completedDiseases = diseases.filter((d) => progress[d.id]?.completed).length;
  const completedCases = cases.filter((c) => progress[c.id]?.completed).length;
  const totalNotes = Object.values(progress).filter((p) => p.personalNote.trim().length > 0).length;

  const currentCard = FLASHCARDS[cardIdx];

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <header className="space-y-2 pb-6 border-b border-slate-200 dark:border-slate-800">
        <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
          Personal Learning Dashboard
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-white tracking-tight">
          Study Tools & Progress
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl">
          Track topic completion, review bookmarked monographs and favourite drugs, practice
          high-yield flashcards, and open saved study PDFs.
        </p>
      </header>

      {/* Saved Firebase Account Details */}
      {user && (
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-start gap-3.5 min-w-0">
              <div className="w-11 h-11 rounded-xl bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-900 flex items-center justify-center shrink-0">
                <UserIcon className="w-5 h-5 text-teal-700 dark:text-teal-400" />
              </div>
              <div className="space-y-0.5 min-w-0">
                <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
                  Saved Account Details
                </p>
                <h2 className="text-lg font-bold text-navy-900 dark:text-white truncate">
                  {userProfile?.displayName || user.displayName || 'Pharmacy Learner'}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 truncate">
                  {userProfile?.email || user.email}
                </p>
              </div>
            </div>
            {!editingProfile && (
              <button
                type="button"
                onClick={startEditProfile}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-navy-900 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shrink-0"
              >
                <Pencil className="w-3.5 h-3.5" />
                Edit Details
              </button>
            )}
          </div>

          {profileSyncWarning && (
            <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 text-xs text-amber-900 dark:text-amber-200">
              <div className="flex items-start gap-2 flex-1 min-w-[200px]">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{profileSyncWarning}</span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href="https://console.firebase.google.com/project/clinical-pharmd/firestore/databases/-default-/rules"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-amber-400 dark:border-amber-700 text-amber-900 dark:text-amber-100 font-semibold hover:bg-amber-100 dark:hover:bg-amber-900/40 transition-colors"
                >
                  Open Rules
                  <ExternalLink className="w-3 h-3" />
                </a>
                <button
                  type="button"
                  onClick={() => void retryProfileSync()}
                  className="px-3 py-1.5 rounded-md bg-amber-700 hover:bg-amber-800 text-white font-semibold transition-colors"
                >
                  Retry Sync
                </button>
              </div>
            </div>
          )}

          {editingProfile ? (
            <form onSubmit={(e) => void handleSaveProfile(e)} className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
              <input
                type="text"
                required
                maxLength={100}
                value={profName}
                onChange={(e) => setProfName(e.target.value)}
                placeholder="Full Name"
                className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-navy-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
              <input
                type="text"
                maxLength={160}
                value={profCollege}
                onChange={(e) => setProfCollege(e.target.value)}
                placeholder="College / University"
                className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-navy-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
              <select
                value={profYear}
                onChange={(e) => setProfYear(e.target.value)}
                className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-navy-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                <option value="Pharm.D Student">Pharm.D Student</option>
                <option value="1st Year Pharm.D">1st Year Pharm.D</option>
                <option value="2nd Year Pharm.D">2nd Year Pharm.D</option>
                <option value="3rd Year Pharm.D">3rd Year Pharm.D</option>
                <option value="4th Year Pharm.D">4th Year Pharm.D</option>
                <option value="5th Year Pharm.D">5th Year Pharm.D</option>
                <option value="6th Year / Intern">6th Year / Intern</option>
                <option value="Clinical Pharmacist">Clinical Pharmacist</option>
                <option value="Faculty / Educator">Faculty / Educator</option>
              </select>
              {profError && (
                <p className="md:col-span-3 text-xs text-red-600 dark:text-red-400">{profError}</p>
              )}
              <div className="md:col-span-3 flex items-center gap-2">
                <button
                  type="submit"
                  disabled={profSaving}
                  className="px-4 py-2 rounded-lg bg-teal-700 dark:bg-teal-600 text-white text-xs font-semibold hover:bg-teal-800 dark:hover:bg-teal-500 disabled:opacity-50"
                >
                  {profSaving ? 'Saving...' : 'Save Changes'}
                </button>
                <button
                  type="button"
                  onClick={() => setEditingProfile(false)}
                  className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs sm:text-sm">
              <div>
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">College / University</p>
                <p className="font-semibold text-navy-900 dark:text-white">
                  {userProfile?.college || 'Not added yet'}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Year / Role</p>
                <p className="font-semibold text-navy-900 dark:text-white">
                  {userProfile?.studyYear || 'Pharm.D Student'}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Sign-in Method</p>
                <p className="font-semibold text-navy-900 dark:text-white">
                  {userProfile?.provider === 'google.com' ? 'Google Account' : 'Email & Password'}
                </p>
              </div>
            </div>
          )}
        </section>
      )}

      {/* Progress KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-1">
          <p className="font-mono tabular-nums text-2xl font-bold text-navy-900 dark:text-white">
            {completedDiseases}/{diseases.length}
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-400">Diseases completed</p>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-1">
          <p className="font-mono tabular-nums text-2xl font-bold text-navy-900 dark:text-white">
            {completedCases}/{cases.length}
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-400">Clinical cases solved</p>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-1">
          <p className="font-mono tabular-nums text-2xl font-bold text-teal-700 dark:text-teal-400">
            {bookmarks.length}
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-400">Bookmarks & favourites</p>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-1">
          <p className="font-mono tabular-nums text-2xl font-bold text-navy-900 dark:text-white">
            {mcqAttempts.length} · {totalNotes} notes
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-400">Practice tests · saved notes</p>
        </div>
      </div>

      {/* Interactive Flashcards */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xl font-bold text-navy-900 dark:text-white">
            High-Yield Flashcards
          </h2>
          <span className="font-mono tabular-nums text-xs text-slate-500 dark:text-slate-400">
            Card {cardIdx + 1} / {FLASHCARDS.length}
          </span>
        </div>

        <button
          onClick={() => setFlipped((f) => !f)}
          className="w-full min-h-[220px] rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-teal-500/70 transition-all p-8 flex flex-col items-center justify-center text-center space-y-3"
        >
          <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
            {currentCard.subject} · {currentCard.category} · {flipped ? 'Answer' : 'Prompt'}
          </p>
          <p className="text-lg sm:text-xl font-semibold text-navy-900 dark:text-white max-w-2xl leading-relaxed">
            {flipped ? currentCard.back : currentCard.front}
          </p>
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 pt-2">
            <RotateCw className="w-3.5 h-3.5" />
            Click card to flip
          </span>
        </button>

        <div className="flex items-center justify-between">
          <button
            onClick={() => {
              setFlipped(false);
              setCardIdx((i) => (i - 1 + FLASHCARDS.length) % FLASHCARDS.length);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-navy-900 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Previous
          </button>
          <button
            onClick={() => {
              setFlipped(false);
              setCardIdx((i) => (i + 1) % FLASHCARDS.length);
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-navy-900 dark:bg-teal-600 text-white text-xs font-semibold hover:bg-navy-800 dark:hover:bg-teal-500"
          >
            Next Card
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* Bookmarks & Favourite Drugs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
          <h2 className="text-lg font-bold text-navy-900 dark:text-white flex items-center gap-2">
            <Bookmark className="w-4 h-4 text-teal-600" />
            Saved Bookmarks & Favourite Drugs
          </h2>
          {bookmarks.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              No bookmarks yet. Bookmark diseases, drugs, or clinical cases while studying to keep
              them handy here.
            </p>
          ) : (
            <ul className="divide-y divide-slate-100 dark:divide-slate-800">
              {bookmarks.map((bm) => (
                <li key={bm.id} className="py-3 flex items-center justify-between gap-3">
                  <button
                    onClick={() =>
                      bm.itemType === 'disease'
                        ? openDisease(bm.itemId)
                        : bm.itemType === 'drug'
                        ? openDrug(bm.itemId)
                        : openCase(bm.itemId)
                    }
                    className="text-left min-w-0 flex-1"
                  >
                    <p className="text-sm font-semibold text-navy-900 dark:text-white truncate hover:text-teal-700 dark:hover:text-teal-400">
                      {bm.title}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                      {bm.itemType} · {bm.subtitle || 'Saved item'}
                    </p>
                  </button>
                  <button
                    onClick={() =>
                      void toggleBookmark({
                        itemType: bm.itemType,
                        itemId: bm.itemId,
                        title: bm.title,
                        subtitle: bm.subtitle,
                      })
                    }
                    className="text-xs text-red-600 dark:text-red-400 hover:underline shrink-0"
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Personal Notes & Uploaded PDFs */}
        <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
          <h2 className="text-lg font-bold text-navy-900 dark:text-white flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-teal-600" />
            Study PDFs & Personal Notes
          </h2>
          {assets.length > 0 && (
            <div className="space-y-2 pb-3 border-b border-slate-100 dark:border-slate-800">
              {assets.map((asset) => (
                <a
                  key={asset.id}
                  href={asset.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/60 text-sm text-navy-900 dark:text-white hover:text-teal-700 dark:hover:text-teal-400"
                >
                  <span className="truncate font-medium">
                    {asset.title} · {asset.assetType.toUpperCase()}
                  </span>
                  <ExternalLink className="w-4 h-4 shrink-0" />
                </a>
              ))}
            </div>
          )}
          {totalNotes === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Open any disease monograph to record personal mnemonics and study notes.
            </p>
          ) : (
            <ul className="space-y-3">
              {Object.values(progress)
                .filter((p) => p.personalNote.trim())
                .map((p) => {
                  const label =
                    diseases.find((d) => d.id === p.topicId)?.title ||
                    drugs.find((d) => d.id === p.topicId)?.genericName ||
                    p.topicId;
                  return (
                    <li key={p.topicId} className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/60 space-y-1">
                      <button
                        onClick={() => openDisease(p.topicId)}
                        className="text-xs font-bold text-teal-700 dark:text-teal-400 hover:underline"
                      >
                        {label}
                      </button>
                      <p className="text-xs text-slate-700 dark:text-slate-300 line-clamp-3">
                        {p.personalNote}
                      </p>
                    </li>
                  );
                })}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
};
