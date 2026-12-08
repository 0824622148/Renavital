// Renavital demo: shared layout (header, menu, search, cart drawer, footer) and the cart store.
// Every page includes data.js, then this file. Pages mount into #site-header / #site-footer.
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  RV.$ = $; RV.$$ = $$; RV.esc = esc;

  const ARROW = '<svg width="16" height="16" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M2 12L12 2M4 2h8v8"/></svg>';
  const CLOSE = '<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2 2l14 14M16 2L2 16"/></svg>';
  RV.ICON = { ARROW, CLOSE };

  /* ---------------- Cart store (localStorage) ---------------- */
  // Line key: "<id>" for one-time purchase, "<id>|sub" for subscribe & save.
  const KEY = 'rv_cart_v1';
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const write = (c) => { localStorage.setItem(KEY, JSON.stringify(c)); document.dispatchEvent(new CustomEvent('rv:cart')); };

  RV.cart = {
    get: read,
    add(id, qty = 1, sub = false) { const c = read(); const k = sub ? id + '|sub' : id; c[k] = (c[k] || 0) + qty; write(c); },
    set(k, qty) { const c = read(); if (qty <= 0) delete c[k]; else c[k] = qty; write(c); },
    clear() { write({}); },
    lines() {
      return Object.entries(read()).map(([k, qty]) => {
        const [id, mode] = k.split('|'); const p = RV.byId(id); if (!p) return null;
        const sub = mode === 'sub'; const unit = sub ? Math.round(p.price * (1 - RV.SUB_DISCOUNT)) : p.price;
        return { key: k, p, qty, sub, unit, total: unit * qty };
      }).filter(Boolean);
    },
    count() { return Object.values(read()).reduce((a, b) => a + b, 0); },
    subtotal() { return RV.cart.lines().reduce((a, l) => a + l.total, 0); },
  };

  /* ---------------- Toast ---------------- */
  RV.toast = (msg) => {
    let t = $('.toast');
    if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('is-on');
    clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('is-on'), 3200);
  };

  /* ---------------- Product card ---------------- */
  RV.card = (p) => `
    <article class="product" data-cat="${p.cat}" style="--card:${p.card}">
      <div class="product__card">
        <a href="product.html?id=${p.id}" class="product__link" aria-label="View ${esc(p.name)}"></a>
        <span class="ring ring--lg"></span><span class="ring ring--sm"></span>
        ${p.badge ? `<span class="badge">${p.badge}</span>` : ''}
        <img class="product__bottle" src="${p.img}" alt="Renavital ${p.code} bottle" loading="lazy">
        <button type="button" class="add-btn" data-add="${p.id}" aria-label="Add ${esc(p.name)} to bag">Add</button>
      </div>
      <div class="product__bar"></div>
      <a href="product.html?id=${p.id}" class="product__row"><span>${p.name}</span><span>${RV.fmt(p.price)}</span></a>
      <p class="product__sub">${p.sub}</p>
    </article>`;

  RV.stars = (r) => {
    const full = Math.round(r);
    return `<span class="stars" aria-label="Rated ${r} out of 5">${'★'.repeat(full)}<span class="stars__off">${'★'.repeat(5 - full)}</span></span>`;
  };

  /* ---------------- Header / drawer / search / cart drawer ---------------- */
  const navLinks = [
    ['shop.html', 'Shop all'], ['shop.html?cat=daily', 'Daily health'], ['shop.html?cat=beauty', 'Women’s health'],
    ['shop.html?cat=gut', 'Gut + digestion'], ['shop.html?cat=stress', 'Sleep + stress'], ['science.html', 'Our science'],
    ['about.html', 'Our story'], ['faqs.html', 'FAQs'], ['contact.html', 'Contact'],
  ];

  const headerHTML = () => `
    <div class="topbar pad">Free delivery across South Africa on orders over ${RV.fmt(RV.FREE_SHIPPING)}</div>
    <header class="header pad">
      <div class="header__left">
        <button type="button" class="menu-btn" data-menu-open aria-label="Open menu" aria-expanded="false" aria-controls="drawer">
          <svg width="18" height="14" viewBox="0 0 18 14" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M1 1h16M1 7h16M1 13h16"/></svg>
          <span class="menu-btn__label">MENU</span>
        </button>
        <nav class="header__nav" aria-label="Primary">
          <a href="shop.html">Shop</a><a href="science.html">Our science</a><a href="about.html">Our story</a>
        </nav>
      </div>
      <a href="index.html" class="logo logo--header">renavital<span class="logo__dot">.</span></a>
      <div class="header__right">
        <button type="button" class="icon-btn" aria-label="Search" data-search-open>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7.5"/><path d="M16 16l6 6"/></svg>
        </button>
        <button type="button" class="icon-btn" aria-label="Bag" data-cart-open>
          <svg width="22" height="24" viewBox="0 0 22 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M2 8h18l-1 15H3L2 8z"/><path d="M7 8V5a4 4 0 0 1 8 0v3"/></svg>
          <span class="cart-count" data-cart-count hidden>0</span>
        </button>
      </div>
    </header>

    <div class="drawer" id="drawer" hidden>
      <div class="drawer__overlay" data-menu-close></div>
      <nav class="drawer__panel" aria-label="Main menu">
        <div class="drawer__head">
          <a href="index.html" class="logo logo--drawer">renavital<span>.</span></a>
          <button type="button" class="icon-btn" data-menu-close aria-label="Close menu">${CLOSE}</button>
        </div>
        <div class="drawer__links">${navLinks.map(([h, t]) => `<a href="${h}">${t}${ARROW}</a>`).join('')}</div>
        <p class="drawer__foot">Made for real life in South Africa. Thoughtful formulas, transparent ingredients, no guesswork.</p>
      </nav>
    </div>

    <div class="search" id="search" hidden>
      <div class="search__overlay" data-search-close></div>
      <div class="search__panel pad" role="dialog" aria-label="Search products">
        <div class="search__bar">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7.5"/><path d="M16 16l6 6"/></svg>
          <label for="search-input" class="sr-only">Search</label>
          <input id="search-input" type="search" placeholder="Search for magnesium, gut health, skin…" autocomplete="off">
          <button type="button" class="icon-btn" data-search-close aria-label="Close search">${CLOSE}</button>
        </div>
        <div class="search__results" data-search-results></div>
      </div>
    </div>

    <div class="cartd" id="cartd" hidden>
      <div class="cartd__overlay" data-cart-close></div>
      <aside class="cartd__panel" role="dialog" aria-label="Your bag">
        <div class="cartd__head"><p class="eyebrow">Your bag</p><button type="button" class="icon-btn" data-cart-close aria-label="Close bag">${CLOSE}</button></div>
        <div class="cartd__body" data-cart-body></div>
      </aside>
    </div>`;

  const footerHTML = () => `
    <footer class="footer pad">
      <div class="footer__grid">
        <div>
          <h2 class="display footer__title">Good things, in your inbox.</h2>
          <form class="signup" data-signup>
            <label for="footer-email" class="sr-only">Email address</label>
            <input id="footer-email" type="email" placeholder="Your email address" required>
            <button type="submit">Join us</button>
          </form>
          <p class="footer__note">Get 10% off your first order. Unsubscribe any time.</p>
        </div>
        <div class="footer__cols footer__cols--3">
          <nav aria-label="Shop" class="footer__col">
            <p class="eyebrow">Shop</p>
            <a href="shop.html">All products</a><a href="shop.html?cat=beauty">Women’s health</a>
            <a href="shop.html?cat=stress">Sleep + stress</a><a href="shop.html?cat=gut">Gut health</a>
          </nav>
          <nav aria-label="Renavital" class="footer__col">
            <p class="eyebrow">Renavital</p>
            <a href="about.html">Our story</a><a href="science.html">Our science</a><a href="faqs.html">FAQs</a><a href="contact.html">Contact</a>
          </nav>
          <nav aria-label="Help" class="footer__col">
            <p class="eyebrow">Help</p>
            <a href="track.html">Track my order</a><a href="policies.html#shipping">Delivery</a>
            <a href="policies.html#returns">Returns</a><a href="contact.html#wholesale">Stockists + wholesale</a>
          </nav>
        </div>
      </div>
      <div class="footer__bottom">
        <a href="index.html" class="logo logo--footer">renavital<span>.</span></a>
        <div class="footer__legal">
          <a href="policies.html#privacy">Privacy (POPIA)</a><a href="policies.html#terms">Terms</a>
          <span>© 2026 Renavital · South Africa</span>
        </div>
      </div>
      <p class="footer__disclaimer">These products have not been evaluated by SAHPRA and are not intended to diagnose, treat, cure or prevent any disease. Food supplements should not replace a varied, balanced diet and a healthy lifestyle.</p>
    </footer>
    <a class="demo-tag" href="https://vukaonline.co.za" target="_blank" rel="noopener">Demo store · built by Vuka Online</a>`;

  /* ---------------- Mount + behaviour ---------------- */
  const hMount = $('#site-header'); if (hMount) hMount.outerHTML = headerHTML();
  const fMount = $('#site-footer'); if (fMount) fMount.outerHTML = footerHTML();

  // Generic open/close for overlay panels
  let lastFocus = null;
  const open = (el, focusSel) => { lastFocus = document.activeElement; el.hidden = false; document.body.classList.add('no-scroll'); const f = $(focusSel, el); if (f) f.focus(); };
  const close = (el) => { el.hidden = true; if ($$('.drawer:not([hidden]), .search:not([hidden]), .cartd:not([hidden])').length === 0) document.body.classList.remove('no-scroll'); if (lastFocus) lastFocus.focus(); };

  const drawer = $('#drawer'), search = $('#search'), cartd = $('#cartd');
  const hasLayout = !!drawer;
  if (hasLayout) {
  const menuBtn = $('[data-menu-open]');
  menuBtn.addEventListener('click', () => { open(drawer, '[data-menu-close].icon-btn'); menuBtn.setAttribute('aria-expanded', 'true'); });
  $$('[data-menu-close]').forEach((b) => b.addEventListener('click', () => { close(drawer); menuBtn.setAttribute('aria-expanded', 'false'); }));
  $('[data-search-open]').addEventListener('click', () => { open(search, '#search-input'); renderSearch(''); });
  $$('[data-search-close]').forEach((b) => b.addEventListener('click', () => close(search)));
  RV.openCart = () => { renderCartDrawer(); open(cartd, '.cartd__head .icon-btn'); };
  $('[data-cart-open]').addEventListener('click', RV.openCart);
  $$('[data-cart-close]').forEach((b) => b.addEventListener('click', () => close(cartd)));
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    [drawer, search, cartd].forEach((el) => { if (!el.hidden) close(el); });
  });

  }
  RV.openCart = RV.openCart || (() => { location.href = 'cart.html'; });

  // Search
  const results = $('[data-search-results]');
  const renderSearch = (q) => {
    q = q.trim().toLowerCase();
    const hits = RV.PRODUCTS.filter((p) => !q || [p.name, p.sub, p.description, RV.CATS[p.cat], ...p.ingredients.map((i) => i[0])].join(' ').toLowerCase().includes(q));
    results.innerHTML = hits.length
      ? `<p class="eyebrow search__label">${q ? hits.length + ' result' + (hits.length > 1 ? 's' : '') : 'Popular right now'}</p>` +
        hits.map((p) => `<a class="srow" href="product.html?id=${p.id}"><span class="thumb" style="--card:${p.card}"><img src="${p.img}" alt=""></span><span><b>${p.name}</b><small>${p.sub}</small></span><span class="srow__price">${RV.fmt(p.price)}</span></a>`).join('')
      : `<p class="search__empty">No matches for “${esc(q)}”. Try “magnesium”, “skin” or “probiotic”.</p>`;
  };
  if (hasLayout) $('#search-input').addEventListener('input', (e) => renderSearch(e.target.value));

  // Cart count + drawer
  const updateCount = () => {
    const n = RV.cart.count();
    $$('[data-cart-count]').forEach((el) => { el.textContent = n; el.hidden = n === 0; });
    if (hasLayout) $('[data-cart-open]').setAttribute('aria-label', 'Bag, ' + n + ' item' + (n === 1 ? '' : 's'));
  };

  RV.lineHTML = (l) => `
    <div class="line">
      <a class="thumb" href="product.html?id=${l.p.id}" style="--card:${l.p.card}"><img src="${l.p.img}" alt=""></a>
      <div class="line__info">
        <a href="product.html?id=${l.p.id}" class="line__name">${l.p.name}</a>
        <p class="line__meta">${l.sub ? 'Subscribe &amp; save · every 30 days' : 'One-time purchase'}</p>
        <div class="qty" aria-label="Quantity">
          <button type="button" data-qty="${l.key}" data-d="-1" aria-label="Decrease quantity">−</button>
          <span>${l.qty}</span>
          <button type="button" data-qty="${l.key}" data-d="1" aria-label="Increase quantity">+</button>
        </div>
      </div>
      <div class="line__right">
        <span class="line__price">${RV.fmt(l.total)}</span>
        <button type="button" class="line__remove" data-remove="${l.key}">Remove</button>
      </div>
    </div>`;

  RV.shipProgress = (sub) => {
    const left = RV.FREE_SHIPPING - sub; const pct = Math.min(100, (sub / RV.FREE_SHIPPING) * 100);
    return `<div class="shipbar"><p>${left > 0 ? `You’re <b>${RV.fmt(left)}</b> away from free delivery` : '<b>You’ve unlocked free delivery</b>'}</p><div class="shipbar__track"><i style="width:${pct}%"></i></div></div>`;
  };

  const body = $('[data-cart-body]');
  const renderCartDrawer = () => {
    if (!body) return;
    const lines = RV.cart.lines();
    if (!lines.length) {
      body.innerHTML = `<div class="cart-empty"><p class="cart-empty__title">Your bag is empty.</p><p>Start with what you need.</p><a href="shop.html" class="btn-primary">Shop the range</a></div>`;
      return;
    }
    const sub = RV.cart.subtotal();
    const inBag = new Set(lines.map((l) => l.p.id));
    const upsell = RV.PRODUCTS.find((p) => !inBag.has(p.id));
    body.innerHTML = `
      ${RV.shipProgress(sub)}
      <div class="cartd__lines">${lines.map(RV.lineHTML).join('')}</div>
      ${upsell ? `<div class="upsell"><p class="eyebrow">Pairs well with</p><div class="upsell__row"><span class="thumb" style="--card:${upsell.card}"><img src="${upsell.img}" alt=""></span><span><b>${upsell.name}</b><small>${RV.fmt(upsell.price)}</small></span><button type="button" class="btn-ghost" data-add="${upsell.id}">Add</button></div></div>` : ''}
      <div class="cartd__foot">
        <div class="sumrow sumrow--big"><span>Subtotal</span><span>${RV.fmt(sub)}</span></div>
        <p class="cartd__note">Delivery and discount codes are calculated at checkout.</p>
        <a href="checkout.html" class="btn-primary btn-block">Checkout</a>
        <a href="cart.html" class="text-link cartd__view">View bag</a>
      </div>`;
  };

  // Delegated cart actions, usable on every page
  document.addEventListener('click', (e) => {
    const add = e.target.closest('[data-add]');
    if (add) {
      e.preventDefault();
      const p = RV.byId(add.dataset.add); RV.cart.add(p.id, 1, false);
      RV.toast(p.name + ' added to your bag');
      if (cartd && !cartd.hidden) renderCartDrawer(); else if (!add.closest('.cartd')) RV.openCart();
      return;
    }
    const q = e.target.closest('[data-qty]');
    if (q) { const c = RV.cart.get(); RV.cart.set(q.dataset.qty, (c[q.dataset.qty] || 0) + Number(q.dataset.d)); return; }
    const r = e.target.closest('[data-remove]');
    if (r) { RV.cart.set(r.dataset.remove, 0); return; }
    const demo = e.target.closest('[data-demo]');
    if (demo) { e.preventDefault(); RV.toast(demo.dataset.demo); }
  });
  document.addEventListener('rv:cart', () => { updateCount(); if (cartd && !cartd.hidden) renderCartDrawer(); });
  window.addEventListener('storage', (e) => { if (e.key === KEY) document.dispatchEvent(new CustomEvent('rv:cart')); });
  updateCount();

  // Newsletter (demo)
  $$('[data-signup]').forEach((form) => form.addEventListener('submit', (e) => {
    e.preventDefault();
    form.querySelector('button').textContent = 'Thanks!';
    form.querySelector('input').value = '';
    RV.toast('You’re on the list. Use WELCOME10 for 10% off.');
  }));

  // Accordions: only one open per [data-accordion] group
  document.addEventListener('toggle', (e) => {
    const d = e.target; if (!d.open || !d.closest) return;
    const g = d.closest('[data-accordion]'); if (!g) return;
    $$('details', g).forEach((x) => { if (x !== d && x.parentElement === d.parentElement) x.open = false; });
  }, true);
})();
