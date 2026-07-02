// js/auth.js
import { auth, provider, db } from "./firebase-config.js";
import { signInWithPopup, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-auth.js";
import { doc, setDoc, getDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-firestore.js";

// Google Sign In
async function signInWithGoogle() {
  try {
    const result = await signInWithPopup(auth, provider);
    const user = result.user;
    await createUserIfNotExists(user);
    window.location.href = "map.html";
  } catch (error) {
    console.error("Login error:", error);
  }
}

// Create user doc in Firestore if first time
async function createUserIfNotExists(user) {
  const userRef = doc(db, "users", user.uid);
  const userSnap = await getDoc(userRef);

  if (!userSnap.exists()) {
    await setDoc(userRef, {
      name: user.displayName,
      email: user.email,
      photoURL: user.photoURL,
      points: 0,
      badges: [],
      reportsCount: 0,
      verificationsCount: 0,
      locality: "",
      role: "citizen", 
      createdAt: serverTimestamp()
    });
  }
}

// Sign Out
async function logout() {
  await signOut(auth);
  window.location.href = "index.html";
}

// Listen to auth state
function onAuthChange(callback) {
  onAuthStateChanged(auth, callback);
}

export { signInWithGoogle, logout, onAuthChange };