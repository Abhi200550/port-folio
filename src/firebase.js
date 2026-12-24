import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

let db;
export function getContactDatabase() {
  if (!Object.values(config).every(Boolean)) throw new Error('Firebase contact settings missing');
  return db ??= getFirestore(initializeApp(config));
}
