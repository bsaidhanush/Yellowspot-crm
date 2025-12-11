// src/firebaseConfig.ts
import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Helper function to safely get environment variables from different sources
// This handles Vite (import.meta.env) and other environments (process.env)
const getEnv = (key: string, fallback: string): string => {
  try {
    // 1. Try Vite standard import.meta.env
    // @ts-ignore
    if (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env[key]) {
      // @ts-ignore
      return import.meta.env[key];
    }
  } catch (e) {
    // Ignore errors accessing import.meta
  }

  try {
    // 2. Try standard process.env (Node/Webpack)
    // @ts-ignore
    if (typeof process !== 'undefined' && process.env && process.env[key]) {
      // @ts-ignore
      return process.env[key];
    }
  } catch (e) {
    // Ignore errors accessing process
  }

  return fallback;
};

// Configuration using the robust getEnv helper
export const firebaseConfig = {
  apiKey: getEnv("VITE_FIREBASE_API_KEY", "AIzaSyD-PLACEHOLDER-KEY"),
  authDomain: getEnv("VITE_FIREBASE_AUTH_DOMAIN", "yellowspot-crm.firebaseapp.com"),
  projectId: getEnv("VITE_FIREBASE_PROJECT_ID", "yellowspot-crm"),
  storageBucket: getEnv("VITE_FIREBASE_STORAGE_BUCKET", "yellowspot-crm.appspot.com"),
  messagingSenderId: getEnv("VITE_FIREBASE_MESSAGING_SENDER_ID", "123456789"),
  appId: getEnv("VITE_FIREBASE_APP_ID", "1:123456789:web:abcdef123456")
};

// Log a warning if the placeholder is still active to help with debugging
if (firebaseConfig.apiKey === "AIzaSyD-PLACEHOLDER-KEY") {
  console.warn(
    "%cYellowSpot CRM Config Warning:%c Firebase API Key is using the placeholder.\n" +
    "Please ensure you have a .env file with VITE_FIREBASE_API_KEY defined.",
    "background: #FACC15; color: #000; font-weight: bold; padding: 2px 4px; border-radius: 2px;",
    "color: inherit;"
  );
}

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const googleProvider = new GoogleAuthProvider();

export default app;