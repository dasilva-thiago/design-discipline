# Components

## Status indicators (no pills)

Different states need different colors, but color alone fails WCAG 1.4.1, and a tinted capsule is banned. Professional design systems do it this way:

- **IBM Carbon (status indicator pattern):** icon + shape + color + label. The icon's *shape* changes with severity, not only its color. Shape indicators suit small spaces and dense data.
- **Nielsen Norman Group (indicators in tables):** a distinct icon per state outperforms color alone; avoid similar icons that differ only by color.
- **Oracle and WCAG guidance:** status icons must differ in color *and* shape, and have an accessible name.
- **Dynatrace (status highlight):** a colored vertical line on the edge of the object, always paired with text or a symbol.
- **GOV.UK tag and Atlassian lozenge:** rectangular tinted labels. Atlassian moved its tags to outlines so they do not compete with status. This is the closest thing to a pill; treat it as a last resort.

### Options

| Option | Build | Use for | Verdict |
|---|---|---|---|
| **A. Icon indicator** | 16–18 px icon with a distinct shape per state, in the status color, then the label at 500–600 in the status ink. No background, no border. | Tables, lists, detail panels, cards | **Default** |
| **B. Shape indicator** | 8–10 px geometric shape (circle, triangle, diamond, square) per severity + label | Very narrow columns | Alternative; shapes run out beyond 4–5 states |
| **C. Rectangular tag** | 2 px radius, tinted background, dark text | One header label | Avoid; never `rounded-full` |
| **D. Status bar** | 3 px vertical line in the status color on the left edge of a row or card, together with A | Rows and cards whose state needs action (late, out of stock) | Complement to A, never alone |
| E. Colored text only | Label in the status color | — | Rejected: too weak between states |

### Rules

- Map every state to a color by meaning, not habit. The normal, ongoing state (an open loan, an active order) is info or neutral, not amber. Amber is for "attention soon" (low stock). Red is for "act now" (late, out of stock). Historical states (expired, archived) are neutral.
- The text uses a status ink token that passes 4.5:1 in each theme; the icon passes 3:1 (WCAG 1.4.11).
- The icon is `aria-hidden="true"` when the visible label names the state.
- Build one component (`statusIndicator(state)`) and one stylesheet. Make the token test fail on `border-radius: 9999px` (or `rounded-full`) combined with a tinted background.

## Tags and labels

- **Scope tags:** a `<dl>` where each term is a mono uppercase tag in the accent over a hairline, with the description below.
- **Tech stack:** one mono line separated by middle dots ("TypeScript · Vite · PostgreSQL"), at most two lines. The full list goes elsewhere (a side rail, a dedicated section).
- **Category tag:** square or 4 px corners, mono uppercase, accent fill only if it is the one accent element in that region.
- **Version:** mono text, no frame.

## Buttons

- Have one primary per region (accent fill) and one secondary (outline or band-colored).
- Give a clear press state: move 1 px down or scale to 0.98, in 100–150 ms. Hover is slow and quiet (see `motion.md`). Buttons do not lift and glow.
- An icon, if any, sits before the label and inherits its color.
- A destructive action never sits next to the primary action with the same weight (for example "Sign out" beside "Start").

## Media frames

- **Window frame:** screenshots and secondary videos sit in a simple OS-style window: a top bar in a `--chrome` token, three dots, an optional mono address chip, and an optional caption strip. It gives the page an identity and says "this is the real product".
- **The hero media has no frame.** It blends into the ground: rounded corners, a mask fade at the edges, a soft brand glow behind it, and an outline instead of a shadow (a mask clips shadows).
- **Theme-matched screenshots:** render both versions (`dark:hidden` and `hidden dark:block`) so the screenshot matches the theme. If only dark captures exist, a light version can be derived by inverting lightness in CIELAB while keeping hue and chroma. Replace those with real captures when possible.
- **Zoom on phones:** a screenshot that is unreadable at 390 px gets a tap-to-enlarge control that opens a full-screen dialog.
- **Accessibility:** every informative image or video is a `<figure>` with a specific `alt` (or `aria-label` on the video) and a visible localized `<figcaption>`. The alt describes the visual information; the caption gives context; they never repeat each other.
- **Video:** silent, `playsinline`, a visible pause control, no autoplay under reduced motion, a poster image, `preload="metadata"` (or `none` for videos below the fold that start on click).

## Navigation

- At most 4–5 anchors, plus compact language and theme controls and one CTA. Seven links plus flags plus a CTA in one row is clutter.
- The header is sticky, with a border and blur that appear only after scrolling.
- **Mobile menu:** a full-height panel in the 30 band color, below the header. Render it outside any element with `backdrop-filter`, `transform` or `filter` (see `pitfalls.md`). Lock scroll on `<html>`, trap focus, close on Escape and on navigation, and return focus to the button.

## Cards and panels

- Use a hairline border with no shadow at rest. Never combine a border with a heavy shadow.
- Do not put icons in colored tiles (the "rainbow icon" grid). Icons are neutral and match the text color.
- Do not use colored top or bottom borders on summary cards to tell them apart.
- Empty states are quiet: a short sentence in sentence case and the next action. No decorative illustrations or sparkles.
- Do not use "Tip" banners that repeat the page subtitle.

## Consent bar

Make it a compact bar on the bottom edge that never covers the hero's primary action at 390 px. Load no third-party script before consent. Test this in e2e.

## Author card (personal sites)

Write it in the first person, with a photo, the name as a heading, one sentence and the links. No labels such as "About the author" or "Author's portfolio".
