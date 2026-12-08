# Renavital — homepage demo

Live demo homepage for **Renavital**, a South African supplement brand (Renavital Wellness (Pty) Ltd, Cape Town). Built first in Claude Design, then handed over here as a plain static site.

## Run it
No build step. Open `index.html`, or serve the folder:
```
npx serve .        # or: python3 -m http.server 8000
```

## Structure
- `index.html`: the whole page (top bar, header, hero, marquee, line-up, standard, quote, footer, menu drawer)
- `css/styles.css`: all styles; brand tokens are in `:root`
- `js/main.js`: menu drawer, product filter chips, bag count, marquee loop, newsletter demo
- `assets/images/`: hero photo (blue duotone), 4 bottle PNGs (transparent), `lifestyle-unused.jpg` (spare duotone photo, not placed yet)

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
- Hero photo is a stand-in; swap in the original (woman holding bottle) when supplied, duotoned to match.
- Fonts were matched by eye (DM Sans + Fraunces); confirm the brand typefaces.
- Placeholder links: footer/drawer links, Search, "Download brand PDF", "Explore our standards".
- Bag is in-memory only; no cart drawer or checkout yet.
- Newsletter form is not connected to an email provider.
- Pages still to build: product detail, collection pages, Our story, Our science, FAQs, Contact.
