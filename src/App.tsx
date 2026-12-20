/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { BrandLogo } from './components/BrandLogo';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { AuthGatePage } from './pages/AuthGatePage';
import { AdminPortalLogin } from './components/AdminPortalLogin';
import { HomePage } from './pages/HomePage';
import { PharmacotherapeuticsPage } from './pages/PharmacotherapeuticsPage';
import { PharmacologyPage } from './pages/PharmacologyPage';
import { ClinicalCasesPage } from './pages/ClinicalCasesPage';
import { McqPracticePage } from './pages/McqPracticePage';
import { DrugDatabasePage } from './pages/DrugDatabasePage';
import { StudyToolsPage } from './pages/StudyToolsPage';
import { AboutPage } from './pages/AboutPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';

const AppShell: React.FC = () => {
  const { route, toast, user, authReady } = useApp();

  const renderPage = () => {
    switch (route) {
      case 'home':
        return <HomePage />;
      case 'pharmacotherapeutics':
        return <PharmacotherapeuticsPage />;
      case 'pharmacology':
        return <PharmacologyPage />;
      case 'cases':
        return <ClinicalCasesPage />;
      case 'mcq':
        return <McqPracticePage />;
      case 'drugs':
        return <DrugDatabasePage />;
      case 'study-tools':
        return <StudyToolsPage />;
      case 'about':
        return <AboutPage />;
      case 'admin':
        return <AdminDashboardPage />;
      default:
        return <HomePage />;
    }
  };

  if (!authReady) {
    return (
      <div className="min-h-[100dvh] bg-[#06111e] text-white flex flex-col items-center justify-center gap-4">
        <BrandLogo className="w-11 h-11" />
        <p className="text-sm font-medium text-slate-300">Loading Clinical PharmD...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <>
        {route === 'admin' ? <AdminPortalLogin /> : <AuthGatePage />}
        {toast && (
          <div
            role="status"
            className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-xl bg-teal-700 text-white text-sm font-medium shadow-lg no-print"
          >
            {toast}
          </div>
        )}
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      <Header />
      <main className="flex-1">{renderPage()}</main>
      <Footer />
      {toast && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-xl bg-navy-900 dark:bg-teal-600 text-white text-sm font-medium shadow-lg no-print"
        >
          {toast}
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <AppShell />
      </AppProvider>
    </ErrorBoundary>
  );
}
