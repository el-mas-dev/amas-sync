import { APP_CONFIG } from '../config/constants.js';
import { TRANSLATIONS } from '../config/translations.js';
import { qs, qsa } from '../utils/dom.js';
import { storage } from '../utils/storage.js';

let activeLang = APP_CONFIG.defaultLang;

/**
 * Mengambil terjemahan berdasarkan key untuk bahasa aktif.
 * @param {string} key
 * @returns {string}
 */
export function t(key) {
  return TRANSLATIONS[activeLang]?.[key] ?? TRANSLATIONS[APP_CONFIG.defaultLang]?.[key] ?? key;
}

/**
 * Mengembalikan kode bahasa aktif ('id' | 'en').
 * @returns {'id' | 'en'}
 */
export function getCurrentLang() {
  return activeLang;
}

/**
 * Menerapkan bahasa ke seluruh elemen ber-atribut data-i18n.
 * @param {'id' | 'en'} lang
 */
export function applyLanguage(lang) {
  activeLang = lang === 'en' ? 'en' : 'id';
  document.documentElement.setAttribute('lang', activeLang);

  qsa('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (!key) return;
    const value = t(key);
    if (value.includes('\n')) {
      el.innerHTML = value
        .split('\n')
        .map((line) => line.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])))
        .join('<br />');
    } else {
      el.textContent = value;
    }
  });

  qsa('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (key) {
      el.setAttribute('placeholder', t(key));
    }
  });

  const toggleBtn = qs('[data-lang-toggle]');
  if (toggleBtn) {
    const nextLang = activeLang === 'id' ? 'en' : 'id';
    toggleBtn.textContent = activeLang.toUpperCase();
    toggleBtn.setAttribute(
      'aria-label',
      nextLang === 'en' ? 'Switch language to English' : 'Ganti bahasa ke Indonesia'
    );
    toggleBtn.setAttribute(
      'title',
      nextLang === 'en' ? 'Switch to English' : 'Ganti ke Bahasa Indonesia'
    );
  }
}

/**
 * Menginisialisasi kontrol multi-bahasa ID / EN.
 */
export function initI18n() {
  const saved = storage.get(APP_CONFIG.storageKeys.lang, APP_CONFIG.defaultLang);
  applyLanguage(saved === 'en' ? 'en' : 'id');

  const toggleBtn = qs('[data-lang-toggle]');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const next = activeLang === 'id' ? 'en' : 'id';
      storage.set(APP_CONFIG.storageKeys.lang, next);
      applyLanguage(next);
    });
  }
}
