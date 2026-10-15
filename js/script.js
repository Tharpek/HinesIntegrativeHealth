function loadCharmBot() {
  window.charmbot = window.charmbot || {};
  window.charmbot.domain = "https://ehr.charmtracker.com";
  window.charmbot.theme = "greentheme";
  window.charmbot.description = "Welcome !";
  window.charmbot.introduction = "I am your virtual appointment bot to assist you in booking appointment.";
  window.charmbot.info = "Hello! To book an appointment, Click here.";

  var d = document; var s = d.createElement("script"); s.type = "text/javascript"; s.defer = true; s.src = "https://ehr.charmtracker.com/charmbot.do?method=startBot&client_id=ad5573370f326a1aae2fd0b821bad83da6164784ca0a7cf0a8262a6e6c2edd6cdc5c0bffce66a89b"; d.getElementsByTagName("head")[0].appendChild(s);
}

// document.addEventListener('DOMContentLoaded', () => {
//   loadCharmBot();
// });

document.addEventListener('DOMContentLoaded', function () {
  const revealBtn = document.getElementById('reveal-calendar-btn');
  const gatewayBox = document.getElementById('calendar-gateway-box');
  const calendarEmbed = document.getElementById('live-calendar-embed');
  const feedbackBanner = document.getElementById('feedback-trigger-btn');
  const feedbackActionBtn = document.getElementById('feedback-inner-action-btn');
  const feedbackModal = document.getElementById('feedback-modal');
  const closeModalBtn = document.getElementById('close-modal-btn');
  const closeBannerBtn = document.getElementById('close-banner-btn');
  loadCharmBot();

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


  let isCharmListenerAttached = false;

  const charmWidgetObserver = new MutationObserver(function (mutations, observer) {
    for (const mutation of mutations) {
      if (mutation.type !== 'childList') continue;

      const charmBotElement = document.querySelector(
        '[class*="charm"], [id*="charm"], #charm_bot_container, .charm-assist-bot, #charmbot_view'
      );

      if (charmBotElement && !isCharmListenerAttached) {
        console.log('Charm scheduling bot launcher successfully detected in DOM.');
        isCharmListenerAttached = true;

        charmBotElement.addEventListener('click', function () {
          console.log('Patient expanded the Charm scheduling chat assistant. Initializing fallback delay...');

          setTimeout(function () {
            FeedbackController.show();
          }, 45000);
        }, { once: true, capture: true });

        observer.disconnect();
        break;
      }
    }
  });

  charmWidgetObserver.observe(document.body, {
    childList: true,
    subtree: true
  });

  document.addEventListener('click', function (event) {
    if (event.target.closest('#close-banner-btn')) {
      // If they manually close the banner, reset the controller state so the bot can trigger it again later
      if (window.FeedbackController) {
        window.FeedbackController.isBannerTriggered = false;
      }
      console.log('Global State Reset: Banner can now be re-triggered by the bot if needed.');
    }
  });

});