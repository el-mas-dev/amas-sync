import { initTheme } from './components/theme.js';
import { initI18n } from './components/i18n.js';
import { initNavbar } from './components/navbar.js';
import { initEffects } from './components/effects.js';
import { initModals } from './components/modal.js';
import { initContactForm } from './components/formHandler.js';
import { qs } from './utils/dom.js';

/**
 * Mengisi tahun hak cipta secara otomatis di footer.
 */
function initFooterYear() {
  const yearEl = qs('[data-current-year]');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/**
 * Titik masuk utama aplikasi web.
 */
function bootstrap() {
  initTheme();
  initI18n();
  initNavbar();
  initEffects();
  initModals();
  initContactForm();
  initFooterYear();
}

document.addEventListener('DOMContentLoaded', bootstrap);
