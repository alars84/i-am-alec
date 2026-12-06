import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Everything you've built, created or written lives in src/content/work/.
// Add a new Markdown file there and it shows up on the home page.
const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: z
    .object({
      title: z.string(),
      // built = software/tools, created = art/photos/objects, written = essays/posts/stories
      kind: z.enum(['built', 'created', 'written']),
      summary: z.string(),
      date: z.coerce.date(),
      // Path under /public, e.g. "/images/work/lets-draw.jpg". Optional.
      cover: z.string().optional(),
      coverAlt: z.string().optional(),
      // Where the thing lives on the web, if anywhere.
      link: z.string().optional(),
      linkLabel: z.string().optional(),
      featured: z.boolean().default(false),
      // Drafts show up while you run `npm run dev` but never on the live site.
      draft: z.boolean().default(false),
    })
    // A cover is content, so it needs alt text. Use coverAlt: "" only for a purely decorative image.
    .refine((data) => data.cover === undefined || data.coverAlt !== undefined, {
      message: 'Add coverAlt describing the cover image (or coverAlt: "" if it is purely decorative).',
      path: ['coverAlt'],
    }),
});

export const collections = { work };
