import type { Locale } from "@/i18n";
import {
  getToolBySlug,
  getToolsByCategory,
  getToolsByPlatform,
  getToolsByPriceLevel,
  getSimilarTools,
  getFeaturedTools,
  getTopRatedTools,
  getAffordableTools,
  getGuideBySlug,
  getGuidesByPlatform,
  getCategoryBySlug,
} from "./queries";
import {
  getToolTranslation,
  getGuideTranslation,
  getPlatformTranslation,
} from "@/i18n/data";
import type { AITool } from "./tools";
import type { Guide } from "./guides";
import type { Marketplace } from "./platforms";

// ─── Translation Helpers ───
// These use a shallow merge pattern: translation overrides original fields.
// If a translation field is missing, the original value is preserved.
// This eliminates the need for manual `??` fallbacks at every call site.

function mergeTranslated<T extends Record<string, unknown>>(
  original: T,
  translation: Partial<T> | undefined
): T {
  if (!translation) return original;
  return { ...original, ...translation };
}

function translateTool(tool: AITool, locale: Locale): AITool {
  if (locale === "zh") return tool;
  const trans = getToolTranslation(tool.id, locale);
  return mergeTranslated(tool, trans);
}

function translateGuide(guide: Guide, locale: Locale): Guide {
  if (locale === "zh") return guide;
  const trans = getGuideTranslation(guide.id, locale);
  if (!trans) return guide;

  // Deep merge: translate content sections individually
  const translatedContent = guide.content.map((section) => {
    const transSection = trans.content?.find((s) => s.id === section.id);
    if (!transSection) return section;
    return {
      ...section,
      title: transSection.title ?? section.title,
      content: transSection.content ?? section.content,
      tips: transSection.tips ?? section.tips,
      tools: transSection.tools ?? section.tools,
    };
  });

  return {
    ...guide,
    title: trans.title ?? guide.title,
    description: trans.description ?? guide.description,
    content: translatedContent,
  };
}

function translatePlatform(platform: Marketplace, locale: Locale): Marketplace {
  if (locale === "zh") return platform;
  const trans = getPlatformTranslation(platform.id, locale);
  return mergeTranslated(platform, trans);
}

// ─── Translated Query API ───
// All functions follow the same pattern: query → translate → return

export function getToolBySlugLocale(slug: string, locale: Locale) {
  const tool = getToolBySlug(slug);
  return tool ? translateTool(tool, locale) : undefined;
}

export function getToolsByCategoryLocale(category: string, locale: Locale) {
  return getToolsByCategory(category).map((tool) => translateTool(tool, locale));
}

export function getToolsByPlatformLocale(platform: string, locale: Locale) {
  return getToolsByPlatform(platform).map((tool) => translateTool(tool, locale));
}

export function getToolsByPriceLevelLocale(level: string, locale: Locale) {
  return getToolsByPriceLevel(level).map((tool) => translateTool(tool, locale));
}

export function getSimilarToolsLocale(
  toolId: string,
  count: number,
  locale: Locale
) {
  return getSimilarTools(toolId, count).map((tool) =>
    translateTool(tool, locale)
  );
}

export function getFeaturedToolsLocale(locale: Locale) {
  return getFeaturedTools().map((tool) => translateTool(tool, locale));
}

export function getTopRatedToolsLocale(count: number, locale: Locale) {
  return getTopRatedTools(count).map((tool) => translateTool(tool, locale));
}

export function getAffordableToolsLocale(count: number, locale: Locale) {
  return getAffordableTools(count).map((tool) => translateTool(tool, locale));
}

export function getGuideBySlugLocale(slug: string, locale: Locale) {
  const guide = getGuideBySlug(slug);
  return guide ? translateGuide(guide, locale) : undefined;
}

export function getGuidesByPlatformLocale(platform: string, locale: Locale) {
  return getGuidesByPlatform(platform).map((guide) =>
    translateGuide(guide, locale)
  );
}

export function getCategoryBySlugLocale(slug: string, _locale: Locale) {
  // Categories are not translated via this function; kept for API consistency
  return getCategoryBySlug(slug);
}

// ─── Direct Translation Exports ───
// For pages that need to translate data outside of queries (e.g., manual mapping)

export { translateTool, translateGuide, translatePlatform };
