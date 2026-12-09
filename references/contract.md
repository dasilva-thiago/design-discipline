# The design contract

`DESIGN.md` is the contract every change is checked against. Tokens live in code; `DESIGN.md` explains them, names the rules and records what the owner rejected.

## Where it lives

- At the root of the project that owns the interface.
- It is a working file for people and agents. If the owner does not want AI working files in the public repository, list `DESIGN.md` in `.gitignore` and keep it local. Ask once, then follow the answer.

## Structure

1. **Front matter.** Name, one-line description, and the color, type, radius and spacing tokens in YAML. The values must match the code.
2. **Sources.** Which files hold the tokens and which test enforces them. Example: `tokens.css` holds the raw palette (generated, do not edit), `semantic.css` holds roles per theme, the `@theme` block holds the only Tailwind names that exist, and `design-tokens.test.ts` fails on anything else.
3. **North star.** One named image of the real world the product lives in, in two or three sentences. Examples:
   - "The Workbench Ledger" for a developer who fixes real equipment;
   - "The loan counter" for a school asset system.

   The north star decides the details: monospace labels that look like asset tags, photographs of real use, no illustrations.
4. **Named rules.** Each one is a bold name, then one short paragraph: what is allowed, what is not, and the exception if any. Names make rules easy to cite in reviews ("this breaks Earned Shadow").
5. **Scales.** Type, space, radius, layers (z-index), motion, layout widths, breakpoints.
6. **Components.** One short entry per signature component: what it is made of and where it appears.
7. **Do and don't.** Five to eight lines each, concrete.

## Named rules that held up in production

Adapt the wording to the project. Keep the intent.

- **Locked Palette.** Colors come only from tokens. New tints come from alpha, `color-mix()` or gradients between tokens. The only raw colors allowed outside the token file are third-party logo colors, isolated in one file.
- **60-30-10.** Ground 60, brand-dark band 30, accent 10, with the exact roles listed.
- **Marker.** The accent fill is a highlighter, not a paint bucket: one filled accent element per viewport region.
- **Three Voices.** Display speaks, sans explains, mono labels.
- **Real Evidence.** Real photographs and real product screens only.
- **Earned Shadow.** Flat at rest; shadow as a response to state.
- **Status Means Something.** Status colors only where a state exists.
- **No Pills.** No tinted `rounded-full` capsule for version, status, category or label.
- **Theme Parity.** Every change is checked in every theme, every locale, at 390 and 1440 px. In high contrast, decoration drops away: shadows and gradients become transparent, borders become solid, the accent becomes the high-contrast color.

## Token layers

Use three layers so a second consumer (an app in plain CSS, a second site) can share the palette without sharing a framework:

1. **Raw palette** (`tokens.css`): brand scale, neutrals, status. Plain CSS variables, framework-free. If another project owns the brand, generate this file from that project with a sync script and never edit it by hand.
2. **Semantic roles** (`semantic.css`): `--page`, `--page-alt`, `--surface`, `--ink`, `--muted`, `--line`, `--brand`, `--band`, `--on-band`, status inks, layer names. Defined once per theme (`[data-theme="dark"]`).
3. **Framework names** (`@theme` in Tailwind v4, or utility classes): map roles to the names components may use. Components never see layer 1.

## Decisions table

Every open question goes in a table before work starts. Each row has a number, the question and a recommendation with the reason, plus the alternative. When the owner answers, replace the row with the decision and its date. Example rows:

| # | Question | Recommendation |
|---|---|---|
| D1 | Which colors for 60-30-10? | Ground: near-white / brand night. 30: the brand's deepest blue mixed toward slate, visibly blue. 10: brand blue on actions only. |
| D2 | Fonts? | One sans family with a matching mono (for example IBM Plex Sans + Mono): one look, a mono voice for labels. |
| D3 | Motion library? | CSS + IntersectionObserver; no animation library for a landing page. |
