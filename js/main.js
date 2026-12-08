// Renavital: homepage (line-up grid + filter chips, marquee). Shared layout and cart live in site.js.
(function () {
  const grid = document.querySelector('[data-product-grid]');
  grid.innerHTML = RV.PRODUCTS.map(RV.card).join('');

  const chips = document.querySelectorAll('[data-filter]');
  chips.forEach((chip) => chip.addEventListener('click', () => {
    const f = chip.dataset.filter;
    chips.forEach((c) => { const on = c === chip; c.classList.toggle('is-active', on); c.setAttribute('aria-pressed', on); });
    grid.querySelectorAll('.product').forEach((p) => { p.hidden = !(f === 'all' || p.dataset.cat === f); });
  }));

  // Marquee: duplicate items so translateX(-50%) loops seamlessly
  const track = document.querySelector('[data-marquee]');
  if (track) {
    const copy = track.innerHTML;
    track.innerHTML = copy + copy;
    track.querySelectorAll('.marquee__item').forEach((el, i, all) => { if (i >= all.length / 2) el.setAttribute('aria-hidden', 'true'); });
  }
})();
