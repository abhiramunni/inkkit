# InkKit — Fountain Pen Ink, Nibs & Paper, Sorted

A warm writing-desk companion for fountain pens. One self-contained HTML file, no backend, no signup — everything is saved in your browser's localStorage only.

**Live:** https://abhiramunni.github.io/inkkit/

## What it does

1. **Will this trio behave?** — Pick a nib (EF to stub), ink wetness and paper type. InkKit gives a plain-words verdict (too wet / rich / good match / a little dry / too dry), an approximate line width, a rough dry time and a flow score, with a live ink-stroke preview.
2. **What does a page cost?** — Bottle size and price, fill size, pages per fill, pages per day and cartridge price become cost per page, fills per bottle, cost per fill, how long the bottle lasts, and what you save versus cartridges over 100 fills.
3. **Your ink shelf** — Bottles with colour swatches, ml left, price per ml, low/old flags (open over two years = use first), family filters, a colour-river filter strip, add/remove, and a dearest-ink ledger line.
4. **Pens and their cleanings** — Each pen knows its ink type: standard 28 days, shimmer 14, pigment 10, iron-gall 7. Overdue pens are flagged; one tap marks a pen cleaned.
5. **Writing log** — Log pages by nib; words are estimated (EF ~380 down to stub ~200 words per A5 page) with running totals and a copyable summary.
6. **Desk guides + nib quiz** — Six short care lessons and a six-question knowledge check with a saved best score.

Plus: a cinematic nib intro (tap to skip, quick on return visits), a 3-step coach tour, removable sample data, and a two-tap erase.

## Worked examples (hand-checked)

- Medium nib + normal ink + smooth premium paper → **Good match**, 0.6 mm line, about 9 seconds to dry, flow 4/7.
- Broad nib + wet ink + cheap absorbent paper → **Too wet for this paper** (feathering and bleed-through).
- Extra-fine + dry ink + cotton paper → **Too dry — will skip**.
- A 50 ml bottle at ₹1,450, 0.8 ml fills, 12 pages per fill → 62 fills, 750 pages, **₹1.93 per page**, ₹23 per fill, about 188 days at 4 pages a day. Against ₹45 cartridges that saves about ₹22 a fill, ₹2,180 over 100 fills.
- Sample shelf: 4 bottles, 113 ml left, ₹3,810 spent; dearest is Terracotta Dusk at ₹33/ml.
- Sample pens: the Walnut Stub (shimmer ink, cleaned 20 days ago) is 6 days overdue.

## Honest limits

Line widths, dry times, words per page and cleaning intervals are sensible estimates, not measurements. Your nib, hand, ink batch and paper will have the final word — test on the last page first.

## Tech

Single `index.html` (Fraunces + Inter, warm ivory/espresso/bronze editorial palette, Ken Burns photography), two AI-generated warm-editorial photos (`inkkit-hero.webp`, `inkkit-flatlay.webp`), inline SVG icons, localStorage key `inkkit_v1`. Headless jsdom QA in `qa-test.js`.

## Licence

MIT — see `LICENSE`.
