/* ═══════════════════════════════════════════
   NagarFix Global Utilities
   Add this to every HTML file before </body>:
   <script src="js/global.js"></script>
═══════════════════════════════════════════ */

// ── DARK MODE ──────────────────────────────────
function initDarkMode() {
  const saved = localStorage.getItem('nagarfix-theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  updateToggleIcon(saved);
}

function toggleDarkMode() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('nagarfix-theme', next);
  updateToggleIcon(next);
}

function updateToggleIcon(theme) {
  const btn = document.getElementById('darkToggle');
  if (!btn) return;
  btn.innerHTML = theme === 'dark'
    ? '<i class="ti ti-sun" style="font-size:16px;color:#fbbf24"></i>'
    : '<i class="ti ti-moon" style="font-size:16px"></i>';
  btn.title = theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode';
}

// ── BACK TO TOP ────────────────────────────────
function initBackToTop() {
  const btn = document.createElement('button');
  btn.id = 'backToTop';
  btn.innerHTML = '<i class="ti ti-arrow-up" style="font-size:18px"></i>';
  btn.setAttribute('aria-label', 'Back to top');
  btn.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  document.body.appendChild(btn);

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 300);
  }, { passive: true });
}

// ── OFFLINE BANNER ─────────────────────────────
function initOfflineBanner() {
  window.addEventListener('offline', () => {
    if (!document.getElementById('offlineBanner')) {
      document.body.insertAdjacentHTML('afterbegin',
        '<div id="offlineBanner" style="background:#ef4444;color:white;font-size:12px;text-align:center;padding:8px;font-weight:500;z-index:9999;position:relative">📡 No internet connection — some features unavailable</div>');
    }
  });
  window.addEventListener('online', () => {
    document.getElementById('offlineBanner')?.remove();
  });
}

// ── SERVICE WORKER ─────────────────────────────
function initServiceWorker() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js')
      .then(() => console.log('✅ NagarFix SW registered'))
      .catch(e => console.log('SW error:', e));
  }
}

// ── INIT ALL ───────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initDarkMode();
  initBackToTop();
  initOfflineBanner();
  initServiceWorker();
});