// js/firebase-config.js
const firebaseConfig = {
  apiKey: "AIzaSyBk6vgYBwne_Moy98_390QUMlze4CkFsLI",
  authDomain: "main-project-5c9ee.firebaseapp.com",
  databaseURL:
    "https://main-project-5c9ee-default-rtdb.europe-west1.firebasedatabase.app/", // ⚠️ PASTE YOUR URL FROM STEP 1
  projectId: "main-project-5c9ee",
  storageBucket: "main-project-5c9ee.firebasestorage.app",
  messagingSenderId: "663342655148",
  appId: "1:663342655148:web:01383b87156309435e2109",
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const database = firebase.database();

console.log("Firebase initialized successfully!");
