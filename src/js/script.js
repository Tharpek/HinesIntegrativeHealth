/* Hines Integrative Health — site script
   Loaded with `defer` from the layout, so the DOM is ready when this runs. */
(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------
     Charm booking bot (third-party embed)
     Loaded after the page finishes loading so it never competes with
     first paint.
     ------------------------------------------------------------------ */
  function loadCharmBot() {
    window.charmbot = Object.assign(window.charmbot || {}, {
      domain: 'https://ehr.charmtracker.com',
      theme: 'greentheme',
      description: 'Welcome !',
      introduction: 'I am your virtual appointment bot to assist you in booking appointment.',
      info: 'Book an Appointment Here'
    });

    const script = document.createElement('script');
    script.defer = true;
    script.src = 'https://ehr.charmtracker.com/charmbot.do?method=startBot&client_id=ad5573370f326a1aae2fd0b821bad83da6164784ca0a7cf0a8262a6e6c2edd6cdc5c0bffce66a89b';
    document.head.appendChild(script);
  }

  window.addEventListener('load', () => {
    if ('requestIdleCallback' in window) requestIdleCallback(loadCharmBot, { timeout: 4000 });
    else setTimeout(loadCharmBot, 1500);
  });

  /* ------------------------------------------------------------------
     Navigation: hamburger menu + Services dropdown
     ------------------------------------------------------------------ */
  function initNav() {
    const nav = $('#mainNav');
    const menuBtn = $('#menuToggle');
    if (!nav || !menuBtn) return;

    const dropdown = $('.nav-dropdown');
    const dropdownBtn = $('.dropdown-toggle');
    const mobile = matchMedia('(max-width: 768px)');
    const hoverMenu = matchMedia('(hover: hover) and (min-width: 769px)');

    const setDropdown = (open) => {
      if (!dropdown || !dropdownBtn) return;
      dropdown.classList.toggle('is-active', open);
      dropdownBtn.setAttribute('aria-expanded', String(open));
    };

    const setMenu = (open) => {
      nav.classList.toggle('is-open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
      if (!open) setDropdown(false);
    };

    menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));

    if (dropdown && dropdownBtn) {
      // Touch and small screens: tap to open/close.
      // Desktop with a mouse: CSS handles hover/focus, so the click is ignored.
      dropdownBtn.addEventListener('click', () => {
        if (hoverMenu.matches) return;
        setDropdown(!dropdown.classList.contains('is-active'));
      });

      // Keep aria-expanded truthful for hover/keyboard users on desktop.
      dropdown.addEventListener('mouseenter', () => hoverMenu.matches && setDropdown(true));
      dropdown.addEventListener('mouseleave', () => hoverMenu.matches && setDropdown(false));
      dropdown.addEventListener('focusin', () => hoverMenu.matches && setDropdown(true));
      dropdown.addEventListener('focusout', (event) => {
        if (!dropdown.contains(event.relatedTarget)) setDropdown(false);
      });
    }

    // Close after choosing a link on mobile
    nav.addEventListener('click', (event) => {
      if (mobile.matches && event.target.closest('a')) setMenu(false);
    });

    // Close when tapping outside
    document.addEventListener('click', (event) => {
      if (dropdown && !dropdown.contains(event.target) && !hoverMenu.matches) setDropdown(false);
      if (mobile.matches && !nav.contains(event.target) && !menuBtn.contains(event.target)) setMenu(false);
    });

    // Escape closes and returns focus to the control that opened it
    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      if (dropdown && dropdown.classList.contains('is-active')) {
        setDropdown(false);
        dropdownBtn.focus();
      } else if (nav.classList.contains('is-open')) {
        setMenu(false);
        menuBtn.focus();
      }
    });

    // Reset state when crossing the mobile/desktop breakpoint
    mobile.addEventListener('change', () => setMenu(false));
  }

  /* ------------------------------------------------------------------
     Feedback banner + dialog
     Once a visitor closes or uses the banner, it stays away for the
     rest of the browser session.
     ------------------------------------------------------------------ */
  function initFeedback() {
    const banner = $('#feedback-banner');
    const dialog = $('#feedback-dialog');
    if (!banner || !dialog || typeof dialog.showModal !== 'function') return null;

    const openBtn = $('#feedback-open');
    const closeBannerBtn = $('#feedback-banner-close');
    const closeDialogBtn = $('#feedback-dialog-close');
    const frame = $('iframe', dialog);
    const KEY = 'feedback-dismissed';

    const dismissed = {
      get() { try { return sessionStorage.getItem(KEY) === '1'; } catch (e) { return false; } },
      set() { try { sessionStorage.setItem(KEY, '1'); } catch (e) { /* storage unavailable */ } }
    };

    // Keep the sticky header and page content clear of the fixed banner
    const syncBannerHeight = () => {
      document.documentElement.style.setProperty('--banner-h', banner.hidden ? '0px' : `${banner.offsetHeight}px`);
    };
    window.addEventListener('resize', syncBannerHeight);

    const show = () => {
      if (dismissed.get() || !banner.hidden) return;
      banner.hidden = false;
      document.body.classList.add('has-feedback-banner');
      syncBannerHeight();
    };

    const dismiss = () => {
      banner.hidden = true;
      document.body.classList.remove('has-feedback-banner');
      syncBannerHeight();
      dismissed.set();
    };

    openBtn.addEventListener('click', () => {
      dismiss();
      // Load the Google Form only when someone actually opens it
      if (frame && !frame.getAttribute('src')) frame.src = frame.dataset.src;
      dialog.showModal();
    });
    closeBannerBtn.addEventListener('click', dismiss);
    closeDialogBtn.addEventListener('click', () => dialog.close());
    // Click on the dimmed backdrop closes the dialog (Esc works natively)
    dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });

    return { show };
  }

  /* ------------------------------------------------------------------
     Schedule page: reveal the calendar
     ------------------------------------------------------------------ */
  function initScheduler(feedback) {
    const revealBtn = $('#reveal-calendar-btn');
    const gateway = $('#calendar-gateway-box');
    const calendar = $('#live-calendar-embed');
    if (!revealBtn || !gateway || !calendar) return;

    revealBtn.addEventListener('click', () => {
      /* GOOGLE ADS CONVERSION CODE (placeholder, not active)
         gtag('event', 'conversion', { 'send_to': 'AW-XXXXXX/YYYYY' }); */

      const frame = $('iframe', calendar);
      if (frame && !frame.getAttribute('src')) frame.src = frame.dataset.src;

      gateway.hidden = true;
      calendar.hidden = false;
      calendar.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
      if (feedback) feedback.show();
    });
  }

  /* ------------------------------------------------------------------
     Show the feedback banner a while after a visitor opens the Charm bot.
     Detects the bot whether it renders in the page, in an open shadow
     root, or inside an iframe (clicks inside an iframe never reach the
     page, but focus moves into the frame, which we can see).
     To test quickly, temporarily set the delay to 3000.
     ------------------------------------------------------------------ */
  const CHARM_FEEDBACK_DELAY_MS = 45000;

  function watchCharmBot(feedback) {
    if (!feedback) return;

    const isCharm = (el) => {
      if (!el || el.nodeType !== 1) return false;
      const cls = typeof el.className === 'string' ? el.className : '';
      return /charm/i.test(`${el.id} ${cls} ${el.getAttribute('src') || ''}`);
    };

    let armed = true;
    const trigger = () => {
      if (!armed) return;
      armed = false;
      document.removeEventListener('click', onClick, true);
      window.removeEventListener('blur', onBlur);
      setTimeout(feedback.show, CHARM_FEEDBACK_DELAY_MS);
    };

    // Bot in the normal page or an open shadow root
    function onClick(event) {
      if (event.composedPath().some(isCharm)) trigger();
    }

    // Bot in an iframe: the window loses focus to the frame
    function onBlur() {
      setTimeout(() => {
        const active = document.activeElement;
        if (active && active.tagName === 'IFRAME' && isCharm(active)) trigger();
      }, 0);
    }

    document.addEventListener('click', onClick, true);
    window.addEventListener('blur', onBlur);
  }

  initNav();
  const feedback = initFeedback();
  initScheduler(feedback);
  watchCharmBot(feedback);
})();
