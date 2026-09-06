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

// Run when the DOM is ready
document.addEventListener('DOMContentLoaded', loadPartials);