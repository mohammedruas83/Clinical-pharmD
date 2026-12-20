import React, { useState } from 'react';
import {
  AlertCircle,
  Building2,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Eye,
  EyeOff,
  GraduationCap,
  Lock,
  Mail,
  Moon,
  ShieldCheck,
  Sun,
  User as UserIcon,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { firebaseConfig } from '../lib/firebase';
import { BrandLogo } from '../components/BrandLogo';
import { RxMortar3DCard } from '../components/RxMortar3DCard';

export const AuthGatePage: React.FC = () => {
  const {
    darkMode,
    toggleDarkMode,
    signInWithGoogle,
    signInWithEmail,
    signUpWithEmail,
    resetPassword,
    setRoute,
  } = useApp();

  const [mode, setMode] = useState<'login' | 'signup' | 'forgot'>('login');
  const [name, setName] = useState('');
  const [college, setCollege] = useState('');
  const [studyYear, setStudyYear] = useState('Pharm.D Student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [copiedDomain, setCopiedDomain] = useState(false);

  const switchMode = (next: 'login' | 'signup' | 'forgot') => {
    setMode(next);
    setError(null);
    setNotice(null);
  };

  const handleGoogle = async () => {
    setError(null);
    setNotice(null);
    setBusy(true);
    try {
      const res = await signInWithGoogle();
      if (!res.ok) setError(res.error || 'Could not sign in with Google.');
    } finally {
      setBusy(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setNotice(null);
    setBusy(true);
    try {
      if (mode === 'forgot') {
        if (!email.trim()) {
          setError('Enter your email address first.');
          return;
        }
        const res = await resetPassword(email);
        if (res.ok) {
          setNotice('Password reset link sent. Please check your email inbox.');
        } else {
          setError(res.error || 'Could not send reset email.');
        }
        return;
      }

      if (mode === 'signup') {
        if (!name.trim()) {
          setError('Please enter your full name.');
          return;
        }
        if (password.length < 6) {
          setError('Password must be at least 6 characters.');
          return;
        }
        const res = await signUpWithEmail(name, email, password, { college, studyYear });
        if (!res.ok) setError(res.error || 'Could not create account.');
        return;
      }

      const res = await signInWithEmail(email, password);
      if (!res.ok) setError(res.error || 'Could not log in.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-[100dvh] bg-gradient-to-br from-[#06111e] via-[#0a1e30] to-[#0b2f38] text-white flex flex-col">
      {/* Minimal Top Bar: Brand + Theme Toggle Only */}
      <header className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <BrandLogo className="w-8 h-8 shrink-0" />
          <span className="font-display font-bold text-lg tracking-tight text-white">
            Clinical PharmD
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setRoute('admin')}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 text-xs font-medium text-teal-200 transition-colors"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            Admin Portal
          </button>
          <button
            type="button"
            onClick={toggleDarkMode}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-10 h-10 rounded-lg border border-white/15 bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-200 transition-colors"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Main Centered Split Dashboard */}
      <main className="flex-1 w-full max-w-[1280px] mx-auto px-5 sm:px-8 py-6 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left on desktop / Below login on mobile: 3D Clinical Pharmacist Showcase */}
        <section className="order-2 lg:order-1 lg:col-span-6 space-y-6 text-center lg:text-left">
          <div className="space-y-3">
            <p className="text-xs font-semibold tracking-wide text-teal-300">
              Clinical Pharmacy Learning Platform
            </p>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.1] text-white">
              Learn Drugs. Understand Diseases. Think Clinically.
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Sign up or log in to enter your Pharm.D dashboard with 3D chapter visuals,
              detailed notes, PDF downloads, and 60-MCQ clinical sessions.
            </p>
          </div>

          <div className="max-w-lg mx-auto lg:mx-0">
            <RxMortar3DCard compact />
          </div>

          <p className="text-xs text-slate-400 font-mono tabular-nums">
            46 Disease Chapters · 13 Pharmacology Units · 3,180+ MCQs
          </p>
        </section>

        {/* Right on desktop / First on mobile: Sign Up & Log In Card */}
        <section className="order-1 lg:order-2 lg:col-span-6 flex justify-center lg:justify-end">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-white/15 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden">
            <div className="px-6 pt-6 pb-4 border-b border-slate-100 dark:border-slate-800 space-y-1">
              <h2 className="text-xl font-bold text-navy-900 dark:text-white tracking-tight">
                {mode === 'login'
                  ? 'Log In to Continue'
                  : mode === 'signup'
                  ? 'Create Your Account'
                  : 'Reset Your Password'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {mode === 'forgot'
                  ? 'We will email you a secure password reset link.'
                  : 'Access opens the full home dashboard and every chapter.'}
              </p>
            </div>

            <div className="p-6 space-y-5">
              {/* Segmented Tabs */}
              {mode !== 'forgot' && (
                <div className="grid grid-cols-2 p-1 rounded-xl bg-slate-100 dark:bg-slate-800 gap-1">
                  <button
                    type="button"
                    onClick={() => switchMode('login')}
                    className={`py-2.5 rounded-lg text-xs font-semibold transition-colors ${
                      mode === 'login'
                        ? 'bg-white dark:bg-slate-900 text-navy-900 dark:text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-navy-900 dark:hover:text-white'
                    }`}
                  >
                    Log In
                  </button>
                  <button
                    type="button"
                    onClick={() => switchMode('signup')}
                    className={`py-2.5 rounded-lg text-xs font-semibold transition-colors ${
                      mode === 'signup'
                        ? 'bg-white dark:bg-slate-900 text-navy-900 dark:text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-navy-900 dark:hover:text-white'
                    }`}
                  >
                    Sign Up
                  </button>
                </div>
              )}

              {/* Alerts */}
              {error && (
                <div className="space-y-2.5 p-3 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 text-xs text-red-700 dark:text-red-300">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span className="break-words">{error}</span>
                  </div>
                  {error.includes('Authorized domains') && typeof window !== 'undefined' && (
                    <div className="flex flex-wrap items-center gap-2 pl-6">
                      <button
                        type="button"
                        onClick={() => {
                          void navigator.clipboard
                            ?.writeText(window.location.hostname)
                            .then(() => {
                              setCopiedDomain(true);
                              setTimeout(() => setCopiedDomain(false), 2000);
                            })
                            .catch(() => {});
                        }}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-red-300 dark:border-red-800 bg-white dark:bg-red-950/70 text-[11px] font-semibold text-red-800 dark:text-red-200 hover:bg-red-100/70"
                      >
                        {copiedDomain ? (
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                        {copiedDomain ? 'Domain Copied' : 'Copy Domain'}
                      </button>
                      <a
                        href={`https://console.firebase.google.com/project/${firebaseConfig.projectId}/authentication/settings`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-red-700 text-white text-[11px] font-semibold hover:bg-red-800"
                      >
                        Open Authorized Domains
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  )}
                </div>
              )}
              {notice && (
                <div className="flex items-start gap-2 p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 text-xs text-emerald-800 dark:text-emerald-300">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{notice}</span>
                </div>
              )}

              {/* Direct Google Login */}
              {mode !== 'forgot' && (
                <>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => void handleGoogle()}
                    className="w-full min-h-[46px] px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-sm font-semibold text-navy-900 dark:text-white flex items-center justify-center gap-3 transition-colors disabled:opacity-50 touch-manipulation"
                  >
                    <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fill="#4285F4"
                        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
                      />
                    </svg>
                    <span>Continue with Google</span>
                  </button>

                  <div className="relative flex items-center py-0.5">
                    <div className="flex-1 border-t border-slate-200 dark:border-slate-700" />
                    <span className="px-3 text-[11px] font-medium uppercase tracking-wider text-slate-400">
                      or
                    </span>
                    <div className="flex-1 border-t border-slate-200 dark:border-slate-700" />
                  </div>
                </>
              )}

              {/* Form */}
              <form onSubmit={(e) => void handleSubmit(e)} className="space-y-3.5">
                {mode === 'signup' && (
                  <>
                    <div className="space-y-1">
                      <label htmlFor="gate-name" className="text-xs font-medium text-slate-700 dark:text-slate-300">
                        Full Name
                      </label>
                      <div className="relative">
                        <UserIcon className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          id="gate-name"
                          type="text"
                          required
                          autoComplete="name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Enter your full name"
                          className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-base sm:text-sm text-navy-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label htmlFor="gate-college" className="text-xs font-medium text-slate-700 dark:text-slate-300">
                          College / University
                        </label>
                        <div className="relative">
                          <Building2 className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                          <input
                            id="gate-college"
                            type="text"
                            maxLength={160}
                            value={college}
                            onChange={(e) => setCollege(e.target.value)}
                            placeholder="Optional"
                            className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-base sm:text-sm text-navy-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label htmlFor="gate-year" className="text-xs font-medium text-slate-700 dark:text-slate-300">
                          Year / Role
                        </label>
                        <div className="relative">
                          <GraduationCap className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <select
                            id="gate-year"
                            value={studyYear}
                            onChange={(e) => setStudyYear(e.target.value)}
                            className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-base sm:text-sm text-navy-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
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
                        </div>
                      </div>
                    </div>
                  </>
                )}

                <div className="space-y-1">
                  <label htmlFor="gate-email" className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      id="gate-email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      autoCapitalize="none"
                      autoCorrect="off"
                      spellCheck={false}
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="student@university.edu"
                      className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-base sm:text-sm text-navy-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                </div>

                {mode !== 'forgot' && (
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <label htmlFor="gate-password" className="text-xs font-medium text-slate-700 dark:text-slate-300">
                        Password
                      </label>
                      {mode === 'login' && (
                        <button
                          type="button"
                          onClick={() => switchMode('forgot')}
                          className="text-xs font-medium text-teal-700 dark:text-teal-400 hover:underline"
                        >
                          Forgot password?
                        </button>
                      )}
                    </div>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        id="gate-password"
                        type={showPassword ? 'text' : 'password'}
                        autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                        autoCapitalize="none"
                        autoCorrect="off"
                        spellCheck={false}
                        required
                        minLength={6}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder={mode === 'signup' ? 'At least 6 characters' : 'Enter your password'}
                        className="w-full pl-9 pr-10 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-base sm:text-sm text-navy-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((s) => !s)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={busy}
                  className="w-full py-2.5 rounded-lg bg-teal-700 dark:bg-teal-600 text-white text-sm font-semibold hover:bg-teal-800 dark:hover:bg-teal-500 transition-colors disabled:opacity-50"
                >
                  {busy
                    ? 'Please wait...'
                    : mode === 'login'
                    ? 'Log In & Open Dashboard'
                    : mode === 'signup'
                    ? 'Sign Up & Open Dashboard'
                    : 'Send Reset Link'}
                </button>
              </form>

              <p className="text-center text-xs text-slate-500 dark:text-slate-400">
                {mode === 'forgot' ? (
                  <button
                    type="button"
                    onClick={() => switchMode('login')}
                    className="font-semibold text-teal-700 dark:text-teal-400 hover:underline"
                  >
                    ← Back to Log In
                  </button>
                ) : mode === 'login' ? (
                  <>
                    New to Clinical PharmD?{' '}
                    <button
                      type="button"
                      onClick={() => switchMode('signup')}
                      className="font-semibold text-teal-700 dark:text-teal-400 hover:underline"
                    >
                      Sign Up free
                    </button>
                  </>
                ) : (
                  <>
                    Already have an account?{' '}
                    <button
                      type="button"
                      onClick={() => switchMode('login')}
                      className="font-semibold text-teal-700 dark:text-teal-400 hover:underline"
                    >
                      Log In
                    </button>
                  </>
                )}
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};
