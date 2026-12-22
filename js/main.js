/**
 * Інтерактивність для webpageliubhome:
 * - Липкий хедер та мобільне меню
 * - Підсвічування активного пункту навігації при скролі
 * - Плавна поява секцій
 * - Готовий механізм перемикання мови (i18n)
 */
(function () {
  'use strict';

  const header = document.querySelector('.site-header');
  const menuToggle = document.getElementById('menu-toggle');
  const siteNav = document.getElementById('site-nav');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const yearEl = document.getElementById('current-year');

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ---- 1. Стан хедера при прокрутці ---- */
  function updateHeaderState() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  }
  updateHeaderState();
  window.addEventListener('scroll', updateHeaderState, { passive: true });

  /* ---- 2. Мобільне меню ---- */
  function closeMenu() {
    if (!menuToggle || !siteNav) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    siteNav.classList.remove('is-open');
  }

  if (menuToggle && siteNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!isOpen));
      siteNav.classList.toggle('is-open', !isOpen);
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });
  }

  /* ---- 3. Активне посилання навігації при скролі ---- */
  const trackedSections = ['services', 'about', 'portfolio', 'contacts']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if (trackedSections.length && 'IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeId = entry.target.id;
          navLinks.forEach((link) => {
            const matches = link.getAttribute('href') === `#${activeId}`;
            link.classList.toggle('is-active', matches);
          });
        });
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0 }
    );

    trackedSections.forEach((section) => navObserver.observe(section));
  }

  /* ---- 4. Плавна поява блоків ---- */
  const revealItems = Array.from(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    revealItems.forEach((el) => revealObserver.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---- 5. Багатомовність (i18n) ---- */
  function resolveKey(obj, path) {
    return path.split('.').reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : null), obj);
  }

  function applyLanguage(lang) {
    const dictionaries = window.SITE_TRANSLATIONS || {};
    const dict = dictionaries[lang];
    if (!dict) return;

    document.documentElement.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const value = resolveKey(dict, el.getAttribute('data-i18n'));
      if (typeof value === 'string') {
        el.textContent = value;
      }
    });

    document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
      const pairs = el.getAttribute('data-i18n-attr').split(',');
      pairs.forEach((pair) => {
        const [attr, key] = pair.split(':').map((s) => s.trim());
        const value = resolveKey(dict, key);
        if (attr && typeof value === 'string') {
          el.setAttribute(attr, value);
        }
      });
    });

    if (dict.meta && typeof dict.meta.title === 'string') {
      document.title = dict.meta.title;
    }

    document.querySelectorAll('[data-lang-switch]').forEach((btn) => {
      const isActive = btn.getAttribute('data-lang-switch') === lang;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    try {
      localStorage.setItem('webpageliubhome_lang', lang);
    } catch (_) {
      // Ігноруємо обмеження сховища
    }
  }

  // Підключення кнопок перемикача, щойно їх розкоментують в HTML
  const langButtons = document.querySelectorAll('[data-lang-switch]');
  if (langButtons.length) {
    langButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetLang = btn.getAttribute('data-lang-switch');
        applyLanguage(targetLang);
      });
    });

    try {
      const savedLang = localStorage.getItem('webpageliubhome_lang');
      if (savedLang && savedLang !== 'uk') {
        applyLanguage(savedLang);
      }
    } catch (_) {
      // Ігноруємо обмеження сховища
    }
  }

  // Глобальний API для легкого тестування у консолі: window.setSiteLanguage('en') / ('uk')
  window.setSiteLanguage = applyLanguage;
})();
