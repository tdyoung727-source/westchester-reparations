(function () {
  'use strict';

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items = Array.prototype.slice.call(document.querySelectorAll('.rv'));

  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  }

  // Header offset for in-page anchors (sticky header would otherwise cover headings)
  var hdr = document.querySelector('.hdr');
  function offsetScroll(hash) {
    var target = document.querySelector(hash);
    if (!target) return false;
    var top = target.getBoundingClientRect().top + window.pageYOffset - (hdr ? hdr.offsetHeight + 8 : 0);
    window.scrollTo({ top: top, behavior: reduce ? 'auto' : 'smooth' });
    return true;
  }

  document.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('a[href^="#"]');
    if (!a) return;
    var hash = a.getAttribute('href');
    if (!hash || hash === '#' || hash === '#top') {
      if (hash === '#top') { ev.preventDefault(); window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); }
      return;
    }
    if (offsetScroll(hash)) {
      ev.preventDefault();
      if (history.replaceState) history.replaceState(null, '', hash);
    }
  });
})();
