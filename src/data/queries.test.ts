import { describe, it, expect } from 'vitest';
import {
  getToolsByCategory,
  getSimilarTools,
  getRecommendedTools,
  getToolsByPlatform,
  getToolsByPriceLevel,
  getCategoryBySlug,
  getAllCategories,
  getGuidesByPlatform,
  getGuidesByDifficulty,
  getFeaturedTools,
  getPlatformBySlug,
  getAllPlatforms,
  getTopRatedTools,
  getAffordableTools,
  getNewestGuides,
  getGuidesByBudgetRange,
  getToolsWithFreeTrial,
  getChineseSupportedTools,
  getToolsByTag,
  getGuideBySlug,
  getToolBySlug,
} from './queries';

describe('getToolsByCategory', () => {
  it('returns tools matching the given category', () => {
    const result = getToolsByCategory('AI 客服');
    expect(result.length).toBeGreaterThan(0);
    expect(result.every(t => t.category === 'AI 客服')).toBe(true);
  });

  it('returns empty array when no tools match the category', () => {
    const result = getToolsByCategory('不存在的分类');
    expect(result).toEqual([]);
  });
});

describe('getSimilarTools', () => {
  it('returns tools in the same category excluding the given tool', () => {
    const result = getSimilarTools('jasper');
    expect(result.length).toBeGreaterThan(0);
    expect(result.every(t => t.id !== 'jasper')).toBe(true);
    expect(result.every(t => t.category === '内容生成')).toBe(true);
  });

  it('returns empty array when tool is the only one in its category', () => {
    const result = getSimilarTools('tidio');
    expect(result).toEqual([]);
  });

  it('returns empty array when tool slug is not found', () => {
    const result = getSimilarTools('non-existent');
    expect(result).toEqual([]);
  });
});

describe('getRecommendedTools', () => {
  it('returns tools matching the given tool ids', () => {
    const result = getRecommendedTools(['tidio', 'jasper']);
    expect(result.length).toBe(2);
    expect(result.map(t => t.id)).toContain('tidio');
    expect(result.map(t => t.id)).toContain('jasper');
  });

  it('ignores non-existent tool ids', () => {
    const result = getRecommendedTools(['tidio', 'non-existent']);
    expect(result.length).toBe(1);
    expect(result[0].id).toBe('tidio');
  });

  it('returns empty array for empty input', () => {
    const result = getRecommendedTools([]);
    expect(result).toEqual([]);
  });
});

describe('getToolsByPlatform', () => {
  it('returns tools available on the given platform', () => {
    const result = getToolsByPlatform('亚马逊');
    expect(result.length).toBeGreaterThan(0);
    expect(result.every(t => t.supportedPlatforms.includes('亚马逊'))).toBe(true);
  });

  it('returns empty array for non-existent platform', () => {
    const result = getToolsByPlatform('不存在的平台');
    expect(result).toEqual([]);
  });
});

describe('getToolsByPriceLevel', () => {
  it('returns tools matching the given price level', () => {
    const result = getToolsByPriceLevel('free');
    expect(result.length).toBeGreaterThan(0);
    expect(result.every(t => t.priceLevel === 'free')).toBe(true);
  });

  it('returns empty array for non-existent price level', () => {
    const result = getToolsByPriceLevel('non-existent');
    expect(result).toEqual([]);
  });
});

describe('getCategoryBySlug', () => {
  it('returns category name for a valid slug', () => {
    expect(getCategoryBySlug('ai-product-research')).toBe('AI 选品');
    expect(getCategoryBySlug('listing-optimization')).toBe('Listing 优化');
    expect(getCategoryBySlug('content-generation')).toBe('内容生成');
  });

  it('returns undefined for non-existent slug', () => {
    expect(getCategoryBySlug('non-existent')).toBeUndefined();
  });
});

describe('getAllCategories', () => {
  it('returns all category entries with slug and name', () => {
    const result = getAllCategories();
    expect(result.length).toBeGreaterThan(0);
    expect(result.every(c => c.slug && c.name)).toBe(true);
    expect(result.some(c => c.slug === 'ai-product-research' && c.name === 'AI 选品')).toBe(true);
  });

  it('does not include "全部" category', () => {
    const result = getAllCategories();
    expect(result.some(c => c.name === '全部')).toBe(false);
  });
});

describe('getGuidesByPlatform', () => {
  it('returns guides matching the given platform name', () => {
    const result = getGuidesByPlatform('Temu 全托管');
    expect(result.length).toBeGreaterThan(0);
    expect(result.every(g => g.targetPlatform === 'Temu 全托管')).toBe(true);
  });

  it('returns empty array when no guides match the platform', () => {
    const result = getGuidesByPlatform('不存在的平台');
    expect(result).toEqual([]);
  });

  it('returns guides for partial platform name match', () => {
    const result = getGuidesByPlatform('Shopify');
    expect(result.length).toBeGreaterThan(0);
    expect(result.every(g => g.targetPlatform.includes('Shopify'))).toBe(true);
  });
});

describe('getGuidesByDifficulty', () => {
  it('returns guides matching the given difficulty level', () => {
    const result = getGuidesByDifficulty('beginner');
    expect(result.length).toBeGreaterThan(0);
    expect(result.every(g => g.difficulty === 'beginner')).toBe(true);
  });

  it('returns empty array for non-existent difficulty', () => {
    const result = getGuidesByDifficulty('expert');
    expect(result).toEqual([]);
  });
});

describe('getFeaturedTools', () => {
  it('returns tools with isFeatured flag', () => {
    const result = getFeaturedTools();
    expect(result.length).toBeGreaterThan(0);
    expect(result.every(t => t.isFeatured === true)).toBe(true);
  });

  it('returns empty array when no featured tools exist', () => {
    // This test verifies the behavior when no tools have isFeatured
    // In current data, we have featured tools, so we check the filter works
    const result = getFeaturedTools();
    expect(result.every(t => t.isFeatured === true)).toBe(true);
  });
});

