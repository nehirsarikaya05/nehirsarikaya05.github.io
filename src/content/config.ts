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
    demoUrl: z.string().optional(),
    verificationUrl: z.string().optional(),
    gallery: z.array(z.object({
      src: z.string(),
      alt: z.string(),
    })).optional(),
  }),
});

export const collections = { projects };
