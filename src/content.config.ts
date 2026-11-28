import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    date: z.string(),
    status: z.enum(['Tested', 'In Progress', 'Prototype', 'Simulation']),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    tags: z.array(
      z.enum([
        'power-electronics',
        'pcb-hardware',
        'embedded-firmware',
        'industrial-automation',
      ])
    ),
    summary: z.string(),
    heroImage: z.string().optional(),
    specs: z.object({
      ratings: z.string(),
      controller: z.string(),
      protocols: z.string().optional(),
      tools: z.string(),
      role: z.string(),
    }),
    links: z.object({
      github: z.string().optional(),
      schematicPdf: z.string().optional(),
      ibom: z.string().optional(),
      demoVideo: z.string().optional(),
    }),
  }),
});

export const collections = { projects };
