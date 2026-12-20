import React, { useCallback, useEffect, useState } from 'react';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Eye,
  EyeOff,
  Lock,
  LogOut,
  MailCheck,
  Plus,
  RefreshCw,
  ShieldCheck,
  Trash2,
  XCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  BOOTSTRAP_ADMIN_EMAIL,
  OperationType,
  db,
  firebaseConfig,
  handleFirestoreError,
} from '../lib/firebase';
import { DISEASE_CATEGORIES } from '../data/pharmacotherapeutics';
import { PHARMA_CATEGORIES } from '../data/pharmacology';
import { AdminPortalLogin } from '../components/AdminPortalLogin';
import { AdminUsersTab } from '../components/AdminUsersTab';

type AdminTab = 'users' | 'topics' | 'drugs' | 'cases' | 'mcqs' | 'assets' | 'access';

interface PaymentRequestRow {
  id: string;
  uid: string;
  displayName: string;
  email: string;
  planId: string;
  planTitle: string;
  price: string;
  method: 'card' | 'upi' | 'bank';
  referenceCode: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAtIso: string;
}

interface PaidAccessRow {
  uid: string;
  active: boolean;
  planTitle: string;
  displayName: string;
  email: string;
  note: string;
  updatedAtIso: string;
}

const sanitizeId = (val: string) =>
  val
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 64) || `item-${Date.now()}`;

