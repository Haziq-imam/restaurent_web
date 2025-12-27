// Template: Firebase configuration
// This file is optional - the app will work without Firebase
// To use Firebase, uncomment the imports below and configure your credentials in .env file

// Uncomment these when you want to use Firebase:
// import { initializeApp } from 'firebase/app';
// import { getAuth } from 'firebase/auth';
// import { getFirestore } from 'firebase/firestore';
// import { getStorage } from 'firebase/storage';

// Mock objects for template (works without Firebase)
let app: any = null;
let auth: any = {
  onAuthStateChanged: () => () => {},
  currentUser: null
};
let db: any = {};
let storage: any = {};

// Template: Uncomment and configure when ready to use Firebase
/*
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

try {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
  storage = getStorage(app);
} catch (error) {
  console.error('Firebase initialization error:', error);
}
*/

export { auth, db, storage };
export default app;
