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
    stackLabel: z.string().optional(),
    year: z.string(),
    yearLabel: z.string().optional(),
    organizations: z.string().optional(),
    organizationsLabel: z.string().optional(),
    problem: z.string(),
    built: z.string().optional(),
    result: z.string().optional(),
    demoUrl: z.string().optional(),
    verificationUrl: z.string().optional(),
    externalUrl: z.string().optional(),
    externalUrlLabel: z.string().optional(),
    gallery: z.array(z.object({
      src: z.string(),
      alt: z.string(),
    })).optional(),
  }),
});

export const collections = { projects };