export const AdminDashboardPage: React.FC = () => {
  const {
    user,
    isAdmin,
    diseases,
    drugs,
    cases,
    mcqs,
    assets,
    refreshCatalog,
    showToast,
    setRoute,
    signOutUser,
    sendVerificationEmail,
    refreshAdminStatus,
  } = useApp();

  const [tab, setTab] = useState<AdminTab>('users');
  const [busy, setBusy] = useState(false);
  const [verifyBusy, setVerifyBusy] = useState(false);
  const [verifyNotice, setVerifyNotice] = useState<string | null>(null);
  const [uidCopied, setUidCopied] = useState(false);

  // Forms
  const [topicForm, setTopicForm] = useState({
    title: '',
    category: DISEASE_CATEGORIES[0] as string,
    summary: '',
    firstLine: '',
    definition: '',
    pdfUrl: '',
    diagramUrl: '',
    published: true,
  });

  const [drugForm, setDrugForm] = useState({
    genericName: '',
    drugClass: '',
    category: PHARMA_CATEGORIES[0] as string,
    moa: '',
    indications: '',
    adultDose: '',
    route: 'Oral',
    adrs: '',
    published: true,
  });

  const [caseForm, setCaseForm] = useState({
    title: '',
    category: DISEASE_CATEGORIES[0] as string,
    difficulty: 'Intermediate' as 'Introductory' | 'Intermediate' | 'Advanced',
    patientSummary: '',
    chiefComplaint: '',
    diagnosis: '',
    answerKey: '',
    published: true,
  });

  const [mcqForm, setMcqForm] = useState({
    subject: 'Pharmacotherapeutics' as 'Pharmacology' | 'Pharmacotherapeutics' | 'Clinical Case',
    examStyle: 'NAPLEX' as 'SPLE' | 'OPRA' | 'NAPLEX' | 'DHA' | 'General',
    question: '',
    opt0: '',
    opt1: '',
    opt2: '',
    opt3: '',
    correctIndex: 0,
    explanation: '',
    published: true,
  });

  const [assetForm, setAssetForm] = useState({
    title: '',
    assetType: 'pdf' as 'pdf' | 'diagram',
    category: 'Cardiovascular Disorders',
    url: '',
    published: true,
  });

  const [paymentRequests, setPaymentRequests] = useState<PaymentRequestRow[]>([]);
  const [paidAccessList, setPaidAccessList] = useState<PaidAccessRow[]>([]);
  const [accessLoading, setAccessLoading] = useState(false);
  const [manualAccessForm, setManualAccessForm] = useState({
    uid: '',
    displayName: '',
    email: '',
    planTitle: 'Manual Admin Grant',
    note: '',
  });

  const loadPaidAccessData = useCallback(async () => {
    if (!user || !isAdmin) return;
    setAccessLoading(true);
    try {
      const [reqSnap, accessSnap] = await Promise.all([
        getDocs(query(collection(db, 'paymentRequests'), limit(100))),
        getDocs(query(collection(db, 'paidAccess'), limit(200))),
      ]);
      const reqRows: PaymentRequestRow[] = reqSnap.docs
        .map((d) => {
          const data = d.data();
          const ts = data.createdAt?.toDate ? data.createdAt.toDate() : null;
          return {
            id: d.id,
            uid: String(data.uid || ''),
            displayName: String(data.displayName || 'Student'),
            email: String(data.email || ''),
            planId: String(data.planId || ''),
            planTitle: String(data.planTitle || ''),
            price: String(data.price || ''),
            method: (data.method || 'upi') as 'card' | 'upi' | 'bank',
            referenceCode: String(data.referenceCode || ''),
            status: (data.status || 'pending') as 'pending' | 'approved' | 'rejected',
            createdAtIso: ts ? ts.toISOString() : '',
          };
        })
        .sort((a, b) => {
          if (a.status === 'pending' && b.status !== 'pending') return -1;
          if (a.status !== 'pending' && b.status === 'pending') return 1;
          return b.createdAtIso.localeCompare(a.createdAtIso);
        });

      const accessRows: PaidAccessRow[] = accessSnap.docs
        .map((d) => {
          const data = d.data();
          const ts = data.updatedAt?.toDate ? data.updatedAt.toDate() : null;
          return {
            uid: d.id,
            active: data.active === true,
            planTitle: String(data.planTitle || 'Paid Plan'),
            displayName: String(data.displayName || 'Student'),
            email: String(data.email || ''),
            note: String(data.note || ''),
            updatedAtIso: ts ? ts.toISOString() : '',
          };
        })
        .sort((a, b) => Number(b.active) - Number(a.active) || b.updatedAtIso.localeCompare(a.updatedAtIso));

      setPaymentRequests(reqRows);
      setPaidAccessList(accessRows);
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'paidAccess');
    } finally {
      setAccessLoading(false);
    }
  }, [user, isAdmin]);

  useEffect(() => {
    if (tab === 'access' && isAdmin && user) {
      void loadPaidAccessData();
    }
  }, [tab, isAdmin, user, loadPaidAccessData]);

  if (!user) {
    return <AdminPortalLogin />;
  }

  if (!isAdmin) {
    const isUnverifiedBootstrapAdmin =
      user.email?.toLowerCase() === BOOTSTRAP_ADMIN_EMAIL && !user.emailVerified;

    const handleSendVerification = async () => {
      setVerifyBusy(true);
      setVerifyNotice(null);
      const res = await sendVerificationEmail();
      setVerifyNotice(
        res.ok
          ? `Verification link sent to ${user.email}. Click the link in your inbox, then press "Check Verification".`
          : res.error || 'Could not send verification email.'
      );
      setVerifyBusy(false);
    };

    const handleCheckVerification = async () => {
      setVerifyBusy(true);
      setVerifyNotice(null);
      const unlocked = await refreshAdminStatus();
      if (!unlocked) {
        setVerifyNotice(
          'Admin access is not active yet. Confirm your email verification link was clicked, or add your UID document under Firestore → admins.'
        );
      }
      setVerifyBusy(false);
    };

    const handleCopyOwnUid = async () => {
      try {
        await navigator.clipboard.writeText(user.uid);
        setUidCopied(true);
        setTimeout(() => setUidCopied(false), 1800);
      } catch {
        // ignore clipboard error
      }
    };

    return (
      <div className="max-w-xl mx-auto px-4 py-16 space-y-6">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-7 text-center space-y-5 shadow-sm">
          <div className="w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400 flex items-center justify-center mx-auto">
            {isUnverifiedBootstrapAdmin ? <MailCheck className="w-6 h-6" /> : <Lock className="w-6 h-6" />}
          </div>
          <div className="space-y-1.5">
            <h1 className="text-2xl font-bold text-navy-900 dark:text-white">
              {isUnverifiedBootstrapAdmin
                ? 'Verify Your Admin Email'
                : 'Administrator Access Required'}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {isUnverifiedBootstrapAdmin ? (
                <>
                  Signed in as <strong className="text-navy-900 dark:text-white">{user.email}</strong>.
                  To protect student login records, verify your email address (or register your UID in
                  the Firestore <code className="font-mono text-xs">admins</code> collection) to unlock
                  the Admin Portal.
                </>
              ) : (
                <>
                  Your account ({user.email}) does not have administrator privileges. Sign in with
                  your verified administrator email to view logged-in users and manage content.
                </>
              )}
            </p>
          </div>

          {isUnverifiedBootstrapAdmin && (
            <div className="space-y-3 text-left bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Your Firebase UID
                  </p>
                  <p className="text-xs font-mono text-navy-900 dark:text-white break-all">{user.uid}</p>
                </div>
                <button
                  type="button"
                  onClick={() => void handleCopyOwnUid()}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  {uidCopied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  {uidCopied ? 'Copied' : 'Copy UID'}
                </button>
              </div>
              <a
                href={`https://console.firebase.google.com/project/${firebaseConfig.projectId}/firestore/databases/-default-/data`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-teal-700 dark:text-teal-400 hover:underline"
              >
                Open Firestore Console ({firebaseConfig.projectId})
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          )}

          {verifyNotice && (
            <p className="text-xs text-teal-800 dark:text-teal-300 bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800/60 rounded-lg px-3.5 py-2.5">
              {verifyNotice}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
            {isUnverifiedBootstrapAdmin && (
              <>
                <button
                  type="button"
                  disabled={verifyBusy}
                  onClick={() => void handleSendVerification()}
                  className="px-4 py-2.5 rounded-lg bg-teal-700 dark:bg-teal-600 text-white text-xs font-semibold hover:bg-teal-800 disabled:opacity-50"
                >
                  Send Verification Email
                </button>
                <button
                  type="button"
                  disabled={verifyBusy}
                  onClick={() => void handleCheckVerification()}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-navy-900 dark:bg-slate-800 text-white text-xs font-semibold hover:bg-navy-800 disabled:opacity-50"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${verifyBusy ? 'animate-spin' : ''}`} />
                  Check Verification
                </button>
              </>
            )}
            <button
              type="button"
              onClick={() => setRoute('home')}
              className="px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-navy-900 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              Return to App
            </button>
            <button
              type="button"
              onClick={() => void signOutUser()}
              className="px-4 py-2.5 rounded-lg border border-red-200 dark:border-red-900/60 text-xs font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30"
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleAddTopic = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topicForm.title.trim() || !topicForm.summary.trim()) return;
    setBusy(true);
    const id = sanitizeId(topicForm.title);
    try {
      await setDoc(doc(db, 'topics', id), {
        id,
        subject: 'pharmacotherapeutics',
        category: topicForm.category.slice(0, 100),
        title: topicForm.title.trim().slice(0, 160),
        summary: topicForm.summary.trim().slice(0, 1000),
        sourceType: 'combined',
        published: topicForm.published,
        pdfUrl: topicForm.pdfUrl.trim(),
        diagramUrl: topicForm.diagramUrl.trim(),
        sections: {
          definition: topicForm.definition.trim() || topicForm.summary.trim(),
          firstLine: topicForm.firstLine.trim() || 'Refer to current clinical guidelines.',
        },
        keyPoints: [],
        authorId: user.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setTopicForm({ ...topicForm, title: '', summary: '', firstLine: '', definition: '', pdfUrl: '', diagramUrl: '' });
      await refreshCatalog();
      showToast('Topic saved to Firestore.');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `topics/${id}`);
    } finally {
      setBusy(false);
    }
  };

  const handleAddDrug = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!drugForm.genericName.trim() || !drugForm.moa.trim()) return;
    setBusy(true);
    const id = sanitizeId(drugForm.genericName);
    try {
      await setDoc(doc(db, 'drugs', id), {
        id,
        genericName: drugForm.genericName.trim().slice(0, 140),
        drugClass: drugForm.drugClass.trim().slice(0, 140) || 'Therapeutic Agent',
        category: drugForm.category.slice(0, 100),
        moa: drugForm.moa.trim().slice(0, 1500),
        indications: drugForm.indications.trim().slice(0, 1000) || 'Clinical indication',
        adultDose: drugForm.adultDose.trim().slice(0, 600),
        route: drugForm.route.trim().slice(0, 160),
        adrs: drugForm.adrs.trim().slice(0, 1000),
        sourceType: 'combined',
        published: drugForm.published,
        authorId: user.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setDrugForm({ ...drugForm, genericName: '', drugClass: '', moa: '', indications: '', adultDose: '', adrs: '' });
      await refreshCatalog();
      showToast('Drug monograph published.');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `drugs/${id}`);
    } finally {
      setBusy(false);
    }
  };

  const handleAddCase = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!caseForm.title.trim() || !caseForm.diagnosis.trim()) return;
    setBusy(true);
    const id = sanitizeId(caseForm.title);
    try {
      await setDoc(doc(db, 'clinicalCases', id), {
        id,
        title: caseForm.title.trim().slice(0, 160),
        category: caseForm.category.slice(0, 100),
        difficulty: caseForm.difficulty,
        patientSummary: caseForm.patientSummary.trim().slice(0, 300) || 'Fictional Adult Scenario',
        chiefComplaint: caseForm.chiefComplaint.trim().slice(0, 500),
        diagnosis: caseForm.diagnosis.trim().slice(0, 300),
        answerKey: caseForm.answerKey.trim().slice(0, 2500),
        published: caseForm.published,
        authorId: user.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setCaseForm({ ...caseForm, title: '', patientSummary: '', chiefComplaint: '', diagnosis: '', answerKey: '' });
      await refreshCatalog();
      showToast('Clinical case saved.');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `clinicalCases/${id}`);
    } finally {
      setBusy(false);
    }
  };

  const handleAddMcq = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mcqForm.question.trim() || !mcqForm.opt0.trim() || !mcqForm.opt1.trim()) return;
    setBusy(true);
    const id = `mcq-${Date.now()}`;
    try {
      await setDoc(doc(db, 'mcqs', id), {
        id,
        subject: mcqForm.subject,
        examStyle: mcqForm.examStyle,
        difficulty: 'Moderate',
        question: mcqForm.question.trim().slice(0, 1500),
        options: [mcqForm.opt0.trim(), mcqForm.opt1.trim(), mcqForm.opt2.trim(), mcqForm.opt3.trim()],
        correctIndex: Number(mcqForm.correctIndex),
        explanation: mcqForm.explanation.trim().slice(0, 1500) || 'See study notes.',
        wrongExplanations: [],
        published: mcqForm.published,
        authorId: user.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setMcqForm({ ...mcqForm, question: '', opt0: '', opt1: '', opt2: '', opt3: '', explanation: '' });
      await refreshCatalog();
      showToast('MCQ added to exam bank.');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `mcqs/${id}`);
    } finally {
      setBusy(false);
    }
  };

  const handleAddAsset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!assetForm.title.trim() || !/^https?:\/\//.test(assetForm.url.trim())) {
      showToast('Enter a valid https:// URL for the PDF or diagram.');
      return;
    }
    setBusy(true);
    const id = `asset-${Date.now()}`;
    try {
      await setDoc(doc(db, 'assets', id), {
        id,
        title: assetForm.title.trim().slice(0, 160),
        assetType: assetForm.assetType,
        category: assetForm.category.slice(0, 100),
        url: assetForm.url.trim().slice(0, 800),
        published: assetForm.published,
        authorId: user.uid,
        createdAt: serverTimestamp(),
      });
      setAssetForm({ ...assetForm, title: '', url: '' });
      await refreshCatalog();
      showToast('Resource link published.');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `assets/${id}`);
    } finally {
      setBusy(false);
    }
  };

  const togglePublish = async (colName: string, id: string, current: boolean) => {
    try {
      if (colName === 'assets') {
        await updateDoc(doc(db, colName, id), { published: !current });
      } else {
        await updateDoc(doc(db, colName, id), {
          published: !current,
          updatedAt: serverTimestamp(),
        });
      }
      await refreshCatalog();
      showToast(!current ? 'Content published.' : 'Content unpublished.');
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `${colName}/${id}`);
    }
  };

  const deleteEntry = async (colName: string, id: string) => {
    try {
      await deleteDoc(doc(db, colName, id));
      await refreshCatalog();
      showToast('Entry deleted.');
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `${colName}/${id}`);
    }
  };

  const handleApproveRequest = async (req: PaymentRequestRow) => {
    setBusy(true);
    try {
      await setDoc(doc(db, 'paidAccess', req.uid), {
        uid: req.uid,
        active: true,
        planTitle: req.planTitle.slice(0, 100),
        displayName: req.displayName.slice(0, 120),
        email: req.email.slice(0, 200),
        note: `Approved ref ${req.referenceCode} (${req.price})`.slice(0, 500),
        grantedBy: user.uid,
        updatedAt: serverTimestamp(),
      });
      await updateDoc(doc(db, 'paymentRequests', req.id), {
        status: 'approved',
        updatedAt: serverTimestamp(),
      });
      await loadPaidAccessData();
      showToast(`Unlocked all chapters for ${req.displayName}.`);
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `paymentRequests/${req.id}`);
      showToast('Could not approve request.');
    } finally {
      setBusy(false);
    }
  };

  const handleRejectRequest = async (req: PaymentRequestRow) => {
    setBusy(true);
    try {
      await updateDoc(doc(db, 'paymentRequests', req.id), {
        status: 'rejected',
        updatedAt: serverTimestamp(),
      });
      await loadPaidAccessData();
      showToast('Payment request marked as rejected.');
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `paymentRequests/${req.id}`);
    } finally {
      setBusy(false);
    }
  };

  const handleTogglePaidAccess = async (row: PaidAccessRow) => {
    setBusy(true);
    try {
      await setDoc(doc(db, 'paidAccess', row.uid), {
        uid: row.uid,
        active: !row.active,
        planTitle: row.planTitle.slice(0, 100),
        displayName: row.displayName.slice(0, 120),
        email: row.email.slice(0, 200),
        note: row.note.slice(0, 500),
        grantedBy: user.uid,
        updatedAt: serverTimestamp(),
      });
      await loadPaidAccessData();
      showToast(!row.active ? `Access restored for ${row.displayName}.` : `Access revoked for ${row.displayName}.`);
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `paidAccess/${row.uid}`);
    } finally {
      setBusy(false);
    }
  };

  const handleManualGrantAccess = async (e: React.FormEvent) => {
    e.preventDefault();
    const targetUid = manualAccessForm.uid.trim();
    if (!/^[a-zA-Z0-9_\-]{4,128}$/.test(targetUid)) {
      showToast('Enter a valid Firebase User UID.');
      return;
    }
    setBusy(true);
    try {
      await setDoc(doc(db, 'paidAccess', targetUid), {
        uid: targetUid,
        active: true,
        planTitle: (manualAccessForm.planTitle.trim() || 'Manual Admin Grant').slice(0, 100),
        displayName: (manualAccessForm.displayName.trim() || 'Paid Student').slice(0, 120),
        email: manualAccessForm.email.trim().slice(0, 200),
        note: manualAccessForm.note.trim().slice(0, 500),
        grantedBy: user.uid,
        updatedAt: serverTimestamp(),
      });
      setManualAccessForm({ uid: '', displayName: '', email: '', planTitle: 'Manual Admin Grant', note: '' });
      await loadPaidAccessData();
      showToast('Paid access granted.');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `paidAccess/${targetUid}`);
      showToast('Could not grant access.');
    } finally {
      setBusy(false);
    }
  };

  const inputCls =
    'w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-navy-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500';

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-teal-700 dark:text-teal-400">
            Admin Portal · Signed in as {user.email}
          </p>
          <h1 className="text-3xl font-bold text-navy-900 dark:text-white tracking-tight">
            Admin Portal
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Monitor who has signed up or logged in, inspect login history, and manage published
            curriculum content.
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setRoute('home')}
            className="px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-navy-900 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            Student View
          </button>
          <button
            type="button"
            onClick={() => void signOutUser()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-red-200 dark:border-red-900/60 text-xs font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        </div>
      </header>

      <div className="flex flex-wrap gap-2">
        {([
          { id: 'users', label: 'Users & Logins' },
          { id: 'topics', label: 'Topics' },
          { id: 'drugs', label: 'Drug Database' },
          { id: 'cases', label: 'Clinical Cases' },
          { id: 'mcqs', label: 'MCQs' },
          { id: 'assets', label: 'PDFs & Diagrams' },
          { id: 'access', label: 'Paid Access' },
        ] as const).map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
              tab === t.id
                ? 'bg-navy-900 dark:bg-teal-600 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* USERS & LOGIN ACTIVITY TAB */}
      {tab === 'users' && <AdminUsersTab />}

      {/* TOPICS TAB */}
      {tab === 'topics' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <form
            onSubmit={handleAddTopic}
            className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4"
          >
            <h2 className="text-base font-bold text-navy-900 dark:text-white flex items-center gap-2">
              <Plus className="w-4 h-4 text-teal-600" />
              Add Disease Topic
            </h2>
            <input required placeholder="Topic title (e.g., Asthma)" value={topicForm.title} onChange={(e) => setTopicForm({ ...topicForm, title: e.target.value })} className={inputCls} />
            <select value={topicForm.category} onChange={(e) => setTopicForm({ ...topicForm, category: e.target.value })} className={inputCls}>
              {DISEASE_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <textarea required rows={2} placeholder="Short summary" value={topicForm.summary} onChange={(e) => setTopicForm({ ...topicForm, summary: e.target.value })} className={inputCls} />
            <textarea rows={2} placeholder="Definition" value={topicForm.definition} onChange={(e) => setTopicForm({ ...topicForm, definition: e.target.value })} className={inputCls} />
            <textarea rows={2} placeholder="First-line treatment" value={topicForm.firstLine} onChange={(e) => setTopicForm({ ...topicForm, firstLine: e.target.value })} className={inputCls} />
            <input placeholder="PDF link (https://...)" value={topicForm.pdfUrl} onChange={(e) => setTopicForm({ ...topicForm, pdfUrl: e.target.value })} className={inputCls} />
            <input placeholder="Diagram image URL (https://...)" value={topicForm.diagramUrl} onChange={(e) => setTopicForm({ ...topicForm, diagramUrl: e.target.value })} className={inputCls} />
            <label className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
              <input type="checkbox" checked={topicForm.published} onChange={(e) => setTopicForm({ ...topicForm, published: e.target.checked })} className="accent-teal-600" />
              Publish immediately
            </label>
            <button disabled={busy} type="submit" className="w-full py-2.5 rounded-lg bg-navy-900 dark:bg-teal-600 text-white text-sm font-semibold disabled:opacity-50">
              Save Topic
            </button>
          </form>

          <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
            <h2 className="text-base font-bold text-navy-900 dark:text-white">
              Custom Firestore Topics ({diseases.filter((d) => d.isCustom).length})
            </h2>
            {diseases.filter((d) => d.isCustom).length === 0 ? (
              <p className="text-sm text-slate-500">No custom topics added yet. Built-in curriculum topics are always visible.</p>
            ) : (
              <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                {diseases.filter((d) => d.isCustom).map((d) => (
                  <li key={d.id} className="py-3 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-navy-900 dark:text-white truncate">{d.title}</p>
                      <p className="text-xs text-slate-500">{d.category} · {d.published ? 'Published' : 'Draft'}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button onClick={() => void togglePublish('topics', d.id, d.published)} className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300" title="Toggle publish">
                        {d.published ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                      <button onClick={() => void deleteEntry('topics', d.id)} className="p-2 rounded-lg border border-red-200 dark:border-red-900/50 text-red-600" title="Delete">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      {/* DRUGS TAB */}
      {tab === 'drugs' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <form onSubmit={handleAddDrug} className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
            <h2 className="text-base font-bold text-navy-900 dark:text-white">Add Drug Monograph</h2>
            <input required placeholder="Generic name" value={drugForm.genericName} onChange={(e) => setDrugForm({ ...drugForm, genericName: e.target.value })} className={inputCls} />
            <input required placeholder="Drug class" value={drugForm.drugClass} onChange={(e) => setDrugForm({ ...drugForm, drugClass: e.target.value })} className={inputCls} />
            <select value={drugForm.category} onChange={(e) => setDrugForm({ ...drugForm, category: e.target.value })} className={inputCls}>
              {PHARMA_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <textarea required rows={2} placeholder="Mechanism of action" value={drugForm.moa} onChange={(e) => setDrugForm({ ...drugForm, moa: e.target.value })} className={inputCls} />
            <input required placeholder="Primary indications" value={drugForm.indications} onChange={(e) => setDrugForm({ ...drugForm, indications: e.target.value })} className={inputCls} />
            <input placeholder="Adult dosage" value={drugForm.adultDose} onChange={(e) => setDrugForm({ ...drugForm, adultDose: e.target.value })} className={inputCls} />
            <input placeholder="Route" value={drugForm.route} onChange={(e) => setDrugForm({ ...drugForm, route: e.target.value })} className={inputCls} />
            <textarea rows={2} placeholder="Key ADRs" value={drugForm.adrs} onChange={(e) => setDrugForm({ ...drugForm, adrs: e.target.value })} className={inputCls} />
            <button disabled={busy} type="submit" className="w-full py-2.5 rounded-lg bg-navy-900 dark:bg-teal-600 text-white text-sm font-semibold">Save Drug</button>
          </form>

          <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
            <h2 className="text-base font-bold text-navy-900 dark:text-white">
              Custom Firestore Drugs ({drugs.filter((d) => d.isCustom).length})
            </h2>
            {drugs.filter((d) => d.isCustom).length === 0 ? (
              <p className="text-sm text-slate-500">No custom drugs published yet.</p>
            ) : (
              <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                {drugs.filter((d) => d.isCustom).map((d) => (
                  <li key={d.id} className="py-3 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-navy-900 dark:text-white">{d.genericName}</p>
                      <p className="text-xs text-slate-500">{d.drugClass} · {d.published ? 'Published' : 'Draft'}</p>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => void togglePublish('drugs', d.id, d.published)} className="p-2 rounded-lg border border-slate-200 dark:border-slate-700"><Eye className="w-4 h-4" /></button>
                      <button onClick={() => void deleteEntry('drugs', d.id)} className="p-2 rounded-lg border border-red-200 text-red-600"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      {/* CASES TAB */}
      {tab === 'cases' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <form onSubmit={handleAddCase} className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
            <h2 className="text-base font-bold text-navy-900 dark:text-white">Add Clinical Case</h2>
            <input required placeholder="Case title" value={caseForm.title} onChange={(e) => setCaseForm({ ...caseForm, title: e.target.value })} className={inputCls} />
            <select value={caseForm.difficulty} onChange={(e) => setCaseForm({ ...caseForm, difficulty: e.target.value as 'Introductory' | 'Intermediate' | 'Advanced' })} className={inputCls}>
              <option value="Introductory">Introductory</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
            <input required placeholder="Patient age/sex (mark fictional)" value={caseForm.patientSummary} onChange={(e) => setCaseForm({ ...caseForm, patientSummary: e.target.value })} className={inputCls} />
            <textarea rows={2} placeholder="Chief complaint" value={caseForm.chiefComplaint} onChange={(e) => setCaseForm({ ...caseForm, chiefComplaint: e.target.value })} className={inputCls} />
            <input required placeholder="Diagnosis" value={caseForm.diagnosis} onChange={(e) => setCaseForm({ ...caseForm, diagnosis: e.target.value })} className={inputCls} />
            <textarea rows={3} placeholder="Pharmacist answer key & interventions" value={caseForm.answerKey} onChange={(e) => setCaseForm({ ...caseForm, answerKey: e.target.value })} className={inputCls} />
            <button disabled={busy} type="submit" className="w-full py-2.5 rounded-lg bg-navy-900 dark:bg-teal-600 text-white text-sm font-semibold">Save Case</button>
          </form>

          <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
            <h2 className="text-base font-bold text-navy-900 dark:text-white">Custom Clinical Cases ({cases.filter((c) => c.isCustom).length})</h2>
            <ul className="divide-y divide-slate-100 dark:divide-slate-800">
              {cases.filter((c) => c.isCustom).map((c) => (
                <li key={c.id} className="py-3 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-navy-900 dark:text-white">{c.title}</p>
                    <p className="text-xs text-slate-500">{c.difficulty} · {c.published ? 'Published' : 'Draft'}</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => void togglePublish('clinicalCases', c.id, c.published)} className="p-2 rounded-lg border border-slate-200 dark:border-slate-700"><Eye className="w-4 h-4" /></button>
                    <button onClick={() => void deleteEntry('clinicalCases', c.id)} className="p-2 rounded-lg border border-red-200 text-red-600"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* MCQS TAB */}
      {tab === 'mcqs' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <form onSubmit={handleAddMcq} className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-3">
            <h2 className="text-base font-bold text-navy-900 dark:text-white">Add MCQ</h2>
            <div className="grid grid-cols-2 gap-2">
              <select value={mcqForm.subject} onChange={(e) => setMcqForm({ ...mcqForm, subject: e.target.value as 'Pharmacology' | 'Pharmacotherapeutics' | 'Clinical Case' })} className={inputCls}>
                <option value="Pharmacotherapeutics">Pharmacotherapeutics</option>
                <option value="Pharmacology">Pharmacology</option>
                <option value="Clinical Case">Clinical Case</option>
              </select>
              <select value={mcqForm.examStyle} onChange={(e) => setMcqForm({ ...mcqForm, examStyle: e.target.value as 'SPLE' | 'OPRA' | 'NAPLEX' | 'DHA' | 'General' })} className={inputCls}>
                <option value="NAPLEX">NAPLEX</option>
                <option value="SPLE">SPLE</option>
                <option value="OPRA">OPRA</option>
                <option value="DHA">DHA</option>
                <option value="General">General</option>
              </select>
            </div>
            <textarea required rows={3} placeholder="Question stem" value={mcqForm.question} onChange={(e) => setMcqForm({ ...mcqForm, question: e.target.value })} className={inputCls} />
            <input required placeholder="Option A" value={mcqForm.opt0} onChange={(e) => setMcqForm({ ...mcqForm, opt0: e.target.value })} className={inputCls} />
            <input required placeholder="Option B" value={mcqForm.opt1} onChange={(e) => setMcqForm({ ...mcqForm, opt1: e.target.value })} className={inputCls} />
            <input required placeholder="Option C" value={mcqForm.opt2} onChange={(e) => setMcqForm({ ...mcqForm, opt2: e.target.value })} className={inputCls} />
            <input required placeholder="Option D" value={mcqForm.opt3} onChange={(e) => setMcqForm({ ...mcqForm, opt3: e.target.value })} className={inputCls} />
            <select value={mcqForm.correctIndex} onChange={(e) => setMcqForm({ ...mcqForm, correctIndex: Number(e.target.value) })} className={inputCls}>
              <option value={0}>Correct: A</option>
              <option value={1}>Correct: B</option>
              <option value={2}>Correct: C</option>
              <option value={3}>Correct: D</option>
            </select>
            <textarea required rows={2} placeholder="Explanation" value={mcqForm.explanation} onChange={(e) => setMcqForm({ ...mcqForm, explanation: e.target.value })} className={inputCls} />
            <button disabled={busy} type="submit" className="w-full py-2.5 rounded-lg bg-navy-900 dark:bg-teal-600 text-white text-sm font-semibold">Publish MCQ</button>
          </form>

          <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
            <h2 className="text-base font-bold text-navy-900 dark:text-white">Custom MCQs ({mcqs.filter((m) => m.isCustom).length})</h2>
            <ul className="divide-y divide-slate-100 dark:divide-slate-800">
              {mcqs.filter((m) => m.isCustom).map((m) => (
                <li key={m.id} className="py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-navy-900 dark:text-white truncate">{m.question}</p>
                    <p className="text-xs text-slate-500">{m.examStyle} · {m.subject}</p>
                  </div>
                  <button onClick={() => void deleteEntry('mcqs', m.id)} className="p-2 rounded-lg border border-red-200 text-red-600 shrink-0"><Trash2 className="w-4 h-4" /></button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* ASSETS TAB */}
      {tab === 'assets' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <form onSubmit={handleAddAsset} className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
            <h2 className="text-base font-bold text-navy-900 dark:text-white">Add PDF or Diagram Link</h2>
            <input required placeholder="Resource title" value={assetForm.title} onChange={(e) => setAssetForm({ ...assetForm, title: e.target.value })} className={inputCls} />
            <select value={assetForm.assetType} onChange={(e) => setAssetForm({ ...assetForm, assetType: e.target.value as 'pdf' | 'diagram' })} className={inputCls}>
              <option value="pdf">PDF Study Note</option>
              <option value="diagram">Diagram / Flowchart</option>
            </select>
            <input required placeholder="HTTPS URL (https://...)" value={assetForm.url} onChange={(e) => setAssetForm({ ...assetForm, url: e.target.value })} className={inputCls} />
            <button disabled={busy} type="submit" className="w-full py-2.5 rounded-lg bg-navy-900 dark:bg-teal-600 text-white text-sm font-semibold">Add Resource</button>
          </form>

          <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
            <h2 className="text-base font-bold text-navy-900 dark:text-white">Published Resources ({assets.length})</h2>
            <ul className="divide-y divide-slate-100 dark:divide-slate-800">
              {assets.map((a) => (
                <li key={a.id} className="py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-navy-900 dark:text-white truncate">{a.title}</p>
                    <p className="text-xs text-slate-500">{a.assetType.toUpperCase()} · {a.url}</p>
                  </div>
                  <button onClick={() => void deleteEntry('assets', a.id)} className="p-2 rounded-lg border border-red-200 text-red-600 shrink-0"><Trash2 className="w-4 h-4" /></button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* PAID ACCESS TAB */}
      {tab === 'access' && (
        <div className="space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold text-navy-900 dark:text-white flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-teal-600 dark:text-teal-400" />
                Paid Student Access &amp; Unlock Requests
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                All chapters, PDF downloads, and 60-MCQ sessions are currently free and open to everyone. This registry remains available for supporter records.
              </p>
            </div>
            <button
              type="button"
              disabled={accessLoading}
              onClick={() => void loadPaidAccessData()}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-navy-900 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${accessLoading ? 'animate-spin' : ''}`} />
              Refresh List
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-6">
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
                <h3 className="text-base font-bold text-navy-900 dark:text-white">
                  Payment Requests ({paymentRequests.length})
                </h3>
                {accessLoading ? (
                  <p className="text-sm text-slate-500">Loading payment requests...</p>
                ) : paymentRequests.length === 0 ? (
                  <p className="text-sm text-slate-500">No payment unlock requests submitted yet.</p>
                ) : (
                  <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                    {paymentRequests.map((req) => (
                      <li key={req.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="min-w-0 space-y-0.5">
                          <p className="text-sm font-semibold text-navy-900 dark:text-white truncate">
                            {req.displayName} · <span className="font-mono tabular-nums text-teal-700 dark:text-teal-400">{req.price}</span>
                          </p>
                          <p className="text-xs text-slate-600 dark:text-slate-400 truncate">
                            {req.email || req.uid} · {req.planTitle} ({req.method.toUpperCase()})
                          </p>
                          <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                            Ref: {req.referenceCode} · Status: {req.status.toUpperCase()}
                          </p>
                        </div>
                        {req.status === 'pending' && (
                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => void handleApproveRequest(req)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 disabled:opacity-50"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              Approve &amp; Unlock
                            </button>
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => void handleRejectRequest(req)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-red-200 dark:border-red-900/50 text-red-600 text-xs font-semibold hover:bg-red-50 dark:hover:bg-red-950/30 disabled:opacity-50"
                            >
                              <XCircle className="w-3.5 h-3.5" />
                              Reject
                            </button>
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4">
                <h3 className="text-base font-bold text-navy-900 dark:text-white">
                  Paid Users Registry ({paidAccessList.length})
                </h3>
                {paidAccessList.length === 0 ? (
                  <p className="text-sm text-slate-500">No students have unlocked paid access yet.</p>
                ) : (
                  <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                    {paidAccessList.map((row) => (
                      <li key={row.uid} className="py-3.5 flex flex-wrap items-center justify-between gap-3">
                        <div className="min-w-0 space-y-0.5">
                          <p className="text-sm font-semibold text-navy-900 dark:text-white truncate">
                            {row.displayName}{' '}
                            <span className={`text-xs font-medium ${row.active ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
                              · {row.active ? 'Active' : 'Revoked'}
                            </span>
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                            {row.email || 'No email'} · {row.planTitle}
                          </p>
                          <p className="text-[11px] font-mono text-slate-400 truncate">UID: {row.uid}</p>
                        </div>
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => void handleTogglePaidAccess(row)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold shrink-0 disabled:opacity-50 ${
                            row.active
                              ? 'border border-red-200 dark:border-red-900/50 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30'
                              : 'bg-teal-700 dark:bg-teal-600 text-white hover:bg-teal-800'
                          }`}
                        >
                          {row.active ? 'Revoke Access' : 'Restore Access'}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <form
              onSubmit={(e) => void handleManualGrantAccess(e)}
              className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 space-y-4 h-fit"
            >
              <h3 className="text-base font-bold text-navy-900 dark:text-white flex items-center gap-2">
                <Plus className="w-4 h-4 text-teal-600" />
                Manually Grant Access by User UID
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Unlock all chapters directly for a student who paid offline.
              </p>
              <input
                required
                placeholder="Firebase User UID"
                value={manualAccessForm.uid}
                onChange={(e) => setManualAccessForm({ ...manualAccessForm, uid: e.target.value })}
                className={inputCls}
              />
              <input
                placeholder="Student Name"
                value={manualAccessForm.displayName}
                onChange={(e) => setManualAccessForm({ ...manualAccessForm, displayName: e.target.value })}
                className={inputCls}
              />
              <input
                type="email"
                placeholder="Student Email (optional)"
                value={manualAccessForm.email}
                onChange={(e) => setManualAccessForm({ ...manualAccessForm, email: e.target.value })}
                className={inputCls}
              />
              <input
                placeholder="Plan label (e.g., Semester Full Access)"
                value={manualAccessForm.planTitle}
                onChange={(e) => setManualAccessForm({ ...manualAccessForm, planTitle: e.target.value })}
                className={inputCls}
              />
              <input
                placeholder="Receipt / Note (optional)"
                value={manualAccessForm.note}
                onChange={(e) => setManualAccessForm({ ...manualAccessForm, note: e.target.value })}
                className={inputCls}
              />
              <button
                disabled={busy}
                type="submit"
                className="w-full py-2.5 rounded-lg bg-navy-900 dark:bg-teal-600 text-white text-sm font-semibold disabled:opacity-50"
              >
                Grant Paid Access
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
