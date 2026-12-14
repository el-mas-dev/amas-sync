import { APP_CONFIG } from '../config/constants.js';
import { qs } from '../utils/dom.js';
import { storage } from '../utils/storage.js';

const MOON_ICON =
  '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';

const SUN_ICON =
  '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';

/**
 * Mengelola tema Light/Dark dengan penyimpanan localStorage dan deteksi OS.
 */
export function initTheme() {
  const toggleBtn = qs('[data-theme-toggle]');
  const root = document.documentElement;

  const getPreferredTheme = () => {
    const saved = storage.get(APP_CONFIG.storageKeys.theme, null);
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  };

  const applyTheme = (theme) => {
    root.setAttribute('data-theme', theme);
    if (toggleBtn) {
      const nextTheme = theme === 'dark' ? 'light' : 'dark';
      toggleBtn.setAttribute('aria-label', `Ganti ke mode ${nextTheme}`);
      toggleBtn.innerHTML = theme === 'dark' ? SUN_ICON : MOON_ICON;
    }
  };

  applyTheme(getPreferredTheme());

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      storage.set(APP_CONFIG.storageKeys.theme, next);
      applyTheme(next);
    });
  }
}
