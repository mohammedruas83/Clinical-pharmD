import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import {
  User,
  browserPopupRedirectResolver,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  BOOTSTRAP_ADMIN_EMAIL,
  BOOTSTRAP_ADMIN_UID,
  OperationType,
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  logFirestoreError,
  testConnection,
} from '../lib/firebase';
import { BUILTIN_DISEASES } from '../data/pharmacotherapeutics';
import { BUILTIN_DRUGS } from '../data/pharmacology';
import { BUILTIN_CASES } from '../data/clinicalCases';
import { BUILTIN_MCQS } from '../data/mcqs';
import {
  AssetResource,
  BookmarkEntry,
  ClinicalCaseScenario,
  DiseaseTopic,
  DrugMonograph,
  McqAttemptRecord,
  McqItem,
  NavRoute,
  StudyProgressEntry,
  UserProfileData,
} from '../types';

interface AppContextValue {
  route: NavRoute;
  setRoute: (r: NavRoute) => void;
  selectedDiseaseId: string | null;
  setSelectedDiseaseId: (id: string | null) => void;
  selectedDrugId: string | null;
  setSelectedDrugId: (id: string | null) => void;
  selectedCaseId: string | null;
  setSelectedCaseId: (id: string | null) => void;
  globalSearchQuery: string;
  setGlobalSearchQuery: (q: string) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
  paymentOpen: boolean;
  setPaymentOpen: (open: boolean) => void;

  // Auth & User
  user: User | null;
  userProfile: UserProfileData | null;
  profileSyncWarning: string | null;
  authReady: boolean;
  isAdmin: boolean;
  hasPaidAccess: boolean;
  hasFullAccess: boolean;
  paymentRequestPending: boolean;
  authModalOpen: boolean;
  authModalMode: 'login' | 'signup';
  openAuthModal: (mode?: 'login' | 'signup') => void;
  closeAuthModal: () => void;
  refreshAccessStatus: () => Promise<void>;
  retryProfileSync: () => Promise<void>;
  sendVerificationEmail: () => Promise<{ ok: boolean; error?: string }>;
  refreshAdminStatus: () => Promise<boolean>;
  updateUserProfile: (input: {
    displayName: string;
    college: string;
    studyYear: string;
  }) => Promise<{ ok: boolean; error?: string }>;
  submitPaymentRequest: (input: {
    planId: string;
    planTitle: string;
    price: string;
    method: 'card' | 'upi' | 'bank';
    referenceCode: string;
  }) => Promise<boolean>;
  signInWithGoogle: () => Promise<{ ok: boolean; error?: string }>;
  signInWithEmail: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  signUpWithEmail: (
    name: string,
    email: string,
    password: string,
    details?: { college?: string; studyYear?: string }
  ) => Promise<{ ok: boolean; error?: string }>;
  resetPassword: (email: string) => Promise<{ ok: boolean; error?: string }>;
  signOutUser: () => Promise<void>;

  // Content (Built-in + Firestore published / admin all)
  diseases: DiseaseTopic[];
  drugs: DrugMonograph[];
  cases: ClinicalCaseScenario[];
  mcqs: McqItem[];
  assets: AssetResource[];
  refreshCatalog: () => Promise<void>;

  // Learning Features
  bookmarks: BookmarkEntry[];
  toggleBookmark: (entry: Omit<BookmarkEntry, 'id'>) => Promise<void>;
  isBookmarked: (itemType: BookmarkEntry['itemType'], itemId: string) => boolean;
  progress: Record<string, StudyProgressEntry>;
  toggleComplete: (topicId: string, subject: StudyProgressEntry['subject']) => Promise<void>;
  savePersonalNote: (topicId: string, subject: StudyProgressEntry['subject'], note: string) => Promise<void>;
  recentlyViewed: { id: string; type: 'disease' | 'drug' | 'case'; title: string; subtitle: string }[];
  recordRecentlyViewed: (item: { id: string; type: 'disease' | 'drug' | 'case'; title: string; subtitle: string }) => void;
  mcqAttempts: McqAttemptRecord[];
  saveMcqAttempt: (examStyle: string, score: number, total: number) => Promise<void>;

