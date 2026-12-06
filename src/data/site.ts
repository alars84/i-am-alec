// The small stuff you'll edit most often: who you are, what you're into, where to find you.

export const site = {
  name: 'Alec',
  // The name inside the oval badge at the top of the home page.
  tagline: 'i am alec',
  // The small line under the name in the badge.
  badgeLine: 'From the land of sky blue screens',
  // Top-left of every page.
  place: 'Armatage · Mpls',
  // Bottom of every page.
  signoff: 'refreshingly alec',
  title: 'I am Alec',
  description: 'Alec’s corner of the internet: things I’ve built, made and written.',
  intro: 'I make apps, draw most days, and have strong opinions about word games.',
};

// The "Taste" section: four short columns. Keep each list to three or four lines.
export const tastes: { label: string; items: string[] }[] = [
  { label: 'Listening', items: ['Hiroshi Yoshimura', 'Yo La Tengo', 'Animal Collective', 'Donovan'] },
  { label: 'Watching', items: ['SpongeBob SquarePants', 'The Office', 'Hot Rod'] },
  { label: 'Looking', items: ['Monet · Dahl', 'Hiroshi Nagai', 'Delaunay · Goya'] },
  { label: 'Playing', items: ['Word puzzles', 'Chess', 'Book club'] },
];

// Add, remove or reorder. `href` can be a URL or "mailto:you@example.com".
export const links: { label: string; href: string }[] = [
  { label: 'GitHub', href: 'https://github.com/alars84' },
  // { label: 'Email', href: 'mailto:you@example.com' },
  // { label: 'Instagram', href: 'https://instagram.com/yourname' },
];
