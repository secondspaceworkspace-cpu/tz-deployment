import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCTGA7je9lc-IkSIXkYRZZ3dhMDwV9GZNA",
  authDomain: "techzone-webapp.firebaseapp.com",
  projectId: "techzone-webapp",
  storageBucket: "techzone-webapp.firebasestorage.app",
  messagingSenderId: "596694782325",
  appId: "1:596694782325:web:56d4c06b0a1dcebde5c33c",
  measurementId: "G-EWW50PNR78"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export services
export const db = getFirestore(app);
export const auth = getAuth(app);
export const storage = getStorage(app);

export default app;
