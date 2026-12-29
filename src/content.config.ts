import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const source = z.object({ name: z.string(), url: z.string().url(), fact: z.string() });
const faq = z.object({ q: z.string(), a: z.string() });

const common = {
  title: z.string().max(71),
  description: z.string(),
  h1: z.string(),
  // Complete search phrase and main entity phrase from the keyword map in RESEARCH.md.
  searchPhrase: z.string(),
  entity: z.string(),
  // One-sentence opening paragraph, 25–44 words, as inline HTML (brand links to the homepage).
  lead: z.string(),
  sources: z.array(source).default([]),
  related: z.array(z.object({ href: z.string(), label: z.string() })).default([]),
  prompt: z.string(),
  videoUrl: z.string().url().optional(),
  order: z.number().default(50),
};

const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: z.object({
    ...common,
    name: z.string(),
    tier: z.enum(['core', 'longtail']),
    blurb: z.string(),
    priceNote: z.string().optional(),
    // heroForm puts the lead form beside the opening text. The form then counts as the page's one
    // sales prompt, so the worded prompt at the foot becomes a plain phone band.
    heroForm: z.boolean().default(false),
    // Plain facts for the strip under the opening; replaces the standards ticker when set.
    facts: z.array(z.string()).default([]),
    standards: z.array(z.string()).default([]),
    sidebar: z.array(z.object({ href: z.string(), label: z.string() })).max(5).default([]),
    mapQuery: z.string().default('San Diego, CA'),
  }),
});

const areas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/areas' }),
  schema: z.object({
    ...common,
    name: z.string(),
    place: z.string(),
    tier: z.enum(['primary', 'secondary', 'town']),
    county: z.string().default('San Diego County'),
    lat: z.number(),
    lng: z.number(),
    wikidataId: z.string().optional(),
    blurb: z.string(),
    neighborhoods: z.array(z.string()).default([]),
    landmarks: z.array(z.string()).default([]),
    routes: z.array(z.string()).default([]),
    transit: z.string().optional(),
    nearby: z.array(z.string()).max(3).default([]),
    services: z.array(z.string()).default([]),
    mapQuery: z.string(),
  }),
});

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    ...common,
    parentService: z.string(),
    badge: z.enum(['Cost Guide', 'Decision Guide', 'Rules and Permits', 'Rebates', 'Hiring']),
    siblings: z.array(z.string()).default([]),
    faqs: z.array(faq).default([]),
    author: z.string().optional(),
    mapQuery: z.string().optional(),
  }),
});

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    ...common,
    category: z.enum(['Seasonal', 'Walkthrough', 'News', 'Events']),
    moneyPage: z.string(),
    author: z.string().optional(),
  }),
});

export const collections = { services, areas, guides, articles };
