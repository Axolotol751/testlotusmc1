/* ============================================
   SMOOTH SCROLL
   Offsets the scroll target by the fixed nav
   bar height so headings aren't hidden under it.
   ============================================ */
(function () {
  'use strict';

  var NAV_OFFSET = 60;

  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;

      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        var offsetTop = target.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
        window.scrollTo({ top: offsetTop, behavior: 'smooth' });
      }
    });
  });
})();
