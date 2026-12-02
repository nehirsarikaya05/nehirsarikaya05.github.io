import { defineCollection, z } from 'astro:content';

const projects = defineCollection({
  type: 'content',
  schema: z.object({
    locale: z.enum(['en', 'tr']),
    slugKey: z.string(),
    order: z.number(),
    isLead: z.boolean().default(false),
    hasDetail: z.boolean().default(false),
    title: z.string(),
    context: z.string(),
    role: z.string(),
    stack: z.string(),
    year: z.string(),
    problem: z.string(),
    built: z.string(),
    result: z.string(),
    repoUrl: z.string().optional(),
    demoUrl: z.string().optional(),
    reportUrl: z.string().optional(),
  }),
});

const writing = defineCollection({
  type: 'content',
  schema: z.object({
    locale: z.enum(['en', 'tr']),
    slugKey: z.string(),
    date: z.string(),
    title: z.string(),
    summary: z.string(),
    published: z.boolean().default(true),
  }),
});

export const collections = { projects, writing };
