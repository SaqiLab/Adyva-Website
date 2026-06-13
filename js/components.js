/**
 * Adyva — Shared Components
 * Injects site nav and footer. Manages light/dark mode toggle.
 *
 * Each page needs:
 *   <header id="site-header"></header>
 *   <div id="site-footer"></div>
 *   <script src="js/components.js"></script>
 */

(function () {
  'use strict';

  // ── Theme ─────────────────────────────────────────────────────────────────
  function getStoredTheme() {
    try { return localStorage.getItem('adyva-theme'); } catch { return null; }
  }
  function storeTheme(t) {
    try { localStorage.setItem('adyva-theme', t); } catch {}
  }
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    // Update toggle aria-label and icon if already rendered
    const btn = document.querySelector('.theme-toggle');
    if (btn) {
      const isDark = theme === 'dark';
      btn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
      btn.innerHTML = isDark ? iconSun() : iconMoon();
    }
  }
  function getPreferredTheme() {
    const stored = getStoredTheme();
    if (stored) return stored;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  // Apply theme immediately (before paint) to avoid flash
  applyTheme(getPreferredTheme());

  // ── Icons (Lucide-style, 1.5px stroke, 20px) ──────────────────────────────
  function iconMoon() {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`;
  }
  function iconSun() {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>`;
  }

  // ── Current page ──────────────────────────────────────────────────────────
  function currentPage() {
    return window.location.pathname.split('/').pop() || 'index.html';
  }

  // ── Nav links ─────────────────────────────────────────────────────────────
  const NAV_LINKS = [
    { href: 'studio.html', label: 'Studio' },
    { href: 'lab.html',    label: 'Lab'    },
    { href: 'press.html',  label: 'Press'  },
  ];

  // ── Build nav ─────────────────────────────────────────────────────────────
  function buildNav() {
    const page = currentPage();
    const isDark = getPreferredTheme() === 'dark';

    const linksHTML = NAV_LINKS.map(({ href, label }) => {
      const active = page === href ? ' aria-current="page"' : '';
      return `<li><a href="${href}"${active}>${label}</a></li>`;
    }).join('');

    return `<nav class="site-nav" role="navigation" aria-label="Main navigation">
  <div class="container">
    <a href="index.html" class="nav-logo" aria-label="adyva home">
      adyva<span class="dot" aria-hidden="true"></span>
    </a>
    <div class="nav-right">
      <ul class="nav-links" role="list">${linksHTML}</ul>
      <button class="theme-toggle"
        aria-label="${isDark ? 'Switch to light mode' : 'Switch to dark mode'}"
        id="theme-toggle">
        ${isDark ? iconSun() : iconMoon()}
      </button>
    </div>
  </div>
</nav>`;
  }

  // ── Build footer ──────────────────────────────────────────────────────────
  function buildFooter() {
    const year = new Date().getFullYear();
    return `<footer class="site-footer" role="contentinfo">
  <div class="container">
    <p class="footer-copy">&copy; ${year} Adyva</p>
    <nav class="footer-links" aria-label="Footer navigation">
      <a href="studio.html">Studio</a>
      <a href="lab.html">Lab</a>
      <a href="press.html">Press</a>
    </nav>
  </div>
</footer>`;
  }

  // ── Inject ────────────────────────────────────────────────────────────────
  function inject(id, html) {
    const el = document.getElementById(id);
    if (el) el.outerHTML = html;
  }

  // ── Init ──────────────────────────────────────────────────────────────────
  function init() {
    inject('site-header', buildNav());
    inject('site-footer', buildFooter());

    // Wire toggle
    const btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') || 'light';
        const next = current === 'dark' ? 'light' : 'dark';
        applyTheme(next);
        storeTheme(next);
      });
    }

    // Respect system theme changes (no stored preference)
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      if (!getStoredTheme()) applyTheme(e.matches ? 'dark' : 'light');
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
