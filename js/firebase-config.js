// js/firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, GoogleAuthProvider } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// --- PASTE YOUR FIREBASE CONFIG HERE ---
// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAfEO3NZW33exsjGULPHSsFBudmkxW6tDc",
  authDomain: "workout-app-b6a2b.firebaseapp.com",
  projectId: "workout-app-b6a2b",
  storageBucket: "workout-app-b6a2b.firebasestorage.app",
  messagingSenderId: "1063412278822",
  appId: "1:1063412278822:web:65497f1a3f4bf6de14a8e7",
  measurementId: "G-0LMJ4RVDQ8"
};

// ---------------------------------------

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const provider = new GoogleAuthProvider();

// Export these so other files can use them
export { auth, db, provider };