// js/firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-firestore.js";
import { getAuth, GoogleAuthProvider } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCCwxMjiGmfSbcTbbOSK4cYfhxsMAd4PBI",
  authDomain: "nagarfix-38aba.firebaseapp.com",
  projectId: "nagarfix-38aba",
  storageBucket: "nagarfix-38aba.firebasestorage.app",
  messagingSenderId: "361272465639",
  appId: "1:361272465639:web:21243dde4a27584e1b6a42"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
const db = getFirestore(app);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { app, db, auth, provider };