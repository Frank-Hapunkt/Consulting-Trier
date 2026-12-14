/* Navigation: auf breiten Ansichten immer offen, auf schmalen als Menü-Schalter.
   Ohne JavaScript bleibt das Menü als <details> bedienbar. */
(function () {
  var root = document.documentElement;
  root.classList.add('js');
  var menu = document.querySelector('.nav-menu');
  if (!menu || !window.matchMedia) return;
  var mq = window.matchMedia('(min-width: 52rem)');
  function sync() { menu.open = mq.matches; }
  sync();
  if (mq.addEventListener) mq.addEventListener('change', sync); else mq.addListener(sync);
  menu.addEventListener('click', function (e) {
    if (e.target.tagName === 'A' && !mq.matches) menu.open = false;
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !mq.matches && menu.open) {
      menu.open = false;
      var s = menu.querySelector('summary'); if (s) s.focus();
    }
  });
})();
