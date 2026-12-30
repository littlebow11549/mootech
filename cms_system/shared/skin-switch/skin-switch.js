/* Animates a skin change: the new colours open as a circle from the control that was used.
   Visitors who ask for reduced motion get a short dissolve; browsers without view transitions switch at once.
   CmsSkinSwitch(event, apply): `apply` must change the colours synchronously. */
(function () {
  'use strict';
  window.CmsSkinSwitch = function (event, apply) {
    if (!document.startViewTransition || document.hidden) { apply(); return; }
    var root = document.documentElement;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { document.startViewTransition(apply); return; }
    if (!document.getElementById('cms-skin-switch-css')) {
      var css = document.createElement('style');
      css.id = 'cms-skin-switch-css';
      css.textContent = '.cms-skin-switch::view-transition-old(root),.cms-skin-switch::view-transition-new(root){animation:none;mix-blend-mode:normal}';
      document.head.appendChild(css);
    }
    var box = event.currentTarget && event.currentTarget.getBoundingClientRect ? event.currentTarget.getBoundingClientRect() : null;
    var x = event.clientX || (box ? box.left + box.width / 2 : innerWidth / 2);
    var y = event.clientY || (box ? box.top + box.height / 2 : 0);
    var r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.classList.add('cms-skin-switch');
    var vt = document.startViewTransition(apply);
    vt.ready.then(function () {
      root.animate({ clipPath: ['circle(0 at ' + x + 'px ' + y + 'px)', 'circle(' + r + 'px at ' + x + 'px ' + y + 'px)'] },
        { duration: 650, easing: 'cubic-bezier(.4, 0, .2, 1)', pseudoElement: '::view-transition-new(root)' });
    }).catch(function () {});
    vt.finished.then(function () { root.classList.remove('cms-skin-switch'); });
  };
})();
