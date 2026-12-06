# Design: Sky Blue Waters (quiet edition)

The visual rules for this site. Follow them for any UI work. Exact values (colors, fonts, type scale) live in `src/styles/global.css` as custom properties: use the tokens, never raw hex codes or font names in components.

## The feel

A northwoods beer label drawn by someone who listens to Hiroshi Yoshimura. Retro Minnesota branding (oval badge, pines, sky-blue water, red and gold) made quiet: lots of empty space, thin lines, light type, slow motion. Calm first, a little playful second. If a change makes a page louder or busier, it is probably wrong.

## Color

| Token | Use |
| --- | --- |
| `--paper` | Page background everywhere. |
| `--ink` | Body text, rules around the badge, link color. |
| `--ink-soft` | Secondary text: meta lines, footer details. |
| `--red` | The accent. The name, the sign-off, `.eyebrow` labels, link hover, focus ring. Use sparingly. |
| `--gold` | Tiny marks only (dots, kind marker for "Made"). Never text: it fails contrast on paper. |
| `--rule` | Hairline dividers between list rows and above the footer. |
| `--sky`, `--lake`, `--pine`, `--pine-deep` | The lake scene only. |
| `--built`, `--created`, `--written` | The small round marker beside each piece of work. |

One accent per view. No gradients, no drop shadows, no tinted card backgrounds.

## Type

- **Shrikhand** (`--font-display`) is for the name in the badge and the "refreshingly alec" sign-off. Nothing else. Never headings.
- **Libre Franklin** (`--font-body`) for everything else. Body is weight 300; titles 300 to 400; 600 only for small labels.
- Labels use the `.eyebrow` class: tiny, 600 weight, `letter-spacing: 0.32em`, uppercase, red.
- Nav and the place line: small, uppercase, `letter-spacing: 0.16em`.
- Sizes come from the `--step-*` scale. `--step-4` is for the name in the badge only. Keep line length near `--measure`.

## Layout and spacing

- Content sits in `.page` (max `--page`, padding `--gutter`). The lake scene is the one thing that runs full width.
- Generous vertical space: sections are separated by roughly 4.5 to 7.5rem (`clamp`), not by boxes or backgrounds.
- Group with hairline rules (`1px solid var(--rule)`), not cards. Lists are ruled rows: title left, summary right, wrapping on narrow screens.
- Centered hero; everything below is left-aligned.
- Every layout wraps cleanly at phone width (flex-wrap, `auto-fit` grids).

## Components

- **`Badge.astro`**: the oval label. 1.5px ink outline, pill radius, name in Shrikhand red, optional spaced caps line under it. Use for the site name and big one-off moments (the 404). One per page.
- **`LakeScene.astro`**: the pines-and-lake band, with two flat `--paper` clouds behind the pines. The picture is decorative (`aria-hidden`). Under it, right-aligned, a small "Pause the clouds and ripples" checkbox in nav-style caps (`--ink-soft`, `accent-color: var(--ink)`). Do not add more scenery elements (no sun, birds, boats, animals) without asking.
- **`WorkCard.astro`**: a ruled row, not a card. Title turns red on hover. Kind shown as a small colored dot plus label. The link sits on the title only (so screen readers hear just the title) and its `::after` stretches over the whole row to keep it clickable.
- **Skip link** (in `Base.astro`): "Skip to content", hidden until focused, then shown top-left as an outline pill.
- **Buttons/links that act like buttons**: outline pill (1.5px ink border, `999px` radius, at least 44px tall) that fills with ink on hover. No solid colored buttons.

## Motion

Slow and optional. The clouds and lake ripples drift together on a 9s ease-in-out loop, and the checkbox under the scene pauses them (WCAG 2.2.2: anything that moves for more than 5 seconds needs an on-page way to stop it). With a mouse (not touch), they also lean a few pixels toward the pointer over 1.2s, clouds more than ripples; the checkbox and reduced motion turn that off too. Pointer effects must never cancel events or block scrolling. Hovers are 0.2s color changes. Nothing bounces, scales or flies in. Every animation must stop under `prefers-reduced-motion` (the global rule in `global.css` handles CSS animations; JS animations must check it themselves).

## Don't

- Don't reproduce real logos, mascots or album art (no Hamm's bear or wordmark, no Yoshimura covers). Borrow the mood, not the marks.
- Don't use emoji as icons; use simple stroke SVG if an icon is truly needed.
- Don't add new fonts or colors without adding a token to `global.css` and a line to this file.
- Don't use Shrikhand for anything but the name and sign-off.

## Origin

Chosen from the design canvas "i am alec — personal site directions" (direction A4, "Still Water + lake scene"), which also holds the louder Hamm's-style original (A) and the other directions explored.
