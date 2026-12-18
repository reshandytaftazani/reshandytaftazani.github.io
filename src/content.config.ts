import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    summary: z.string().optional(),
    screenshot: z.object({
      file: z.string(), caption: z.string(), width: z.number(), height: z.number()
    }).optional(),
    category: z.string(),
    status: z.string(),
    timeline: z.string(),
    role: z.string(),
    techStack: z.array(z.string()),
    metrics: z.array(
      z.object({
        label: z.string(),
        value: z.string(),
        detail: z.string(),
      })
    ).min(1),
    type: z.enum(['project', 'concept']),
    order: z.number().int().positive(),
    skills: z.array(z.string()).default([]),
    checkedAt: z.iso.date(),
    problem: z.string(),
    flow: z.string(),
    cv: z.string().optional(),
    githubUrl: z.string().regex(/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+$/).optional(),
    runCommand: z.string().trim().min(1).optional(),
    revision: z.string().regex(/^[a-f0-9]{40}$/).optional(),
    evidence: z.array(z.string()),
  }).refine(p => p.type === 'concept'
    ? !p.githubUrl && !p.runCommand && !p.revision && !p.evidence.length
    : p.githubUrl && p.revision && p.evidence.length && p.cv,
    'Provide repository evidence and CV copy for projects only'),
});

const notes = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/notes" }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    publishedAt: z.string(), // YYYY-MM-DD
    category: z.enum(['MACHINE LEARNING', 'SYSTEMS ARCHITECTURE', 'VERIFICATION & DATA']),
    readingTime: z.string().default('6 MIN READ'),
    abstract: z.string(),
    invariants: z.array(z.string()),
    featured: z.boolean().default(false),
  }),
});

export const collections = { projects, notes };
