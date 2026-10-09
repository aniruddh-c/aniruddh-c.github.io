import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    category: z.string(),
    status: z.string(),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    date: z.string(),
    summary: z.string(),
    tags: z.array(z.string()),
    hardware: z.array(z.string()).default([]),
    software: z.array(z.string()).default([]),
    metrics: z.array(z.object({
      label: z.string(),
      value: z.string(),
    })).default([]),
    repo: z.string().optional(),
    paperUrl: z.string().optional(),
    patentUrl: z.string().optional(),
    confidentialityNotice: z.string().optional(),
  }),
});

const research = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/research' }),
  schema: z.object({
    title: z.string(),
    type: z.string(),
    status: z.string(),
    venue: z.string(),
    date: z.string(),
    authors: z.array(z.string()),
    abstract: z.string(),
    keywords: z.array(z.string()),
    featured: z.boolean().default(false),
    order: z.number().default(99),
    doi: z.string().optional(),
    patentNumber: z.string().optional(),
    targetCompletion: z.string().optional(),
    pdfUrl: z.string().optional(),
    externalLink: z.string().optional(),
  }),
});

export const collections = { projects, research };
