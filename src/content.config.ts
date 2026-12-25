import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * 作成したアプリの紹介・開発裏話（src/content/apps/*.md, *.mdx）
 */
const apps = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/apps' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    status: z.enum(['live', 'beta', 'wip', 'archived']).default('wip'),
    category: z.string().default('Web App'),
    tech: z.array(z.string()).default([]),
    appUrl: z.string().url().optional(),
    repoUrl: z.string().url().optional(),
    demoPath: z.string().optional(),
    publishedAt: z.coerce.date(),
    featured: z.boolean().default(false),
  }),
});

/**
 * 思考方法・設計メモ・技術検証ログ（src/content/notes/*.md, *.mdx）
 */
const notes = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    stage: z.enum(['seed', 'growing', 'evergreen']).default('growing'),
    relatedApp: z.string().optional(),
  }),
});

export const collections = { apps, notes };
