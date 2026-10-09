// The small stuff you'll edit most often: who you are, what you're into, where to find you.

export const site = {
  name: 'Alec',
  // The letters in the hero tiles. Spaces split it into words.
  tagline: 'i am alec',
  title: 'I am Alec',
  description: 'Alec’s corner of the internet: things I’ve built, made and written.',
  intro:
    'I’m Alec. I make apps, draw most days, and have strong opinions about word games. This is where I keep the things I’ve made.',
};

// Shown in the "Lately" section. Keep each one short and specific.
// These notes are starter placeholders — rewrite them in your own voice.
export const interests: { name: string; note: string }[] = [
  { name: 'Drawing', note: 'Trying to draw every day, and building an app to help.' },
  { name: 'Word games', note: 'Daily puzzles, anagrams, anything with letter tiles.' },
  { name: 'Chess', note: 'Playing, losing, studying, repeating.' },
  { name: 'Book club', note: 'Currently reading whatever the group picked.' },
];

// Add, remove or reorder. `href` can be a URL or "mailto:you@example.com".
export const links: { label: string; href: string }[] = [
  { label: 'GitHub', href: 'https://github.com/alars84' },
  // { label: 'Email', href: 'mailto:you@example.com' },
  // { label: 'Instagram', href: 'https://instagram.com/yourname' },
];
