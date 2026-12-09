# AI slop catalog

Patterns that make an interface look generated. Each was found in real projects and rejected. Look for them in every review and replace them as shown.

| Pattern | Why it reads as generated | Replace with |
|---|---|---|
| Pill or badge capsule for version, status or label (tinted `rounded-full`, often with a colored or pulsing dot) | The single most common generated detail | Version as plain mono text; status as icon + color + text (`components.md`) |
| Blue + violet palette, often as a gradient | The default pairing of generated UI | One brand hue with its own dark shade; status colors only for states |
| Default framework shadows (`shadow-sm/md/lg` copied 1:1) | No decision was made | Three custom shadow levels, used only on state |
| Poppins + Inter, or any two unrelated geometric sans fonts | The default pairing | One family with a matching mono |
| Icons in colored tiles, each tile a different color ("rainbow icons") | Color without meaning | Neutral icons in the text color |
| Colored top or bottom borders to tell cards apart | Decoration pretending to be categorization | Same card style; a label or a heading carries the difference |
| Eyebrow or kicker above headings in caps ("WELCOME TO", "FEATURES") | Template structure | The heading alone, left-aligned |
| Ordinal section numbers ("01 Projects") | Template structure | Plain headings |
| Glow blobs, aurora gradients, radial "light" behind cards | Decoration standing in for content | At most one brand glow, behind the hero media |
| Grid or graph-paper background texture | Generic "technical" look | Flat ground, or two soft brand washes in the hero |
| Stock photo under a color filter in a huge hero card | No real evidence | Real photo or real product video; operational content first in apps |
| Illustrated empty states with sparkles (✦) | Decoration | One sentence and the next action |
| "Tip" banner repeating the page subtitle | Filler | Remove; contextual help only where needed |
| Logo repeated inside the hero next to the header logo | Filler | The logo once, in the header |
| Vague microcopy ("Use the side menu to…", "Unlock the power of…") | Filler | A specific sentence about what the screen does; get the owner's approval |
| Near-black bands (`slate-950`) used as the "brand color" | Reads as black, not as the brand | A visibly brand-colored dark shade |
| Every section built as "title + grid of text with thin lines" | Monotone, reads as documentation | Varied rhythm and 2–3 signature components |
| Floating pill navigation with an icon per link and a glow | Template look | A plain sticky header with a few text anchors |
| Gradient text in headings | Template look | Solid ink color |
| Invented numbers ("10k+ users", "99.9% uptime") | Unverifiable | Real figures from the product, or none |
| A destructive action as heavy as the primary action | Careless hierarchy | Move it to a menu or make it a quiet secondary |

## Review routine

1. Open the before slices. Mark every pattern from this table, with its location.
2. For each mark, record the replacement in the plan before changing anything.
3. After the change, open the same slices again and confirm each mark is gone in every theme.
