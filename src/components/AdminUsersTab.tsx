import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { collection, getDocs, limit, orderBy, query } from 'firebase/firestore';
import {
  Activity,
  AlertTriangle,
  Check,
  Clock,
  Copy,
  Download,
  ExternalLink,
  RefreshCw,
  Search,
  UserCheck,
  Users,
} from 'lucide-react';
import { OperationType, db, firebaseConfig, logFirestoreError } from '../lib/firebase';
import { LoginLogEntry, UserProfileData } from '../types';

const RULES_CONSOLE_URL = `https://console.firebase.google.com/project/${firebaseConfig.projectId}/firestore/databases/-default-/rules`;

const QUICK_ADMIN_RULES = `rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function isSignedIn() { return request.auth != null; }
    function isOwner(uid) { return isSignedIn() && request.auth.uid == uid; }
    function isAdmin() {
      return isSignedIn() && (
        request.auth.uid == 'gw7TPTozBLcn8UX1yotmkE1Ct862' ||
        (request.auth.token.email_verified == true && request.auth.token.email == 'mohammedmoit2002@gmail.com') ||
        exists(/databases/$(database)/documents/admins/$(request.auth.uid))
      );
    }

    match /admins/{uid} {
      allow get: if isOwner(uid) || isAdmin();
      allow list, write: if isAdmin();
    }

    match /users/{uid} {
      allow get: if isOwner(uid) || isAdmin();
      allow list: if isAdmin();
      allow create: if isOwner(uid)
        && request.resource.data.uid == request.auth.uid
        && request.resource.data.role in ['student', 'professional']
        && request.resource.data.createdAt == request.time
        && request.resource.data.updatedAt == request.time;
      allow update: if isAdmin() || (
        isOwner(uid)
        && request.resource.data.uid == resource.data.uid
        && request.resource.data.createdAt == resource.data.createdAt
        && request.resource.data.role == resource.data.role
        && request.resource.data.updatedAt == request.time
      );
      allow delete: if isAdmin();

      match /private/{docId} {
        allow get: if isOwner(uid) || isAdmin();
        allow list: if isAdmin();
        allow create, update: if isOwner(uid) && request.resource.data.uid == request.auth.uid;
        allow delete: if isAdmin();
      }
      match /bookmarks/{id} { allow get, list, delete: if isOwner(uid) || isAdmin(); allow create: if isOwner(uid) && request.resource.data.uid == request.auth.uid; }
      match /progress/{id} { allow get, list, delete: if isOwner(uid) || isAdmin(); allow create, update: if isOwner(uid) && request.resource.data.uid == request.auth.uid; }
      match /mcqAttempts/{id} { allow get, list, delete: if isOwner(uid) || isAdmin(); allow create: if isOwner(uid) && request.resource.data.uid == request.auth.uid; }
    }

    match /loginLogs/{logId} {
      allow get, list, delete: if isAdmin();
      allow create: if isSignedIn()
        && request.resource.data.id == logId
        && request.resource.data.uid == request.auth.uid
        && request.resource.data.eventType in ['login', 'signup']
        && request.resource.data.displayName is string
        && request.resource.data.displayName.size() >= 1
        && request.resource.data.displayName.size() <= 100
        && request.resource.data.createdAt == request.time;
      allow update: if false;
    }

    match /topics/{id} { allow read: if resource.data.published == true || isAdmin(); allow write: if isAdmin(); }
    match /drugs/{id} { allow read: if resource.data.published == true || isAdmin(); allow write: if isAdmin(); }
    match /clinicalCases/{id} { allow read: if resource.data.published == true || isAdmin(); allow write: if isAdmin(); }
    match /mcqs/{id} { allow read: if resource.data.published == true || isAdmin(); allow write: if isAdmin(); }
    match /assets/{id} { allow read: if resource.data.published == true || isAdmin(); allow write: if isAdmin(); }

    match /paidAccess/{uid} {
      allow get: if isOwner(uid) || isAdmin();
      allow list, write: if isAdmin();
    }
    match /paymentRequests/{reqId} {
      allow get, list: if isSignedIn() && (resource.data.uid == request.auth.uid || isAdmin());
      allow create: if isSignedIn() && request.resource.data.uid == request.auth.uid && request.resource.data.status == 'pending';
      allow update, delete: if isAdmin();
    }
  }
}`;

