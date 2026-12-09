# Verification

## Screenshots

- Use `scripts/shots.mjs` for every capture: `node shots.mjs <url> <prefix> <width> <light|dark> [sliceHeight]`.
- Capture at the checkpoints only: the phase 0 audit, the phase 2 mockup and the phase 6 verification, plus a targeted slice after a fix.
- Use both themes at 390 and 1440 px. Add 768 px when a layout changes at the tablet breakpoint.
- Keep captures in a local folder that is ignored by git (for example `docs/design/shots/{before,after,compare}`).
- Compare before and after slice by slice, and write down what changed and what still fails.
- Captures of a real system use local sample data or a guest mode. Never commit real people's data.

## Measurements

Record these before and after:

| Measure | How |
|---|---|
| Page height per page, theme and width | `document.documentElement.scrollHeight` after scrolling to load lazy content |
| 30 band share | Sum of band section heights / page height |
| Layout shift | `PerformanceObserver` for `layout-shift` during load in e2e; expect 0 |
| CSS spread (apps) | Distinct font sizes, spacing values, radii, z-index values, raw hex and `rgba()`, unnamed shadows, `!important`, breakpoints, durations. Targets: ≤ 8 sizes, ~10 spacing steps, 3–4 radii, ~6 named layers, 0 raw colors |

## Token test

The test reads every component file and fails on anything outside the design system. Adapt the paths and the exempt list. Vitest, Tailwind v4 version:

```ts
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, resolve, sep } from "node:path";
import { describe, expect, it } from "vitest";

const SRC = resolve(__dirname);
// Raw palette (generated) and third-party logo colors are the only files allowed raw values.
const EXEMPT = new Set(["shared/styles/tokens.css", "shared/styles/logos.css"]);

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) return walk(full);
    return /\.(tsx?|css)$/.test(name) && !/\.test\.tsx?$/.test(name) ? [full] : [];
  });
}

const PALETTE = "slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|white|black";
const RULES: [string, RegExp, "css" | "tsx" | "all"][] = [
  ["raw color", /#[0-9a-fA-F]{3,8}\b(?![\w-])|\b(?:rgba?|hsla?|oklch)\(/, "css"],
  ["arbitrary Tailwind value", /(?:^|[\s"'`])!?-?[a-z][\w:-]*-\[[^\]]+\]/, "tsx"],
  // String.raw: in a plain template literal \b is a backspace and \d is "d".
  ["default Tailwind palette", new RegExp(String.raw`\b(?:bg|text|border|ring|fill|stroke|from|to|via|outline|decoration|divide|shadow)-(?:${PALETTE})(?:-\d{2,3})?\b`), "tsx"],
  ["pill", /\brounded-full\b[^"'`]*\bbg-|\bbg-[^"'`]*\brounded-full\b|border-radius:\s*(?:9999|999)px/, "all"],
  ["numeric z-index", /\bz-\d|z-index:\s*-?\d/, "all"],
  ["inline style", /\bstyle=\{/, "tsx"],
];

describe("design tokens", () => {
  const files = walk(SRC).filter((f) => !EXEMPT.has(relative(SRC, f).split(sep).join("/")));
  const violations: string[] = [];
  for (const file of files) {
    const kind = file.endsWith(".css") ? "css" : "tsx";
    const text = readFileSync(file, "utf8").replace(/\/\*[\s\S]*?\*\//g, (c) => c.replace(/[^\n]/g, " "));
    text.split("\n").forEach((line, i) => {
      if (/^\s*\/\//.test(line)) return;
      for (const [name, pattern, scope] of RULES) {
        if ((scope === kind || scope === "all") && pattern.test(line)) {
          violations.push(`${relative(SRC, file)}:${i + 1} ${name}: ${line.trim()}`);
        }
      }
    });
  }

  it("uses only design-system names", () => expect(violations).toEqual([]));
  it("checks every source file", () => expect(files.length).toBeGreaterThan(10));
  it("rules catch known bad samples", () => {
    const sample = (name: string) => RULES.find(([n]) => n === name)![1];
    expect(sample("default Tailwind palette").test('className="bg-blue-500"')).toBe(true);
    expect(sample("pill").test('className="rounded-full bg-brand/10"')).toBe(true);
    expect(sample("pill").test('className="bg-brand/10 px-2 rounded-full"')).toBe(true);
    expect(sample("pill").test('className="rounded-full p-2"')).toBe(false);
  });
});
```

The `pill` rule is strict on purpose. Round icon buttons with no tint (`rounded-full` without `bg-`) still pass. A legitimate exception is added to `EXEMPT` with a comment, never silenced inline.

For a plain-CSS app, use the same idea: scan `.css` files for raw colors, numeric z-index, `font-size` and `box-shadow` values outside `var(--…)`, and `999px` radii with a background; scan template files for `style=`.

## e2e checklist (Playwright)

- [ ] Every public URL answers 200 in its own language; unknown URLs get a real 404; folder URLs without a slash redirect.
- [ ] CSP present on every page, without `unsafe-inline` for scripts.
- [ ] No third-party script before consent, and it loads after.
- [ ] axe has no violations on each page in each theme.
- [ ] Keyboard: tabs follow the arrow keys, dialogs close on Escape and return focus.
- [ ] Mobile menu panel fills the screen below the header, and the header stays in place.
- [ ] Screenshot zoom opens and closes on phones.
- [ ] Layout shift during load is 0.

## Before calling the work done

Run typecheck, the unit tests, the build and e2e, all green. Open the after slices. Present the before and after with the measurements to the owner, and wait for approval before cleanup, version changes, merging or pushing.
