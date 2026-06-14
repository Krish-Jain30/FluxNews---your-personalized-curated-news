import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC6VJ-kfmFf2rwHpBeDUn20bp9_MavVdxk",
  authDomain: "fluxnews-30.firebaseapp.com",
  projectId: "fluxnews-30",
  storageBucket: "fluxnews-30.firebasestorage.app",
  messagingSenderId: "256222708479",
  appId: "1:256222708479:web:e55daae2628e5d92b2c2ca",
  measurementId: "G-LCGNJB80N4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);
