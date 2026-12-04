# Jong Finance — Website

Professional single-page marketing site for Jong Finance, a Botswana-based responsible lender. Built with plain HTML/CSS/JS — no build step and no dependencies.

## Run it

Open `index.html` in a browser, or serve the folder statically:

```
python3 -m http.server 8000
```

## What's inside

- `index.html` — hero, loan catalogue, Jong Way application steps, Jong Score rate card, ClearCost fees, care cover, hardship policy, FAQ, footer with compliance notes
- `assets/css/styles.css` — brand system (indigo `#282E7F` from the logo, accent blue, gold/silver/bronze tiers), Fraunces display + Inter body type pairing, 4px/REM spacing scale
- `assets/js/app.js` — loan data from the catalogue, interactive repayment calculator (amortised APR + flat-rate SOS, One-Third Rule affordability check), and the "Dumela" chatbot widget
- `assets/img/` — Jong Finance logo marks

## Configuration

Set the real WhatsApp number in one place at the top of `assets/js/app.js`:

```js
const WHATSAPP_NUMBER = "267710000000";
```

All WhatsApp CTAs (nav, hero, calculator, apply panel, footer, and the chatbot's "Talk to a human") use it. The same chatbot flow that runs in the on-site widget is intended to run on that WhatsApp number.

## Design principles applied

Simplify first; typography and hierarchy carry the design (Fraunces headlines anchored against Inter body); one "star" element (the live calculator) with supporting detail rhymed across cards; subtle depth via soft shadows; consistent grid and alignment; sticky nav and floating chat CTA; trust signals (RatePromise, One-Third Rule, ClearCost) placed near the decision points.
