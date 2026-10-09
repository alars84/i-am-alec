# i am alec

Alec's personal site, built with [Astro](https://astro.build) and deployed on Vercel.

## Run it locally

```sh
npm install
npm run dev      # http://localhost:4321 (drafts visible)
npm run build    # production build into dist/ (drafts hidden)
```

Needs Node 22.12 or newer.

## Where things live

| To change…                          | Edit                                  |
| ----------------------------------- | ------------------------------------- |
| Intro, hero tiles, interests, links | `src/data/site.ts`                    |
| Things you've built/made/written    | `src/content/work/*.md` (one per piece) |
| Photos                              | `public/images/work/`                 |
| Colors, fonts, type scale           | `src/styles/global.css`               |
| Hero tile animation                 | `src/components/TileWord.astro`       |

## Add a piece of work

Create `src/content/work/my-thing.md`:

```md
---
title: My thing
kind: built          # built | created | written
summary: One sentence about it.
date: 2026-10-09
cover: /images/work/my-thing.jpg   # optional, put the file in public/images/work/
coverAlt: What the photo shows
link: https://example.com          # optional
linkLabel: Try it
featured: false      # true makes the card wide and puts it first
draft: false         # true = only shows in `npm run dev`
---

Anything you write here becomes the piece's own page at /work/my-thing/.
```

## Deploy

Push to `main` and Vercel rebuilds the live site. Other branches get preview URLs.
