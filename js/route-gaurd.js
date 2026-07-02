// js/route-guard.js
// Add this to every page that requires login:
// <script type="module" src="js/route-guard.js"></script>
// Put it as the FIRST script in <body>

import { initializeApp, getApps } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-app.js";
import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-auth.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/12.15.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCCwxMjiGmfSbcTbbOSK4cYfhxsMAd4PBI",
  authDomain: "nagarfix-38aba.firebaseapp.com",
  projectId: "nagarfix-38aba",
  storageBucket: "nagarfix-38aba.firebasestorage.app",
  messagingSenderId: "361272465639",
  appId: "1:361272465639:web:21243dde4a27584e1b6a42"
};

const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// Pages that don't need auth
const PUBLIC_PAGES = ['login.html', 'how-it-works.html'];
const currentPage = window.location.pathname.split('/').pop() || 'index.html';

// Show overlay while checking auth
const overlay = document.createElement('div');
overlay.id = 'routeGuardOverlay';
overlay.style.cssText = 'position:fixed;inset:0;background:white;z-index:9999;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:12px';
overlay.innerHTML = `
  <div style="width:36px;height:36px;border:4px solid #f0fdf4;border-top:4px solid #16a34a;border-radius:50%;animation:rgSpin 0.8s linear infinite"></div>
  <p style="font-size:14px;color:#6b7280;font-family:Inter,sans-serif">Checking access...</p>
  <style>@keyframes rgSpin{to{transform:rotate(360deg)}}</style>
`;
document.body.prepend(overlay);

if (!PUBLIC_PAGES.includes(currentPage)) {
  onAuthStateChanged(auth, async (user) => {
    if (!user) {
      // Not logged in → go to login
      window.location.href = 'login.html';
      return;
    }

    // Check role
    try {
      const snap = await getDoc(doc(db, 'users', user.uid));
      const role = snap.data()?.role || 'citizen';

      // Authority trying to access citizen pages — redirect to admin
      if (role === 'authority' && currentPage === 'index.html') {
        window.location.href = 'admin.html';
        return;
      }

      // Citizen trying to access admin page — redirect to home
      if (role === 'citizen' && currentPage === 'admin.html') {
        window.location.href = 'index.html';
        return;
      }
    } catch(e) {
      console.error('Route guard error:', e);
    }

    // All good — remove overlay and show page
    overlay.remove();
  });
} else {
  overlay.remove();
}