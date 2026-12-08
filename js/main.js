// Renavital — homepage interactions (vanilla JS, no build step)
(function () {
  // ---- Menu drawer ----
  const drawer = document.getElementById('drawer');
  const openBtn = document.querySelector('[data-menu-open]');
  const openMenu = () => {
    drawer.hidden = false;
    document.body.classList.add('no-scroll');
    openBtn.setAttribute('aria-expanded', 'true');
    drawer.querySelector('.icon-btn').focus();
  };
  const closeMenu = () => {
    drawer.hidden = true;
    document.body.classList.remove('no-scroll');
    openBtn.setAttribute('aria-expanded', 'false');
  };
  openBtn.addEventListener('click', openMenu);
  drawer.querySelectorAll('[data-menu-close]').forEach((el) => el.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !drawer.hidden) { closeMenu(); openBtn.focus(); } });

  // ---- Product filter ----
  const chips = document.querySelectorAll('[data-filter]');
  const products = document.querySelectorAll('.product');
  chips.forEach((chip) => chip.addEventListener('click', () => {
    const f = chip.dataset.filter;
    chips.forEach((c) => { const on = c === chip; c.classList.toggle('is-active', on); c.setAttribute('aria-pressed', on); });
    products.forEach((p) => { p.hidden = !(f === 'all' || p.dataset.cat === f); });
  }));

  // ---- Bag (demo only: count kept in memory, no checkout yet) ----
  const cart = {};
  const countEl = document.querySelector('[data-cart-count]');
  const cartBtn = document.querySelector('[data-cart-btn]');
  document.querySelectorAll('[data-add]').forEach((btn) => btn.addEventListener('click', () => {
    const id = btn.dataset.add;
    cart[id] = (cart[id] || 0) + 1;
    btn.textContent = '+' + cart[id];
    const total = Object.values(cart).reduce((a, b) => a + b, 0);
    countEl.textContent = total;
    countEl.hidden = total === 0;
    cartBtn.setAttribute('aria-label', 'Bag, ' + total + ' items');
  }));

  // ---- Marquee: duplicate items so translateX(-50%) loops seamlessly ----
  const track = document.querySelector('[data-marquee]');
  if (track) {
    const copy = track.innerHTML;
    track.innerHTML = copy + copy;
    track.querySelectorAll('.marquee__item').forEach((el, i, all) => { if (i >= all.length / 2) el.setAttribute('aria-hidden', 'true'); });
  }

  // ---- Newsletter (demo only: not wired to a provider yet) ----
  const form = document.querySelector('[data-signup]');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    form.querySelector('button').textContent = 'Thanks!';
    form.querySelector('input').value = '';
  });
})();
