/* ============================================
   SCROLL REVEAL
   Watches every .reveal element and adds
   .visible once it enters the viewport.
   ============================================ */
(function () {
  'use strict';

  var revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Fallback for browsers without IntersectionObserver support
    revealElements.forEach(function (el) {
      el.classList.add('visible');
    });
  }
})();
