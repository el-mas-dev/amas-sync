/**
 * Helper aman untuk query DOM.
 */

/**
 * Mengambil satu elemen DOM berdasarkan selector CSS.
 * @param {string} selector
 * @param {ParentNode} [scope=document]
 * @returns {Element | null}
 */
export function qs(selector, scope = document) {
  return scope.querySelector(selector);
}

/**
 * Mengambil seluruh elemen DOM yang cocok dalam bentuk Array.
 * @param {string} selector
 * @param {ParentNode} [scope=document]
 * @returns {Element[]}
 */
export function qsa(selector, scope = document) {
  return Array.from(scope.querySelectorAll(selector));
}
