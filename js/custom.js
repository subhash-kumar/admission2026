(() => {
  'use strict';

  function initStickyAdmissionsCTA() {
    let frame;
    const update = () => {
      frame = undefined;
      // har baar dhoondo, taaki baad mein load hua HTML bhi mil jaye
      const cta = document.querySelector('.sticky-admissions-cta');
      if (!cta) return;
      const banner = document.querySelector('.admissions-banner');
      const hide = Boolean(banner && banner.getBoundingClientRect().top < window.innerHeight);
      cta.hidden = hide;
      // doosri CSS [hidden] ko override kare tab bhi chhup jaye
      if (hide) cta.style.setProperty('display', 'none', 'important');
      else cta.style.removeProperty('display');
      document.body.classList.toggle('sticky-cta-hidden', hide);
    };
    const schedule = () => {
      if (frame === undefined) frame = requestAnimationFrame(update);
    };
    // capture: true, taaki kisi wrapper ke andar scroll ho tab bhi chale
    window.addEventListener('scroll', schedule, {passive: true, capture: true});
    window.addEventListener('resize', schedule);
    window.addEventListener('load', schedule);
    update();
  }

  function initBackToTop() {
    const button = document.querySelector('.back-to-top');
    if (!button) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => { button.hidden = window.scrollY < 900; };
    window.addEventListener('scroll', update, {passive: true});
    button.addEventListener('click', () => window.scrollTo({
      top: 0,
      behavior: reduced.matches ? 'instant' : 'smooth'
    }));
    update();
  }

  function init() {
    initStickyAdmissionsCTA();
    initBackToTop();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();






(function () {
  var root = document.querySelector('.adm-process');
  if (!root) return;
  var tabs = root.querySelectorAll('.adm-tab');
  var panels = root.querySelectorAll('.adm-panel');
  var prev = root.querySelector('.adm-prev');
  var next = root.querySelector('.adm-next');
  var current = 0;

  function show(i) {
    current = Math.max(0, Math.min(i, tabs.length - 1));
    tabs.forEach(function (tab, n) {
      tab.setAttribute('aria-selected', n === current);
      tab.tabIndex = n === current ? 0 : -1;
      tab.classList.toggle('is-done', n < current);
      panels[n].hidden = n !== current;
    });
    prev.disabled = current === 0;
    next.disabled = current === tabs.length - 1;
  }

  tabs.forEach(function (tab, n) {
    tab.addEventListener('click', function () { show(n); });
    tab.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      show(current + (e.key === 'ArrowRight' ? 1 : -1));
      tabs[current].focus();
    });
  });
  prev.addEventListener('click', function () { show(current - 1); });
  next.addEventListener('click', function () { show(current + 1); });
})();