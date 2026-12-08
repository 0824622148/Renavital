# Renavital — homepage demo

Live demo homepage for **Renavital**, a South African supplement brand (Renavital Wellness (Pty) Ltd, Cape Town). Built first in Claude Design, then handed over here as a plain static site.

## Run it
No build step. Open `index.html`, or serve the folder:
```
npx serve .        # or: python3 -m http.server 8000
```

## Structure
Multi-page static demo store (no build step, no backend). Deployed on Vercel (project `renavital-demo`) and auto-deploys on push to `main`.
- `index.html`: homepage. `shop.html` (`?cat=daily|beauty|stress|gut`), `product.html?id=r|gw|cr|gd` (a single template rendered from data)
- `cart.html`, `checkout.html` (demo: no card fields, simulated PayFast redirect), `order-confirmed.html`, `track.html`
- `about.html`, `science.html`, `faqs.html`, `contact.html` (incl. `#wholesale`), `policies.html` (`#shipping #returns #privacy #terms`), `404.html`
- `js/data.js`: product catalogue, shipping rates, discount codes (WELCOME10, RENAVITAL15), `RV.totals()`
- `js/site.js`: shared header/menu/search/cart drawer/footer injected into `#site-header` / `#site-footer`; cart store in localStorage (`rv_cart_v1`); toast; `data-demo="msg"` on any link shows a demo toast
- `js/main.js`: homepage only (grid, filter chips, marquee)
- `css/styles.css`: original homepage styles + tokens. `css/pages.css`: everything added for inner pages
- `assets/images/`: hero, 4 bottle PNGs, `lifestyle-unused.jpg` (used on PDP gallery + Our story)

## Design rules (match the approved design exactly)
- Colours: navy `#36438A` (primary), card scale `#3D4D8A` → `#6573A1` → `#8A9CBE` → `#B3C0DB` (lavender), muted copy `#5F6C9E`.
- Type: DM Sans for everything; display headlines weight 500 with tight tracking (`-0.065em`). Fraunces *italic* for accents only ("you.", the hero card quote, the 01–04 numbers, "small things, daily.").
- Eyebrows: 12–13px, bold, uppercase, `letter-spacing: .2em`.
- Logo is the wordmark `renavital.` in DM Sans 700; the dot is `#8E9FD3` in the header, navy elsewhere.
- Breakpoints: 960px (stack hero / standard / footer, 2-col products) and 560px (1-col products and cells).
- Keep it accessible: real buttons and links, aria-labels on icon buttons, text contrast ≥ 4.5:1.

## Products
| Code | Name | Price | Category | Card colour |
|---|---|---|---|---|
| R+ | Daily Multi+ | R349 | Daily health | `#3D4D8A` (Bestseller) |
| GW | Glow Within | R395 | Beauty | `#6573A1` (New) |
| CR | Calm + Restore | R329 | Stress + sleep | `#8A9CBE` |
| GD | Gut Daily | R379 | Gut health | `#B3C0DB` |

## Open items / next steps
- ALL product copy, ingredient amounts, prices, reviews and policies are PLACEHOLDERS, to be replaced with the client's approved label copy and claims (SAHPRA).
- Hero photo is a stand-in; swap in the original when supplied. Confirm brand typefaces (DM Sans + Fraunces matched by eye).
- Contact email `hello@renavital.co.za` and WhatsApp are placeholders (WhatsApp/email cards show a demo toast).
- Live build: real PayFast, courier API, email provider, Supabase backend + admin per the proposal.
