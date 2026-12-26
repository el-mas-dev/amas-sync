import { APP_CONFIG } from '../config/constants.js';
import { qs, qsa } from '../utils/dom.js';
import { storage } from '../utils/storage.js';
import { onScroll } from '../utils/scroll.js';

const MOBILE_QUERY = '(max-width: 980px)';

/**
 * Menginisialisasi sidebar yang dapat dibuka/tutup di desktop maupun mobile.
 */
export function initNavbar() {
  const topbar = qs('[data-header]');
  const sidebar = qs('[data-sidebar]');
  const toggleBtn = qs('[data-nav-toggle]');
  const closeBtn = qs('[data-nav-close]');
  const reopenBtn = qs('[data-sidebar-open]');
  const backdrop = qs('[data-sidebar-backdrop]');

  if (topbar) {
    const syncScrollState = () => {
      topbar.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    syncScrollState();
    onScroll(syncScrollState);
  }

  if (!sidebar) return;

  const isMobile = () => window.matchMedia(MOBILE_QUERY).matches;

  const setDesktopCollapsed = (collapsed) => {
    document.body.classList.toggle('sidebar-collapsed', collapsed);
    storage.set(APP_CONFIG.storageKeys.sidebar, collapsed ? 'collapsed' : 'open');
  };

  const setMobileOpen = (isOpen) => {
    sidebar.classList.toggle('is-open', isOpen);
    toggleBtn?.setAttribute('aria-expanded', String(isOpen));
    if (backdrop) {
      backdrop.hidden = !isOpen;
    }
  };

  // Pulihkan state sidebar desktop dari localStorage
  if (storage.get(APP_CONFIG.storageKeys.sidebar, 'open') === 'collapsed') {
    document.body.classList.add('sidebar-collapsed');
  }

  toggleBtn?.addEventListener('click', () => {
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    setMobileOpen(!isExpanded);
  });

  closeBtn?.addEventListener('click', () => {
    if (isMobile()) {
      setMobileOpen(false);
      toggleBtn?.focus();
    } else {
      setDesktopCollapsed(true);
      reopenBtn?.focus();
    }
  });

  reopenBtn?.addEventListener('click', () => {
    setDesktopCollapsed(false);
    closeBtn?.focus();
  });

  backdrop?.addEventListener('click', () => {
    setMobileOpen(false);
  });

  qsa('a', sidebar).forEach((link) => {
    link.addEventListener('click', () => {
      if (isMobile()) {
        setMobileOpen(false);
      }
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && sidebar.classList.contains('is-open')) {
      setMobileOpen(false);
      toggleBtn?.focus();
    }
  });
}
