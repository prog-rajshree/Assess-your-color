# Accessible Color Studio

A single-page tool that checks whether a text/background color combination is readable, using the
official WCAG contrast formula — built for the Digital Heroes assignment.

Pick a text color and a background color, see the contrast ratio and AA/AAA pass-fail results update
instantly, and if the combination fails, get a one-click suggestion for a similar color that passes.

## Live demo

_Add your Vercel URL here after deploying._

## What it does

- **Text and background color pickers** — native color well + hex text input, kept in sync, with inline
  validation (an invalid hex never gets passed up to the rest of the app).
- **Live preview** — a heading and a paragraph rendered in the chosen colors, updating on every keystroke.
- **Contrast meter** — the exact WCAG contrast ratio, shown both as a number and as a needle on a
  1:1-21:1 scale with the three pass thresholds marked.
- **AA Large / AA Normal / AAA results** — each shown with a shape (check or cross) *and* a text label,
  not color alone, so the results are legible for colorblind visitors using the very tool meant to help
  avoid that failure mode.
- **Auto Fix** — when the combination fails AA Normal, click "Suggest accessible color" to get a
  same-hue, adjusted-lightness variant of the text color that passes, with a before/after comparison and
  the new ratio shown before you apply it.

Everything runs synchronously in the browser. There's no backend, no database, no API calls, and no
loading spinners — every result appears the instant you change a color.

## Tech stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS v4
- No other runtime dependencies

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run lint    # ESLint
```

## How the math works

`lib/contrast.ts` implements the WCAG 2.x relative luminance and contrast ratio formulas exactly as
specified ([W3C reference](https://www.w3.org/TR/WCAG21/#dfn-contrast-ratio)), with no shortcuts or
approximations. It's been checked against four known values: black-on-white (21:1), white-on-white
(1:1), and two of WebAIM's published reference ratios (`#777777` on white ~4.47:1, pure blue on white
~8.59:1) - all match to within rounding.

`lib/autoFix.ts` implements the Auto Fix suggestion: it converts the failing text color to HSL, then
walks its lightness up or down in small steps (whichever direction increases contrast against the
background) until the result clears the target ratio. Hue and saturation are never touched, which is
what keeps the suggested color "visually similar" rather than swapping in an unrelated color.

## Project structure

```
app/
├── page.tsx          The entire single-page app
├── layout.tsx         Root layout + metadata
└── globals.css        Design tokens (color, type) and base styles
components/
├── ColorInput.tsx      Color picker + hex field, paired and validated
├── PreviewCard.tsx     Live preview area
├── ContrastMeter.tsx   The ratio readout + threshold scale
├── ResultRow.tsx       One AA Large / AA Normal / AAA result row
├── AutoFixPanel.tsx    The Suggest Accessible Color flow
└── Footer.tsx          Digital Heroes link + developer attribution
lib/
├── contrast.ts          Color parsing + WCAG luminance/contrast math
└── autoFix.ts           The auto-fix suggestion algorithm
```

## Accessibility notes (the tool's own)

- Every input has a real `<label>`; the color swatch button has an `sr-only` label since its visual
  label is shared with the adjacent text field.
- The live preview area has `role="img"` with a descriptive `aria-label`, since a CSS background/text
  color combination otherwise has nothing for a screen reader to announce.
- Invalid hex input sets `aria-invalid` and points to a visible error message via `aria-describedby`.
- Pass/fail results use a checkmark/cross icon plus a text label, not color alone.
- Keyboard navigation works throughout with a visible focus ring; `prefers-reduced-motion` is respected
  for the meter's transitions.

## Deploying to Vercel

1. Push this repo to GitHub.
2. Go to [vercel.com](https://vercel.com) -> **Add New** -> **Project** -> import the repo.
3. Leave all settings at their Next.js defaults (no environment variables needed) and click **Deploy**.

That's the whole process - no backend, no database, no paid services, total cost ₹0.

## Built for Digital Heroes

Built by Rajshree Barman · rajshreebarman317@gmail.com
