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
  const closeBannerBtn = document.getElementById('close-banner-btn');

  const FeedbackController = {
    isBannerTriggered: false,
    show: function () {
      if (this.isBannerTriggered) return;
      if (feedbackBanner) {
        feedbackBanner.style.setProperty('display', 'block', 'important');
        document.body.classList.add('has-feedback-banner');
        this.isBannerTriggered = true;
        console.log('Feedback Controller: Banner successfully displayed.');
      }
    },
    hide: function () {
      if (feedbackBanner) {
        feedbackBanner.style.setProperty('display', 'none', 'important');
        document.body.classList.remove('has-feedback-banner');
        console.log('Feedback Controller: Banner hidden by user.');
      }
    },
    openModal: function () {
      if (feedbackModal) {
        FeedbackController.hide();
        feedbackModal.style.setProperty('display', 'flex', 'important');
        console.log('Feedback Controller: Google Form Modal Opened.');
      }
    },

    closeModal: function () {
      if (feedbackModal) {
        feedbackModal.style.setProperty('display', 'none', 'important');
        console.log('Feedback Controller: Google Form Modal Closed.');
      }
    }
  };

  // document.addEventListener('click', function (event) {

  //   // 1. Handle the Widget Reveal Button click
  //   //const revealBtn = event.target.closest('#revealBtn'); // Adjust selector if it uses a class
  //   if (revealBtn) {
  //     event.preventDefault(); // Prevents silent page refreshes/form submissions
  //     console.log('User revealed the calendar widget.');

  //     // const gatewayBox = document.getElementById('gatewayBox');
  //     // const calendarEmbed = document.getElementById('calendarEmbed');

  //     if (gatewayBox) gatewayBox.style.display = 'none';
  //     if (calendarEmbed) {
  //       calendarEmbed.style.display = 'block';
  //       calendarEmbed.scrollIntoView({ behavior: 'smooth' });
  //     }

  //     // Fire the banner immediately for your current testing layout
  //     FeedbackController.show();
  //     return; // Stop processing this click frame
  //   }

  //   // 2. Handle the Charm Bot Floating Launcher click
  //   const charmBot = document.getElementById('charm_bot_view');
  //   if (charmBot) {
  //     console.log('User launched the Charm Bot. Queueing banner delay...');

  //     // Smooth 45-second delay before firing the central controller
  //     setTimeout(() => {
  //       FeedbackController.show();
  //     }, 45000);
  //     return;
  //   }

  //   // 3. Handle the Close Banner (&times;) Button click
  //   if (event.target.matches('#close-banner-btn')) {
  //     FeedbackController.hide();
  //     return;
  //   }
  // }, true); // "True" ensures event capturing to override third-party widget blocks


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
      FeedbackController.show();
    });
  }

  if (feedbackActionBtn) {
    feedbackActionBtn.addEventListener('click', () => {
      console.log("Let us Know button clicked")
      FeedbackController.openModal();
    });
  }

  if (closeBannerBtn) {
    closeBannerBtn.addEventListener('click', () => {
      FeedbackController.hide();
    });
  }

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', () => {
      FeedbackController.closeModal();
    });
  }

  // window.addEventListener('click', (e) => {
  //   if (feedbackModal && e.target === feedbackModal) {
  //     console.log("Let us Know button clicked")
  //     FeedbackController.openModal();
  //   }
  // });
});
