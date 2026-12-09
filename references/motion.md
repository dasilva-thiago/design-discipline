# Motion

Motion explains a change or confirms an action. It never decorates. A work app used all day needs less motion than a landing page.

## Defaults

| Kind | Duration | Curve | Properties |
|---|---|---|---|
| Hover (cards, links, tiles) | 350–500 ms | `ease-soft` (for example `cubic-bezier(0.22, 1, 0.36, 1)`) | color, border-color, opacity, small transform |
| Intent delay on cards | 75 ms before the hover starts | — | — |
| Button press | 100–150 ms | ease-out | `translateY(1px)` or `scale(0.98)` |
| Entrance (hero) | 500–700 ms, staggered 60–90 ms | ease-out | opacity + `translateY(12–16px)` |
| Reveal on scroll | 500–600 ms, staggered children | ease-out | opacity + `translateY(12px)` |
| Dialog and panel | 200–250 ms | ease-out | opacity + scale(0.98) or translate |

Animate only `transform` and `opacity`. Never animate `width`, `height`, `top` or `box-shadow` on scroll.

## Reveal on scroll

- Use one `IntersectionObserver` for the whole page over `[data-reveal]` and `[data-stagger]` elements. It sets `data-shown` once and unobserves.
- Gate the hidden state behind a flag on `<html>` (`data-motion`) set by the pre-paint script, plus `@media (prefers-reduced-motion: no-preference)`. Without JavaScript or with reduced motion, nothing is ever hidden.
- **Safety net:** if the app has not hydrated after about 4 s, the pre-paint script removes the flag so content never stays invisible.
- Reveal sections, not every paragraph.

## Count-up

- Count each hero figure up once, when it enters the viewport, over 1–1.5 s with ease-out. Use `tabular-nums`.
- Keep the final value in a screen-reader-only span. Hide the animated span from assistive technology.
- Under reduced motion, show the final value at once.

## Glow

- Use one soft brand glow behind the hero media. It may breathe slowly (8–12 s cycle, small opacity change). It stops under reduced motion.

## Video

- The hero video autoplays muted only when reduced motion is not requested, and it has a visible pause button. Other videos start on click.
- A paused video shows a poster, not a black frame.

## Checklist

- [ ] Everything is visible and static with `prefers-reduced-motion: reduce`.
- [ ] Nothing shifts layout while animating (CLS stays at 0).
- [ ] No motion runs on content the user did not scroll to or act on.
- [ ] Hover effects are disabled on touch devices (`@media (hover: hover)`).
