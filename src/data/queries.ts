import { aiTools, categorySlugs } from './tools';
import { guides } from './guides';
import { marketplaces } from './platforms';

// ─── Tool Queries ───

export function getToolsByCategory(category: string) {
  return aiTools.filter(t => t.category === category);
}

export function getSimilarTools(slug: string, limit = 3) {
  const tool = aiTools.find(t => t.slug === slug);
  if (!tool) return [];
  return aiTools
    .filter(t => t.category === tool.category && t.id !== tool.id)
    .slice(0, limit);
}

export function getRecommendedTools(ids: string[]) {
  return ids
    .map(id => aiTools.find(t => t.id === id))
    .filter(Boolean);
}

export function getToolsByPlatform(platform: string) {
  return aiTools.filter(t => t.supportedPlatforms.includes(platform));
}

export function getToolsByPriceLevel(priceLevel: string) {
  return aiTools.filter(t => t.priceLevel === priceLevel);
}

export function getFeaturedTools() {
  return aiTools.filter(t => t.isFeatured === true);
}

export function getTopRatedTools(limit = 10) {
  return aiTools
    .filter(t => t.rating !== null)
    .sort((a, b) => (b.rating || 0) - (a.rating || 0))
    .slice(0, limit);
}

export function getAffordableTools(maxPrice: number) {
  return aiTools.filter(t => t.startingPrice !== null && t.startingPrice <= maxPrice);
}

export function getToolsWithFreeTrial(limit = 10) {
  return aiTools
    .filter(t => t.freeTrial === true)
    .slice(0, limit);
}

export function getChineseSupportedTools(limit = 10) {
  return aiTools
    .filter(t => t.chineseSupport === true)
    .slice(0, limit);
}

export function getToolsByTag(tag: string, limit = 10) {
  return aiTools
    .filter(t => t.tags.some(tg => tg.includes(tag)))
    .slice(0, limit);
}

export function getToolBySlug(slug: string) {
  return aiTools.find(t => t.slug === slug);
}

// ─── Guide Queries ───

export function getGuidesByPlatform(platform: string) {
  return guides.filter(g => g.targetPlatform.includes(platform));
}

export function getGuidesByDifficulty(difficulty: string) {
  return guides.filter(g => g.difficulty === difficulty);
}

export function getNewestGuides(limit = 10) {
  return guides
    .slice()
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, limit);
}

export function getGuidesByBudgetRange(budgetRange: string) {
  return guides.filter(g => g.budget.includes(budgetRange));
}

export function getGuideBySlug(slug: string) {
  return guides.find(g => g.slug === slug);
}

// ─── Category Queries ───

// Re-export from tools.ts for backward compatibility
export { getCategoryBySlug } from './tools';

export function getAllCategories() {
  return Object.entries(categorySlugs)
    .filter(([name]) => name !== '全部')
    .map(([name, slug]) => ({ slug, name }));
}

// ─── Platform Queries ───

export function getPlatformBySlug(slug: string) {
  return marketplaces.find(p => p.slug === slug);
}

export function getAllPlatforms() {
  return marketplaces.map(({ slug, name, shortName, badge, badgeBg, badgeColor, difficulty }) => ({
    slug, name, shortName, badge, badgeBg, badgeColor, difficulty
  }));
}
