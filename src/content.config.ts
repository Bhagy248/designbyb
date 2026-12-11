import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: z.object({
    order: z.number(),
    title: z.string(),
    domain: z.string(),
    line: z.string(),
    summary: z.string(),
    role: z.string(),
    scope: z.string().optional(),
    team: z.string().optional(),
    tools: z.string().optional(),
    icon: z.string(),
    nda: z.boolean().default(true),
    status: z.enum(['ready', 'in-progress']).default('in-progress'),
    hero: z.string().optional(),
    heroAlt: z.string().optional(),
  }),
});

export const collections = { work };
