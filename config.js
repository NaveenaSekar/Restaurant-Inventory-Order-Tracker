import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// IMPORTANT: Replace this with your actual Firebase configuration
// You can get this from your Firebase Console: https://console.firebase.google.com/
// Go to Project Settings > General > Your apps > SDK setup and configuration

// For development/demo purposes - this is a public Firebase project
// In production, you should use your own Firebase project
const firebaseConfig = {
  apiKey: "AIzaSyBXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "handmade-crafts-marketplace.firebaseapp.com",
  projectId: "handmade-crafts-marketplace",
  storageBucket: "handmade-crafts-marketplace.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdefghijklmnop"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
