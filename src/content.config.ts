import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * One file per project and language: src/content/work/<locale>/<slug>.md. The slug is the same in
 * both languages, so /pt/trabalho/<slug>/ and /en/work/<slug>/ point at the same project (phase 4).
 */
const work = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content/work' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      year: z.number().int().min(2000).max(2100),
      role: z.string(),
      disciplines: z.array(z.string()).min(1),
      summary: z.string(),
      /** Public address of the project, when it has one people may visit. */
      url: z.string().url().optional(),
      order: z.number().int(),
      /** 'published' gives the project its own case-study page, built from the file's body. */
      status: z.enum(['in-preparation', 'in-progress', 'published']),
      /** The project's own colour: colour belongs to the work, so it only appears on its page. */
      accent: z
        .string()
        .regex(/^#[0-9a-fA-F]{6}$/)
        .optional(),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      /** Headline and line for the featured carousel on the home page (published projects only). */
      featuredTitle: z.string().optional(),
      featuredText: z.string().optional(),
      /** Technical sheet shown at the top of the case study. */
      facts: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
    }),
});

export const collections = { work };
