# design-discipline

An agent skill for designing and redesigning web interfaces that look authored, not generated.

It packages a method that came out of two production redesigns, a developer portfolio and the landing page and app of a system in daily use at a school. The method has three parts:

- **A written design contract.** `DESIGN.md` names the rules and records what the owner rejected.
- **A closed token system enforced by a test.** No raw colors, arbitrary values, numeric z-index or pills.
- **Owner checkpoints.** A small mockup is approved before the style spreads, and the before/after is approved at the end, with sliced screenshots in every theme and at phone and desktop widths.

It also carries a catalog of generic "AI slop" patterns with their replacements, a researched alternative to status pills, and the engineering traps that cost real debugging time.

## Install

The skill is the folder itself: `SKILL.md` at the root, references loaded on demand.

```bash
# Claude Code, personal skills
git clone https://github.com/dasilva-thiago/design-discipline ~/.claude/skills/design-discipline
```

Then ask for it by name ("use design-discipline to redesign this page"), or let the agent pick it when you ask to design, redesign or review an interface.

## License

MIT. See [LICENSE](LICENSE).

## Contents

```text
SKILL.md                     workflow, non-negotiables, when to ask the owner
references/
  contract.md                DESIGN.md structure, named rules, token layers, decisions table
  color.md                   locked palette, 60-30-10, dark theme, status colors, glow
  type-and-layout.md         three voices, type scale, headings, containers, hero, rhythm
  components.md              status without pills, tags, buttons, media frames, navigation, cards
  motion.md                  hover, reveal, count-up, reduced motion
  slop.md                    catalog of generated-looking patterns and replacements
  pitfalls.md                fixed menus, scroll lock, masks, CSP, deploy output, test traps
  verification.md            screenshots, measurements, token test, e2e checklist
templates/
  DESIGN.md                  design contract skeleton
  PLAN.md                    multi-session redesign plan skeleton
scripts/
  shots.mjs                  sliced full-page screenshots per theme and width (Playwright)
```

## Screenshot script

```bash
npm i -D playwright pngjs && npx playwright install chromium
node scripts/shots.mjs http://localhost:4173/ shots/home 390 dark 1800 theme
```

It writes `shots/home_0.png`, `shots/home_1.png`, … and prints the page height. Open only the slice you are reviewing.
