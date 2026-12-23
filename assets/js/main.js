/* ==========================================================================
   Cardia Heart & Vascular Clinic — Core JavaScript (Vanilla ES6)
   ========================================================================== */
(function () {
  'use strict';

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!prefersReducedMotion) {
    document.documentElement.classList.add('js-anim');
  }

  /* ---------------- Icon sprite ---------------- */
  const ICONS = {
    'phone': '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2z"/>',
    'mail': '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
    'clock': '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    'pin': '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
    'arrow': '<path d="M5 12h14M13 6l6 6-6 6"/>',
    'arrow-up': '<path d="M12 19V5M6 11l6-6 6 6"/>',
    'chevron': '<path d="m6 9 6 6 6-6"/>',
    'calendar': '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
    'steth': '<path d="M6 3v6a5 5 0 0 0 10 0V3M4 3h4M16 3h4M11 14v2a5 5 0 0 0 10 0v-2"/><circle cx="21" cy="12" r="2"/>',
    'shield': '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    'check': '<path d="m20 6-11 11-5-5"/>',
    'menu': '<path d="M3 6h18M3 12h18M3 18h18"/>',
    'close': '<path d="M18 6 6 18M6 6l12 12"/>',
    'bell': '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9zM10 21h4"/>',
    'search': '<circle cx="11" cy="11" r="7"/><path d="m21 21-4-4"/>',
    'download': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
    'eye': '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z"/><circle cx="12" cy="12" r="3"/>',
    'file': '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h6"/>',
    'pill': '<path d="m10.5 20.5-7-7a5 5 0 0 1 7-7l7 7a5 5 0 0 1-7 7zM8.5 8.5l7 7"/>',
    'video': '<rect x="2" y="6" width="14" height="12" rx="2"/><path d="m22 8-6 4 6 4V8z"/>',
    'heart': '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8z"/>',
    'pulse': '<path d="M2 12h4l3-8 5 16 3-8h5"/>',
    'star': '<path d="m12 2 3 6.3 7 .9-5 4.9 1.2 7L12 18l-6.2 3.1L7 14l-5-4.9 7-.9z"/>',
    'quote': '<path d="M7 17H4a2 2 0 0 1-2-2v-3a7 7 0 0 1 7-7v3a4 4 0 0 0-4 4h2zM19 17h-3a2 2 0 0 1-2-2v-3a7 7 0 0 1 7-7v3a4 4 0 0 0-4 4h2z"/>',
    'user': '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    'users': '<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0M17 5a3 3 0 0 1 0 6M17 14a6 6 0 0 1 4 6"/>',
    'building': '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h2M14 6h2M8 10h2M14 10h2"/>',
    'gear': '<circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 0 0-.1-1l2-1.6-2-3.4-2.4 1a7 7 0 0 0-1.7-1L14.5 3h-4l-.4 2.6a7 7 0 0 0-1.7 1l-2.4-1-2 3.4 2 1.6a7 7 0 0 0 0 2l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 1.7 1l.4 2.4h4l.3-2.4a7 7 0 0 0 1.7-1l2.4 1 2-3.4-2-1.6a7 7 0 0 0 .1-1z"/>',
    'logout': '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    'plus': '<path d="M12 5v14M5 12h14"/>',
    'video-cam': '<rect x="2" y="6" width="14" height="12" rx="2"/><path d="m22 8-6 4 6 4V8z"/>',
    'activity': '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
    'brain': '<path d="M12 5a3 3 0 0 0-6 0 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 0zM12 5a3 3 0 0 1 6 0 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 0zM12 5v16"/>',
    'coffee': '<path d="M4 8h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8zM17 9h2a2 2 0 0 1 0 4h-2M6 3v2M10 3v2M14 3v2"/>',
    'sun': '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    'moon': '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    'copy': '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>'
  };
  const sprite = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  sprite.setAttribute('style', 'position:absolute;width:0;height:0;overflow:hidden');
  sprite.setAttribute('aria-hidden', 'true');
  sprite.innerHTML = '<defs>' + Object.keys(ICONS).map(k => '<symbol id="i-' + k + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + ICONS[k] + '</symbol>').join('') + '</defs>';
  document.body.insertBefore(sprite, document.body.firstChild);

  /* ---------------- Theme & Direction ---------------- */
  const root = document.documentElement;
  const storedTheme = localStorage.getItem('chc-theme') || 'light';
  const storedDir = localStorage.getItem('chc-dir') || 'ltr';

  function applyTheme(t) {
    root.setAttribute('data-theme', t);
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', t === 'dark' ? '#0F0B0D' : '#FAF7F3');
    $$('[data-theme-icon]').forEach(el => {
      el.innerHTML = '<svg class="ico"><use href="#i-' + (t === 'dark' ? 'sun' : 'moon') + '"/></svg>';
    });
    const tBtn = $('#themeToggle');
    if (tBtn) tBtn.setAttribute('aria-label', t === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  }

  function applyDir(d) {
    root.setAttribute('dir', d);
    root.lang = d === 'rtl' ? 'ar' : 'en';
    $$('[data-dir-label]').forEach(el => { el.textContent = d === 'rtl' ? 'LTR' : 'RTL'; });
    const dBtn = $('#dirToggle');
    if (dBtn) dBtn.setAttribute('aria-label', d === 'rtl' ? 'Switch to LTR' : 'Switch to RTL');
  }

  applyTheme(storedTheme);
  applyDir(storedDir);

  $$('[data-theme-toggle]').forEach(btn => btn.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    localStorage.setItem('chc-theme', next);
    applyTheme(next);
  }));

  $$('[data-dir-toggle]').forEach(btn => btn.addEventListener('click', () => {
    const next = root.getAttribute('dir') === 'rtl' ? 'ltr' : 'rtl';
    localStorage.setItem('chc-dir', next);
    applyDir(next);
  }));

  /* ---------------- Header scroll ---------------- */
  const header = $('.header');
  const topbar = $('.topbar');
  const onScrollHeader = () => {
    if (!header) return;
    const threshold = topbar ? Math.max(8, topbar.offsetHeight - 2) : 12;
    header.classList.toggle('is-scrolled', window.scrollY >= threshold);
  };
  window.addEventListener('scroll', onScrollHeader, { passive: true });
  window.addEventListener('resize', onScrollHeader, { passive: true });
  onScrollHeader();

  /* ---------------- Profile dropdown ---------------- */
  const profileMenus = $$('[data-profile-menu]');
  const closeAllProfileMenus = (returnFocusTo) => {
    profileMenus.forEach(menu => {
      if (!menu.classList.contains('is-open')) return;
      menu.classList.remove('is-open');
      const trigger = $('.profile-menu__trigger', menu);
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
    });
    if (returnFocusTo) returnFocusTo.focus();
  };

  profileMenus.forEach(menu => {
    const trigger = $('.profile-menu__trigger', menu);
    const items = $$('.profile-menu__item', menu);
    if (!trigger) return;

    const setOpen = (open, focusIndex = null) => {
      if (open) closeAllProfileMenus();
      menu.classList.toggle('is-open', open);
      trigger.setAttribute('aria-expanded', String(open));
      if (open && focusIndex !== null && items[focusIndex]) items[focusIndex].focus();
    };

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      setOpen(!menu.classList.contains('is-open'));
    });

    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); setOpen(true, 0); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); setOpen(true, items.length - 1); }
    });

    items.forEach((item, idx) => {
      item.addEventListener('click', () => closeAllProfileMenus());
      item.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown') { e.preventDefault(); items[(idx + 1) % items.length]?.focus(); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); items[(idx - 1 + items.length) % items.length]?.focus(); }
        else if (e.key === 'Home') { e.preventDefault(); items[0]?.focus(); }
        else if (e.key === 'End') { e.preventDefault(); items[items.length - 1]?.focus(); }
        else if (e.key === 'Escape') { e.preventDefault(); closeAllProfileMenus(trigger); }
        else if (e.key === ' ') { e.preventDefault(); item.click(); }
      });
    });

    menu.addEventListener('focusout', (e) => {
      if (menu.classList.contains('is-open') && !menu.contains(e.relatedTarget)) closeAllProfileMenus();
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('[data-profile-menu]')) closeAllProfileMenus();
  });

  /* ---------------- Mobile menu / Sidebar ---------------- */
  const mobileMenu = $('#mobileMenu');
  const openMenu = () => {
    if (!mobileMenu) return;
    closeAllProfileMenus();
    mobileMenu.classList.add('is-open');
    document.body.classList.add('no-scroll');
  };
  const closeMenu = () => {
    if (!mobileMenu) return;
    mobileMenu.classList.remove('is-open');
    document.body.classList.remove('no-scroll');
  };
  $$('[data-menu-open]').forEach(b => b.addEventListener('click', openMenu));
  $$('[data-menu-close]').forEach(b => b.addEventListener('click', closeMenu));

  const sidebar = $('#sidebar');
  const dashBackdrop = $('#dashBackdrop');
  const openSidebar = () => { sidebar?.classList.add('is-open'); dashBackdrop?.classList.add('is-show'); };
  const closeSidebar = () => { sidebar?.classList.remove('is-open'); dashBackdrop?.classList.remove('is-show'); };
  $$('[data-sidebar-open]').forEach(b => b.addEventListener('click', openSidebar));
  $$('[data-sidebar-close]').forEach(b => b.addEventListener('click', closeSidebar));
  dashBackdrop?.addEventListener('click', closeSidebar);

  /* ---------------- Interactive Hero Stage (index.html) ---------------- */
  const heroStage = $('[data-hero-stage]');
  if (heroStage) {
    const tabs = $$('.hero-stage__tab', heroStage);
    const imgs = $$('.hero-stage__img', heroStage);
    const capTitle = $('[data-stage-title]', heroStage);
    const capSub = $('[data-stage-sub]', heroStage);

    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => {
        tabs.forEach((t, i) => {
          const active = i === idx;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });
        imgs.forEach((img, i) => img.classList.toggle('is-active', i === idx));
        if (capTitle && tab.dataset.title) capTitle.textContent = tab.dataset.title;
        if (capSub && tab.dataset.sub) capSub.textContent = tab.dataset.sub;
      });
    });
  }

  /* ---------------- Interactive Diagnostics Explorer (index.html) ---------------- */
  const diagSuite = $('[data-diag-suite]');
  if (diagSuite) {
    const DIAG_DATA = {
      ecg: {
        title: '12-Lead ECG & Heart Rhythm Testing',
        desc: 'Fast, non-invasive electrical rhythm recording with same-day cardiologist interpretation, plus 24–48 hour Holter monitoring when intermittent symptoms occur.',
        img: 'assets/img/service-ecg.jpg',
        alt: 'Cardiac technician preparing 12-lead ECG monitoring equipment',
        duration: '10 minutes',
        turnaround: 'Same-day report',
        prep: 'None required',
        location: 'Diagnostics Lab',
        href: 'service-details.html?service=diagnostic-testing',
        booking: 'ECG & Heart Rhythm Test'
      },
      echo: {
        title: '3D Echocardiogram & Valve Imaging',
        desc: 'High-resolution ultrasound imaging of your heart chambers, valve motion, and blood flow in a calm private suite with zero radiation or discomfort.',
        img: 'assets/img/service-echo.jpg',
        alt: 'Cardiac sonographer performing an echocardiogram ultrasound',
        duration: '45 minutes',
        turnaround: 'Within 24 hours',
        prep: 'Avoid caffeine 2h prior',
        location: 'Imaging Suite',
        href: 'service-details.html?service=echocardiogram',
        booking: 'Echocardiogram'
      },
      stress: {
        title: 'Supervised Cardiac Stress Testing',
        desc: 'Monitored exercise and pharmacological stress evaluation measuring how your heart rate, rhythm, and blood pressure respond under controlled exertion.',
        img: 'assets/img/service-stress.jpg',
        alt: 'Patient performing a supervised cardiac treadmill stress test',
        duration: '60 minutes',
        turnaround: '1–2 working days',
        prep: 'Light meal beforehand',
        location: 'Stress Lab',
        href: 'service-details.html?service=stress-testing',
        booking: 'Stress Test'
      },
      screening: {
        title: 'Preventive Heart Screening',
        desc: 'Comprehensive cardiovascular risk profiling combining lipid panels, blood pressure tracking, ECG baseline, and a tailored prevention roadmap.',
        img: 'assets/img/service-screening.jpg',
        alt: 'Doctor checking blood pressure during preventive heart screening',
        duration: '60 minutes',
        turnaround: '3–5 working days',
        prep: 'Fasting if lipids included',
        location: 'Park Ave & Brooklyn',
        href: 'service-details.html?service=preventive-cardiology',
        booking: 'Preventive Heart Screening'
      }
    };

    const navBtns = $$('.diag-nav__btn', diagSuite);
    const stageImg = $('[data-diag-img]', diagSuite);
    const stageTitle = $('[data-diag-title]', diagSuite);
    const stageDesc = $('[data-diag-desc]', diagSuite);
    const stageDuration = $('[data-diag-duration]', diagSuite);
    const stageTurnaround = $('[data-diag-turnaround]', diagSuite);
    const stagePrep = $('[data-diag-prep]', diagSuite);
    const stageLocation = $('[data-diag-location]', diagSuite);
    const stageLink = $('[data-diag-link]', diagSuite);
    const stageBook = $('[data-diag-book]', diagSuite);

    navBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.diagKey;
        const item = DIAG_DATA[key];
        if (!item) return;

        navBtns.forEach(b => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });

        if (stageImg) { stageImg.src = item.img; stageImg.alt = item.alt; }
        if (stageTitle) stageTitle.textContent = item.title;
        if (stageDesc) stageDesc.textContent = item.desc;
        if (stageDuration) stageDuration.textContent = item.duration;
        if (stageTurnaround) stageTurnaround.textContent = item.turnaround;
        if (stagePrep) stagePrep.textContent = item.prep;
        if (stageLocation) stageLocation.textContent = item.location;
        if (stageLink) stageLink.href = item.href;
        if (stageBook) stageBook.dataset.book = item.booking;
      });
    });
  }

  /* ---------------- Hero slider (legacy support) ---------------- */
  const slides = $$('.hero-slide');
  if (slides.length > 1) {
    let current = 0;
    let timer;
    const dots = $$('.slider-dot');
    const go = (i) => {
      current = (i + slides.length) % slides.length;
      slides.forEach((s, n) => s.classList.toggle('is-active', n === current));
      dots.forEach((d, n) => d.classList.toggle('is-active', n === current));
    };
    const start = () => {
      if (prefersReducedMotion) return;
      clearInterval(timer);
      timer = setInterval(() => go(current + 1), 8000);
    };
    const stop = () => clearInterval(timer);
    dots.forEach((d, i) => d.addEventListener('click', () => { go(i); stop(); start(); }));
    $('.slider-arrow--prev')?.addEventListener('click', () => { go(current - 1); stop(); start(); });
    $('.slider-arrow--next')?.addEventListener('click', () => { go(current + 1); stop(); start(); });
    const hero = $('.hero-slider');
    hero?.addEventListener('mouseenter', stop);
    hero?.addEventListener('mouseleave', start);
    start();
  }

  /* ---------------- Facility slider ---------------- */
  $$('[data-slider]').forEach(slider => {
    const fSlides = $$('.facility-slide', slider);
    if (fSlides.length < 2) return;
    const dotsWrap = $('[data-slider-dots]', slider);
    const currentEl = $('[data-slider-current]', slider);
    const prevBtn = $('[data-slider-prev]', slider);
    const nextBtn = $('[data-slider-next]', slider);
    let current = 0;
    let timer;
    const dots = fSlides.map((_, i) => {
      if (!dotsWrap) return null;
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'facility-slider__dot';
      dot.setAttribute('aria-label', `Go to facility image ${i + 1}`);
      dot.addEventListener('click', () => { go(i); stop(); start(); });
      dotsWrap.appendChild(dot);
      return dot;
    });
    const go = (i) => {
      current = (i + fSlides.length) % fSlides.length;
      fSlides.forEach((slide, n) => {
        const active = n === current;
        slide.classList.toggle('is-active', active);
        slide.setAttribute('aria-hidden', String(!active));
      });
      dots.forEach((dot, n) => {
        if (!dot) return;
        dot.classList.toggle('is-active', n === current);
        if (n === current) dot.setAttribute('aria-current', 'true');
        else dot.removeAttribute('aria-current');
      });
      if (currentEl) currentEl.textContent = current + 1;
    };
    const stop = () => clearInterval(timer);
    const start = () => {
      if (prefersReducedMotion) return;
      stop();
      timer = setInterval(() => go(current + 1), 6500);
    };
    prevBtn?.addEventListener('click', () => { go(current - 1); stop(); start(); });
    nextBtn?.addEventListener('click', () => { go(current + 1); stop(); start(); });
    slider.addEventListener('mouseenter', stop);
    slider.addEventListener('mouseleave', start);
    slider.addEventListener('focusin', stop);
    slider.addEventListener('focusout', (e) => { if (!slider.contains(e.relatedTarget)) start(); });
    slider.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault();
      go(current + (e.key === 'ArrowRight' ? 1 : -1));
      stop();
      start();
    });
    go(0);
    start();
  });

  /* ---------------- Scroll reveal (with immediate viewport & scroll fallback) ---------------- */
  const revealEls = $$('[data-reveal]');
  function revealVisibleElements() {
    const triggerY = window.innerHeight * 0.97;
    revealEls.forEach(el => {
      if (el.classList.contains('is-visible')) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= triggerY && rect.bottom >= -40) {
        el.classList.add('is-visible');
      } else if (rect.top < 0) {
        el.classList.add('is-visible');
      }
    });
  }

  if (prefersReducedMotion) {
    revealEls.forEach(el => el.classList.add('is-visible'));
  } else if ('IntersectionObserver' in window && revealEls.length) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.04, rootMargin: '0px 0px -10px 0px' });
    revealEls.forEach(el => obs.observe(el));
    revealVisibleElements();
    window.addEventListener('scroll', revealVisibleElements, { passive: true });
    window.addEventListener('resize', revealVisibleElements, { passive: true });
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  /* ---------------- Animated counters (never start/stick at 0) ---------------- */
  const counters = $$('[data-count]');
  if (counters.length) {
    const runCounter = (el) => {
      if (el.dataset.counted) return;
      el.dataset.counted = '1';
      const raw = el.dataset.count;
      const target = parseFloat(raw);
      if (Number.isNaN(target)) return;
      const hasDecimal = raw.includes('.');
      const decimals = hasDecimal ? raw.split('.')[1].length : 0;

      if (prefersReducedMotion) {
        el.textContent = hasDecimal ? target.toFixed(decimals) : target.toLocaleString();
        return;
      }

      const startVal = target * 0.6;
      const dur = 850;
      const startTime = performance.now();
      const step = (now) => {
        const p = Math.min((now - startTime) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        const currentVal = startVal + (target - startVal) * eased;
        el.textContent = hasDecimal
          ? currentVal.toFixed(decimals)
          : Math.round(currentVal).toLocaleString();
        if (p < 1) requestAnimationFrame(step);
        else el.textContent = hasDecimal ? target.toFixed(decimals) : target.toLocaleString();
      };
      requestAnimationFrame(step);
    };

    if ('IntersectionObserver' in window && !prefersReducedMotion) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            runCounter(e.target);
            obs.unobserve(e.target);
          }
        });
      }, { threshold: 0.15 });
      counters.forEach(el => obs.observe(el));
    } else {
      counters.forEach(runCounter);
    }
  }

  /* ---------------- Accordion / FAQ ---------------- */
  $$('.accordion-head').forEach(head => {
    head.setAttribute('aria-expanded', String(head.closest('.accordion-item')?.classList.contains('is-open') || false));
    head.addEventListener('click', () => {
      const item = head.closest('.accordion-item');
      const body = $('.accordion-body', item);
      const open = item.classList.contains('is-open');
      $$('.accordion-item.is-open').forEach(other => {
        other.classList.remove('is-open');
        $('.accordion-head', other)?.setAttribute('aria-expanded', 'false');
        const b = $('.accordion-body', other);
        if (b) b.style.maxHeight = null;
      });
      if (!open) {
        item.classList.add('is-open');
        head.setAttribute('aria-expanded', 'true');
        if (body) body.style.maxHeight = body.scrollHeight + 'px';
      }
    });
  });
  const firstAcc = $('.accordion-item.is-open .accordion-body');
  if (firstAcc) firstAcc.style.maxHeight = firstAcc.scrollHeight + 'px';

  /* ---------------- Tabs ---------------- */
  $$('.tabs').forEach(group => {
    const tabs = $$('.tab', group);
    tabs.forEach(tab => tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      tabs.forEach(t => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      const wrapper = group.closest('.tabs-wrap') || document;
      $$('.tab-panel', wrapper).forEach(panel => panel.classList.toggle('is-active', panel.id === target));
    }));
  });

  /* ---------------- Doctor / content filters ---------------- */
  $$('[data-filter-group]').forEach(group => {
    const btns = $$('.filter-btn', group);
    const items = $$('[data-filter-item]');
    btns.forEach(btn => btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.toggle('is-active', b === btn));
      const val = btn.dataset.filter;
      items.forEach(item => {
        const show = val === 'all' || (item.dataset.filterItem || '').split(' ').includes(val);
        item.style.display = show ? '' : 'none';
        if (show && !prefersReducedMotion) {
          item.animate?.([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 360, easing: 'ease-out' });
        }
      });
      const noRes = $('[data-no-results]');
      if (noRes) noRes.hidden = items.some(i => i.style.display !== 'none');
    }));
  });

  /* ---------------- Toast (XSS-safe) ---------------- */
  function showToast(title, msg, type = 'success') {
    let wrap = $('.toast-wrap');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.className = 'toast-wrap';
      wrap.setAttribute('aria-live', 'polite');
      document.body.appendChild(wrap);
    }
    const t = document.createElement('div');
    t.className = 'toast toast--' + type;

    const iconEl = document.createElement('span');
    iconEl.className = 'toast__icon';
    iconEl.setAttribute('aria-hidden', 'true');
    iconEl.textContent = type === 'error' ? '!' : (type === 'info' ? 'i' : '✓');

    const bodyEl = document.createElement('div');
    const titleEl = document.createElement('div');
    titleEl.className = 'toast__title';
    titleEl.textContent = title;
    const msgEl = document.createElement('div');
    msgEl.className = 'toast__msg';
    msgEl.textContent = msg;

    bodyEl.appendChild(titleEl);
    bodyEl.appendChild(msgEl);
    t.appendChild(iconEl);
    t.appendChild(bodyEl);
    wrap.appendChild(t);

    requestAnimationFrame(() => t.classList.add('is-show'));
    setTimeout(() => {
      t.classList.remove('is-show');
      setTimeout(() => t.remove(), 450);
    }, 4800);
  }
  window.showToast = showToast;

  /* ---------------- Copy utility ---------------- */
  function copyText(text, onDone) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(() => {
        showToast('Copied to clipboard', 'Your formatted summary is ready to paste.', 'success');
        onDone?.();
      }).catch(() => fallbackCopy(text, onDone));
    } else {
      fallbackCopy(text, onDone);
    }
  }
  function fallbackCopy(text, onDone) {
    const area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand('copy');
      showToast('Copied to clipboard', 'Your formatted summary is ready to paste.', 'success');
      onDone?.();
    } catch {
      showToast('Copy unavailable', 'Please copy the summary text manually.', 'error');
    }
    document.body.removeChild(area);
  }
  window.cardiaCopyText = copyText;

  /* ---------------- Form Validation ---------------- */
  const DEFAULT_ERRORS = {
    text: 'Please complete this required field.',
    email: 'Please enter a valid email address (e.g., name@example.com).',
    phone: 'Please enter a valid phone number (at least 7 digits).',
    date: 'Please choose today or a future date.',
    password: 'Password must be at least 8 characters long.',
    match: 'Entries do not match.',
    checkbox: 'Please check this box to continue.'
  };

  function ensureErrorEl(field) {
    const group = field.closest('.form-group');
    if (!group) return null;
    let err = $('.form-error', group);
    if (!err) {
      err = document.createElement('span');
      err.className = 'form-error';
      err.setAttribute('role', 'alert');
      if (field.id) {
        err.id = field.id + 'Error';
        const existingDesc = field.getAttribute('aria-describedby') || '';
        if (!existingDesc.includes(err.id)) {
          field.setAttribute('aria-describedby', (existingDesc + ' ' + err.id).trim());
        }
      }
      group.appendChild(err);
    }
    return err;
  }

  function validateField(field) {
    const val = (field.value || '').trim();
    const type = field.dataset.validate;
    let valid = true;
    let errMsg = '';

    if (field.type === 'checkbox') {
      valid = field.checked;
      if (!valid) errMsg = DEFAULT_ERRORS.checkbox;
    } else if (type === 'email') {
      valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val);
      if (!valid) errMsg = DEFAULT_ERRORS.email;
    } else if (type === 'phone') {
      const digits = val.replace(/\D/g, '');
      valid = /^[0-9+\-\s().]{7,24}$/.test(val) && digits.length >= 7 && digits.length <= 15;
      if (!valid) errMsg = DEFAULT_ERRORS.phone;
    } else if (type === 'date' || field.type === 'date') {
      const todayStr = new Date().toISOString().split('T')[0];
      valid = val.length > 0 && val >= todayStr;
      if (!valid) errMsg = val.length === 0 ? 'Please choose a preferred date.' : DEFAULT_ERRORS.date;
    } else if (type === 'password') {
      valid = val.length >= 8;
      if (!valid) errMsg = DEFAULT_ERRORS.password;
    } else if (type === 'match') {
      const other = document.getElementById(field.dataset.match);
      valid = Boolean(other && val.length > 0 && other.value === val);
      if (!valid) errMsg = DEFAULT_ERRORS.match;
    } else {
      valid = val.length >= 2;
      if (!valid) errMsg = DEFAULT_ERRORS.text;
    }

    const group = field.closest('.form-group');
    const errEl = ensureErrorEl(field);
    if (errEl && !errEl.textContent.trim()) {
      errEl.textContent = errMsg;
    } else if (errEl && !valid && !errEl.dataset.customMsg) {
      errEl.textContent = errMsg;
    }
    if (group) group.classList.toggle('has-error', !valid);
    field.classList.toggle('is-invalid', !valid);
    field.classList.toggle('is-valid', valid && (field.type === 'checkbox' ? field.checked : val.length > 0));
    field.setAttribute('aria-invalid', String(!valid));
    return valid;
  }

  function validateForm(form) {
    let ok = true;
    let firstInvalid = null;
    const fields = $$('[data-validate]', form);
    fields.forEach(field => {
      const valid = validateField(field);
      if (!valid) {
        ok = false;
        if (!firstInvalid) firstInvalid = field;
      }
    });
    if (!ok) {
      showToast('Please check required fields', 'Review the highlighted fields before continuing.', 'error');
      firstInvalid?.focus();
    }
    return ok;
  }
  window.validateForm = validateForm;

  // Real-time error clearing & validation feedback on validated forms
  $$('form').forEach(form => {
    $$('[data-validate]', form).forEach(field => {
      const evt = (field.type === 'checkbox' || field.type === 'date' || field.tagName === 'SELECT') ? 'change' : 'input';
      field.addEventListener(evt, () => {
        if (field.classList.contains('is-invalid') || field.closest('.form-group')?.classList.contains('has-error')) {
          validateField(field);
        }
      });
    });
  });

  /* ---------------- Helper: Create honest Request Summary Panel ---------------- */
  function buildSummaryPanel({ badge, title, desc, rows, mailSubject, mailBody, copyTextValue, editLabel, onEdit }) {
    const panel = document.createElement('div');
    panel.className = 'form-status-panel';
    panel.setAttribute('role', 'status');
    panel.setAttribute('aria-live', 'polite');

    const head = document.createElement('div');
    head.className = 'form-status-panel__head';
    const badgeEl = document.createElement('span');
    badgeEl.className = 'badge badge--teal';
    badgeEl.textContent = badge;
    head.appendChild(badgeEl);

    const h4 = document.createElement('h4');
    h4.className = 'form-status-panel__title';
    h4.textContent = title;

    const p = document.createElement('p');
    p.className = 'form-status-panel__desc';
    p.textContent = desc;

    const dl = document.createElement('dl');
    dl.className = 'form-summary-list';
    rows.forEach(([label, value]) => {
      if (!value) return;
      const item = document.createElement('div');
      const dt = document.createElement('dt');
      dt.textContent = label;
      const dd = document.createElement('dd');
      dd.textContent = value;
      item.appendChild(dt);
      item.appendChild(dd);
      dl.appendChild(item);
    });

    const actions = document.createElement('div');
    actions.className = 'form-status-panel__actions';

    const mailBtn = document.createElement('a');
    mailBtn.className = 'btn btn--primary btn--sm';
    mailBtn.href = 'mailto:care@cardiaclinic.com?subject=' + encodeURIComponent(mailSubject) + '&body=' + encodeURIComponent(mailBody);
    mailBtn.innerHTML = 'Send via Email App <svg class="ico ico--sm" aria-hidden="true"><use href="#i-mail"/></svg>';

    const copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'btn btn--outline btn--sm';
    copyBtn.innerHTML = 'Copy Summary <svg class="ico ico--sm" aria-hidden="true"><use href="#i-copy"/></svg>';
    copyBtn.addEventListener('click', () => copyText(copyTextValue));

    const callBtn = document.createElement('a');
    callBtn.className = 'btn btn--outline btn--sm';
    callBtn.href = 'tel:+18005550192';
    callBtn.innerHTML = 'Call Clinic <svg class="ico ico--sm" aria-hidden="true"><use href="#i-phone"/></svg>';

    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.className = 'btn btn--outline btn--sm';
    editBtn.textContent = editLabel || 'Edit Details';
    editBtn.addEventListener('click', onEdit);

    actions.appendChild(mailBtn);
    actions.appendChild(copyBtn);
    actions.appendChild(callBtn);
    actions.appendChild(editBtn);

    panel.appendChild(head);
    panel.appendChild(h4);
    panel.appendChild(p);
    panel.appendChild(dl);
    panel.appendChild(actions);
    return panel;
  }

  /* ---------------- Booking modal ---------------- */
  const bookingModal = $('#bookingModal');
  const dateInput = $('#bookDate');
  const ALL_DOCTORS = [
    'No preference',
    'Dr. Amelia Hart',
    'Dr. Marcus Chen',
    'Dr. Priya Raman',
    'Dr. Daniel Ortiz',
    'Dr. Jonathan Reyes',
    'Dr. Sofia Bennett',
    'Dr. Nathan Cole',
    'Dr. Olivia Grant'
  ];

  // Ensure all 8 cardiologists exist in #bookDoctor across every page
  const doctorSelect = $('#bookDoctor');
  if (doctorSelect && doctorSelect.options.length < ALL_DOCTORS.length) {
    const currentVal = doctorSelect.value;
    doctorSelect.innerHTML = ALL_DOCTORS.map(doc => `<option value="${doc}">${doc}</option>`).join('');
    if (ALL_DOCTORS.includes(currentVal)) doctorSelect.value = currentVal;
  }

  // Ensure comprehensive services exist in #bookService
  const serviceSelect = $('#bookService');
  const STANDARD_SERVICES = [
    'General Cardiology Consultation',
    'ECG & Heart Rhythm Test',
    'Echocardiogram',
    'Stress Test',
    'Preventive Heart Screening',
    'Holter Monitoring',
    'Heart Failure Clinic',
    'Interventional Care',
    'Virtual & Follow-up Care',
    'Essential Consultation ($180)',
    'Comprehensive Care ($420)',
    'Preventive Plus ($690/yr)'
  ];
  if (serviceSelect) {
    const existingOpts = Array.from(serviceSelect.options).map(o => o.value || o.textContent);
    STANDARD_SERVICES.forEach(svc => {
      if (!existingOpts.includes(svc)) {
        const opt = document.createElement('option');
        opt.value = svc;
        opt.textContent = svc;
        serviceSelect.appendChild(opt);
      }
    });
  }

  function resetBookingDateDefault() {
    if (!dateInput) return;
    const today = new Date();
    const tomorrow = new Date(today.getTime() + 86400000);
    dateInput.min = today.toISOString().split('T')[0];
    if (!dateInput.value || dateInput.value < dateInput.min) {
      dateInput.value = tomorrow.toISOString().split('T')[0];
    }
  }
  resetBookingDateDefault();

  function selectMatchingOption(select, value) {
    if (!select || !value) return;
    const match = Array.from(select.options).find(o =>
      o.value.toLowerCase() === value.toLowerCase() || o.textContent.toLowerCase() === value.toLowerCase()
    );
    if (match) {
      select.value = match.value;
    } else {
      const opt = document.createElement('option');
      opt.value = value;
      opt.textContent = value;
      select.appendChild(opt);
      select.value = value;
    }
  }

  // Restore booking form view if previously showing status panel
  function showBookingFormInputs() {
    const form = $('#bookingForm');
    if (!form) return;
    const existingStatus = $('#bookingStatusPanel', form.parentElement);
    existingStatus?.remove();
    form.hidden = false;
  }

  $$('[data-book]').forEach(btn => btn.addEventListener('click', (e) => {
    e.preventDefault();
    if (!bookingModal) return;
    closeMenu();
    closeAllProfileMenus();
    showBookingFormInputs();
    resetBookingDateDefault();
    bookingModal.classList.add('is-open');
    document.body.classList.add('no-scroll');

    const service = btn.dataset.book;
    if (service) selectMatchingOption($('#bookService'), service);
    const doc = btn.dataset.doctor;
    if (doc) selectMatchingOption($('#bookDoctor'), doc);

    const modalTitle = $('.modal__title', bookingModal);
    if (modalTitle) modalTitle.textContent = 'Request an Appointment';
    setTimeout(() => $('#bookName')?.focus(), 60);
  }));

  function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove('is-open');
    document.body.classList.remove('no-scroll');
  }
  $$('[data-modal-close]').forEach(btn => btn.addEventListener('click', () => closeModal(btn.closest('.modal'))));
  $$('.modal__backdrop').forEach(bd => bd.addEventListener('click', () => closeModal(bd.closest('.modal'))));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      $$('.modal.is-open').forEach(m => m.classList.remove('is-open'));
      closeAllProfileMenus();
      closeMenu();
      closeSidebar();
      document.body.classList.remove('no-scroll');
    }
  });

  // Image lightbox
  const lightbox = $('#imageLightbox');
  const lightboxImage = $('#lightboxImage');
  const lightboxCaption = $('#lightboxCaption');

  function closeLightbox() {
    if (!lightbox || !lightbox.classList.contains('is-open')) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    lightboxImage?.removeAttribute('src');
    if (lightboxCaption) lightboxCaption.textContent = '';
    document.body.classList.remove('no-scroll');
  }

  $$('[data-lightbox]').forEach(tile => tile.addEventListener('click', () => {
    const img = $('img', tile);
    if (!lightbox || !lightboxImage || !img) return;
    lightboxImage.src = img.currentSrc || img.src;
    lightboxImage.alt = img.alt;
    if (lightboxCaption) lightboxCaption.textContent = img.alt;
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    $('.lightbox__close', lightbox)?.focus();
  }));
  $$('[data-lightbox-close]').forEach(btn => btn.addEventListener('click', closeLightbox));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

  // Time slots & synced consultation preferences
  $$('.time-slot').forEach(slot => {
    slot.setAttribute('aria-pressed', String(slot.classList.contains('is-active')));
    slot.addEventListener('click', () => {
      $$('.time-slot').forEach(s => {
        const active = s === slot;
        s.classList.toggle('is-active', active);
        s.setAttribute('aria-pressed', String(active));
      });
    });
  });

  const bookTypeSelect = $('#bookType');
  const consultOpts = $$('.consult-opt');
  consultOpts.forEach(opt => {
    opt.setAttribute('aria-pressed', String(opt.classList.contains('is-active')));
    opt.addEventListener('click', () => {
      consultOpts.forEach(o => {
        const active = o === opt;
        o.classList.toggle('is-active', active);
        o.setAttribute('aria-pressed', String(active));
      });
      if (bookTypeSelect) {
        const txt = opt.textContent.toLowerCase();
        if (txt.includes('online')) bookTypeSelect.value = 'Online / video consultation';
        else bookTypeSelect.value = 'At the clinic';
      }
    });
  });
  bookTypeSelect?.addEventListener('change', () => {
    if (!consultOpts.length) return;
    const isOnline = bookTypeSelect.value.toLowerCase().includes('online');
    consultOpts.forEach(o => {
      const matchOnline = o.textContent.toLowerCase().includes('online');
      const active = isOnline ? matchOnline : !matchOnline;
      o.classList.toggle('is-active', active);
      o.setAttribute('aria-pressed', String(active));
    });
  });

  // Booking form honest submit handler
  $('#bookingForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const form = e.target;
    if (!validateForm(form)) return;

    const name = $('#bookName')?.value.trim();
    const phone = $('#bookPhone')?.value.trim();
    const email = $('#bookEmail')?.value.trim();
    const service = $('#bookService')?.value || 'Cardiology Consultation';
    const doctor = $('#bookDoctor')?.value || 'No preference';
    const date = $('#bookDate')?.value;
    const consultType = $('#bookType')?.value || 'At the clinic';
    const activeSlot = $('.time-slot.is-active')?.textContent.trim() || 'Flexible';
    const notes = $('#bookNotes')?.value.trim();

    const summaryText = [
      'Cardia Heart & Vascular Clinic — Appointment Request',
      'Patient Name: ' + name,
      'Phone: ' + phone,
      'Email: ' + email,
      'Service: ' + service,
      'Preferred Cardiologist: ' + doctor,
      'Preferred Date: ' + date,
      'Preferred Time Slot: ' + activeSlot,
      'Visit Type: ' + consultType,
      notes ? 'Notes: ' + notes : ''
    ].filter(Boolean).join('\n');

    form.hidden = true;
    $('#bookingStatusPanel', form.parentElement)?.remove();

    const panel = buildSummaryPanel({
      badge: 'Validated · Ready to Send',
      title: 'No automatic booking was created',
      desc: 'This website runs without a connected scheduling server, so your details have not been booked or transmitted yet. Send your validated request directly using your email app or call our clinic team.',
      rows: [
        ['Patient', name],
        ['Phone', phone],
        ['Email', email],
        ['Service', service],
        ['Cardiologist', doctor],
        ['Date & Time', date + ' at ' + activeSlot],
        ['Visit Type', consultType],
        ['Notes', notes || 'None provided']
      ],
      mailSubject: `Appointment Request: ${service} (${date})`,
      mailBody: summaryText,
      copyTextValue: summaryText,
      editLabel: 'Edit Request',
      onEdit: () => {
        panel.remove();
        form.hidden = false;
      }
    });
    panel.id = 'bookingStatusPanel';
    form.parentElement.appendChild(panel);
    showToast('Request summary ready', 'Online scheduling is offline; use Email App or Call Clinic to complete.', 'info');
  });

  /* ---------------- Contact Form (data-ajax) ---------------- */
  const urlTopic = new URLSearchParams(window.location.search).get('topic');
  const topicSelect = $('#cTopic');
  if (urlTopic && topicSelect) {
    selectMatchingOption(topicSelect, urlTopic);
  }

  $$('form[data-ajax]').forEach(form => form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateForm(form)) return;

    const name = $('#cName', form)?.value.trim() || '';
    const phone = $('#cPhone', form)?.value.trim() || '';
    const email = $('#cEmail', form)?.value.trim() || '';
    const topic = $('#cTopic', form)?.value || 'General enquiry';
    const message = $('#cMsg', form)?.value.trim() || '';

    const summaryText = [
      'Cardia Heart & Vascular Clinic — Patient Enquiry',
      'Name: ' + name,
      'Phone: ' + phone,
      'Email: ' + email,
      'Topic: ' + topic,
      'Message:\n' + message
    ].join('\n');

    form.hidden = true;
    $('.form-status-panel', form.parentElement)?.remove();

    const panel = buildSummaryPanel({
      badge: 'Validated · Action Required to Send',
      title: 'Enquiry formatted — mail server not connected',
      desc: 'Because this static website has no backend email server, your message has not been sent automatically. Use the button below to open this pre-filled message in your email client or call our clinic.',
      rows: [
        ['Name', name],
        ['Phone', phone],
        ['Email', email],
        ['Topic', topic],
        ['Message', message]
      ],
      mailSubject: `Clinic Enquiry: ${topic}`,
      mailBody: summaryText,
      copyTextValue: summaryText,
      editLabel: 'Edit Message',
      onEdit: () => {
        panel.remove();
        form.hidden = false;
      }
    });
    form.parentElement.appendChild(panel);
    showToast('Enquiry validated', 'Open your email app or call the clinic to send your message.', 'info');
  }));

  /* ---------------- Back to top ---------------- */
  const toTop = $('#toTop');
  window.addEventListener('scroll', () => { toTop?.classList.toggle('is-show', window.scrollY > 500); }, { passive: true });
  toTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------------- Image fallback (local asset works offline) ---------------- */
  const FALLBACK = 'assets/img/service-consultation.jpg';
  document.addEventListener('error', (e) => {
    const t = e.target;
    if (t && t.tagName === 'IMG' && !t.dataset.fallbackUsed) {
      t.dataset.fallbackUsed = '1';
      t.classList.add('img-fallback');
      t.src = FALLBACK;
    }
  }, true);

  /* ---------------- Auth & utility previews ---------------- */
  $('#loginForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateForm(e.target)) return;
    showToast('Sample portal preview', 'Opening sample Patient Portal. No credentials were transmitted.', 'info');
    setTimeout(() => { window.location.href = 'patient-dashboard.html'; }, 700);
  });
  $('#signupForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateForm(e.target)) return;
    showToast('Sample portal preview', 'Account registration requires a connected backend. Opening sample portal preview…', 'info');
    setTimeout(() => { window.location.href = 'patient-dashboard.html'; }, 850);
  });
  $$('[data-demo-link]').forEach(a => a.addEventListener('click', (e) => {
    e.preventDefault();
    showToast('Static preview', 'Backend persistence is not connected in this static preview.', 'info');
  }));
  $$('[data-demo-search]').forEach(form => form.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = $('#siteSearch')?.value.trim();
    showToast(q ? 'Search unavailable' : 'Enter a search term', q ? 'Site-wide search requires a backend index.' : 'Type a keyword to search.', q ? 'info' : 'error');
  }));

  /* ---------------- Newsletter ---------------- */
  $$('[data-newsletter]').forEach(form => form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = $('input', form);
    const val = (input?.value || '').trim();
    if (input && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val)) {
      showToast('Email format valid', 'Newsletter sign-up is offline in this static preview. Email care@cardiaclinic.com to subscribe.', 'info');
      input.value = '';
    } else {
      showToast('Invalid email', 'Please enter a valid email address.', 'error');
      input?.focus();
    }
  }));

  /* ---------------- Active navigation (including detail pages & mobile nav) ---------------- */
  const path = window.location.pathname.split('/').pop() || 'index.html';
  const parentMap = {
    'service-details.html': 'services.html',
    'doctor-details.html': 'doctors.html',
    'blog-details.html': 'blog.html'
  };
  const activeHref = parentMap[path] || path;

  $$('.nav__link').forEach(link => {
    if (link.getAttribute('href') === activeHref) {
      link.closest('.nav__item')?.classList.add('is-active');
      link.setAttribute('aria-current', 'page');
    }
  });
  $$('.mobile-nav a').forEach(link => {
    if (link.getAttribute('href') === activeHref) {
      link.classList.add('is-active');
      link.setAttribute('aria-current', 'page');
    }
  });
})();