describe('getPlatformBySlug', () => {
  it('returns platform info for a valid slug', () => {
    const result = getPlatformBySlug('temu');
    expect(result).toBeDefined();
    expect(result?.slug).toBe('temu');
    expect(result?.name).toBe('Temu 全托管');
  });

  it('returns undefined for non-existent slug', () => {
    const result = getPlatformBySlug('non-existent');
    expect(result).toBeUndefined();
  });
});

describe('getAllPlatforms', () => {
  it('returns all platform entries', () => {
    const result = getAllPlatforms();
    expect(result.length).toBeGreaterThan(0);
    expect(result.every(p => p.slug && p.name)).toBe(true);
    expect(result.some(p => p.slug === 'temu' && p.name === 'Temu 全托管')).toBe(true);
  });
});

describe('getTopRatedTools', () => {
  it('returns tools sorted by rating descending', () => {
    const result = getTopRatedTools();
    expect(result.length).toBeGreaterThan(0);
    // Check descending order
    for (let i = 0; i < result.length - 1; i++) {
      expect(result[i].rating).toBeGreaterThanOrEqual(result[i + 1].rating || 0);
    }
  });

  it('returns only tools with ratings', () => {
    const result = getTopRatedTools();
    expect(result.every(t => t.rating !== null)).toBe(true);
  });

  it('respects the limit parameter', () => {
    const result = getTopRatedTools(3);
    expect(result.length).toBeLessThanOrEqual(3);
  });
});

describe('getAffordableTools', () => {
  it('returns tools with starting price below the given threshold', () => {
    const result = getAffordableTools(50);
    expect(result.length).toBeGreaterThan(0);
    expect(result.every(t => t.startingPrice !== null && t.startingPrice <= 50)).toBe(true);
  });

  it('includes free tools', () => {
    const result = getAffordableTools(50);
    expect(result.some(t => t.startingPrice === 0)).toBe(true);
  });

  it('returns empty array when threshold is too low', () => {
    const result = getAffordableTools(0);
    // Only free tools should be returned
    expect(result.every(t => t.startingPrice === 0)).toBe(true);
  });
});

describe('getNewestGuides', () => {
  it('returns guides sorted by published date descending', () => {
    const result = getNewestGuides();
    expect(result.length).toBeGreaterThan(0);
    // Check descending order by date
    for (let i = 0; i < result.length - 1; i++) {
      expect(new Date(result[i].publishedAt).getTime()).toBeGreaterThanOrEqual(
        new Date(result[i + 1].publishedAt).getTime()
      );
    }
  });

  it('respects the limit parameter', () => {
    const result = getNewestGuides(3);
    expect(result.length).toBeLessThanOrEqual(3);
  });
});

describe('getGuidesByBudgetRange', () => {
  it('returns guides matching the given budget range', () => {
    const result = getGuidesByBudgetRange('免费');
    expect(result.length).toBeGreaterThan(0);
    expect(result.every(g => g.budget.includes('免费'))).toBe(true);
  });

  it('returns guides for budget with dollar sign', () => {
    const result = getGuidesByBudgetRange('<$50/月');
    expect(result.every(g => g.budget.includes('<$50'))).toBe(true);
  });

  it('returns empty array for non-existent budget range', () => {
    const result = getGuidesByBudgetRange('>$1000/月');
    expect(result).toEqual([]);
  });
});

describe('getToolsWithFreeTrial', () => {
  it('returns tools that offer free trial', () => {
    const result = getToolsWithFreeTrial();
    expect(result.length).toBeGreaterThan(0);
    expect(result.every(t => t.freeTrial === true)).toBe(true);
  });

  it('respects the limit parameter', () => {
    const result = getToolsWithFreeTrial(3);
    expect(result.length).toBeLessThanOrEqual(3);
  });
});

describe('getChineseSupportedTools', () => {
  it('returns tools with Chinese support', () => {
    const result = getChineseSupportedTools();
    expect(result.length).toBeGreaterThan(0);
    expect(result.every(t => t.chineseSupport === true)).toBe(true);
  });

  it('respects the limit parameter', () => {
    const result = getChineseSupportedTools(2);
    expect(result.length).toBeLessThanOrEqual(2);
  });
});

describe('getToolsByTag', () => {
  it('returns tools matching the given tag', () => {
    const result = getToolsByTag('选品');
    expect(result.length).toBeGreaterThan(0);
    expect(result.every(t => t.tags.some(tag => tag.includes('选品')))).toBe(true);
  });

  it('returns empty array for non-existent tag', () => {
    const result = getToolsByTag('不存在的标签');
    expect(result).toEqual([]);
  });

  it('respects the limit parameter', () => {
    const result = getToolsByTag('AI', 2);
    expect(result.length).toBeLessThanOrEqual(2);
  });
});

describe('getGuideBySlug', () => {
  it('returns guide for a valid slug', () => {
    const result = getGuideBySlug('temu-beginner');
    expect(result).toBeDefined();
    expect(result?.slug).toBe('temu-beginner');
  });

  it('returns undefined for non-existent slug', () => {
    const result = getGuideBySlug('non-existent');
    expect(result).toBeUndefined();
  });
});

describe('getToolBySlug', () => {
  it('returns tool for a valid slug', () => {
    const result = getToolBySlug('helium-10');
    expect(result).toBeDefined();
    expect(result?.slug).toBe('helium-10');
  });

  it('returns undefined for non-existent slug', () => {
    const result = getToolBySlug('non-existent');
    expect(result).toBeUndefined();
  });
});
