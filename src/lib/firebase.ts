import { initializeApp, getApps, getApp } from 'firebase/app';
import {
  Auth,
  GoogleAuthProvider,
  browserLocalPersistence,
  browserPopupRedirectResolver,
  browserSessionPersistence,
  getAuth,
  inMemoryPersistence,
  indexedDBLocalPersistence,
  initializeAuth,
} from 'firebase/auth';
import { doc, getDocFromServer, getFirestore } from 'firebase/firestore';

export const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || 'AIzaSyDHIqfiwegr7d4mRRLnK4EuTrPnf65XYCA',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || 'clinical-pharmd.firebaseapp.com',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || 'clinical-pharmd',
  storageBucket:
    import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || 'clinical-pharmd.firebasestorage.app',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '555513011875',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '1:555513011875:web:2a55338d1afa94bba82916',
};

export const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
// Connects to the user's clinical-pharmd project default Firestore database
export const db = getFirestore(app);

let resolvedAuth: Auth;
try {
  // Resilient persistence chain ensures login works on iPhone Safari, Private Browsing, and in-app browsers.
  // popupRedirectResolver is required when using initializeAuth so Google signInWithPopup succeeds.
  resolvedAuth = initializeAuth(app, {
    persistence: [
      indexedDBLocalPersistence,
      browserLocalPersistence,
      browserSessionPersistence,
      inMemoryPersistence,
    ],
    popupRedirectResolver: browserPopupRedirectResolver,
  });
} catch {
  resolvedAuth = getAuth(app);
}
export const auth = resolvedAuth;

export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export const BOOTSTRAP_ADMIN_EMAIL = 'mohammedmoit2002@gmail.com';
export const BOOTSTRAP_ADMIN_UID = 'gw7TPTozBLcn8UX1yotmkE1Ct862';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function logFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): FirestoreErrorInfo {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  return errInfo;
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo = logFirestoreError(error, operationType, path);
  throw new Error(JSON.stringify(errInfo));
}

let connectionTested = false;
export async function testConnection(): Promise<void> {
  if (connectionTested) return;
  connectionTested = true;
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    const code = (error as { code?: string })?.code || '';
    const msg = error instanceof Error ? error.message : String(error);
    if (code === 'permission-denied') {
      // Expected when Firestore rules protect /test/connection (default deny).
      return;
    }
    if (msg.includes('the client is offline') || code === 'unavailable' || code === 'failed-precondition') {
      console.warn(
        `Firestore database for project "${firebaseConfig.projectId}" is not reachable yet. Confirm the (default) Firestore Database is created in Firebase Console and online.`
      );
    }
  }
}
