import { defineCollection, z } from 'astro:content';
import { file } from 'astro/loaders';

/** Key each entry by its `slug` so the collection id === slug. */
const bySlug = (text: string) =>
  Object.fromEntries(
    (JSON.parse(text) as Array<{ slug: string }>).map((entry) => [entry.slug, entry])
  );

const services = defineCollection({
  loader: file('src/content/services.json', { parser: bySlug }),
  schema: z.object({
    slug: z.string(),
    title: z.string(),
    sortOrder: z.number().default(0),
    excerpt: z.string(),
    subHeading: z.string().optional(),
    imageUrl: z.string(),
    body: z.string(),
  }),
});

const blog = defineCollection({
  loader: file('src/content/blog.json', { parser: bySlug }),
  schema: z.object({
    slug: z.string(),
    title: z.string(),
    categoryName: z.string(),
    categorySlug: z.string(),
    authorName: z.string().nullable().default(null),
    readTime: z.string().nullable().default(null),
    imageUrl: z.string().nullable().default(null),
    publishedAt: z.coerce.date(),
    excerpt: z.string().nullable().default(null),
    body: z.string(),
  }),
});

export const collections = { services, blog };
