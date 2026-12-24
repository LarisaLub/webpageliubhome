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

  /* ---- 6. Модальна галерея скриншотів дашбордів ---- */
  const lightbox = document.getElementById('gallery-lightbox');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxCounter = document.getElementById('lightbox-counter');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  const lightboxTabsContainer = document.getElementById('lightbox-tabs');
  const galleryTriggers = Array.from(document.querySelectorAll('[data-gallery-open]'));
  const galleryClosers = Array.from(document.querySelectorAll('[data-gallery-close]'));

  const galleries = {
    books: {
      titleKey: 'portfolio.item2.title',
      slides: [
        { src: 'assets/books-1-overview.png', captionKey: 'gallery.books.caption1', tabKey: 'gallery.books.tab1' },
        { src: 'assets/books-2-authors.png', captionKey: 'gallery.books.caption2', tabKey: 'gallery.books.tab2' },
        { src: 'assets/books-3-heritage.png', captionKey: 'gallery.books.caption3', tabKey: 'gallery.books.tab3' }
      ]
    },
    oscar: {
      titleKey: 'portfolio.item3.title',
      slides: [
        { src: 'assets/oscar-1-nominees.png', captionKey: 'gallery.oscar.caption1', tabKey: 'gallery.oscar.tab1' },
        { src: 'assets/oscar-2-genres.png', captionKey: 'gallery.oscar.caption2', tabKey: 'gallery.oscar.tab2' },
        { src: 'assets/oscar-3-boxoffice.png', captionKey: 'gallery.oscar.caption3', tabKey: 'gallery.oscar.tab3' }
      ]
    }
  };

  let activeGalleryKey = 'oscar';
  let activeSlide = 0;

  function renderGalleryTabs(dict, slides) {
    if (!lightboxTabsContainer) return;
    lightboxTabsContainer.innerHTML = '';
    slides.forEach((slide, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'lightbox-tab' + (idx === activeSlide ? ' is-active' : '');
      btn.textContent = resolveKey(dict, slide.tabKey) || `${idx + 1}`;
      btn.addEventListener('click', () => renderSlide(idx));
      lightboxTabsContainer.appendChild(btn);
    });
  }

  function renderSlide(index) {
    const gallery = galleries[activeGalleryKey];
    if (!lightbox || !lightboxImg || !gallery) return;

    const slides = gallery.slides;
    activeSlide = (index + slides.length) % slides.length;
    const slide = slides[activeSlide];
    const currentLang = document.documentElement.lang || 'uk';
    const dict = (window.SITE_TRANSLATIONS && window.SITE_TRANSLATIONS[currentLang]) || {};

    if (lightboxTitle) {
      lightboxTitle.textContent = resolveKey(dict, gallery.titleKey) || '';
    }

    lightboxImg.src = slide.src;
    const caption = resolveKey(dict, slide.captionKey) || '';
    const tabTitle = resolveKey(dict, slide.tabKey) || '';
    lightboxImg.alt = tabTitle ? `${tabTitle} — ${caption}` : caption;

    if (lightboxCaption) lightboxCaption.textContent = caption;
    if (lightboxCounter) lightboxCounter.textContent = `${activeSlide + 1} / ${slides.length}`;

    renderGalleryTabs(dict, slides);
  }

  function openGallery(galleryKey, startIndex) {
    if (!lightbox || !galleries[galleryKey]) return;
    activeGalleryKey = galleryKey;
    renderSlide(startIndex || 0);
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeGallery() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  galleryTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const key = trigger.getAttribute('data-gallery-open');
      const startIndex = Number(trigger.getAttribute('data-gallery-index') || 0);
      openGallery(key, startIndex);
    });
  });

  galleryClosers.forEach((closer) => {
    closer.addEventListener('click', closeGallery);
  });

  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', () => renderSlide(activeSlide - 1));
  }

  if (lightboxNext) {
    lightboxNext.addEventListener('click', () => renderSlide(activeSlide + 1));
  }

  document.addEventListener('keydown', (event) => {
    if (!lightbox || lightbox.hidden) return;
    if (event.key === 'Escape') closeGallery();
    if (event.key === 'ArrowLeft') renderSlide(activeSlide - 1);
    if (event.key === 'ArrowRight') renderSlide(activeSlide + 1);
  });

  // Оновлюємо підписи відкритого слайда при перемиканні мови
  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (lightbox && !lightbox.hidden) {
        renderSlide(activeSlide);
      }
    });
  });
})();
