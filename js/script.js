// Small interactions used across all pages.
document.addEventListener('DOMContentLoaded', () => {
  // Keep the footer year current.
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Mobile navigation menu.
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.main-nav');
  if (menuButton && navigation) {
    menuButton.addEventListener('click', () => {
      const isOpen = navigation.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.textContent = isOpen ? '×' : '☰';
    });
  }

  // Front-end contact form demonstration (no server submission).
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = document.getElementById('name').value.trim();
      const message = document.getElementById('formMessage');
      message.classList.remove('error');
      if (!name) {
        message.textContent = 'Please enter your name.';
        message.classList.add('error');
        return;
      }
      message.textContent = 'Thanks, ' + name + '! Your message has been recorded in this demo.';
      contactForm.reset();
    });
  }
});