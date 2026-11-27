import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  // Each post is a folder: src/content/blog/<url-slug>/index.md(x), with its images beside it.
  loader: glob({
    pattern: '*/index.{md,mdx}',
    base: './src/content/blog',
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      summary: z.string(),
      draft: z.boolean().default(false),
      tags: z.array(z.string()).default([]),
      // Shown above the post, at text width.
      cover: image().optional(),
      coverAlt: z.string().optional(),
      // Thumbnail strip on the index for photo posts.
      thumbs: z.array(image()).optional(),
      photoCount: z.number().optional(),
      // What happened since the previous post, shown in the gap marker on the index
      // when this post comes after a long break.
      gapNote: z.string().optional(),
    }),
});

export const collections = { blog };
