import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const work = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/work' }),
  schema: z.object({
    company: z.string(),
    title: z.string(),
    dates: z.string(),
    note: z.string().optional(),
    order: z.number(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    tech: z.array(z.string()),
    link: z.string().url().optional(),
    linkText: z.string().optional(),
    order: z.number(),
  }),
});

export const collections = { work, projects };
