/* Поп-апи цілей (схема «сука 76/js/popup.js», без jQuery, кілька поп-апів):
   [data-popup="id"] відкриває #id; закривають хрестик, клік по фону і Esc.
   Усередині — акордеон програм: відкрита одна, клік по банеру іншої відкриває її і закриває решту. */
(function () {
  var opener = null;

  function open(pop, trigger) {
    opener = trigger || null;
    pop.classList.add('is-open');
    pop.setAttribute('aria-hidden', 'false');
    pop.scrollTop = 0;
    document.documentElement.classList.add('pop-lock');
    var close = pop.querySelector('.pop__close');
    if (close) close.focus({ preventScroll: true });
  }
  function close(pop) {
    pop.classList.remove('is-open');
    pop.setAttribute('aria-hidden', 'true');
    document.documentElement.classList.remove('pop-lock');
    if (opener) opener.focus({ preventScroll: true });
    opener = null;
  }

  document.addEventListener('click', function (e) {
    var trigger = e.target.closest('[data-popup]');
    if (trigger) {
      var pop = document.getElementById(trigger.getAttribute('data-popup'));
      if (pop) { e.preventDefault(); open(pop, trigger); }
      return;
    }
    var openPop = e.target.closest('.pop.is-open');
    if (!openPop) return;
    if (e.target === openPop || e.target.closest('.pop__close')) { close(openPop); return; }

    var banner = e.target.closest('.prog__banner');
    if (!banner) return;
    var item = banner.closest('.prog__item');
    if (item.classList.contains('is-open')) return;
    item.parentNode.querySelectorAll('.prog__item.is-open').forEach(function (it) {
      it.classList.remove('is-open');
      it.querySelector('.prog__banner').setAttribute('aria-expanded', 'false');
    });
    item.classList.add('is-open');
    banner.setAttribute('aria-expanded', 'true');
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var pop = document.querySelector('.pop.is-open');
    if (pop) close(pop);
  });
})();
