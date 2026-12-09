---
name: <Product> — <surface>
description: <One line: ground, brand-dark, accent, and what the page shows.>
colors:
  page: "<light value> / dark <value>"
  page-alt: "<value> / dark <value>"
  surface: "<value> / dark <value>"
  ink: "<value> / dark <value>"
  muted: "<value> / dark <value>"
  line: "<value> / dark <value>"
  brand: "<accent, the 10>"
  band: "<brand-dark, the 30, visibly the brand>"
typography:
  sans: "<family, variable, self-hosted>"
  mono: "<matching mono, weights used>"
---

# Design system: <Product> — <surface>

Tokens live in code; this file explains them and is the contract every change is checked against.
Sources: `<tokens.css>` (raw palette), `<semantic.css>` (roles per theme), `<@theme or utilities>`
(the only names components may use). `<design-tokens.test.ts>` fails on anything outside them.

## North star: "<name>"

<Two or three sentences about the real world the product lives in, and what that means for the details:
which photographs, what the mono labels look like, what is never shown.>

## Named rules

**Locked Palette.** <Where colors come from; how new tints are derived; the only raw-color exceptions.>

**60-30-10.** 60: <ground roles>. 30: <band and where it appears, few places>. 10: <accent roles>.

**Three Voices.** <Display/heading voice> speaks. <Sans> explains. <Mono> labels: <list>. Never body copy in mono.

**Real Evidence.** <What media is allowed: real photos, real product screens, the hero video.>

**Earned Shadow.** <Flat at rest; where shadows appear; never border plus heavy shadow.>

**Status Means Something.** <Where status colors may appear, and the status indicator style (icon + color + text).>

**No Pills.** No tinted `rounded-full` capsule, with or without a dot, for version, status, category or label.

**Theme Parity.** Every change is checked in <themes>, <locales>, at 390px and 1440px.

## Rejected by the owner

<Date — what was rejected — why. Example: 2026-01-01 — grid background in the hero — reads as a template.>

## Type scale

| Name | Size | Use |
|---|---|---|
| `xs` | 13px | captions, mono labels, meta |
| `sm` | 14px | secondary text, nav, buttons |
| `base` | 16px | body |
| `md` | 18px | leads |
| `lg` | 22px | block titles (h3) |
| `xl` | 28–38px | section titles (h2) |
| `display` | 44–80px | hero title |

## Space, radius, layers, motion, layout

- Space: <4px grid; section padding>.
- Radius: <3–4 values and their uses>.
- Layers: <named z-index scale>; never a bare number.
- Motion: <hover duration and curve; press; reveal>. All motion respects `prefers-reduced-motion`.
- Layout: <container widths>; titles and content share the left edge. Breakpoints: <3–4 values>.

## Components

- **Header.** <...>
- **Hero.** <...>
- **<Signature component>.** <...>
- **Status indicator.** <icon per state, color, label, optional side bar>
- **Consent bar.** <...>

## Do and don't

- **Do** derive every new tint from a token.
- **Do** use `tabular-nums` for every figure that changes.
- **Do** check every change in every theme at 390 and 1440 px.
- **Don't** add colors, fonts or copy outside the tokens and the locale files.
- **Don't** use pills, eyebrows, ordinal section numbers or glow outside the hero.
