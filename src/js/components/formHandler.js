import { qs } from '../utils/dom.js';
import { showToast } from './modal.js';
import { t } from './i18n.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Mengatur validasi dan pengiriman formulir kontak sisi klien.
 */
export function initContactForm() {
  const form = qs('[data-contact-form]');
  if (!form) return;

  const setFieldError = (field, errorMsg) => {
    const errorEl = qs(`[data-error-for="${field.name}"]`, form);
    field.setAttribute('aria-invalid', errorMsg ? 'true' : 'false');
    if (errorEl) {
      errorEl.textContent = errorMsg;
    }
  };

  const validateField = (field) => {
    const value = field.value.trim();
    if (!value) {
      setFieldError(field, t('form.errRequired'));
      return false;
    }
    if (field.type === 'email' && !EMAIL_PATTERN.test(value)) {
      setFieldError(field, t('form.errEmail'));
      return false;
    }
    if (field.name === 'message' && value.length < 10) {
      setFieldError(field, t('form.errMessage'));
      return false;
    }
    setFieldError(field, '');
    return true;
  };

  const fields = Array.from(form.querySelectorAll('input, textarea'));
  fields.forEach((field) => {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => {
      if (field.getAttribute('aria-invalid') === 'true') {
        validateField(field);
      }
    });
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const isValid = fields.every((field) => validateField(field));
    if (!isValid) {
      showToast(t('form.toastError'), 'error');
      return;
    }

    const endpoint = form.getAttribute('data-endpoint');
    if (endpoint) {
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          body: new FormData(form),
          headers: { Accept: 'application/json' },
        });
        if (!res.ok) throw new Error('Request failed');
      } catch {
        showToast(t('form.toastError'), 'error');
        return;
      }
    }

    form.reset();
    fields.forEach((field) => setFieldError(field, ''));
    showToast(t('form.toastSuccess'), 'success');
  });
}
