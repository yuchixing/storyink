import { z } from 'zod';

// ─── AITool Schema ───

export const AIToolSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  slug: z.string().min(1),
  websiteUrl: z.string().url(),
  logoUrl: z.string(),
  shortDescription: z.string().min(1),
  description: z.string().min(1),
  category: z.string().min(1),
  supportedPlatforms: z.array(z.string()).min(1),
  pricingType: z.enum(['free', 'freemium', 'paid', 'enterprise']),
  chineseSupport: z.boolean(),
  accessStatus: z.enum(['available', 'waitlist', 'deprecated', 'beta']),
  targetUsers: z.array(z.string()),
  startingPrice: z.number().nullable(),
  billingCycle: z.enum(['monthly', 'yearly', 'lifetime', 'usage']).nullable(),
  freeTrial: z.boolean(),
  priceLevel: z.enum(['free', 'budget', 'standard', 'premium', 'enterprise']),
  rating: z.number().min(0).max(5).nullable(),
  clickCount: z.number().min(0),
  recommendationScore: z.number().min(0).max(5).nullable(),
  priceSourceUrl: z.string().url().nullable(),
  priceVerified: z.boolean(),
  priceUpdatedAt: z.string().nullable(),
  tags: z.array(z.string()),
  isFeatured: z.boolean().optional(),
});

export type AIToolValidated = z.infer<typeof AIToolSchema>;

// ─── Guide Section Schema ───

export const GuideSectionSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  content: z.string().min(1),
  tips: z.array(z.string()).optional(),
  tools: z.array(z.object({
    id: z.string().min(1),
    usage: z.string().min(1),
  })).optional(),
});

// ─── Guide Schema ───

export const GuideSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  targetPlatform: z.string().min(1),
  icon: z.string().min(1),
  iconBg: z.string().min(1),
  iconColor: z.string().min(1),
  badge: z.string().min(1),
  badgeBg: z.string().min(1),
  badgeColor: z.string().min(1),
  budget: z.string().min(1),
  time: z.string().min(1),
  toolCount: z.number().min(0),
  difficulty: z.enum(['beginner', 'intermediate', 'advanced']),
  publishedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  updatedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  content: z.array(GuideSectionSchema).min(1),
  recommendedTools: z.array(z.string()),
});

export type GuideValidated = z.infer<typeof GuideSchema>;

// ─── Marketplace Schema ───

export const MarketplaceSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  name: z.string().min(1),
  shortName: z.string().min(1),
  description: z.string().min(1),
  icon: z.string().min(1),
  iconBg: z.string().min(1),
  iconColor: z.string().min(1),
  badge: z.string().min(1),
  badgeBg: z.string().min(1),
  badgeColor: z.string().min(1),
  features: z.array(z.string()).min(1),
  difficulty: z.enum(['beginner', 'intermediate', 'advanced']),
  startupCost: z.string().min(1),
  bestFor: z.array(z.string()).min(1),
  officialUrl: z.string().url(),
});

export type MarketplaceValidated = z.infer<typeof MarketplaceSchema>;

// ─── Validation Functions ───

export function validateAITools(data: unknown[]) {
  const results = data.map((item, index) => {
    const result = AIToolSchema.safeParse(item);
    if (!result.success) {
      console.error(`❌ AITool validation failed at index ${index} (id: ${(item as any)?.id || 'unknown'}):`);
      result.error.issues.forEach(issue => {
        console.error(`   - ${issue.path.join('.')}: ${issue.message}`);
      });
    }
    return result;
  });

  const validCount = results.filter(r => r.success).length;
  const invalidCount = results.length - validCount;

  if (invalidCount > 0) {
    console.warn(`⚠️  AITool validation: ${validCount} passed, ${invalidCount} failed out of ${results.length} total`);
  } else {
    console.log(`✅ All ${results.length} AITools validated successfully`);
  }

  return results.filter(r => r.success).map(r => (r as any).data as AIToolValidated);
}

export function validateGuides(data: unknown[]) {
  const results = data.map((item, index) => {
    const result = GuideSchema.safeParse(item);
    if (!result.success) {
      console.error(`❌ Guide validation failed at index ${index} (slug: ${(item as any)?.slug || 'unknown'}):`);
      result.error.issues.forEach(issue => {
        console.error(`   - ${issue.path.join('.')}: ${issue.message}`);
      });
    }
    return result;
  });

  const validCount = results.filter(r => r.success).length;
  const invalidCount = results.length - validCount;

  if (invalidCount > 0) {
    console.warn(`⚠️  Guide validation: ${validCount} passed, ${invalidCount} failed out of ${results.length} total`);
  } else {
    console.log(`✅ All ${results.length} Guides validated successfully`);
  }

  return results.filter(r => r.success).map(r => (r as any).data as GuideValidated);
}

export function validateMarketplaces(data: unknown[]) {
  const results = data.map((item, index) => {
    const result = MarketplaceSchema.safeParse(item);
    if (!result.success) {
      console.error(`❌ Marketplace validation failed at index ${index} (slug: ${(item as any)?.slug || 'unknown'}):`);
      result.error.issues.forEach(issue => {
        console.error(`   - ${issue.path.join('.')}: ${issue.message}`);
      });
    }
    return result;
  });

  const validCount = results.filter(r => r.success).length;
  const invalidCount = results.length - validCount;

  if (invalidCount > 0) {
    console.warn(`⚠️  Marketplace validation: ${validCount} passed, ${invalidCount} failed out of ${results.length} total`);
  } else {
    console.log(`✅ All ${results.length} Marketplaces validated successfully`);
  }

  return results.filter(r => r.success).map(r => (r as any).data as MarketplaceValidated);
}
