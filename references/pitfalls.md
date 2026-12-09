# Engineering pitfalls

Bugs that cost real debugging time. Check this list whenever you touch anything fixed, sticky, masked, animated or tested in a browser.

## Layout and CSS

| Symptom | Cause | Fix |
|---|---|---|
| A `position: fixed` menu panel is squeezed inside the header or scrolls with it | Ancestors with `backdrop-filter`, `filter`, `transform`, `perspective` or `contain` become the containing block for fixed descendants | Render the panel as a sibling of the header (a fragment or portal), not inside it |
| The sticky header disappears or jumps when a menu or modal opens | Scroll was locked on `body` while `html` has `overflow-x: clip` | Lock scroll on `document.documentElement` (`overflow: hidden`), restore on close |
| The page jumps to the top when a menu opens | `focus()` scrolls the focused element into view | `element.focus({ preventScroll: true })` |
| A shadow on masked media disappears | `mask-image` clips everything outside the mask, including `box-shadow` | Use `outline` with `outline-offset`, or put the shadow on a wrapper without the mask |
| Large figures overflow at 390 px ("+1,971") | Fixed font size for desktop | Responsive size (`text-xl sm:text-2xl`) and `tabular-nums` |
| Tabs are cut off on phones | A single row of tabs wider than the viewport | Grid of N columns on phones, a row from `sm` up |
| Empty space above the hero title on phones | `min-height: 100svh` applied at every width | Apply the full-height rule only from `md` up |
| Horizontal scroll on phones | A wide element, often a negative margin or a 100vw element with a scrollbar | `overflow-x: clip` on `html`, and find the element with a quick DOM scan for `scrollWidth > clientWidth` |
| Flash of the wrong theme | Theme applied after hydration | An inline pre-paint script in `<head>` that reads storage and the media query, sets `data-theme`; its hash goes into the CSP |
| Default framework palette slips into components | The token test's pattern never matched | Build regexes from template literals with `String.raw`; in a plain template literal `\b` is a backspace and `\d` is `d`. Add a test that the rule matches a known bad sample |

## Tests and tooling

| Symptom | Cause | Fix |
|---|---|---|
| e2e sees old HTML after a rebuild | The local static server caches compressed responses in memory | Restart the server after every build |
| A locator like `header` matches many elements | Sections contain `<header>` elements too | Scope it: `body > header`, or a role with a name |
| A position test for a sticky header fails only in Playwright | Playwright's `click()` scrolls the element into view first | Click through `element.evaluate(el => el.click())` for that check |
| Screenshots of a long page cost too much to inspect | Full-page captures are huge | Slice them (`scripts/shots.mjs`) and open only the slice in question |
| Tests fail only from one terminal on Windows | Drive-letter case differs (`d:` vs `D:`) and the tool resolves two module graphs | Run from the uppercase drive path |

## Security and build

- With a hash-based CSP, every inline script needs a hash. Inject the hashes after the build from the final HTML. Never add `unsafe-inline` to `script-src`.
- Load no third-party script (analytics, tag managers) before consent. Prove it in an e2e test.
- Never set user content through `innerHTML`. Sanitize rendered Markdown with DOMPurify into a DOM fragment and mount it with `replaceChildren`.
- A prerendered site needs a real 404. Turn the prerendered `/404` into `404.html`, and remove any SPA fallback, so unknown URLs do not answer 200.
- **Changing the build output folder breaks the deploy.** When you move a stack (for example Astro `dist/` to React Router `build/client`), pin the output folder in the host's config file in the repository, such as `wrangler.jsonc` for a Cloudflare Worker. Verify it with a dry run before pushing.
- GitHub's language bar updates some time after a push. It can show a removed language for a while.
