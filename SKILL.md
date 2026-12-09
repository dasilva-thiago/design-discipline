---
name: design-discipline
description: Design, redesign or review a website or app interface with a written design contract, a closed token system enforced by a test, owner checkpoints, and a hard ban on generic AI-generated patterns (pills, glow blobs, icon tiles, eyebrows, rainbow icons, grid backgrounds). Use when building or restyling a landing page, portfolio, product site or app screen, when writing a DESIGN.md, when migrating a site to a new stack without losing its design, or when the owner says a page looks generic, bland or "AI-made".
---

# Design discipline

A working method for interfaces that look authored, not generated. It came out of two production redesigns: a developer portfolio and the landing page and app of a system used at a school. Every rule here exists because breaking it was rejected by the owner at least once.

The method has three parts:
1. **A contract.** `DESIGN.md` names the rules, and the tokens in code are the only values that exist.
2. **Checkpoints.** The owner approves a small mockup before the style spreads, and approves the before/after at the end.
3. **Enforcement.** A test fails on any value outside the tokens; sliced screenshots and e2e checks prove the result.

## Stance

- **Real evidence over decoration.** Show the real product, real photographs and real numbers. Do not use illustrations, stock photos, mock dashboards or invented figures.
- **Few accents, chosen places.** Color, glow, motion and shadow are each used in one or two deliberate places, not everywhere.
- **Every rule holds in every theme.** Light and dark (and high contrast, if the site has it), every locale, at 390 px and 1440 px.
- **The owner decides taste; you decide craft.** Palette, fonts, copy, version numbers, pushing and deploying belong to the owner. Spacing, states, accessibility and robustness are yours to get right without asking.

## Workflow

Run the phases in order. Never apply a new style to the whole page before the owner has approved it on a small part. That mistake cost a full session once.

| Phase | What happens | Ends with |
|---|---|---|
| 0. Audit | Take "before" screenshots: every page, both themes, 390 and 1440 px, sliced (see `scripts/shots.mjs`). List problems with evidence: what, where, measured value. Measure page height and the CSS metrics in `references/verification.md`. | A diagnosis table |
| 1. Contract | Write or update `DESIGN.md` from `templates/DESIGN.md`: north star, named rules, tokens. Put every open question in a decisions table with a recommendation. | Owner answers the decisions |
| 2. Mockup | Apply the contract to the hero and two sections only (on a site) or two key screens (in an app). Both themes, both widths. | **STOP. Owner approves.** |
| 3. Roll out | Section by section or screen by screen, one small commit each. Add the token test early (`references/verification.md`). | All sections done |
| 4. Motion | Entrance, reveal and feedback only where it helps (`references/motion.md`). | Reduced motion verified |
| 5. Robustness | Long text, empty and huge data, both locales, layout shift, mobile menu, keyboard, axe. | Green tests |
| 6. Verify | Take "after" screenshots identical to phase 0, compare them, and measure height and accent share again. | **STOP. Owner approves.** |
| 7. Clean up | Remove dead code and old stack leftovers, update the docs, keep AI working files out of git. | Handoff notes |

Write the plan before phase 0 from `templates/PLAN.md` when the work spans more than one session. It needs session rules, decisions, phases with stops, and acceptance criteria. Keep a handoff file so the next session starts with full context.

## Non-negotiables

Each has a full explanation in the references.

1. **No pills.** A tinted `rounded-full` capsule, with or without a dot, is never used for a version, status, category or label. A version is plain monospace text. Status uses icon + color + text (`references/components.md`).
2. **Locked palette.** Colors come only from tokens. New tints are derived with alpha or `color-mix()` from tokens, never a new hex (`references/color.md`).
3. **60-30-10.** 60 is the ground, 30 is a visible brand-dark band used in few chosen places, 10 is the accent on actions, links and focus. Measure the 30 share at the end.
4. **Status colors only where there is a state.** Green, amber and red mean something. They never decorate icons, borders or cards.
5. **Three voices.** A display or heading voice, a reading voice and a monospace label voice. Mono labels tags, numbers, versions and URLs, and is never used for body copy (`references/type-and-layout.md`).
6. **Headings without decoration.** Section titles are left-aligned, with no ordinal numbers ("01 Projects") and no eyebrow above them.
7. **Full-screen hero.** The hero fills the first viewport at 1440×900 and 390×844, with the title and primary action visible without scrolling. It shows the real product.
8. **Earned shadow.** Surfaces are flat at rest. A shadow is a response to state (hover, raised media, menus), never a heavy shadow plus a border on the same card.
9. **Copy is locked.** Reorganize where content appears freely. Rewrite text only after showing the before and after and getting approval.
10. **Nothing from the AI slop catalog** (`references/slop.md`).

## Ask or decide

Ask the owner, with a recommendation as the first option:
- the palette, fonts, the brand accent, and dark-theme strategy;
- copy changes, version numbers and changelog entries;
- removing a section or feature;
- pushing, merging to the default branch, deploying, deleting files.

Decide and mention: spacing, radius and type scale values inside the contract; component states; accessibility fixes; test additions; file organization.

When the owner rejects something, record the rejection in the plan or `DESIGN.md` as a rule with the reason, so no later session proposes it again.

## Before you call a phase done

- [ ] Screenshots of the changed area in every theme at 390 and 1440 px, opened slice by slice.
- [ ] Typecheck, unit tests (token and architecture tests included), e2e with axe in each theme, build: all green.
- [ ] No layout shift on load; no horizontal scroll at 390 px.
- [ ] Reduced motion leaves everything visible and static.
- [ ] No pill, no raw color, no arbitrary value, no numeric z-index, no inline style.
- [ ] Engineering traps in `references/pitfalls.md` checked for anything fixed, sticky, masked or animated.

## References

| File | Read when |
|---|---|
| `references/contract.md` | Writing `DESIGN.md`, naming rules, structuring tokens |
| `references/color.md` | Choosing or applying palette, 60-30-10, themes, status colors |
| `references/type-and-layout.md` | Type scale, voices, containers, hero, section rhythm, headings |
| `references/components.md` | Status indicators, tags, buttons, media frames, menus, cards, consent bar |
| `references/motion.md` | Hover, reveal, count-up, entrance, reduced motion |
| `references/slop.md` | Reviewing a page for generic AI patterns and their replacements |
| `references/pitfalls.md` | Fixed menus, scroll lock, masks, sticky headers, test flakiness |
| `references/verification.md` | Screenshots, token test, CSS metrics, e2e checklist |
| `templates/DESIGN.md` | Starting a design contract |
| `templates/PLAN.md` | Starting a multi-session redesign plan |
| `scripts/shots.mjs` | Taking sliced full-page screenshots per theme and width |