type UsersViewMode = 'directory' | 'activity';

const formatDateTime = (iso?: string): string => {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
};

const formatRelative = (iso?: string): string => {
  if (!iso) return 'Never';
  const ts = new Date(iso).getTime();
  if (Number.isNaN(ts)) return '—';
  const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
  if (diffSec < 60) return 'Just now';
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
  if (diffSec < 86400 * 30) return `${Math.floor(diffSec / 86400)}d ago`;
  return `${Math.floor(diffSec / (86400 * 30))}mo ago`;
};

const csvCell = (val: unknown): string => {
  const s = String(val ?? '');
  const safe = /^[=+\-@\t\r]/.test(s) ? `'${s}` : s;
  return `"${safe.replace(/"/g, '""')}"`;
};

export const AdminUsersTab: React.FC = () => {
  const [viewMode, setViewMode] = useState<UsersViewMode>('directory');
  const [users, setUsers] = useState<UserProfileData[]>([]);
  const [logs, setLogs] = useState<LoginLogEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [logsPermissionNote, setLogsPermissionNote] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [yearFilter, setYearFilter] = useState('all');
  const [copiedUid, setCopiedUid] = useState<string | null>(null);
  const [rulesCopied, setRulesCopied] = useState(false);

  const handleCopyRules = async () => {
    try {
      await navigator.clipboard.writeText(QUICK_ADMIN_RULES);
      setRulesCopied(true);
      setTimeout(() => setRulesCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const loadData = useCallback(async () => {
    setLoading(true);
    setErrorMsg(null);
    setLogsPermissionNote(null);
    let usersDenied = false;

    try {
      const usersSnap = await getDocs(query(collection(db, 'users'), limit(200)));
      const userRows: UserProfileData[] = usersSnap.docs
        .map((d) => {
          const data = d.data();
          const createdIso = data.createdAt?.toDate ? data.createdAt.toDate().toISOString() : undefined;
          const lastLoginIso = data.lastLoginAt?.toDate
            ? data.lastLoginAt.toDate().toISOString()
            : data.updatedAt?.toDate
            ? data.updatedAt.toDate().toISOString()
            : undefined;
          return {
            uid: String(data.uid || d.id),
            displayName: String(data.displayName || 'Pharmacy Student'),
            email: String(data.email || ''),
            college: String(data.college || ''),
            studyYear: String(data.studyYear || 'Pharm.D Student'),
            photoURL: String(data.photoURL || ''),
            provider: String(data.provider || 'password'),
            role: (data.role === 'admin' || data.role === 'professional'
              ? data.role
              : 'student') as UserProfileData['role'],
            theme: (data.theme === 'dark' ? 'dark' : 'light') as 'light' | 'dark',
            createdAtIso: createdIso,
            lastLoginAtIso: lastLoginIso,
          };
        })
        .sort((a, b) => (b.lastLoginAtIso || '').localeCompare(a.lastLoginAtIso || ''));
      setUsers(userRows);
    } catch (err) {
      logFirestoreError(err, OperationType.LIST, 'users');
      const code = (err as { code?: string })?.code || '';
      usersDenied = code === 'permission-denied';
      setErrorMsg(
        usersDenied
          ? `Firestore rules in "${firebaseConfig.projectId}" do not yet allow admin listing of users or creating loginLogs. Click "Copy Rules", open Firebase Console → Rules, paste & Publish, then click Retry.`
          : 'Could not load registered users from Firestore. Check your connection and try again.'
      );
    }

    if (usersDenied) {
      setLoading(false);
      return;
    }

    try {
      const logsSnap = await getDocs(
        query(collection(db, 'loginLogs'), orderBy('createdAt', 'desc'), limit(200))
      );
      const logRows: LoginLogEntry[] = logsSnap.docs.map((d) => {
        const data = d.data();
        const createdIso = data.createdAt?.toDate ? data.createdAt.toDate().toISOString() : '';
        return {
          id: String(data.id || d.id),
          uid: String(data.uid || ''),
          displayName: String(data.displayName || 'Pharmacy Student'),
          email: String(data.email || ''),
          college: String(data.college || ''),
          studyYear: String(data.studyYear || ''),
          eventType: data.eventType === 'signup' ? 'signup' : 'login',
          device: String(data.device || 'Web Browser'),
          createdAtIso: createdIso,
        };
      });
      setLogs(logRows);
    } catch (err) {
      logFirestoreError(err, OperationType.LIST, 'loginLogs');
      const code = (err as { code?: string })?.code || '';
      setLogsPermissionNote(
        code === 'permission-denied'
          ? 'Login history log (/loginLogs) is blocked by your current Firestore rules. Publish the updated firestore.rules to record and view every sign-in event.'
          : 'Login history entries could not be loaded right now.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const loginCountByUid = useMemo(() => {
    const map: Record<string, number> = {};
    logs.forEach((l) => {
      if (l.uid) map[l.uid] = (map[l.uid] || 0) + 1;
    });
    return map;
  }, [logs]);

  const yearOptions = useMemo(() => {
    const set = new Set<string>();
    users.forEach((u) => {
      if (u.studyYear) set.add(u.studyYear);
    });
    return Array.from(set).sort();
  }, [users]);

  const metrics = useMemo(() => {
    const now = Date.now();
    const dayMs = 86400 * 1000;
    const active24h = users.filter((u) => u.lastLoginAtIso && now - new Date(u.lastLoginAtIso).getTime() <= dayMs).length;
    const active7d = users.filter((u) => u.lastLoginAtIso && now - new Date(u.lastLoginAtIso).getTime() <= 7 * dayMs).length;
    return {
      totalUsers: users.length,
      active24h,
      active7d,
      totalLogins: logs.length,
    };
  }, [users, logs]);

  const q = searchQuery.trim().toLowerCase();

  const filteredUsers = useMemo(() => {
    return users.filter((u) => {
      if (yearFilter !== 'all' && u.studyYear !== yearFilter) return false;
      if (!q) return true;
      return (
        u.displayName.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.college.toLowerCase().includes(q) ||
        u.studyYear.toLowerCase().includes(q) ||
        u.uid.toLowerCase().includes(q)
      );
    });
  }, [users, yearFilter, q]);

  const filteredLogs = useMemo(() => {
    return logs.filter((l) => {
      if (yearFilter !== 'all' && l.studyYear !== yearFilter) return false;
      if (!q) return true;
      return (
        l.displayName.toLowerCase().includes(q) ||
        l.email.toLowerCase().includes(q) ||
        l.college.toLowerCase().includes(q) ||
        l.device.toLowerCase().includes(q) ||
        l.uid.toLowerCase().includes(q)
      );
    });
  }, [logs, yearFilter, q]);

  const handleCopyUid = async (uid: string) => {
    try {
      await navigator.clipboard.writeText(uid);
      setCopiedUid(uid);
      setTimeout(() => setCopiedUid((prev) => (prev === uid ? null : prev)), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleExportCsv = () => {
    const rows =
      viewMode === 'directory'
        ? [
            ['Name', 'Email', 'College', 'Year/Role', 'Account Role', 'Joined', 'Last Login', 'Recorded Sign-Ins', 'UID'],
            ...filteredUsers.map((u) => [
              u.displayName,
              u.email,
              u.college,
              u.studyYear,
              u.role,
              formatDateTime(u.createdAtIso),
              formatDateTime(u.lastLoginAtIso),
              loginCountByUid[u.uid] || 0,
              u.uid,
            ]),
          ]
        : [
            ['Name', 'Email', 'Event', 'College', 'Year/Role', 'Device', 'Timestamp', 'UID'],
            ...filteredLogs.map((l) => [
              l.displayName,
              l.email,
              l.eventType === 'signup' ? 'Sign Up' : 'Sign In',
              l.college,
              l.studyYear,
              l.device,
              formatDateTime(l.createdAtIso),
              l.uid,
            ]),
          ];

    const csv = rows.map((r) => r.map(csvCell).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download =
      viewMode === 'directory'
        ? `clinical-pharmd-users-${new Date().toISOString().slice(0, 10)}.csv`
        : `clinical-pharmd-login-logs-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-2">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-medium">Registered Users</span>
            <Users className="w-4 h-4 text-teal-600 dark:text-teal-400" />
          </div>
          <p className="text-2xl font-bold font-mono tabular-nums text-navy-900 dark:text-white">
            {loading ? '—' : metrics.totalUsers}
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-2">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-medium">Logged In (24h)</span>
            <Clock className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          </div>
          <p className="text-2xl font-bold font-mono tabular-nums text-navy-900 dark:text-white">
            {loading ? '—' : metrics.active24h}
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-2">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-medium">Active (7 Days)</span>
            <UserCheck className="w-4 h-4 text-sky-600 dark:text-sky-400" />
          </div>
          <p className="text-2xl font-bold font-mono tabular-nums text-navy-900 dark:text-white">
            {loading ? '—' : metrics.active7d}
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-2">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-medium">Login Events</span>
            <Activity className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          </div>
          <p className="text-2xl font-bold font-mono tabular-nums text-navy-900 dark:text-white">
            {loading ? '—' : metrics.totalLogins}
          </p>
        </div>
      </div>

      {/* Warning Banners */}
      {errorMsg && (
        <div className="p-5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 space-y-3">
          <div className="flex items-start gap-2.5 text-xs text-amber-900 dark:text-amber-200 leading-relaxed">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
            <div className="space-y-1.5">
              <p className="font-semibold">
                Publish Updated Rules in Firebase Console ({firebaseConfig.projectId})
              </p>
              <p>{errorMsg}</p>
              <ol className="list-decimal list-inside space-y-0.5 text-amber-800 dark:text-amber-300">
                <li>Click <strong>Copy Rules</strong> below.</li>
                <li>Click <strong>Open Rules</strong>, replace everything in the editor, and click <strong>Publish</strong>.</li>
                <li>Wait ~5 seconds, then click <strong>Retry</strong>.</li>
              </ol>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => void handleCopyRules()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-amber-300 dark:border-amber-700 bg-white dark:bg-amber-950/60 text-xs font-semibold text-amber-900 dark:text-amber-100 hover:bg-amber-100/70"
            >
              {rulesCopied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              {rulesCopied ? 'Copied Rules' : 'Copy Rules'}
            </button>
            <a
              href={RULES_CONSOLE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-700 text-white text-xs font-semibold hover:bg-amber-800"
            >
              Open Rules
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={() => void loadData()}
              className="px-3 py-1.5 rounded-lg border border-amber-300 dark:border-amber-700 text-xs font-semibold text-amber-900 dark:text-amber-100 hover:bg-amber-100/70 dark:hover:bg-amber-900/40"
            >
              Retry
            </button>
          </div>
        </div>
      )}

      {!errorMsg && logsPermissionNote && (
        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-700 dark:text-slate-300">
          <div className="flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
            <span>{logsPermissionNote}</span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => void handleCopyRules()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-navy-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {rulesCopied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              {rulesCopied ? 'Copied' : 'Copy Rules'}
            </button>
            <a
              href={RULES_CONSOLE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-navy-900 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              Open Rules
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}

      {/* Controls Bar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-slate-800 gap-1 w-fit">
            <button
              type="button"
              onClick={() => setViewMode('directory')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                viewMode === 'directory'
                  ? 'bg-white dark:bg-slate-900 text-navy-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-navy-900 dark:hover:text-white'
              }`}
            >
              Logged-In Users ({filteredUsers.length})
            </button>
            <button
              type="button"
              onClick={() => setViewMode('activity')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                viewMode === 'activity'
                  ? 'bg-white dark:bg-slate-900 text-navy-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-navy-900 dark:hover:text-white'
              }`}
            >
              Login History ({filteredLogs.length})
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 sm:flex-initial sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search name, email, college..."
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-navy-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            {yearOptions.length > 0 && (
              <select
                value={yearFilter}
                onChange={(e) => setYearFilter(e.target.value)}
                aria-label="Filter by year or role"
                className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs text-navy-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                <option value="all">All Years / Roles</option>
                {yearOptions.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            )}

            <button
              type="button"
              onClick={handleExportCsv}
              disabled={loading || (viewMode === 'directory' ? filteredUsers.length === 0 : filteredLogs.length === 0)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-navy-900 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50"
            >
              <Download className="w-3.5 h-3.5" />
              CSV
            </button>

            <button
              type="button"
              onClick={() => void loadData()}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-navy-900 dark:bg-teal-600 text-white text-xs font-semibold hover:bg-navy-800 dark:hover:bg-teal-500 disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          </div>
        </div>

        {/* Table Content */}
        {loading ? (
          <div className="p-10 text-center text-sm text-slate-500 dark:text-slate-400">
            Loading user accounts and login activity...
          </div>
        ) : viewMode === 'directory' ? (
          filteredUsers.length === 0 ? (
            <div className="p-10 text-center text-sm text-slate-500 dark:text-slate-400">
              {users.length === 0
                ? 'No users have synced to Firestore yet. Users appear here automatically when they sign up or log in.'
                : 'No users match your current search or filter.'}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[780px]">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    <th className="py-3 px-5">User</th>
                    <th className="py-3 px-4">College / Year</th>
                    <th className="py-3 px-4">Joined</th>
                    <th className="py-3 px-4">Last Login</th>
                    <th className="py-3 px-4 text-right">Sign-Ins</th>
                    <th className="py-3 px-5 text-right">UID</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                  {filteredUsers.map((u) => (
                    <tr key={u.uid} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors">
                      <td className="py-3.5 px-5">
                        <p className="font-semibold text-navy-900 dark:text-white leading-snug">
                          {u.displayName}
                          {u.role === 'admin' && (
                            <span className="ml-2 text-[11px] font-medium text-teal-700 dark:text-teal-400">
                              (Admin)
                            </span>
                          )}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 truncate max-w-[260px]">
                          {u.email || 'No email recorded'}
                        </p>
                      </td>
                      <td className="py-3.5 px-4">
                        <p className="text-xs font-medium text-slate-800 dark:text-slate-200">
                          {u.studyYear || 'Pharm.D Student'}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 truncate max-w-[200px]">
                          {u.college || '—'}
                        </p>
                      </td>
                      <td className="py-3.5 px-4 text-xs text-slate-600 dark:text-slate-300 font-mono tabular-nums whitespace-nowrap">
                        {formatDateTime(u.createdAtIso)}
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <p className="text-xs font-medium text-navy-900 dark:text-white">
                          {formatRelative(u.lastLoginAtIso)}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                          {formatDateTime(u.lastLoginAtIso)}
                        </p>
                      </td>
                      <td className="py-3.5 px-4 text-right text-xs font-mono tabular-nums text-slate-700 dark:text-slate-300">
                        {loginCountByUid[u.uid] || '—'}
                      </td>
                      <td className="py-3.5 px-5 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => void handleCopyUid(u.uid)}
                          title="Copy Firebase UID"
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-700 text-[11px] font-mono text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                        >
                          {copiedUid === u.uid ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-600" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" />
                              {u.uid.slice(0, 8)}…
                            </>
                          )}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        ) : filteredLogs.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-500 dark:text-slate-400">
            {logs.length === 0
              ? 'No login events recorded yet. Every new sign-up and sign-in will appear here in chronological order.'
              : 'No login events match your current search or filter.'}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[740px]">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <th className="py-3 px-5">User</th>
                  <th className="py-3 px-4">Event</th>
                  <th className="py-3 px-4">College / Year</th>
                  <th className="py-3 px-4">Device</th>
                  <th className="py-3 px-5 text-right">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                {filteredLogs.map((l) => (
                  <tr key={l.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors">
                    <td className="py-3 px-5">
                      <p className="font-semibold text-navy-900 dark:text-white leading-snug">
                        {l.displayName}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate max-w-[260px]">
                        {l.email || l.uid}
                      </p>
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span
                        className={`text-xs font-semibold ${
                          l.eventType === 'signup'
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-teal-700 dark:text-teal-400'
                        }`}
                      >
                        {l.eventType === 'signup' ? 'New Sign Up' : 'Sign In'}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <p className="text-xs text-slate-800 dark:text-slate-200">
                        {l.studyYear || 'Pharm.D Student'}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate max-w-[180px]">
                        {l.college || '—'}
                      </p>
                    </td>
                    <td className="py-3 px-4 text-xs text-slate-600 dark:text-slate-300 whitespace-nowrap">
                      {l.device || 'Web Browser'}
                    </td>
                    <td className="py-3 px-5 text-right whitespace-nowrap">
                      <p className="text-xs font-medium text-navy-900 dark:text-white">
                        {formatRelative(l.createdAtIso)}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                        {formatDateTime(l.createdAtIso)}
                      </p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
