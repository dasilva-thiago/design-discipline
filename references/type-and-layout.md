# Type and layout

## Three voices

| Voice | Font | Use | Never |
|---|---|---|---|
| Speaks | Display face, or the sans at 600 with tight tracking (-0.02 to -0.025em) | Hero title, section titles, card titles | Body copy |
| Explains | Sans 400–500, line-height 1.6–1.8 | Paragraphs, leads, UI text | Labels and figures that should look catalogued |
| Labels | Mono 400–500, 12–14 px, 0.05–0.06em tracking, uppercase for tags | Versions, step numerals, scope tags, URLs, asset numbers, states, dates | Paragraphs or headings |

- A family with a matching mono (IBM Plex Sans + Mono, for example) gives one look with three voices. Two unrelated geometric sans fonts (Poppins + Inter) is the most generic pairing there is; avoid it.
- Self-host fonts as variable WOFF2 files and preload the one used above the fold. Load a mono font only in the weights you use.
- Every figure that changes or animates uses `font-variant-numeric: tabular-nums`, so the layout does not jump while it counts.

## Type scale

Keep about 7–8 named sizes. Example that worked:

| Name | Size | Use |
|---|---|---|
| `xs` | 13 px | Captions, mono labels, meta (the minimum for auxiliary text) |
| `sm` | 14 px | Secondary text, navigation, buttons |
| `base` | 16 px | Body |
| `md` | 18 px | Leads, step titles |
| `lg` | 22 px | Block titles (h3) |
| `xl` | 28–38 px fluid | Section titles (h2) |
| `display` | 44–80 px fluid | Hero title, 404 code |

Text smaller than 13 px for anything a person must read is a defect.

## Headings

- Section titles are left-aligned, on the same left edge as the content.
- No ordinal numbers ("01 Projects"), no eyebrow or kicker above the title ("FEATURES", "WHY US"), no gradient text.
- A subsection title belongs inside its block: rule, title, paragraph, stacked. A small title floating in a left column next to unrelated content makes the reading order confusing. It was rejected.

## Containers

- Use one container width for the page (for example 1120 px) with fluid side padding, and a narrow width (about 720 px) for long text and forms. Titles and content share the container's left edge.
- In apps, use the same idea: a narrow width for forms (about 720 px) and a wide one for data (1280–1440 px). The page title, subtitle and actions sit on the same axis as the content. Never put a left-aligned title over a narrow centered column with empty bands on both sides.
- Keep 3–4 named breakpoints. Pairs like 640/641 or 1024/1025 mean someone patched instead of designing.

## Hero

- It fills the first viewport (`min-height: 100svh` minus the header) and its content is centered vertically. On desktop the next section does not peek in. A capped hero that lets the next block show was rejected.
- On phones the title and the primary action are visible without scrolling. Apply the full-height rule only from the tablet breakpoint up, or phones get empty space above the title.
- It shows the real product: a short silent video or a real photograph of it in use. Square media works better beside copy than portrait phone video.
- One claim made of real numbers beats a slogan. For example: "Product, a system in use at X, with N items controlled, more than M tickets handled". Highlight the numbers, count them up once, and keep a screen-reader-only final value.
- The version, if shown, is plain mono text on its own line, never in a capsule.

## Rhythm and length

- Vary the rhythm: text beside media, full-width media, a band, a grid of differentials. Every section built as "title + grid of text with thin lines" reads as documentation.
- Two or three signature components per page carry the identity: a step flow, a window-framed screenshot viewer, a scope-tag list.
- Measure page height before and after. Merging sections and moving secondary detail behind tabs cut 13–22% without cutting text. Aim for about 25% on a bloated page.
- Section padding should be fluid (for example `py-20` to `md:py-28`). Never more than one empty screen between pieces of content.
