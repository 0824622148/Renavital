// Renavital demo catalogue. PLACEHOLDER content: replace with the client's real range,
// label copy and approved claims before launch.
window.RV = window.RV || {};

RV.FREE_SHIPPING = 600;
RV.SHIPPING = [
  { id: 'courier', name: 'Courier to your door', note: '2–4 working days in main centres', price: 95 },
  { id: 'pickup', name: 'Collect from a pick-up point', note: '3–5 working days · 4,000+ points nationwide', price: 65 },
];
RV.CODES = { WELCOME10: 0.10, RENAVITAL15: 0.15 };
RV.SUB_DISCOUNT = 0.10;

RV.CATS = {
  daily: 'Daily health',
  beauty: 'Beauty + women’s health',
  stress: 'Stress + sleep',
  gut: 'Gut health',
};

RV.PRODUCTS = [
  {
    id: 'r', code: 'R+', name: 'Daily Multi+', price: 349, cat: 'daily',
    sub: 'Everyday essentials · 30 day supply', caps: '60 vegan capsules · 2 a day',
    card: '#3D4D8A', badge: 'Bestseller', img: 'assets/images/bottle-r.png',
    rating: 4.8, reviews: 126,
    tagline: 'Your everyday foundation.',
    description: 'A complete daily multivitamin and mineral formula built around the nutrients busy South Africans most often fall short on. One simple step that supports energy, immunity and overall wellbeing.',
    benefits: ['Supports normal energy levels', 'Contributes to normal immune function', 'Helps reduce tiredness and fatigue', 'Supports healthy bones and teeth'],
    ingredients: [
      ['Vitamin C', '250 mg', '313%'], ['Vitamin D3', '25 µg (1000 IU)', '500%'], ['Vitamin B12', '10 µg', '400%'],
      ['Folate (methylfolate)', '400 µg', '200%'], ['Zinc (bisglycinate)', '10 mg', '100%'], ['Magnesium (citrate)', '100 mg', '27%'],
      ['Iron (bisglycinate)', '8 mg', '57%'], ['Selenium', '55 µg', '100%'],
    ],
    howTo: ['Take 2 capsules a day with breakfast.', 'Swallow with a glass of water.', 'Use daily for best results.'],
  },
  {
    id: 'gw', code: 'GW', name: 'Glow Within', price: 395, cat: 'beauty',
    sub: 'Skin, hair + nails · 30 day supply', caps: '60 vegan capsules · 2 a day',
    card: '#6573A1', badge: 'New', img: 'assets/images/bottle-gw.png',
    rating: 4.7, reviews: 58,
    tagline: 'Beauty that starts on the inside.',
    description: 'A targeted beauty complex with biotin, zinc, vitamin C and hyaluronic acid. Made to support your skin, hair and nails from within, as part of your daily routine.',
    benefits: ['Biotin contributes to normal hair and skin', 'Vitamin C supports normal collagen formation', 'Zinc contributes to normal nails', 'Antioxidant support from within'],
    ingredients: [
      ['Biotin', '2500 µg', '5000%'], ['Vitamin C', '160 mg', '200%'], ['Zinc (bisglycinate)', '10 mg', '100%'],
      ['Hyaluronic acid', '120 mg', '†'], ['Silica (bamboo extract)', '50 mg', '†'], ['Vitamin E', '12 mg', '100%'],
    ],
    howTo: ['Take 2 capsules a day with a meal.', 'Visible routines take time, so give it 8–12 weeks.', 'Pairs well with Daily Multi+.'],
  },
  {
    id: 'cr', code: 'CR', name: 'Calm + Restore', price: 329, cat: 'stress',
    sub: 'Magnesium complex · 30 day supply', caps: '60 vegan capsules · 2 a day',
    card: '#8A9CBE', badge: '', img: 'assets/images/bottle-cr.png',
    rating: 4.9, reviews: 91,
    tagline: 'Wind down, wake up ready.',
    description: 'Gentle magnesium bisglycinate with L-theanine and vitamin B6, made for evenings when your mind is still running. Take it as part of a calm night-time routine.',
    benefits: ['Magnesium contributes to normal psychological function', 'Supports normal muscle function', 'Vitamin B6 helps reduce tiredness and fatigue', 'Non-drowsy formula for daily use'],
    ingredients: [
      ['Magnesium (bisglycinate)', '300 mg', '80%'], ['L-theanine', '200 mg', '†'], ['Vitamin B6', '1.4 mg', '100%'],
      ['Lemon balm extract', '150 mg', '†'], ['Chamomile extract', '100 mg', '†'],
    ],
    howTo: ['Take 2 capsules about an hour before bed.', 'Swallow with water.', 'Pair with screens-off time for the best wind-down.'],
  },
  {
    id: 'gd', code: 'GD', name: 'Gut Daily', price: 379, cat: 'gut',
    sub: 'Pre + probiotic · 30 day supply', caps: '30 vegan capsules · 1 a day',
    card: '#B3C0DB', badge: '', img: 'assets/images/bottle-gd.png',
    rating: 4.6, reviews: 74,
    tagline: 'Good things start in your gut.',
    description: 'A shelf-stable synbiotic combining 10 billion CFU of researched probiotic strains with prebiotic fibre. One capsule a day to support everyday digestive comfort.',
    benefits: ['10 billion CFU across 6 strains', 'Prebiotic fibre to feed good bacteria', 'Shelf-stable, so no fridge needed', 'Supports everyday digestive comfort'],
    ingredients: [
      ['Probiotic blend (6 strains)', '10 billion CFU', '†'], ['Lactobacillus rhamnosus GG', '3 billion CFU', '†'],
      ['Bifidobacterium lactis', '3 billion CFU', '†'], ['Inulin (chicory root)', '150 mg', '†'], ['Ginger root extract', '50 mg', '†'],
    ],
    howTo: ['Take 1 capsule a day, ideally in the morning.', 'Take with or without food.', 'Store in a cool, dry place.'],
  },
];

RV.byId = (id) => RV.PRODUCTS.find((p) => p.id === id);
RV.fmt = (n) => 'R' + Math.round(n).toLocaleString('en-ZA');

// Order totals. code = discount code (or ''), ship = shipping option id.
RV.totals = (code, ship) => {
  const sub = RV.cart ? RV.cart.subtotal() : 0;
  const rate = RV.CODES[(code || '').toUpperCase()] || 0;
  const discount = Math.round(sub * rate);
  const opt = RV.SHIPPING.find((s) => s.id === ship) || RV.SHIPPING[0];
  const shipping = sub - discount >= RV.FREE_SHIPPING || sub === 0 ? 0 : opt.price;
  return { sub, discount, shipping, total: sub - discount + shipping, rate, opt };
};
