/* ==========================================================================
   Interactions, Vantora Demo Controls & Accessibility
   Layane Santos Nails Designer — Vantora Digital / Produção 03
   ========================================================================== */

(function () {
  'use strict';

  const root = document.documentElement;
  const config = window.LAYANE_CONFIG || {};
  root.classList.add('js-enabled');

  /* ------------------------------------------------------------------------
     0. Sync Sticky Demo Bar Height to CSS Variable (Prevents Header Overlap)
     ------------------------------------------------------------------------ */
  const previewBar = document.getElementById('previewBar');
  const hidePreviewBarBtn = document.getElementById('hidePreviewBar');
  const reopenPreviewBarBtn = document.getElementById('reopenPreviewBar');
  const togglePreviewDrawerBtn = document.getElementById('togglePreviewDrawer');
  const previewDrawer = document.getElementById('previewDrawer');
  const toggleMobileSimBtn = document.getElementById('toggleMobileSim');
  const deviceStage = document.getElementById('deviceStage');

  function syncDemoBarHeight() {
    if (!previewBar || previewBar.hidden) {
      root.style.setProperty('--demo-bar-height', '0px');
      return;
    }
    const height = Math.ceil(previewBar.getBoundingClientRect().height);
    root.style.setProperty('--demo-bar-height', `${height}px`);
  }

  if (previewBar && 'ResizeObserver' in window) {
    const barObserver = new ResizeObserver(syncDemoBarHeight);
    barObserver.observe(previewBar);
  }
  syncDemoBarHeight();

  /* ------------------------------------------------------------------------
     1. Vantora Demo Bar Controls (Clean View, Mobile Sim, Themes, Photos, Channel)
     ------------------------------------------------------------------------ */
  if (hidePreviewBarBtn && reopenPreviewBarBtn && previewBar) {
    hidePreviewBarBtn.addEventListener('click', () => {
      previewBar.hidden = true;
      reopenPreviewBarBtn.hidden = false;
      root.setAttribute('data-demo-clean', 'true');
      if (deviceStage && deviceStage.classList.contains('is-mobile-sim')) {
        deviceStage.classList.remove('is-mobile-sim');
        if (toggleMobileSimBtn) {
          toggleMobileSimBtn.setAttribute('aria-pressed', 'false');
          toggleMobileSimBtn.textContent = 'Simular celular';
        }
      }
      syncDemoBarHeight();
      reopenPreviewBarBtn.focus();
    });

    reopenPreviewBarBtn.addEventListener('click', () => {
      previewBar.hidden = false;
      reopenPreviewBarBtn.hidden = true;
      root.setAttribute('data-demo-clean', 'false');
      syncDemoBarHeight();
      hidePreviewBarBtn.focus();
    });
  }

  if (togglePreviewDrawerBtn && previewDrawer) {
    togglePreviewDrawerBtn.addEventListener('click', () => {
      const nextExpanded = togglePreviewDrawerBtn.getAttribute('aria-expanded') !== 'true';
      togglePreviewDrawerBtn.setAttribute('aria-expanded', String(nextExpanded));
      previewDrawer.hidden = !nextExpanded;
      syncDemoBarHeight();
    });
  }

  if (toggleMobileSimBtn && deviceStage) {
    toggleMobileSimBtn.addEventListener('click', () => {
      const nextActive = !deviceStage.classList.contains('is-mobile-sim');
      deviceStage.classList.toggle('is-mobile-sim', nextActive);
      toggleMobileSimBtn.setAttribute('aria-pressed', String(nextActive));
      toggleMobileSimBtn.textContent = nextActive ? 'Sair do celular' : 'Simular celular';
    });
  }

  /* Theme Switcher (3 variations aligned with branco, dourado e bege) */
  const themeButtons = Array.from(document.querySelectorAll('[data-set-theme]'));
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  const THEME_BG_MAP = {
    'marfim-dourado': '#FAF8F3',
    'champagne-quente': '#FBF6EE',
    'branco-galeria': '#FFFFFF',
  };

  themeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const theme = btn.getAttribute('data-set-theme');
      if (!theme) return;
      root.setAttribute('data-theme', theme);
      if (themeColorMeta && THEME_BG_MAP[theme]) {
        themeColorMeta.setAttribute('content', THEME_BG_MAP[theme]);
      }
      themeButtons.forEach((item) => {
        const active = item === btn;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
    });
  });

  /* Photo Mode Switcher + Local Photo Swap Tester */
  const photoModeButtons = Array.from(document.querySelectorAll('[data-set-photos]'));
  const customPhotoUrls = {};

  photoModeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-set-photos');
      if (!mode) return;
      root.setAttribute('data-photos', mode);
      photoModeButtons.forEach((item) => {
        const active = item === btn;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
    });
  });

  const photoInputs = Array.from(document.querySelectorAll('[data-photo-input]'));
  photoInputs.forEach((input) => {
    input.addEventListener('change', () => {
      const slot = input.getAttribute('data-photo-input');
      const file = input.files && input.files[0];
      if (!slot || !file) return;

      const frame = document.querySelector(`[data-photo-slot="${slot}"]`);
      const img = frame ? frame.querySelector('img') : null;
      const resetBtn = document.querySelector(`[data-photo-reset="${slot}"]`);
      const caption = document.querySelector(`[data-photo-caption="${slot}"]`);
      if (!frame || !img) return;

      if (customPhotoUrls[slot]) {
        URL.revokeObjectURL(customPhotoUrls[slot]);
      }

      const objectUrl = URL.createObjectURL(file);
      customPhotoUrls[slot] = objectUrl;
      img.src = objectUrl;
      frame.classList.add('has-custom-photo');

      if (resetBtn) resetBtn.hidden = false;
      if (caption) {
        caption.textContent = 'Prévia local com foto enviada para teste.';
      }
    });
  });

  const photoResetButtons = Array.from(document.querySelectorAll('[data-photo-reset]'));
  photoResetButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const slot = btn.getAttribute('data-photo-reset');
      if (!slot) return;

      const frame = document.querySelector(`[data-photo-slot="${slot}"]`);
      const img = frame ? frame.querySelector('img') : null;
      const input = document.querySelector(`[data-photo-input="${slot}"]`);
      const caption = document.querySelector(`[data-photo-caption="${slot}"]`);
      if (!frame || !img) return;

      if (customPhotoUrls[slot]) {
        URL.revokeObjectURL(customPhotoUrls[slot]);
        delete customPhotoUrls[slot];
      }

      img.src = img.getAttribute('data-default-src') || img.src;
      frame.classList.remove('has-custom-photo');
      btn.hidden = true;
      if (input) input.value = '';
      if (caption) {
        caption.textContent = caption.getAttribute('data-default-caption') || 'Imagem demonstrativa';
      }
    });
  });

  /* Booking Channel Preview Mode (Instagram Official vs WhatsApp Demo Simulation) */
  let activeChannel = (config.agendamento && config.agendamento.canalAtivo) || 'instagram';
  const channelButtons = Array.from(document.querySelectorAll('[data-set-channel]'));
  const bookingCtas = Array.from(document.querySelectorAll('[data-booking-cta]'));
  const heroChannelNote = document.getElementById('hero-channel-note');
  const bookingChannelNote = document.getElementById('booking-channel-note');
  const bookingModal = document.querySelector('[data-booking-modal]');
  const bookingModalCloseBtns = Array.from(document.querySelectorAll('[data-booking-modal-close]'));
  let lastFocusedBeforeBookingModal = null;

  function updateChannelUI(channel) {
    activeChannel = channel;
    const isWaDemo = channel === 'whatsapp_demo';

    channelButtons.forEach((btn) => {
      const active = btn.getAttribute('data-set-channel') === channel;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    if (heroChannelNote) {
      heroChannelNote.textContent = isWaDemo
        ? 'Modo prévia: simulação de agendamento via WhatsApp oficial (aguardando número da cliente).'
        : 'Atendimento mediante agendamento pelo Instagram oficial @layanesantosnails.';
    }

    if (bookingChannelNote) {
      bookingChannelNote.textContent = isWaDemo
        ? 'Modo prévia: botão configurado para simular integração direta com WhatsApp oficial.'
        : 'Canal de contato ativo nesta demonstração: Instagram (@layanesantosnails).';
    }

    bookingCtas.forEach((cta) => {
      const customBase = cta.getAttribute('data-booking-label');
      if (customBase) {
        cta.textContent = isWaDemo
          ? `${customBase} (simular WhatsApp)`
          : `${customBase} pelo Instagram`;
      }
    });
  }

  /* Scroll-lock helper without layout shift when scrollbar hides */
  function lockBodyScroll() {
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }
    document.body.style.overflow = 'hidden';
  }

  function unlockBodyScroll() {
    document.body.style.overflow = '';
    document.body.style.paddingRight = '';
  }

  function openBookingModal(triggerEl) {
    if (!bookingModal) return;
    lastFocusedBeforeBookingModal = triggerEl || document.activeElement;
    bookingModal.inert = false;
    bookingModal.classList.add('is-open');
    bookingModal.setAttribute('aria-hidden', 'false');
    lockBodyScroll();

    const closeBtn = bookingModal.querySelector('[data-booking-modal-close]');
    if (closeBtn) closeBtn.focus();
  }

  function closeBookingModal() {
    if (!bookingModal) return;
    bookingModal.classList.remove('is-open');
    bookingModal.setAttribute('aria-hidden', 'true');
    bookingModal.inert = true;
    unlockBodyScroll();

    if (lastFocusedBeforeBookingModal && typeof lastFocusedBeforeBookingModal.focus === 'function') {
      lastFocusedBeforeBookingModal.focus();
    }
  }

  channelButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextChannel = btn.getAttribute('data-set-channel');
      if (nextChannel) updateChannelUI(nextChannel);
    });
  });

  bookingCtas.forEach((cta) => {
    cta.addEventListener('click', (event) => {
      if (activeChannel === 'whatsapp_demo') {
        event.preventDefault();
        openBookingModal(cta);
      }
    });
  });

  if (bookingModal) {
    bookingModalCloseBtns.forEach((btn) => {
      btn.addEventListener('click', closeBookingModal);
    });

    bookingModal.addEventListener('click', (event) => {
      if (event.target === bookingModal) {
        closeBookingModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Drawer (Accessible Focus Management & Escape)
     ------------------------------------------------------------------------ */
  const menuToggle = document.querySelector('[data-menu-toggle]');
  const drawer = document.querySelector('[data-mobile-drawer]');
  const drawerCloseBtns = document.querySelectorAll('[data-drawer-close]');
  const drawerLinks = document.querySelectorAll('.mobile-drawer__link, .mobile-drawer__cta');

  let lastFocusedBeforeDrawer = null;

  function openDrawer() {
    if (!drawer || !menuToggle) return;
    lastFocusedBeforeDrawer = document.activeElement;
    drawer.inert = false;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    menuToggle.setAttribute('aria-expanded', 'true');
    lockBodyScroll();

    const closeBtn = drawer.querySelector('.mobile-drawer__close');
    if (closeBtn) closeBtn.focus();
  }

  function closeDrawer(restoreFocus) {
    if (!drawer || !menuToggle) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    drawer.inert = true;
    menuToggle.setAttribute('aria-expanded', 'false');
    unlockBodyScroll();

    if (restoreFocus && lastFocusedBeforeDrawer && typeof lastFocusedBeforeDrawer.focus === 'function') {
      lastFocusedBeforeDrawer.focus();
    }
  }

  if (menuToggle && drawer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = drawer.classList.contains('is-open');
      if (isOpen) {
        closeDrawer(true);
      } else {
        openDrawer();
      }
    });

    drawerCloseBtns.forEach((btn) => {
      btn.addEventListener('click', () => closeDrawer(true));
    });

    drawerLinks.forEach((link) => {
      link.addEventListener('click', () => closeDrawer(false));
    });
  }

  /* ------------------------------------------------------------------------
     3. Editorial Portfolio Lightbox (Keyboard & Focus Return)
     ------------------------------------------------------------------------ */
  const lightbox = document.querySelector('[data-lightbox]');
  const portfolioTriggers = Array.from(document.querySelectorAll('[data-lightbox-trigger]'));

  let currentIndex = 0;
  let lastFocusedBeforeLightbox = null;

  const lbImage = lightbox ? lightbox.querySelector('[data-lightbox-image]') : null;
  const lbTitle = lightbox ? lightbox.querySelector('[data-lightbox-title]') : null;
  const lbDesc = lightbox ? lightbox.querySelector('[data-lightbox-desc]') : null;
  const lbCounter = lightbox ? lightbox.querySelector('[data-lightbox-counter]') : null;
  const lbCloseBtn = lightbox ? lightbox.querySelector('[data-lightbox-close]') : null;
  const lbPrevBtn = lightbox ? lightbox.querySelector('[data-lightbox-prev]') : null;
  const lbNextBtn = lightbox ? lightbox.querySelector('[data-lightbox-next]') : null;

  function renderLightboxItem(index) {
    if (!portfolioTriggers.length || !lbImage || !lbTitle || !lbDesc || !lbCounter) return;
    currentIndex = (index + portfolioTriggers.length) % portfolioTriggers.length;
    const trigger = portfolioTriggers[currentIndex];
    const img = trigger.querySelector('img');
    const photoRef = trigger.getAttribute('data-photo-ref');
    const customUrl = photoRef ? customPhotoUrls[photoRef] : null;

    lbImage.src = customUrl || trigger.dataset.fullSrc || (img ? img.src : '');
    lbImage.alt = img ? img.alt : '';
    lbTitle.textContent = trigger.dataset.title || '';
    lbDesc.textContent = customUrl
      ? 'Prévia local com fotografia enviada para teste.'
      : trigger.dataset.desc || '';
    lbCounter.textContent = `${currentIndex + 1} / ${portfolioTriggers.length}`;
  }

  function openLightbox(index) {
    if (!lightbox) return;
    lastFocusedBeforeLightbox = document.activeElement;
    renderLightboxItem(index);
    lightbox.inert = false;
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    lockBodyScroll();
    if (lbCloseBtn) lbCloseBtn.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    lightbox.inert = true;
    unlockBodyScroll();
    if (lastFocusedBeforeLightbox && typeof lastFocusedBeforeLightbox.focus === 'function') {
      lastFocusedBeforeLightbox.focus();
    }
  }

  if (lightbox && portfolioTriggers.length) {
    portfolioTriggers.forEach((trigger, idx) => {
      trigger.addEventListener('click', () => openLightbox(idx));
    });

    if (lbCloseBtn) lbCloseBtn.addEventListener('click', closeLightbox);
    if (lbPrevBtn) lbPrevBtn.addEventListener('click', () => renderLightboxItem(currentIndex - 1));
    if (lbNextBtn) lbNextBtn.addEventListener('click', () => renderLightboxItem(currentIndex + 1));

    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });
  }

  /* Global Keyboard Handling */
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (bookingModal && bookingModal.classList.contains('is-open')) {
        closeBookingModal();
      } else if (lightbox && lightbox.classList.contains('is-open')) {
        closeLightbox();
      } else if (drawer && drawer.classList.contains('is-open')) {
        closeDrawer(true);
      }
    }

    if (lightbox && lightbox.classList.contains('is-open')) {
      if (event.key === 'ArrowRight') {
        renderLightboxItem(currentIndex + 1);
      } else if (event.key === 'ArrowLeft') {
        renderLightboxItem(currentIndex - 1);
      }
    }
  });

  /* ------------------------------------------------------------------------
     4. Active Section Navigation State
     ------------------------------------------------------------------------ */
  const navLinks = Array.from(document.querySelectorAll('.site-nav__link'));
  const observedSections = navLinks
    .map((link) => {
      const id = link.getAttribute('href');
      return id && id.startsWith('#') ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  if ('IntersectionObserver' in window && observedSections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              if (link.getAttribute('href') === id) {
                link.setAttribute('aria-current', 'true');
              } else {
                link.removeAttribute('aria-current');
              }
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    observedSections.forEach((section) => navObserver.observe(section));
  }

  /* ------------------------------------------------------------------------
     5. Subtle Scroll Reveal (Respects prefers-reduced-motion)
     ------------------------------------------------------------------------ */
  const revealElements = Array.from(document.querySelectorAll('.reveal'));
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -60px 0px', threshold: 0.08 }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  }
})();
