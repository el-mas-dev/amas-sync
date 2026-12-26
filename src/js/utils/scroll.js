/**
 * Satu listener scroll bersama untuk seluruh modul.
 * Semua subscriber dijalankan paling banyak sekali per frame (requestAnimationFrame),
 * sehingga scroll cepat tidak memicu pembacaan layout berulang.
 */
const subscribers = new Set();
let scheduled = false;

function flush() {
  scheduled = false;
  subscribers.forEach((fn) => fn());
}

window.addEventListener(
  'scroll',
  () => {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(flush);
    }
  },
  { passive: true }
);

/**
 * Mendaftarkan fungsi yang ingin dijalankan saat scroll.
 * @param {() => void} fn
 */
export function onScroll(fn) {
  subscribers.add(fn);
}
