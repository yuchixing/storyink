import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const guidesCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    id: z.string(),
    title: z.string(),
    description: z.string(),
    targetPlatform: z.string(),
    icon: z.string().default('T'),
    iconBg: z.string().default('#fce4ec'),
    iconColor: z.string().default('#c2185b'),
    badge: z.string().default('新手'),
    badgeBg: z.string().default('#e8f5e9'),
    badgeColor: z.string().default('#2e7d32'),
    budget: z.string(),
    time: z.string(),
    toolCount: z.number().default(0),
    difficulty: z.enum(['beginner', 'intermediate', 'advanced']).default('beginner'),
    publishedAt: z.string(),
    updatedAt: z.string(),
    author: z.string().default('跨境智选 StoryInk'),
    authorTitle: z.string().default('跨境电商 AI 工具领域研究者'),
    authorBio: z.string().optional(),
    readingTime: z.string().default('15 分钟'),
    recommendedTools: z.array(z.string()).default([]),
    faq: z.array(z.object({
      question: z.string(),
      answer: z.string()
    })).default([]),
    aiSummary: z.object({
      title: z.string(),
      summary: z.string(),
      keyPoints: z.array(z.string())
    }).optional(),
    howTo: z.object({
      name: z.string(),
      description: z.string(),
      totalTime: z.string().optional(),
      estimatedCost: z.object({
        currency: z.string(),
        value: z.string()
      }).optional(),
      steps: z.array(z.object({
        name: z.string(),
        text: z.string(),
        url: z.string().optional()
      })).default([])
    }).optional()
  })
});

export const collections = {
  guides: guidesCollection,
};
