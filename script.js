// Shared JavaScript for Hines Integrative Health

async function loadPartials() {
  try {
    const [header, footer] = await Promise.all([
      fetch('partials/header.html').then(r => {
        if (!r.ok) throw new Error('Header not found');
        return r.text();
      }),
      fetch('partials/footer.html').then(r => {
        if (!r.ok) throw new Error('Footer not found');
        return r.text();
      })
    ]);

    const headerEl = document.getElementById('header-placeholder');
    const footerEl = document.getElementById('footer-placeholder');

    if (headerEl) headerEl.innerHTML = header;
    if (footerEl) footerEl.innerHTML = footer;

    // Mobile menu toggle
    const toggle = document.getElementById('menuToggle');
    const nav = document.getElementById('mainNav');

    if (toggle && nav) {
      toggle.addEventListener('click', () => {
        const isOpen = nav.classList.toggle('active');
        toggle.setAttribute('aria-expanded', isOpen);
      });

      // Close menu when a link is clicked (better mobile UX)
      nav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
          nav.classList.remove('active');
          toggle.setAttribute('aria-expanded', 'false');
        });
      });
    }
  } catch (error) {
    console.error('Error loading partials:', error);
  }
}

function loadCharmBot() {
  window.charmbot = window.charmbot || {};
  window.charmbot.domain = "https://ehr.charmtracker.com";
  window.charmbot.theme = "greentheme";
  window.charmbot.description = "Welcome !";
  window.charmbot.introduction = "I am your virtual appointment bot to assist you in booking appointment.";
  window.charmbot.info = "Hello! To book an appointment, Click here.";

  var d = document; var s = d.createElement("script"); s.type = "text/javascript"; s.defer = true; s.src = "https://ehr.charmtracker.com/charmbot.do?method=startBot&client_id=ad5573370f326a1aae2fd0b821bad83da6164784ca0a7cf0a8262a6e6c2edd6cdc5c0bffce66a89b"; d.getElementsByTagName("head")[0].appendChild(s);
}

// Run when the DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  loadPartials();
  loadCharmBot();
});

/* =========================================================================
   Hines Integrative Health - Calendar Unhide & Conversion Tracker
   ========================================================================= */
document.addEventListener('DOMContentLoaded', function () {
  const revealBtn = document.getElementById('reveal-calendar-btn');
  const gatewayBox = document.getElementById('calendar-gateway-box');
  const calendarEmbed = document.getElementById('live-calendar-embed');

  if (revealBtn && gatewayBox && calendarEmbed) {
    revealBtn.addEventListener('click', function () {

      console.log('High-intent user clicked to view the booking calendar.');

      /* =================================================================
         GOOGLE ADS CONVERSION CODE GOES HERE
         Example: 
         gtag('event', 'conversion', { 'send_to': 'AW-XXXXXX/YYYYY' });
         ================================================================= */

      // 1. Hide the pre-screening button box completely
      gatewayBox.style.display = 'none';

      // 2. Unhide your live Charm EHR widget smoothly on the page layout
      calendarEmbed.style.display = 'block';

      // 3. Smooth scroll down slightly to focus on the newly opened calendar frame
      calendarEmbed.scrollIntoView({ behavior: 'smooth' });
    });
  }
});
