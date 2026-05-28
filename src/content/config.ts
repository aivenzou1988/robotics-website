import { defineCollection, z } from 'astro:content';

const newsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.string(),
    category: z.string(),
    tag: z.string(),
    source: z.string(),
    link: z.string(),
    auto: z.boolean().default(false),
  }),
});

export const collections = {
  news: newsCollection,
};
