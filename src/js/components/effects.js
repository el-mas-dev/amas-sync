import { qsa, qs } from '../utils/dom.js';
import { showToast } from './modal.js';
import { getCurrentLang } from './i18n.js';
import { onScroll } from '../utils/scroll.js';

/**
 * Menginisialisasi scroll reveal (IntersectionObserver), scroll progress bar,
 * dan tombol back-to-top dengan dukungan prefers-reduced-motion.
 */
export function initEffects() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // First-visit Intro Loader (once per session)
  if (!prefersReduced && !sessionStorage.getItem('elmas:intro')) {
    sessionStorage.setItem('elmas:intro', '1');
    const logoSrc = document.querySelector('.brand__logo')?.getAttribute('src') || './src/assets/icons/favicon.svg';
    const loader = document.createElement('div');
    loader.className = 'intro-loader';
    loader.setAttribute('aria-hidden', 'true');
    loader.innerHTML =
      `<div class="intro-loader__box">` +
      `<img class="intro-loader__logo" src="${logoSrc}" alt="" width="56" height="56" />` +
      `<div class="intro-loader__name">Ahmad Syaifulloh</div>` +
      `<div class="intro-loader__bar"><div class="intro-loader__fill" data-intro-fill></div></div>` +
      `<span class="intro-loader__percent" data-intro-pct>1%</span>` +
      `</div>`;
    document.body.appendChild(loader);

    const fillEl = loader.querySelector('[data-intro-fill]');
    const pctEl = loader.querySelector('[data-intro-pct]');
    const duration = 1200;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const pct = Math.max(1, Math.round(progress * 100));
      if (fillEl) fillEl.style.transform = `scaleX(${progress})`;
      if (pctEl) pctEl.textContent = `${pct}%`;

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        loader.classList.add('is-done');
        window.setTimeout(() => loader.remove(), 400);
      }
    };
    requestAnimationFrame(tick);
  }

  // 0. WebOS Status Strip inside Sidebar
  const sidebar = document.querySelector('[data-sidebar]');
  const sidebarFooter = sidebar?.querySelector('.sidebar__footer');
  if (sidebar && sidebarFooter && !sidebar.querySelector('.os-topbar')) {
    const osBar = document.createElement('div');
    osBar.className = 'os-topbar';
    osBar.innerHTML =
      `<div class="os-topbar__left">` +
      `<span class="os-topbar__dots" aria-hidden="true"><span></span><span></span><span></span></span>` +
      `<span class="os-topbar__status">Online</span>` +
      `</div>` +
      `<div class="os-topbar__right">` +
      `<span data-os-clock></span>` +
      `</div>`;
    sidebar.insertBefore(osBar, sidebarFooter);

    const clockEl = osBar.querySelector('[data-os-clock]');
    const updateClock = () => {
      if (!clockEl) return;
      const now = new Date();
      clockEl.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };
    updateClock();
    window.setInterval(updateClock, 30000);
  }

  // 1. Scroll Progress Bar
  const progressBar = document.createElement('div');
  progressBar.className = 'scroll-progress';
  progressBar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(progressBar);

  // 2. Back-to-Top Button
  const backTopBtn = document.createElement('button');
  backTopBtn.type = 'button';
  backTopBtn.className = 'back-to-top';
  backTopBtn.setAttribute('aria-label', 'Kembali ke atas');
  backTopBtn.title = 'Kembali ke atas';
  backTopBtn.innerHTML =
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="18 15 12 9 6 15"/></svg>';
  document.body.appendChild(backTopBtn);

  const syncScrollUI = () => {
    const scrollTop = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;
    progressBar.style.transform = `scaleX(${ratio})`;
    backTopBtn.classList.toggle('is-visible', scrollTop > 260);
  };

  syncScrollUI();
  onScroll(syncScrollUI);
  window.addEventListener('resize', syncScrollUI, { passive: true });

  backTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  });

  // 3. Scroll Reveal (Fade-Up + Stagger)
  const targets = qsa('.card, .stack-group, .form-card, .stats-row > div');
  if (!targets.length || prefersReduced || !('IntersectionObserver' in window)) {
    return;
  }

  targets.forEach((el, index) => {
    el.classList.add('reveal');
    el.style.setProperty('--reveal-delay', `${Math.min(index % 6, 5) * 60}ms`);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
  );

  targets.forEach((el) => observer.observe(el));

  // 4. Lazy-load live iframe preview on project card hover/focus
  qsa('[data-preview-url]').forEach((card) => {
    const loadPreview = () => {
      const iframe = card.querySelector('.project-preview__frame');
      const url = card.getAttribute('data-preview-url');
      if (iframe && url && !iframe.getAttribute('src')) {
        iframe.setAttribute('src', url);
      }
    };
    card.addEventListener('mouseenter', loadPreview, { once: true });
    card.addEventListener('focusin', loadPreview, { once: true });
  });

  // 5. Text Enter & Exit (Hero Role Rotator + Smooth Page Exit)
  const roleEl = qs('.hero__highlight');
  if (roleEl && !prefersReduced) {
    const roles =
      getCurrentLang() === 'en'
        ? ['Web Developer', 'Full Stack Developer', 'Mobile Learner']
        : ['Web Developer', 'Full Stack Developer', 'UI & Mobile Dev'];
    let idx = 0;
    roleEl.classList.add('text-swap');
    window.setInterval(() => {
      roleEl.classList.add('is-exiting');
      window.setTimeout(() => {
        idx = (idx + 1) % roles.length;
        roleEl.textContent = roles[idx];
        roleEl.classList.remove('is-exiting');
        roleEl.classList.add('is-entering');
        requestAnimationFrame(() => {
          roleEl.classList.remove('is-entering');
        });
      }, 240);
    }, 3200);
  }

  const mainEl = qs('.app-main > main');
  if (mainEl && !prefersReduced) {
    qsa('a[href$=".html"]').forEach((link) => {
      link.addEventListener('click', (e) => {
        if (e.metaKey || e.ctrlKey || link.target === '_blank') return;
        const href = link.getAttribute('href');
        if (!href) return;
        e.preventDefault();
        mainEl.classList.add('is-leaving');
        window.setTimeout(() => {
          window.location.href = href;
        }, 150);
      });
    });
  }

  // 6. 1-Click Copy Email
  const copyEmail = async () => {
    const email = 'ahmadsyaifulloh.dev@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
      showToast(getCurrentLang() === 'en' ? `Copied: ${email}` : `Email disalin: ${email}`, 'success');
    } catch {
      showToast(email, 'info');
    }
  };

  qsa('a[href^="mailto:"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      copyEmail();
    });
  });

  // 7. Project Category Filter
  const filterBtns = qsa('[data-filter]');
  if (filterBtns.length) {
    const cards = qsa('.project-card[data-category]');
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const cat = btn.getAttribute('data-filter');
        filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        cards.forEach((c) => {
          const match = cat === 'all' || (c.getAttribute('data-category') || '').includes(cat);
          c.hidden = !match;
        });
      });
    });
  }

  // 8. Command Palette (Ctrl+K / Cmd+K)
  const navLinks = qsa('.site-sidebar .nav-link').map((a) => ({
    label: a.textContent.trim(),
    href: a.getAttribute('href'),
    tag: 'Page',
  }));

  const backdrop = document.createElement('div');
  backdrop.className = 'cmd-backdrop';
  backdrop.hidden = true;
  backdrop.innerHTML =
    '<div class="cmd-dialog" role="dialog" aria-modal="true" aria-label="Command Palette">' +
    '<input type="search" class="cmd-input" placeholder="Cari halaman atau aksi... (Ctrl+K)" aria-label="Cari perintah" />' +
    '<div class="cmd-list" data-cmd-list></div>' +
    '</div>';
  document.body.appendChild(backdrop);

  const input = qs('.cmd-input', backdrop);
  const listEl = qs('[data-cmd-list]', backdrop);

  const getCommands = () => [
    ...navLinks.map((n) => ({ ...n, action: () => { window.location.href = n.href; } })),
    { label: 'Toggle Theme (Light / Dark)', tag: 'Action', action: () => qs('[data-theme-toggle]')?.click() },
    { label: 'Switch Language (ID / EN)', tag: 'Action', action: () => qs('[data-lang-toggle]')?.click() },
    { label: 'Copy Email (ahmadsyaifulloh.dev@gmail.com)', tag: 'Action', action: copyEmail },
  ];

  const renderCommands = (query = '') => {
    if (!listEl) return;
    const q = query.trim().toLowerCase();
    const items = getCommands().filter((c) => c.label.toLowerCase().includes(q));
    listEl.innerHTML = '';
    items.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cmd-item';
      btn.innerHTML = `<span>${item.label}</span><span class="cmd-kbd">${item.tag}</span>`;
      btn.addEventListener('click', () => {
        backdrop.hidden = true;
        item.action();
      });
      listEl.appendChild(btn);
    });
  };

  const openCmd = () => {
    backdrop.hidden = false;
    renderCommands('');
    if (input) {
      input.value = '';
      input.focus();
    }
  };

  input?.addEventListener('input', () => renderCommands(input.value));
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) backdrop.hidden = true;
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (backdrop.hidden) openCmd();
      else backdrop.hidden = true;
    } else if (e.key === 'Escape' && !backdrop.hidden) {
      backdrop.hidden = true;
    }
  });
}
