import React, { useState } from 'react';
import {
  Bookmark,
  LogOut,
  Menu,
  Moon,
  Shield,
  Sun,
  User as UserIcon,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { NavRoute } from '../types';
import { BrandLogo } from './BrandLogo';

const NAV_ITEMS: { id: NavRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'pharmacotherapeutics', label: 'Pharmacotherapeutics' },
  { id: 'pharmacology', label: 'Pharmacology' },
  { id: 'cases', label: 'Clinical Cases' },
  { id: 'mcq', label: 'MCQ Practice' },
  { id: 'drugs', label: 'Drug Database' },
  { id: 'about', label: 'About Us' },
];

export const Header: React.FC = () => {
  const {
    route,
    setRoute,
    darkMode,
    toggleDarkMode,
    user,
    userProfile,
    isAdmin,
    openAuthModal,
    signOutUser,
  } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (id: NavRoute) => {
    setRoute(id);
    setMobileOpen(false);
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 no-print">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Zone 1: Brand Wordmark */}
        <button
          onClick={() => handleNav('home')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded-lg"
          aria-label="Clinical PharmD Home"
        >
          <BrandLogo className="w-8 h-8 shrink-0" />
          <span className="font-display font-bold text-lg tracking-tight text-navy-900 dark:text-white whitespace-nowrap shrink-0">
            Clinical PharmD
          </span>
        </button>

        {/* Zone 2: Primary Nav Links (Desktop) */}
        <nav className="hidden xl:flex items-center gap-5" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const active = route === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded ${
                  active
                    ? 'text-teal-700 dark:text-teal-400'
                    : 'text-slate-600 dark:text-slate-300 hover:text-navy-900 dark:hover:text-white'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute left-0 right-0 -bottom-[21px] h-0.5 bg-teal-600 dark:bg-teal-400" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Utility Icons + Account */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Study Hub / Bookmarks */}
          <button
            onClick={() => handleNav('study-tools')}
            title="Study Tools & Progress"
            aria-label="Study Tools & Progress"
            className={`hidden sm:flex w-10 h-10 rounded-lg items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 shrink-0 ${
              route === 'study-tools'
                ? 'bg-teal-50 dark:bg-slate-800 text-teal-700 dark:text-teal-400'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Bookmark className="w-[18px] h-[18px]" />
          </button>

          {/* Light/Dark Theme Toggle */}
          <button
            onClick={toggleDarkMode}
            title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-10 h-10 rounded-lg flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 shrink-0"
          >
            {darkMode ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
          </button>

          {/* Account / Sign In */}
          {user ? (
            <div className="relative">
              <button
                onClick={() => setMenuOpen((o) => !o)}
                className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
              >
                <UserIcon className="w-4 h-4 text-teal-700 dark:text-teal-400" />
                <span className="hidden sm:inline text-xs font-medium text-navy-900 dark:text-slate-100 max-w-[100px] truncate">
                  {user.displayName?.split(' ')[0] || 'Account'}
                </span>
              </button>
              {menuOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
                  <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-lg py-2 z-20">
                    <div className="px-4 py-2.5 border-b border-slate-100 dark:border-slate-800 space-y-0.5">
                      <p className="text-sm font-semibold text-navy-900 dark:text-white truncate">
                        {userProfile?.displayName || user.displayName || 'Pharmacy Learner'}
                      </p>
                      {(userProfile?.email || user.email) && (
                        <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                          {userProfile?.email || user.email}
                        </p>
                      )}
                      <p className="text-[11px] font-medium text-teal-700 dark:text-teal-400 truncate">
                        {isAdmin ? 'Administrator' : userProfile?.studyYear || 'Pharm.D Student'}
                        {userProfile?.college ? ` · ${userProfile.college}` : ''}
                      </p>
                    </div>
                    <button
                      onClick={() => handleNav('study-tools')}
                      className="w-full px-4 py-2 text-left text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2.5"
                    >
                      <Bookmark className="w-4 h-4 text-teal-600" />
                      My Progress & Bookmarks
                    </button>
                    {isAdmin && (
                      <button
                        onClick={() => handleNav('admin')}
                        className="w-full px-4 py-2 text-left text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-2.5"
                      >
                        <Shield className="w-4 h-4 text-navy-700 dark:text-teal-400" />
                        Admin Portal
                      </button>
                    )}
                    <button
                      onClick={() => {
                        setMenuOpen(false);
                        void signOutUser();
                      }}
                      className="w-full px-4 py-2 text-left text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 flex items-center gap-2.5 border-t border-slate-100 dark:border-slate-800 mt-1 pt-2"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </div>
                </>
              )}
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => openAuthModal('login')}
                className="inline-flex items-center px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-navy-900 dark:text-slate-100 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
              >
                Log In
              </button>
              <button
                type="button"
                onClick={() => openAuthModal('signup')}
                className="inline-flex items-center px-3.5 py-2 rounded-lg bg-navy-900 dark:bg-teal-600 text-white text-xs font-semibold hover:bg-navy-800 dark:hover:bg-teal-500 transition-colors whitespace-nowrap shrink-0"
              >
                Sign Up
              </button>
            </div>
          )}

          {/* Mobile Drawer Trigger */}
          <button
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle navigation menu"
            className="xl:hidden w-10 h-10 rounded-lg flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 px-4 py-4 space-y-1">
          {NAV_ITEMS.map((item) => {
            const active = route === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  active
                    ? 'bg-teal-50 dark:bg-teal-950/40 text-teal-800 dark:text-teal-300'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            onClick={() => handleNav('study-tools')}
            className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            Study Tools & Progress
          </button>
          {isAdmin && (
            <button
              onClick={() => handleNav('admin')}
              className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-navy-900 dark:text-teal-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              Admin Portal
            </button>
          )}
          <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2">
            {user ? (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  void signOutUser();
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg border border-red-200 dark:border-red-900/60 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 text-sm font-semibold transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Sign Out ({userProfile?.displayName?.split(' ')[0] || user.displayName?.split(' ')[0] || 'Account'})
              </button>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      openAuthModal('login');
                    }}
                    className="py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-navy-900 dark:text-slate-100 text-sm font-semibold"
                  >
                    Log In
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      openAuthModal('signup');
                    }}
                    className="py-2.5 rounded-lg bg-navy-900 dark:bg-teal-600 text-white text-sm font-semibold"
                  >
                    Sign Up
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
