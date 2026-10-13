// Shared JavaScript for Hines Integrative Health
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
  const feedbackBanner = document.getElementById('feedback-trigger-btn');
  const feedbackActionBtn = document.getElementById('feedback-inner-action-btn');
  const feedbackModal = document.getElementById('feedback-modal');
  const closeModalBtn = document.getElementById('close-modal-btn');

  if (revealBtn && gatewayBox && calendarEmbed) {
    revealBtn.addEventListener('click', function () {

      console.log('High-intent user clicked to view the booking calendar.');

      /* =================================================================
         GOOGLE ADS CONVERSION CODE GOES HERE
         Example: 
         gtag('event', 'conversion', { 'send_to': 'AW-XXXXXX/YYYYY' });
         ================================================================= */

      gatewayBox.style.display = 'none';
      calendarEmbed.style.display = 'block';
      calendarEmbed.scrollIntoView({ behavior: 'smooth' });

      if (feedbackBanner) {
        console.log('Executing visibility flip to block...');
        feedbackBanner.style.display = 'block';
      }

    });
  }
  if (feedbackActionBtn && feedbackModal) {
    feedbackActionBtn.addEventListener('click', () => {
      feedbackModal.style.display = 'flex';
    });
  }

  // Handle closing the popup modal via X button
  if (closeModalBtn && feedbackModal) {
    closeModalBtn.addEventListener('click', () => {
      feedbackModal.style.display = 'none';
    });
  }

  // Close the popup window dynamically if they click out into the dark overlay margins
  window.addEventListener('click', (e) => {
    if (feedbackModal && e.target === feedbackModal) {
      feedbackModal.style.display = 'none';
    }
  });
});
