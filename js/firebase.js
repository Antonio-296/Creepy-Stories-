// js/firebase.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBk6vgYBwne_Moy98_390QUMlze4CkFsLI",
  authDomain: "main-project-5c9ee.firebaseapp.com",
  projectId: "main-project-5c9ee",
  storageBucket: "main-project-5c9ee.firebasestorage.app",
  messagingSenderId: "663342655148",
  appId: "1:663342655148:web:01383b87156309435e2109",
  measurementId: "G-KDH2H3BNJV",
  databaseURL:
    "https://main-project-5c9ee-default-rtdb.europe-west1.firebasedatabase.app/",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize and export Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const rtdb = getDatabase(app);

console.log("Firebase initialized successfully!");
