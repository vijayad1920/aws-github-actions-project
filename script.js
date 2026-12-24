const navigationLinks = document.querySelectorAll('.nav-link');

navigationLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navigationLinks.forEach((item) => item.classList.remove('active'));
    link.classList.add('active');
  });
});

const contactForm = document.querySelector('#contact-form');
const formNote = document.querySelector('#form-note');

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  formNote.textContent = 'Thanks for your message. This demo does not send or save form details.';
  contactForm.reset();
});
