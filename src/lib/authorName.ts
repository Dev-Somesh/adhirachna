// Contentful's blogPost.author is a link to an `author` entry ({ fields: { name, bio } }),
// but older content and local fallbacks use a plain string. Rendering the linked
// entry object directly crashes React, so always resolve it to a display name.
export function authorName(author: unknown, fallback = 'Adhirachna Team'): string {
  if (typeof author === 'string') return author.trim() || fallback;
  if (author && typeof author === 'object') {
    const name = (author as { fields?: { name?: unknown } }).fields?.name;
    if (typeof name === 'string' && name.trim()) return name.trim();
  }
  return fallback;
}
