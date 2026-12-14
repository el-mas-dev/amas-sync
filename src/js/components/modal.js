import { qs, qsa } from '../utils/dom.js';

/**
 * Menampilkan notifikasi toast singkat di sudut kanan bawah.
 * @param {string} message
 * @param {'info' | 'success' | 'error'} [variant='info']
 */
export function showToast(message, variant = 'info') {
  let container = qs('[data-toast-container]');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    container.setAttribute('data-toast-container', '');
    container.setAttribute('aria-live', 'polite');
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast--${variant}`;
  toast.setAttribute('role', 'status');
  toast.textContent = message;
  container.appendChild(toast);

  window.setTimeout(() => {
    toast.remove();
  }, 3500);
}

/**
 * Menginisialisasi modal aksesibel berbasis atribut data-modal-open & data-modal-close.
 */
export function initModals() {
  const backdrop = qs('[data-modal-backdrop]');
  if (!backdrop) return;

  let lastTrigger = null;

  const titleEl = qs('[data-modal-title]', backdrop);
  const textEl = qs('[data-modal-text]', backdrop);
  const previewImg = qs('[data-modal-img]', backdrop);

  const openModal = (trigger) => {
    lastTrigger = trigger;
    const customTitle = trigger.getAttribute('data-preview-title');
    const customDesc = trigger.getAttribute('data-preview-desc');
    const customSrc = trigger.getAttribute('data-preview-src');

    if (titleEl && customTitle) {
      titleEl.textContent = customTitle;
    }
    if (textEl && customDesc) {
      textEl.textContent = customDesc;
    }
    if (previewImg) {
      if (customSrc) {
        previewImg.src = customSrc;
        previewImg.alt = customTitle || 'Pratinjau karya';
        previewImg.hidden = false;
      } else {
        previewImg.removeAttribute('src');
        previewImg.hidden = true;
      }
    }

    backdrop.hidden = false;
    const closeBtn = qs('[data-modal-close]', backdrop);
    closeBtn?.focus();
  };

  const closeModal = () => {
    backdrop.hidden = true;
    lastTrigger?.focus();
    lastTrigger = null;
  };

  qsa('[data-modal-open]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn));
  });

  qsa('[data-modal-close]', backdrop).forEach((btn) => {
    btn.addEventListener('click', closeModal);
  });

  backdrop.addEventListener('click', (event) => {
    if (event.target === backdrop) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !backdrop.hidden) {
      closeModal();
    }
  });
}
