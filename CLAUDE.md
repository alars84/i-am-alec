# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Alec's personal site: a static Astro site (no UI framework, no client-side libraries) deployed on Vercel. Pushing to `main` deploys production; other branches get preview URLs. Requires Node >= 22.12.

## Design

See @DESIGN.md for the visual style. Follow it for any UI work: use the tokens in `src/styles/global.css`, keep the quiet northwoods look, and update DESIGN.md when you add a token or component.

## Commands

```sh
npm run dev      # http://localhost:4321 (drafts are visible)
npm run build    # static build into dist/ (drafts are excluded)
npm run preview  # serve the built dist/
npm run check    # astro check (type-checks .astro/.ts; may prompt to install @astrojs/check, which isn't a dependency yet)
```

There are no tests or linter configured.

## Architecture

- **Content is data-driven.** Personal copy (name, tagline, badge line, intro, "Taste" lists, links) lives in `src/data/site.ts`. Portfolio pieces are Markdown files in `src/content/work/`, validated by the Zod schema in `src/content.config.ts` (`kind` is `built | created | written`; also `featured`, `draft`, optional `cover`/`coverAlt`/`link`). The README documents the frontmatter for adding a piece.
- **All work queries go through `getWork()` in `src/lib/work.ts`.** It filters out `draft: true` entries except under `import.meta.env.DEV`, and sorts featured first, then newest. Both the home page grid and `src/pages/work/[slug].astro` (`getStaticPaths`) use it, so draft visibility and ordering stay consistent. Don't call `getCollection('work')` directly.
- **The `kind` enum is mirrored in several places**: the schema, the `kinds` filter list in `src/pages/index.astro`, the `kindLabel` maps in `WorkCard.astro` and `[slug].astro` (`created` displays as "Made"), and the `--built`/`--created`/`--written` color tokens in `src/styles/global.css` (applied via `.kind-<kind>` classes that set a local `--kind` variable). Adding or renaming a kind means updating all of them.
- **Client JS is minimal and inline in components** (Astro `<script>` tags): the kind filter on the home page toggles `.is-hidden` on cards via `data-kind`/`data-filter`, and announces the visible count in an `aria-live` line. `LakeScene.astro` drifts the clouds and lake ripples with a CSS animation that stops under `prefers-reduced-motion`, and a checkbox under the scene pauses it with CSS `:has()` (no JS). A small script there also leans the clouds and ripples toward a mouse pointer via a `--lean` CSS variable (passive `pointermove` only, so scrolling is untouched; off for touch, reduced motion and when paused). `Base.astro` adds a `js` class to `<html>` inline for progressive enhancement; the filters are hidden without it.
- **Accessibility target is WCAG 2.2 AA.** A `cover` requires `coverAlt` (the schema enforces it; `""` marks a purely decorative image).
- **Styling** (rules in `DESIGN.md`): design tokens (palette, fonts, type scale `--step-*`, `--measure`, `--page`) are CSS custom properties in `src/styles/global.css`; components use scoped `<style>` blocks referencing those tokens. Fonts are self-hosted via `@fontsource` packages.
- Images for work pieces go in `public/images/work/` and are referenced by absolute path (`/images/work/...`) in frontmatter; they are not processed by Astro's image pipeline.
- `astro.config.mjs` still has a placeholder `site: 'https://example.com'`, which feeds canonical and `og:` URLs in `Base.astro`.
