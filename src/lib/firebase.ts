import { initializeApp, type FirebaseOptions } from "firebase/app";
import { getFirestore, type Firestore } from "firebase/firestore";

const firebaseConfig: FirebaseOptions = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// Local dev / CI can run without real Firebase credentials (see reservations.ts
// stub path), so initialization is deferred and guarded rather than run at import time.
let cachedDb: Firestore | null = null;

export function isFirebaseConfigured(): boolean {
  return Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);
}

export function getDb(): Firestore {
  if (!isFirebaseConfigured()) {
    throw new Error(
      "Firebase isn't configured. Populate .env with your Firebase project's VITE_FIREBASE_* values (see .env.example).",
    );
  }
  if (!cachedDb) {
    const app = initializeApp(firebaseConfig);
    cachedDb = getFirestore(app);
  }
  return cachedDb;
}
