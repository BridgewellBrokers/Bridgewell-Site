import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Industry guides: one Markdown file per niche in src/content/guides/.
const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    industry: z.string(),
    description: z.string(),          // the search-result summary, ~150 characters
    author: z.string().default('brian-martin'),
    reviewer: z.string().optional(),
    updated: z.coerce.date(),
    draft: z.boolean().default(true), // drafts show a banner and are hidden from search engines
    shortAnswer: z.string(),          // the direct answer AI tools can quote
    facts: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
    story: z.string().optional(),     // a disguised deal story
    brokerValue: z.string().optional(), // where a broker helps, specific to this industry
    sources: z.string().optional(),
    related: z.array(z.object({ label: z.string(), href: z.string() })).default([]),
  }),
});

// Deal Notes: short weekly lessons in src/content/notes/.
const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    author: z.string().default('brian-martin'),
    date: z.coerce.date(),
    topic: z.string(),
    draft: z.boolean().default(true),
    sources: z.string().optional(),
  }),
});

// Area pages: one per part of the metro we serve, in src/content/areas/.
const areas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/areas' }),
  schema: z.object({
    title: z.string(),
    place: z.string(),                // short name used in headings and buttons
    description: z.string(),
    author: z.string().default('brian-martin'),
    updated: z.coerce.date(),
    draft: z.boolean().default(true),
    shortAnswer: z.string(),
    cities: z.array(z.string()).default([]),     // cities and counties this page covers
    industries: z.array(z.string()).default([]), // guide slugs to feature
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
  }),
});

export const collections = { guides, notes, areas };
