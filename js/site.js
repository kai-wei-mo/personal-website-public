(function () {
  'use strict';

  var progressBar = document.getElementById('myBar');
  var navCollapse = document.getElementById('navbarSupportedContent');
  var navToggle = document.querySelector('.navbar-toggler');
  var scrollLinks = document.querySelectorAll('a.js-scroll-trigger');
  var sections = Array.prototype.slice.call(
    document.querySelectorAll('section[id], #about, #experience, #projects, #contact')
  ).filter(function (el, i, arr) {
    return arr.indexOf(el) === i;
  });
  var navLinks = document.querySelectorAll('#sideNav .nav-link.js-scroll-trigger');

  function updateScrollbar() {
    if (!progressBar) return;
    var winScroll = document.documentElement.scrollTop || document.body.scrollTop;
    var height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    var scrolled = height > 0 ? (winScroll / height) * 100 : 0;
    progressBar.style.width = scrolled + '%';
  }

  function closeNav() {
    if (!navCollapse || !navToggle) return;
    if (navCollapse.classList.contains('show')) {
      navCollapse.classList.remove('show');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  }

  function smoothScrollTo(target) {
    if (!target) return;
    var top = target.getBoundingClientRect().top + window.pageYOffset;
    window.scrollTo({ top: top, behavior: 'smooth' });
  }

  function updateScrollSpy() {
    var scrollPos = window.pageYOffset + 120;
    var activeId = null;

    for (var i = 0; i < sections.length; i++) {
      var section = sections[i];
      if (section.offsetTop <= scrollPos) {
        activeId = section.id;
      }
    }

    navLinks.forEach(function (link) {
      var href = link.getAttribute('href') || '';
      var isActive = activeId && href === '#' + activeId;
      link.classList.toggle('active', !!isActive);
    });
  }

  if (navToggle && navCollapse) {
    navToggle.addEventListener('click', function () {
      var open = navCollapse.classList.toggle('show');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  scrollLinks.forEach(function (link) {
    link.addEventListener('click', function (event) {
      var href = link.getAttribute('href');
      if (!href || href.charAt(0) !== '#') return;

      var target = document.querySelector(href);
      if (!target) return;

      event.preventDefault();
      smoothScrollTo(target);
      history.pushState(null, '', href);
      closeNav();
    });
  });

  window.addEventListener('scroll', function () {
    updateScrollbar();
    updateScrollSpy();
  }, { passive: true });

  updateScrollbar();
  updateScrollSpy();

  if (typeof confetti !== 'undefined' && typeof confetti.start === 'function') {
    confetti.start(3500);
  }
})();
