import { APP_CONFIG } from '../config/constants.js';

/**
 * Wrapper Fetch API dengan timeout dan parsing JSON otomatis.
 * Siap digunakan saat proyek mulai terhubung ke backend/REST API.
 *
 * @param {string} url
 * @param {RequestInit & { timeoutMs?: number }} [options]
 * @returns {Promise<unknown>}
 */
export async function request(url, options = {}) {
  const { timeoutMs = APP_CONFIG.apiTimeoutMs, headers = {}, ...rest } = options;
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, {
      ...rest,
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        ...headers,
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const contentType = response.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      return await response.json();
    }

    return await response.text();
  } finally {
    window.clearTimeout(timer);
  }
}
