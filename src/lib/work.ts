import { getCollection } from 'astro:content';

// Drafts appear in `npm run dev` only. Newest first, featured pieces lead.
export async function getWork() {
  const entries = await getCollection('work', ({ data }) => import.meta.env.DEV || !data.draft);
  return entries.sort((a, b) => {
    if (a.data.featured !== b.data.featured) return a.data.featured ? -1 : 1;
    return b.data.date.getTime() - a.data.date.getTime();
  });
}
