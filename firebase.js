// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBk6vgYBwne_Moy98_390QUMlze4CkFsLI",
  authDomain: "main-project-5c9ee.firebaseapp.com",
  projectId: "main-project-5c9ee",
  storageBucket: "main-project-5c9ee.firebasestorage.app",
  messagingSenderId: "663342655148",
  appId: "1:663342655148:web:01383b87156309435e2109",
  measurementId: "G-KDH2H3BNJV",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const database = getDatabase(app);

export default app;