  // Helpers to navigate directly
  openDisease: (id: string) => void;
  openDrug: (id: string) => void;
  openCase: (id: string) => void;
  toast: string | null;
  showToast: (msg: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const RECENT_KEY = 'clinical_pharmd_recent';
const LOCAL_BOOKMARKS_KEY = 'clinical_pharmd_bookmarks';
const LOCAL_PROGRESS_KEY = 'clinical_pharmd_progress';
const LOCAL_ATTEMPTS_KEY = 'clinical_pharmd_attempts';
const THEME_KEY = 'clinical_pharmd_theme';

const LOGIN_LOGGED_KEY = 'clinical_pharmd_login_logged_uid';

const getDeviceSummary = (): string => {
  if (typeof navigator === 'undefined') return 'Web Browser';
  const ua = navigator.userAgent || '';
  const isMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(ua);
  const platform = /iPhone|iPad|iPod/i.test(ua)
    ? 'iOS'
    : /Android/i.test(ua)
    ? 'Android'
    : /Mac/i.test(ua)
    ? 'macOS'
    : /Win/i.test(ua)
    ? 'Windows'
    : /Linux/i.test(ua)
    ? 'Linux'
    : isMobile
    ? 'Mobile'
    : 'Desktop';
  const browser = /Edg/i.test(ua)
    ? 'Edge'
    : /Chrome|CriOS/i.test(ua)
    ? 'Chrome'
    : /Firefox|FxiOS/i.test(ua)
    ? 'Firefox'
    : /Safari/i.test(ua)
    ? 'Safari'
    : 'Browser';
  return `${platform} · ${browser}`.slice(0, 100);
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<NavRoute>('home');
  const [selectedDiseaseId, setSelectedDiseaseId] = useState<string | null>(null);
  const [selectedDrugId, setSelectedDrugId] = useState<string | null>(null);
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null);
  const [globalSearchQuery, setGlobalSearchQuery] = useState('');
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem(THEME_KEY) === 'dark';
    } catch {
      return false;
    }
  });

  const [user, setUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfileData | null>(null);
  const [profileSyncWarning, setProfileSyncWarning] = useState<string | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [hasPaidAccess, setHasPaidAccess] = useState(false);
  const [paymentRequestPending, setPaymentRequestPending] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'signup'>('login');
  const pendingSignupRef = useRef<{
    displayName: string;
    college: string;
    studyYear: string;
  } | null>(null);
  const pendingLoginEventRef = useRef<'login' | 'signup' | null>(null);

  const openAuthModal = (mode: 'login' | 'signup' = 'login') => {
    setAuthModalMode(mode);
    setAuthModalOpen(true);
  };

  const closeAuthModal = () => setAuthModalOpen(false);

  const [customDiseases, setCustomDiseases] = useState<DiseaseTopic[]>([]);
  const [customDrugs, setCustomDrugs] = useState<DrugMonograph[]>([]);
  const [customCases, setCustomCases] = useState<ClinicalCaseScenario[]>([]);
  const [customMcqs, setCustomMcqs] = useState<McqItem[]>([]);
  const [assets, setAssets] = useState<AssetResource[]>([]);

  const [bookmarks, setBookmarks] = useState<BookmarkEntry[]>(() => {
    try {
      const raw = localStorage.getItem(LOCAL_BOOKMARKS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [progress, setProgress] = useState<Record<string, StudyProgressEntry>>(() => {
    try {
      const raw = localStorage.getItem(LOCAL_PROGRESS_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const [mcqAttempts, setMcqAttempts] = useState<McqAttemptRecord[]>(() => {
    try {
      const raw = localStorage.getItem(LOCAL_ATTEMPTS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [recentlyViewed, setRecentlyViewed] = useState<
    { id: string; type: 'disease' | 'drug' | 'case'; title: string; subtitle: string }[]
  >(() => {
    try {
      const raw = localStorage.getItem(RECENT_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  // Sync Tailwind dark class
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, darkMode ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  // Startup Firestore connectivity check
  useEffect(() => {
    void testConnection();
  }, []);

  const syncUserProfileAndData = async (u: User) => {
    const emailMatch =
      u.uid === BOOTSTRAP_ADMIN_UID ||
      (Boolean(u.emailVerified) && u.email?.toLowerCase() === BOOTSTRAP_ADMIN_EMAIL);
    let adminDocExists = false;
    let firestoreBlocked = false;

    const pending = pendingSignupRef.current;
    const primaryProvider = u.providerData?.[0]?.providerId || 'password';
    const resolvedName = (
      pending?.displayName ||
      u.displayName ||
      u.email?.split('@')[0] ||
      'Pharmacy Student'
    )
      .trim()
      .slice(0, 100);
    const resolvedEmail = (u.email || '').trim().slice(0, 200);
    const resolvedCollege = (pending?.college || '').trim().slice(0, 160);
    const resolvedStudyYear = (pending?.studyYear || 'Pharm.D Student').trim().slice(0, 60);
    const resolvedPhoto = (u.photoURL || '').slice(0, 500);
    const currentTheme: 'light' | 'dark' = document.documentElement.classList.contains('dark')
      ? 'dark'
      : 'light';

    let stepOp = OperationType.GET;
    try {
      const userRef = doc(db, 'users', u.uid);
      const snap = await getDoc(userRef);

      let finalName = resolvedName;
      let finalCollege = resolvedCollege;
      let finalYear = resolvedStudyYear;
      let eventType: 'login' | 'signup' = pendingLoginEventRef.current || 'login';

      if (!snap.exists()) {
        eventType = 'signup';
        stepOp = OperationType.CREATE;
        // Always create with role 'student' to match firestore.rules security check
        await setDoc(userRef, {
          uid: u.uid,
          displayName: resolvedName,
          email: resolvedEmail,
          college: resolvedCollege,
          studyYear: resolvedStudyYear,
          photoURL: resolvedPhoto,
          provider: primaryProvider,
          role: 'student',
          theme: currentTheme,
          createdAt: serverTimestamp(),
          lastLoginAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        setUserProfile({
          uid: u.uid,
          displayName: resolvedName,
          email: resolvedEmail,
          college: resolvedCollege,
          studyYear: resolvedStudyYear,
          photoURL: resolvedPhoto,
          provider: primaryProvider,
          role: emailMatch ? 'admin' : 'student',
          theme: currentTheme,
          createdAtIso: new Date().toISOString(),
          lastLoginAtIso: new Date().toISOString(),
        });
      } else {
        stepOp = OperationType.UPDATE;
        const data = snap.data();
        const mergedName = pending?.displayName
          ? resolvedName
          : String(data.displayName || resolvedName).slice(0, 100);
        const mergedCollege = pending?.college
          ? resolvedCollege
          : String(data.college || '').slice(0, 160);
        const mergedYear = pending?.studyYear
          ? resolvedStudyYear
          : String(data.studyYear || 'Pharm.D Student').slice(0, 60);
        const mergedRole: UserProfileData['role'] =
          data.role === 'admin' || data.role === 'professional' ? data.role : 'student';

        finalName = mergedName;
        finalCollege = mergedCollege;
        finalYear = mergedYear;

        await updateDoc(userRef, {
          displayName: mergedName,
          email: resolvedEmail || String(data.email || '').slice(0, 200),
          college: mergedCollege,
          studyYear: mergedYear,
          photoURL: resolvedPhoto || String(data.photoURL || '').slice(0, 500),
          provider: primaryProvider,
          theme: currentTheme,
          lastLoginAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });

        const createdIso = data.createdAt?.toDate
          ? data.createdAt.toDate().toISOString()
          : undefined;
        setUserProfile({
          uid: u.uid,
          displayName: mergedName,
          email: resolvedEmail || String(data.email || ''),
          college: mergedCollege,
          studyYear: mergedYear,
          photoURL: resolvedPhoto || String(data.photoURL || ''),
          provider: primaryProvider,
          role: mergedRole,
          theme: currentTheme,
          createdAtIso: createdIso,
          lastLoginAtIso: new Date().toISOString(),
        });
      }

      if (resolvedEmail) {
        try {
          await setDoc(doc(db, 'users', u.uid, 'private', 'info'), {
            uid: u.uid,
            email: resolvedEmail,
            updatedAt: serverTimestamp(),
          });
        } catch (privErr) {
          logFirestoreError(privErr, OperationType.WRITE, `users/${u.uid}/private/info`);
        }
      }

      // Append immutable login/signup audit record (once per session or explicit sign-in)
      const alreadyLoggedThisSession = (() => {
        try {
          return sessionStorage.getItem(LOGIN_LOGGED_KEY) === u.uid;
        } catch {
          return false;
        }
      })();
      if (pendingLoginEventRef.current || !alreadyLoggedThisSession) {
        const logId = `log_${Date.now()}_${u.uid.slice(0, 8)}`;
        try {
          await setDoc(doc(db, 'loginLogs', logId), {
            id: logId,
            uid: u.uid,
            displayName: (finalName || 'Pharmacy Student').slice(0, 100),
            email: resolvedEmail.slice(0, 200),
            college: finalCollege.slice(0, 160),
            studyYear: finalYear.slice(0, 60),
            eventType,
            device: getDeviceSummary(),
            createdAt: serverTimestamp(),
          });
          try {
            sessionStorage.setItem(LOGIN_LOGGED_KEY, u.uid);
          } catch {
            // ignore storage errors
          }
        } catch (logErr) {
          logFirestoreError(logErr, OperationType.CREATE, `loginLogs/${logId}`);
          const logCode = (logErr as { code?: string })?.code || '';
          if (logCode === 'permission-denied') {
            try {
              sessionStorage.setItem(LOGIN_LOGGED_KEY, u.uid);
            } catch {
              // ignore storage errors
            }
          }
        }
      }
      pendingLoginEventRef.current = null;
      pendingSignupRef.current = null;
      setProfileSyncWarning(null);
    } catch (err) {
      const code = (err as { code?: string })?.code || '';
      firestoreBlocked =
        code === 'permission-denied' || code === 'unavailable' || code === 'failed-precondition';
      logFirestoreError(err, stepOp, `users/${u.uid}`);
      setProfileSyncWarning(
        code === 'permission-denied'
          ? 'Firestore rules in project "clinical-pharmd" are blocking user profile writes. Paste and publish firestore.rules in Firebase Console → Firestore Database → Rules, then click Retry Sync.'
          : 'Could not reach Firestore in project "clinical-pharmd". Make sure the (default) Firestore Database is created in Firebase Console, then click Retry Sync.'
      );
      setUserProfile({
        uid: u.uid,
        displayName: resolvedName,
        email: resolvedEmail,
        college: resolvedCollege,
        studyYear: resolvedStudyYear,
        photoURL: resolvedPhoto,
        provider: primaryProvider,
        role: emailMatch ? 'admin' : 'student',
        theme: currentTheme,
      });
    }

    if (!firestoreBlocked && !emailMatch) {
      try {
        const adminSnap = await getDoc(doc(db, 'admins', u.uid));
        adminDocExists = adminSnap.exists();
      } catch {
        adminDocExists = false;
      }
    }
    const resolvedIsAdmin = emailMatch || adminDocExists;
    setIsAdmin(resolvedIsAdmin);

    if (!firestoreBlocked) {
      await loadAccessStatus(u.uid);
      await loadUserData(u.uid);
    }
    return resolvedIsAdmin;
  };

  const retryProfileSync = async () => {
    if (!auth.currentUser) return;
    await syncUserProfileAndData(auth.currentUser);
  };

  const sendVerificationEmail = async (): Promise<{ ok: boolean; error?: string }> => {
    if (!auth.currentUser) return { ok: false, error: 'Please sign in first.' };
    try {
      await sendEmailVerification(auth.currentUser);
      showToast('Verification email sent. Check your inbox.');
      return { ok: true };
    } catch (err) {
      return { ok: false, error: mapAuthError(err) };
    }
  };

  const refreshAdminStatus = async (): Promise<boolean> => {
    if (!auth.currentUser) return false;
    try {
      await auth.currentUser.reload();
      setUser(auth.currentUser);
      return await syncUserProfileAndData(auth.currentUser);
    } catch {
      return false;
    }
  };

  // Auth listener — syncs full user details to clinical-pharmd Firestore on signup & login
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (u) {
        await syncUserProfileAndData(u);
      } else {
        pendingSignupRef.current = null;
        setUserProfile(null);
        setProfileSyncWarning(null);
        setIsAdmin(false);
        setHasPaidAccess(false);
        setPaymentRequestPending(false);
      }
      setAuthReady(true);
    });
    return () => unsub();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadAccessStatus = async (uid: string) => {
    try {
      const accessSnap = await getDoc(doc(db, 'paidAccess', uid));
      setHasPaidAccess(accessSnap.exists() && accessSnap.data()?.active === true);
    } catch {
      setHasPaidAccess(false);
    }
    try {
      const reqSnap = await getDocs(
        query(
          collection(db, 'paymentRequests'),
          where('uid', '==', uid),
          where('status', '==', 'pending'),
          limit(5)
        )
      );
      setPaymentRequestPending(!reqSnap.empty);
    } catch {
      setPaymentRequestPending(false);
    }
  };

  const refreshAccessStatus = async () => {
    if (!user) {
      setHasPaidAccess(false);
      setPaymentRequestPending(false);
      return;
    }
    await loadAccessStatus(user.uid);
  };

  const submitPaymentRequest = async (input: {
    planId: string;
    planTitle: string;
    price: string;
    method: 'card' | 'upi' | 'bank';
    referenceCode: string;
  }): Promise<boolean> => {
    if (!user) {
      showToast('Please sign in first.');
      return false;
    }
    const refTrimmed = input.referenceCode.trim().slice(0, 120);
    if (refTrimmed.length < 3) {
      showToast('Enter a valid transaction or payment reference (min 3 characters).');
      return false;
    }
    const reqId = `req_${Date.now()}_${user.uid.slice(0, 8)}`;
    try {
      await setDoc(doc(db, 'paymentRequests', reqId), {
        id: reqId,
        uid: user.uid,
        displayName: (user.displayName || 'Pharmacy Student').trim().slice(0, 120),
        email: (user.email || '').trim().slice(0, 200),
        planId: input.planId.trim().slice(0, 60),
        planTitle: input.planTitle.trim().slice(0, 100),
        price: input.price.trim().slice(0, 20),
        method: input.method,
        referenceCode: refTrimmed,
        status: 'pending',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setPaymentRequestPending(true);
      showToast('Payment request submitted! Waiting for admin approval.');
      return true;
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `paymentRequests/${reqId}`);
      showToast('Could not submit payment request. Please try again.');
      return false;
    }
  };

  // All chapters, PDFs, and 60-MCQ sessions are freely accessible to everyone
  const hasFullAccess = true;

  const loadUserData = async (uid: string) => {
    try {
      const bmSnap = await getDocs(query(collection(db, 'users', uid, 'bookmarks'), limit(100)));
      const bmList: BookmarkEntry[] = bmSnap.docs.map((d) => {
        const data = d.data();
        return {
          id: d.id,
          itemType: data.itemType,
          itemId: data.itemId,
          title: data.title,
          subtitle: data.subtitle,
        };
      });
      setBookmarks(bmList);
    } catch (error) {
      logFirestoreError(error, OperationType.LIST, `users/${uid}/bookmarks`);
    }

    try {
      const progSnap = await getDocs(query(collection(db, 'users', uid, 'progress'), limit(200)));
      const map: Record<string, StudyProgressEntry> = {};
      progSnap.docs.forEach((d) => {
        const data = d.data();
        map[data.topicId] = {
          topicId: data.topicId,
          subject: data.subject,
          completed: Boolean(data.completed),
          personalNote: data.personalNote || '',
        };
      });
      setProgress(map);
    } catch (error) {
      logFirestoreError(error, OperationType.LIST, `users/${uid}/progress`);
    }

    try {
      const attSnap = await getDocs(query(collection(db, 'users', uid, 'mcqAttempts'), limit(50)));
      const list: McqAttemptRecord[] = attSnap.docs
        .map((d) => {
          const data = d.data();
          const ts = data.createdAt?.toDate ? data.createdAt.toDate().toISOString() : new Date().toISOString();
          return {
            id: d.id,
            examStyle: data.examStyle,
            score: Number(data.score),
            total: Number(data.total),
            createdAtIso: ts,
          };
        })
        .sort((a, b) => b.createdAtIso.localeCompare(a.createdAtIso));
      setMcqAttempts(list);
    } catch (error) {
      logFirestoreError(error, OperationType.LIST, `users/${uid}/mcqAttempts`);
    }
  };

  const refreshCatalog = async () => {
    try {
      const topicsQ = isAdmin
        ? query(collection(db, 'topics'), limit(100))
        : query(collection(db, 'topics'), where('published', '==', true), limit(100));
      const topicsSnap = await getDocs(topicsQ);
      const tList: DiseaseTopic[] = topicsSnap.docs
        .filter((d) => d.data().subject === 'pharmacotherapeutics')
        .map((d) => {
          const data = d.data();
          const sections = (data.sections || {}) as Record<string, string>;
          return {
            id: d.id,
            category: data.category,
            title: data.title,
            summary: data.summary,
            sourceType: data.sourceType || 'combined',
            readTime: '6 min',
            definition: sections.definition || data.summary,
            etiologyAndRiskFactors: sections.etiology || 'Managed by Clinical PharmD administrator.',
            pathophysiology: sections.pathophysiology || 'See updated clinical notes.',
            clinicalManifestations: sections.clinicalManifestations || 'Refer to guideline summary.',
            diagnosisAndCriteria: sections.diagnosis || 'Refer to guideline summary.',
            laboratoryInvestigations: sections.labs || 'Standard organ panel and diagnostic labs.',
            treatmentGoals: sections.goals || 'Achieve symptom resolution and prevent complications.',
            nonPharmacologicalManagement: sections.nonPharm || 'Lifestyle optimization and patient education.',
            pharmacologicalTreatment: sections.pharm || 'See first-line and alternative sections.',
            firstLineTreatment: sections.firstLine || 'Per current clinical guidelines.',
            alternativeTreatment: sections.alternative || 'Per patient-specific contraindications.',
            drugDosesAndAdministration: sections.doses || 'Verify adult weight/renal dosing before administration.',
            mechanismOfAction: sections.moa || 'Mechanism summarized in Pharmacology module.',
            contraindicationsAndPrecautions: sections.contraindications || 'Screen allergies, pregnancy, and organ status.',
            adverseDrugReactions: sections.adrs || 'Monitor dose-dependent and idiosyncratic adverse effects.',
            drugInteractions: sections.interactions || 'Screen CYP450, P-gp, and pharmacodynamic interactions.',
            renalHepaticAdjustment: sections.renalHepatic || 'Adjust per CrCl/eGFR and Child-Pugh status.',
            patientCounselling: sections.counselling || 'Counsel on adherence, side effects, and red-flag symptoms.',
            pharmacistInterventions: sections.interventions || 'Verify dose, duration, and interaction safety.',
            monitoringParameters: sections.monitoring || 'Monitor clinical response and relevant laboratory markers.',
            treatmentAlgorithm: sections.algorithm ? sections.algorithm.split('\n').filter(Boolean) : ['Confirm diagnosis and risk level.', 'Initiate guideline-directed first-line therapy.', 'Monitor response and safety parameters.'],
            clinicalCaseSummary: sections.caseSummary || 'Apply structured clinical reasoning to patient-specific factors.',
            keyExamPoints: Array.isArray(data.keyPoints) ? data.keyPoints : [],
            published: Boolean(data.published),
            isCustom: true,
            pdfUrl: data.pdfUrl || '',
            diagramUrl: data.diagramUrl || '',
          };
        });
      setCustomDiseases(tList);
    } catch {
      // Allow graceful built-in curriculum viewing even if catalog empty or offline
    }

    try {
      const drugsQ = isAdmin
        ? query(collection(db, 'drugs'), limit(100))
        : query(collection(db, 'drugs'), where('published', '==', true), limit(100));
      const drugsSnap = await getDocs(drugsQ);
      setCustomDrugs(
        drugsSnap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            genericName: data.genericName,
            drugClass: data.drugClass,
            prototype: data.prototype || data.genericName,
            category: data.category,
            mechanismOfAction: data.moa,
            pharmacologicalEffects: data.effects || '',
            indications: data.indications,
            adultDosage: data.adultDose || '',
            route: data.route || 'Oral',
            pharmacokinetics: data.pharmacokinetics || '',
            adverseDrugReactions: data.adrs || '',
            contraindications: data.contraindications || '',
            drugInteractions: data.interactions || '',
            renalDoseAdjustment: data.renalAdjustment || '',
            hepaticPrecautions: data.hepaticPrecautions || '',
            monitoringParameters: data.monitoring || '',
            patientCounselling: data.counselling || '',
            clinicalPearls: data.clinicalPearls || '',
            sourceType: data.sourceType || 'combined',
            published: Boolean(data.published),
            isCustom: true,
          };
        })
      );
    } catch {
      // graceful fallback
    }

    try {
      const casesQ = isAdmin
        ? query(collection(db, 'clinicalCases'), limit(50))
        : query(collection(db, 'clinicalCases'), where('published', '==', true), limit(50));
      const casesSnap = await getDocs(casesQ);
      setCustomCases(
        casesSnap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            title: data.title,
            category: data.category,
            difficulty: data.difficulty,
            patientAgeSex: data.patientSummary,
            chiefComplaint: data.chiefComplaint || '',
            presentMedicalHistory: data.presentHistory || '',
            pastMedicalHistory: data.pastHistory || '',
            currentMedications: data.medications ? String(data.medications).split('\n').filter(Boolean) : [],
            vitalSigns: data.vitals ? [{ label: 'Vitals', value: data.vitals }] : [],
            laboratoryInvestigations: data.labs ? [{ test: 'Key Labs', result: data.labs, reference: 'See report' }] : [],
            diagnosis: data.diagnosis,
            answerKey: {
              drugRelatedProblems: data.answerKey || 'See pharmacist answer summary.',
              adverseDrugReactions: 'Evaluate current regimen for dose-related and allergic ADRs.',
              drugInteractions: 'Audit CYP, P-gp, and pharmacodynamic interactions.',
              incorrectDoses: 'Verify weight and renal-adjusted doses.',
              contraindications: 'Confirm no absolute contraindications remain.',
              renalHepaticAdjustments: 'Adjust all renally/hepatically cleared drugs.',
              pharmacistInterventions: 'Communicate evidence-based regimen optimization.',
              patientCounselling: 'Reinforce adherence and red-flag symptoms.',
              summaryExplanation: data.answerKey || '',
            },
            published: Boolean(data.published),
            isCustom: true,
          };
        })
      );
    } catch {
      // graceful fallback
    }

    try {
      const mcqsQ = isAdmin
        ? query(collection(db, 'mcqs'), limit(100))
        : query(collection(db, 'mcqs'), where('published', '==', true), limit(100));
      const mcqsSnap = await getDocs(mcqsQ);
      setCustomMcqs(
        mcqsSnap.docs.map((d) => {
          const data = d.data();
          const opts = Array.isArray(data.options) && data.options.length === 4 ? data.options : ['A', 'B', 'C', 'D'];
          return {
            id: d.id,
            subject: data.subject,
            examStyle: data.examStyle,
            difficulty: data.difficulty || 'Moderate',
            question: data.question,
            options: [opts[0], opts[1], opts[2], opts[3]],
            correctIndex: (Number(data.correctIndex) || 0) as 0 | 1 | 2 | 3,
            explanation: data.explanation,
            wrongExplanations: Array.isArray(data.wrongExplanations) ? data.wrongExplanations : [],
            published: Boolean(data.published),
            isCustom: true,
          };
        })
      );
    } catch {
      // graceful fallback
    }

    try {
      const assetsQ = isAdmin
        ? query(collection(db, 'assets'), limit(50))
        : query(collection(db, 'assets'), where('published', '==', true), limit(50));
      const assetsSnap = await getDocs(assetsQ);
      setAssets(
        assetsSnap.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            title: data.title,
            assetType: data.assetType,
            category: data.category,
            url: data.url,
            published: Boolean(data.published),
          };
        })
      );
    } catch {
      // graceful fallback
    }
  };

  useEffect(() => {
    if (authReady) {
      void refreshCatalog();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authReady, isAdmin]);

  // Merge built-in + custom (custom overrides by ID if same ID)
  const diseases = [...customDiseases, ...BUILTIN_DISEASES.filter((b) => !customDiseases.some((c) => c.id === b.id))];
  const drugs = [...customDrugs, ...BUILTIN_DRUGS.filter((b) => !customDrugs.some((c) => c.id === b.id))];
  const cases = [...customCases, ...BUILTIN_CASES.filter((b) => !customCases.some((c) => c.id === b.id))];
  const mcqs = [...customMcqs, ...BUILTIN_MCQS.filter((b) => !customMcqs.some((c) => c.id === b.id))];

  const cleanEmail = (raw: string): string =>
    raw.replace(/[\u200B-\u200D\uFEFF]/g, '').trim().toLowerCase();

  const mapAuthError = (err: unknown): string => {
    const code = (err as { code?: string })?.code || '';
    switch (code) {
      case 'auth/invalid-credential':
      case 'auth/wrong-password':
      case 'auth/user-not-found':
        return 'Invalid email or password. Please check and try again.';
      case 'auth/email-already-in-use':
        return 'An account with this email already exists. Try logging in instead.';
      case 'auth/weak-password':
        return 'Password must be at least 6 characters long.';
      case 'auth/invalid-email':
        return 'Please enter a valid email address with no spaces.';
      case 'auth/operation-not-allowed':
        return 'This sign-in method is not enabled yet in Firebase Console (clinical-pharmd → Authentication → Sign-in method).';
      case 'auth/configuration-not-found':
        return 'Firebase Authentication is not turned on yet. Open Firebase Console → clinical-pharmd → Authentication → Get started.';
      case 'auth/unauthorized-domain':
        return `Add "${typeof window !== 'undefined' ? window.location.hostname : 'this domain'}" under Firebase Console → clinical-pharmd → Authentication → Settings → Authorized domains.`;
      case 'auth/network-request-failed':
        return 'Network error. Please check your mobile data or Wi-Fi and try again.';
      case 'auth/web-storage-unsupported':
        return 'Browser storage is blocked. Please open this link directly in Safari or Chrome instead of Private Mode or an in-app browser.';
      case 'auth/popup-closed-by-user':
        return 'Google sign-in window was closed before completing.';
      case 'auth/cancelled-popup-request':
        return 'Sign-in cancelled. Please try again.';
      case 'auth/popup-blocked':
        return 'Popup was blocked by your browser. Allow popups for this site or sign in with email below.';
      case 'auth/account-exists-with-different-credential':
        return 'An account already exists with this email using a different sign-in method. Please log in with email and password.';
      case 'auth/operation-not-supported-in-this-environment':
        return 'Google popup sign-in is not supported in this in-app browser. Open this link in Safari or Chrome, or sign in with email below.';
      case 'auth/argument-error':
        return 'Google sign-in could not start. Please refresh the page and try again, or sign in with email below.';
      case 'auth/too-many-requests':
        return 'Too many attempts. Please wait a moment and try again.';
      default:
        return code
          ? `Authentication failed (${code}). Try opening this link in Safari or Chrome.`
          : 'Authentication failed. Please check your Firebase Auth setup and try again.';
    }
  };

  const signInWithGoogle = async (): Promise<{ ok: boolean; error?: string }> => {
    pendingLoginEventRef.current = 'login';
    try {
      await signInWithPopup(auth, googleProvider, browserPopupRedirectResolver);
      setAuthModalOpen(false);
      showToast('Signed in with Google.');
      return { ok: true };
    } catch (err) {
      pendingLoginEventRef.current = null;
      return { ok: false, error: mapAuthError(err) };
    }
  };

  const signInWithEmail = async (
    email: string,
    password: string
  ): Promise<{ ok: boolean; error?: string }> => {
    pendingLoginEventRef.current = 'login';
    try {
      await signInWithEmailAndPassword(auth, cleanEmail(email), password);
      setAuthModalOpen(false);
      showToast('Logged in to Clinical PharmD.');
      return { ok: true };
    } catch (err) {
      pendingLoginEventRef.current = null;
      return { ok: false, error: mapAuthError(err) };
    }
  };

  const signUpWithEmail = async (
    name: string,
    email: string,
    password: string,
    details?: { college?: string; studyYear?: string }
  ): Promise<{ ok: boolean; error?: string }> => {
    const cleanName = name.trim().slice(0, 100);
    const cleanCollege = (details?.college || '').trim().slice(0, 160);
    const cleanYear = (details?.studyYear || 'Pharm.D Student').trim().slice(0, 60);
    pendingLoginEventRef.current = 'signup';
    pendingSignupRef.current = {
      displayName: cleanName,
      college: cleanCollege,
      studyYear: cleanYear,
    };
    try {
      const cred = await createUserWithEmailAndPassword(auth, cleanEmail(email), password);
      if (cleanName) {
        await updateProfile(cred.user, { displayName: cleanName });
      }
      setAuthModalOpen(false);
      showToast('Account created & saved! Welcome to Clinical PharmD.');
      return { ok: true };
    } catch (err) {
      pendingSignupRef.current = null;
      pendingLoginEventRef.current = null;
      return { ok: false, error: mapAuthError(err) };
    }
  };

  const updateUserProfile = async (input: {
    displayName: string;
    college: string;
    studyYear: string;
  }): Promise<{ ok: boolean; error?: string }> => {
    if (!user) return { ok: false, error: 'Please sign in first.' };
    const cleanName = input.displayName.trim().slice(0, 100);
    const cleanCollege = input.college.trim().slice(0, 160);
    const cleanYear = input.studyYear.trim().slice(0, 60) || 'Pharm.D Student';
    if (!cleanName) return { ok: false, error: 'Full name cannot be empty.' };

    try {
      await updateProfile(user, { displayName: cleanName });
      const userRef = doc(db, 'users', user.uid);
      const existingSnap = await getDoc(userRef);
      const resolvedEmail = (user.email || '').trim().slice(0, 200);
      const resolvedPhoto = (user.photoURL || '').slice(0, 500);
      const provider = user.providerData?.[0]?.providerId || 'password';
      const theme: 'light' | 'dark' = darkMode ? 'dark' : 'light';

      if (existingSnap.exists()) {
        await updateDoc(userRef, {
          displayName: cleanName,
          college: cleanCollege,
          studyYear: cleanYear,
          email: resolvedEmail,
          photoURL: resolvedPhoto,
          provider,
          theme,
          updatedAt: serverTimestamp(),
        });
      } else {
        await setDoc(userRef, {
          uid: user.uid,
          displayName: cleanName,
          college: cleanCollege,
          studyYear: cleanYear,
          email: resolvedEmail,
          photoURL: resolvedPhoto,
          provider,
          role: 'student',
          theme,
          createdAt: serverTimestamp(),
          lastLoginAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      setUserProfile((prev) =>
        prev
          ? {
              ...prev,
              displayName: cleanName,
              college: cleanCollege,
              studyYear: cleanYear,
              theme: darkMode ? 'dark' : 'light',
            }
          : {
              uid: user.uid,
              displayName: cleanName,
              email: user.email || '',
              college: cleanCollege,
              studyYear: cleanYear,
              photoURL: user.photoURL || '',
              provider: user.providerData?.[0]?.providerId || 'password',
              role: isAdmin ? 'admin' : 'student',
              theme: darkMode ? 'dark' : 'light',
            }
      );
      setProfileSyncWarning(null);
      showToast('Profile details saved to Firebase.');
      return { ok: true };
    } catch (err) {
      logFirestoreError(err, OperationType.UPDATE, `users/${user.uid}`);
      return {
        ok: false,
        error: 'Could not save details to Firestore. Check your Firestore rules and connection.',
      };
    }
  };

  const resetPassword = async (email: string): Promise<{ ok: boolean; error?: string }> => {
    try {
      await sendPasswordResetEmail(auth, cleanEmail(email));
      return { ok: true };
    } catch (err) {
      return { ok: false, error: mapAuthError(err) };
    }
  };

  const signOutUser = async () => {
    try {
      sessionStorage.removeItem(LOGIN_LOGGED_KEY);
    } catch {
      // ignore storage errors
    }
    await signOut(auth);
    setRoute('home');
    showToast('Signed out.');
  };

  const isBookmarked = (itemType: BookmarkEntry['itemType'], itemId: string) =>
    bookmarks.some((b) => b.itemType === itemType && b.itemId === itemId);

  const toggleBookmark = async (entry: Omit<BookmarkEntry, 'id'>) => {
    const bmId = `${entry.itemType}_${entry.itemId}`.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 120);
    const exists = bookmarks.find((b) => b.itemType === entry.itemType && b.itemId === entry.itemId);

    if (exists) {
      const updated = bookmarks.filter((b) => !(b.itemType === entry.itemType && b.itemId === entry.itemId));
      setBookmarks(updated);
      try {
        localStorage.setItem(LOCAL_BOOKMARKS_KEY, JSON.stringify(updated));
      } catch {
        // ignore
      }
      if (user) {
        try {
          await deleteDoc(doc(db, 'users', user.uid, 'bookmarks', exists.id));
        } catch (err) {
          handleFirestoreError(err, OperationType.DELETE, `users/${user.uid}/bookmarks/${exists.id}`);
        }
      }
      showToast('Removed from bookmarks.');
    } else {
      const next: BookmarkEntry = { id: bmId, ...entry };
      const updated = [next, ...bookmarks];
      setBookmarks(updated);
      try {
        localStorage.setItem(LOCAL_BOOKMARKS_KEY, JSON.stringify(updated));
      } catch {
        // ignore
      }
      if (user) {
        try {
          await setDoc(doc(db, 'users', user.uid, 'bookmarks', bmId), {
            uid: user.uid,
            itemType: entry.itemType,
            itemId: entry.itemId,
            title: entry.title.slice(0, 160),
            subtitle: (entry.subtitle || '').slice(0, 200),
            createdAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.CREATE, `users/${user.uid}/bookmarks/${bmId}`);
        }
      }
      showToast('Saved to bookmarks.');
    }
  };

  const toggleComplete = async (topicId: string, subject: StudyProgressEntry['subject']) => {
    const safeId = topicId.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 120);
    const current = progress[safeId] || { topicId: safeId, subject, completed: false, personalNote: '' };
    const nextEntry: StudyProgressEntry = { ...current, completed: !current.completed };
    const nextMap = { ...progress, [safeId]: nextEntry };
    setProgress(nextMap);
    try {
      localStorage.setItem(LOCAL_PROGRESS_KEY, JSON.stringify(nextMap));
    } catch {
      // ignore
    }

    if (user) {
      try {
        const ref = doc(db, 'users', user.uid, 'progress', safeId);
        const snap = await getDoc(ref);
        if (snap.exists()) {
          await updateDoc(ref, {
            completed: nextEntry.completed,
            updatedAt: serverTimestamp(),
          });
        } else {
          await setDoc(ref, {
            uid: user.uid,
            topicId: safeId,
            subject,
            completed: nextEntry.completed,
            personalNote: current.personalNote.slice(0, 5000),
            updatedAt: serverTimestamp(),
          });
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `users/${user.uid}/progress/${safeId}`);
      }
    }
    showToast(nextEntry.completed ? 'Marked topic as completed.' : 'Marked topic incomplete.');
  };

  const savePersonalNote = async (topicId: string, subject: StudyProgressEntry['subject'], note: string) => {
    const safeId = topicId.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 120);
    const trimmed = note.slice(0, 5000);
    const current = progress[safeId] || { topicId: safeId, subject, completed: false, personalNote: '' };
    const nextEntry: StudyProgressEntry = { ...current, personalNote: trimmed };
    const nextMap = { ...progress, [safeId]: nextEntry };
    setProgress(nextMap);
    try {
      localStorage.setItem(LOCAL_PROGRESS_KEY, JSON.stringify(nextMap));
    } catch {
      // ignore
    }

    if (user) {
      try {
        const ref = doc(db, 'users', user.uid, 'progress', safeId);
        const snap = await getDoc(ref);
        if (snap.exists()) {
          await updateDoc(ref, {
            personalNote: trimmed,
            updatedAt: serverTimestamp(),
          });
        } else {
          await setDoc(ref, {
            uid: user.uid,
            topicId: safeId,
            subject,
            completed: current.completed,
            personalNote: trimmed,
            updatedAt: serverTimestamp(),
          });
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `users/${user.uid}/progress/${safeId}`);
      }
    }
    showToast('Personal study note saved.');
  };

  const saveMcqAttempt = async (examStyle: string, score: number, total: number) => {
    const attemptId = `att_${Date.now()}`;
    const rec: McqAttemptRecord = {
      id: attemptId,
      examStyle,
      score,
      total,
      createdAtIso: new Date().toISOString(),
    };
    const next = [rec, ...mcqAttempts].slice(0, 50);
    setMcqAttempts(next);
    try {
      localStorage.setItem(LOCAL_ATTEMPTS_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
    if (user) {
      try {
        await setDoc(doc(db, 'users', user.uid, 'mcqAttempts', attemptId), {
          uid: user.uid,
          examStyle: examStyle.slice(0, 60),
          score,
          total,
          createdAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `users/${user.uid}/mcqAttempts/${attemptId}`);
      }
    }
  };

  const recordRecentlyViewed = (item: {
    id: string;
    type: 'disease' | 'drug' | 'case';
    title: string;
    subtitle: string;
  }) => {
    setRecentlyViewed((prev) => {
      const next = [item, ...prev.filter((x) => !(x.id === item.id && x.type === item.type))].slice(0, 8);
      try {
        localStorage.setItem(RECENT_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const openDisease = (id: string) => {
    setSelectedDiseaseId(id);
    setRoute('pharmacotherapeutics');
    const found = diseases.find((d) => d.id === id);
    if (found) recordRecentlyViewed({ id: found.id, type: 'disease', title: found.title, subtitle: found.category });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openDrug = (id: string) => {
    setSelectedDrugId(id);
    setRoute('drugs');
    const found = drugs.find((d) => d.id === id);
    if (found) recordRecentlyViewed({ id: found.id, type: 'drug', title: found.genericName, subtitle: found.drugClass });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openCase = (id: string) => {
    setSelectedCaseId(id);
    setRoute('cases');
    const found = cases.find((c) => c.id === id);
    if (found) recordRecentlyViewed({ id: found.id, type: 'case', title: found.title, subtitle: found.category });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AppContext.Provider
      value={{
        route,
        setRoute: (r) => {
          setRoute(r);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        },
        selectedDiseaseId,
        setSelectedDiseaseId,
        selectedDrugId,
        setSelectedDrugId,
        selectedCaseId,
        setSelectedCaseId,
        globalSearchQuery,
        setGlobalSearchQuery,
        darkMode,
        toggleDarkMode,
        paymentOpen,
        setPaymentOpen,
        user,
        userProfile,
        profileSyncWarning,
        authReady,
        isAdmin,
        hasPaidAccess,
        hasFullAccess,
        paymentRequestPending,
        authModalOpen,
        authModalMode,
        openAuthModal,
        closeAuthModal,
        refreshAccessStatus,
        retryProfileSync,
        sendVerificationEmail,
        refreshAdminStatus,
        updateUserProfile,
        submitPaymentRequest,
        signInWithGoogle,
        signInWithEmail,
        signUpWithEmail,
        resetPassword,
        signOutUser,
        diseases,
        drugs,
        cases,
        mcqs,
        assets,
        refreshCatalog,
        bookmarks,
        toggleBookmark,
        isBookmarked,
        progress,
        toggleComplete,
        savePersonalNote,
        recentlyViewed,
        recordRecentlyViewed,
        mcqAttempts,
        saveMcqAttempt,
        openDisease,
        openDrug,
        openCase,
        toast,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextValue => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
};
