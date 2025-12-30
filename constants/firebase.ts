import { Analytics, getAnalytics } from 'firebase/analytics';
import { FirebaseApp, getApps, initializeApp } from 'firebase/app';
import { Auth, getAuth, initializeAuth } from 'firebase/auth';
import { Firestore, getFirestore } from 'firebase/firestore';
import { Platform } from 'react-native';

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD3-M2CO2EYY8sZG-9otsMfh4vT3EDKNvE",
  authDomain: "briftfitness.firebaseapp.com",
  projectId: "briftfitness",
  storageBucket: "briftfitness.firebasestorage.app",
  messagingSenderId: "1074331287324",
  appId: "1:1074331287324:web:b5deec7bcc9561954204d9",
  measurementId: "G-NF58S1XLPR"
};

// Initialize Firebase
let app: FirebaseApp;
let auth: Auth;
let db: Firestore;
let analytics: Analytics | null = null;

if (getApps().length === 0) {
  app = initializeApp(firebaseConfig);
  
  // Initialize Auth - use initializeAuth for React Native to avoid warnings
  // Note: Firebase JS SDK uses memory persistence by default in React Native
  // For full AsyncStorage persistence, consider using @react-native-firebase/auth
  if (Platform.OS !== 'web') {
    auth = initializeAuth(app);
  } else {
    // For web, use getAuth (default persistence)
    auth = getAuth(app);
  }
  
  // Initialize Firestore
  db = getFirestore(app);
  
  // Analytics is only available on web platform
  if (Platform.OS === 'web' && typeof window !== 'undefined') {
    analytics = getAnalytics(app);
  }
} else {
  app = getApps()[0];
  
  // Get existing auth instance or initialize if needed
  try {
    auth = getAuth(app);
  } catch (error) {
    // Auth not yet initialized, initialize it
    if (Platform.OS !== 'web') {
      auth = initializeAuth(app);
    } else {
      auth = getAuth(app);
    }
  }
  
  // Initialize Firestore
  db = getFirestore(app);
  
  // Get analytics if it was already initialized on web
  if (Platform.OS === 'web' && typeof window !== 'undefined') {
    try {
      analytics = getAnalytics(app);
    } catch (error) {
      // Analytics may already be initialized
      console.log('Analytics already initialized or not available');
    }
  }
}

export { analytics, app, auth, db };
export default app;

