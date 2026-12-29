# AQUA information pages

The following public routes use the existing landing styles:

| Route | Content |
| --- | --- |
| `/aqua-faq` | Only the home sections `escrow`, `personas`, and `ayuda`, from “Escrow acelerado” through “Las dudas honestas”, including all six expandable answers. No navigation, hero, tutorial, contact form, final CTA, or Turnstile script. |
| `/aqua-terms-and-conditions` | The existing terms of service, with the same Spanish default and `?lang=en` translation. Language links stay on the AQUA route. |
| `/privacy-policy` | The owner-provided seven-section privacy policy, dated December 26, 2026. Spanish by default; `?lang=en` selects the English translation. |
| `/aqua-privacy-policy` | The same bilingual privacy policy. Language links stay on the AQUA route. |

The original `/terms-and-conditions` content is unchanged. Both terms routes
share `app/terms-and-conditions/terms-page.tsx`. Both privacy routes share
`app/privacy-policy/privacy-page.tsx` and `privacy.ts`; they reuse the terms
renderer and its ES/EN toggle, including its image-only contact address.
The FAQ uses the home component's `only="faq"`
variant so its sections and answers stay in sync with the home page.

Legal pages use `app/components/support-email.tsx` and the existing
`public/support-email.svg`: the contact address is displayed as an image,
not a plain-text email or `mailto:` link in the HTML.

## Shared home and FAQ copy

The escrow section is labeled “Escrow acelerado” and headed “P2P SEGURO Y
RAPIDO”. Its description explains the Fast option and high-scoring operators.
The spending-limit answer describes a starting limit of USD 100 per month,
increasing with each user's score and usage up to USD 5,000 per month.

On the home page, the main headline reads “Transferí pesos usando tus BTC o
USDT.” and the final flow step is “El P2P liquida”. The closing CTA reads
“Entrá, depositá y mové Bitcoin.” Other existing KYC copy is unchanged.

The manifest section (“No necesitás pedir permiso para mover tu dinero.”)
uses the same `.lat-shell` content width and centered margins as the adjacent
sections. Do not add a second width constraint to the outer `.lat-manifest`
section: it leaves the inner shell left-aligned on wide screens.

## Verification

Run `npm run lint` and `npm test`. The Playwright suite builds the production
application before testing. `tests/aqua-pages.spec.mjs` covers route content,
ES/EN terms parity, route-preserving language links, identical privacy policies
in both languages, email obfuscation, FAQ exclusions, progressive-limit and Fast
copy, and language switching/question expansion at desktop/mobile widths.
`tests/landing-layout.spec.mjs` also checks manifest heading/paragraph alignment
against the shared shell at mobile, tablet, desktop and wide-screen widths,
and the closing CTA text.

To install the browser needed by the UI tests:

```bash
npx playwright install chromium --only-shell
```
