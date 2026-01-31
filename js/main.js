/**
 * Portfolio - Omondi Eric
 * Scroll reveal and smooth scroll behavior
 */

(function () {
  'use strict';

  // Scroll reveal animation
  const reveals = document.querySelectorAll('.reveal');

  function checkReveal() {
    reveals.forEach(function (element) {
      const elementTop = element.getBoundingClientRect().top;
      const elementVisible = 150;

      if (elementTop < window.innerHeight - elementVisible) {
        element.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', checkReveal);
  checkReveal();

  // Smooth scrolling for navigation links
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
})();
