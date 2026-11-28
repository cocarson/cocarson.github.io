import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/** Published posts, newest first. Drafts show up in `astro dev` only. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

// Trailing slash: GitHub Pages serves each post as a folder, so this is the canonical form.
export const postUrl = (post: Post) => `/blog/${post.id}/`;

export const isoDate = (d: Date) => d.toISOString().slice(0, 10);
