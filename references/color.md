# Color

## Locked palette

- Every color in components comes from a semantic role. No hex, `rgb()`, `hsl()` or `oklch()` outside the token file, and no default framework palette names (`bg-blue-500`).
- To get a new tint, derive it: alpha on a token (`bg-brand/8`), `color-mix(in srgb, var(--brand) 7%, var(--page))`, or a gradient between two tokens.
- Third-party logo colors are the only exception. They live in one isolated file.
- A page-specific exception (for example a messaging-app green on one contact button) must be named in `DESIGN.md` as an exception.

## 60-30-10

| Share | Role | Typical use |
|---|---|---|
| 60 | Ground | Page background, alternate section background, surfaces |
| 30 | Brand-dark band | A few chosen sections (a flow, the closing CTA + footer), the mobile menu panel, an app sidebar, a login side panel |
| 10 | Accent | Primary buttons, links, focus rings, mono labels, small markers |

Rules that came from rejected attempts:
- **The 30 must read as the brand.** Near-black slate (`#020617`) reads as black, not blue. Mix the brand's deepest shade toward slate, for example `color-mix(in srgb, var(--primary-900) 72%, var(--slate-950))`, and check that it looks blue at a glance.
- **Use few bands, chosen on purpose.** Four dark bands that cut the page at regular intervals read as a template. Two or three, each with a reason.
- **Measure it.** At the end, measure the share of page height that is the 30 band. In production, 22–26% read well for a landing page with a 7–8% alternate light ground.
- **In a work app, be discreet.** The 30 goes in chrome (sidebar, mobile menu, login panel), never behind data. The 10 goes on the primary action, selection and focus only.

## Dark theme

- The dark theme is a design decision, not an inversion. A strong pattern: the light theme's brand-dark becomes the dark ground ("brand night"), while the text and accent stay recognizable.
- Every role has a value in each theme. Check contrast in each: text 4.5:1, large text and UI parts 3:1.
- The band can stay the same in both themes. Then it needs a visible edge against the dark ground, using a border or a slightly lighter tone.

## Status colors

- Success, warning, error and info mean a state: stock, loan, build, payment. They never decorate icons, card borders or section accents.
- Each status needs an **ink** token per theme for text on the page (darker in light, lighter in dark) that passes 4.5:1. The raw status color is often too light for text on white.
- Color is never the only signal (WCAG 1.4.1). See status indicators in `components.md`.
- **Window dots exception.** The three dots of a window frame (close, minimize, maximize) may use error/warning/success. They are an established pictogram, not a status. Name this exception in `DESIGN.md`.

## Glow and gradients

- Use at most one glow on a page, behind the hero media in the brand color, soft and slow. A glow on cards, buttons or section backgrounds is slop.
- The hero ground may carry two soft brand washes (large radial gradients at low alpha). Never use a grid or graph-paper texture, noise or "aurora" blobs in several colors.
- In high contrast, every gradient and glow becomes transparent.
