// ─── Static Path Factories ───
// These factories eliminate boilerplate in [slug].astro pages.
// Isolated in a separate file to avoid circular dependencies with @/i18n/index.ts

import { aiTools, categories, categorySlugs } from "@/data/tools";
import { guides } from "@/data/guides";
import { marketplaces } from "@/data/platforms";
import { locales } from "./types";

export function generateLocalePaths<T extends { slug: string }>(
  items: T[],
  options?: { propName?: string; getSlug?: (item: T) => string }
): { params: { locale: string; slug: string }; props: Record<string, T> }[] {
  const propName = options?.propName ?? "item";
  const paths: { params: { locale: string; slug: string }; props: Record<string, T> }[] = [];
  for (const locale of locales) {
    for (const item of items) {
      const slug = options?.getSlug ? options.getSlug(item) : item.slug;
      paths.push({ params: { locale, slug }, props: { [propName]: item } });
    }
  }
  return paths;
}

export function createToolPaths() {
  return generateLocalePaths(aiTools, { propName: "tool" });
}

export function createGuidePaths() {
  return generateLocalePaths(guides, { propName: "guide" });
}

export function createPlatformPaths() {
  return generateLocalePaths(marketplaces, { propName: "platform" });
}

export function createCategoryPaths() {
  const paths: { params: { locale: string; slug: string }; props: Record<string, never> }[] = [];
  for (const locale of locales) {
    for (const category of categories) {
      const slug = categorySlugs[category];
      if (slug) {
        paths.push({ params: { locale, slug }, props: {} });
      }
    }
  }
  return paths;
}
