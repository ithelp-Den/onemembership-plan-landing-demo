/* Слайдери Swiper 11 (патерн «сука 83/ny/js/reviews.js» і «ука/assets/js/slider.js»):
   кожен слайдер — свій контейнер, свої крапки і стрілки в межах секції.
   .how__swiper — екрани додатка (How it works), .rv__swiper — відгуки «до/після» (Real people). */
(function () {
  if (typeof Swiper === 'undefined') return;

  function init(selector, opts) {
    var root = document.querySelector(selector);
    if (!root) return;
    var section = root.closest('section');
    var base = {
      slidesPerView: 'auto',
      speed: 400,
      rewind: true, // стрілки не «вимикаються» на краях: з останнього слайда — на перший
      pagination: { el: section.querySelector('.om-dots'), clickable: true },
      navigation: {
        prevEl: section.querySelector('.om-arrow--prev'),
        nextEl: section.querySelector('.om-arrow--next')
      }
    };
    for (var k in opts) base[k] = opts[k];
    new Swiper(root, base);
  }

  // loop: щоб крапок було стільки ж, скільки слайдів (у slidesPerView:auto останні слайди інакше не стають першими)
  init('.how__swiper', { spaceBetween: 14, loop: true, rewind: false });
  init('.rv__swiper', { spaceBetween: 24, loop: true, rewind: false });
})();
