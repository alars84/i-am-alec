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
| Name, intro, taste lists, links     | `src/data/site.ts`                    |
| Things you've built/made/written    | `src/content/work/*.md` (one per piece) |
| Photos                              | `public/images/work/`                 |
| Colors, fonts, type scale           | `src/styles/global.css`               |
| Pines-and-lake scene                | `src/components/LakeScene.astro`      |

## Add a piece of work

Create `src/content/work/my-thing.md`:

```md
---
title: My thing
kind: built          # built | created | written
summary: One sentence about it.
date: 2026-10-09
cover: /images/work/my-thing.jpg   # optional, put the file in public/images/work/
coverAlt: What the photo shows   # required with a cover ("" only if purely decorative)
link: https://example.com          # optional
linkLabel: Try it
featured: false      # true puts it first in the list
draft: false         # true = only shows in `npm run dev`
---

Anything you write here becomes the piece's own page at /work/my-thing/.
```

## Deploy

Push to `main` and Vercel rebuilds the live site. Other branches get preview URLs.
