import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const safeRelativePath = z
  .string()
  .refine(
    (val) => val.startsWith('/') && !val.startsWith('//') && !/[\s\u0000-\u001F]/.test(val),
    { message: 'Must be a safe relative path starting with /' }
  );

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    order: z.number(),
    title: z.string(),
    cardTitle: z.string().optional(),
    description: z.string(),
    cardDescription: z.string().optional(),
    badge: z.string().optional(),
    metaBadge: z.string(),
    coverClass: z.enum(['', 'amber-art', 'sage-art', 'seafoam-art']).default(''),
    coverEyebrow: z.string(),
    coverTitle: z.string(),
    tags: z.array(z.string()),
    stepsSummary: z.array(z.string()).length(3),
    readTime: z.string(),
    downloadFile: safeRelativePath
      .refine((val) => val.startsWith('/downloads/'), {
        message: 'Downloads must live under /downloads/',
      })
      .optional(),
    downloadLabel: z.string().optional(),
    prevGuide: z
      .object({
        href: safeRelativePath,
        label: z.string(),
      })
      .optional(),
    nextGuide: z
      .object({
        href: safeRelativePath,
        label: z.string(),
      })
      .optional(),
    faqSchema: z
      .array(
        z.object({
          question: z.string(),
          answer: z.string(),
        })
      )
      .optional(),
  }),
});

export const collections = { guides };
