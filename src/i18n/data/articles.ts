import type { Locale } from "../types";

export interface Article {
  num: string;
  title: string;
  meta: string;
  slug: string;
}

const articlesData: Record<Locale, Article[]> = {
  zh: [
    { num: "01", title: "Temu 新手需要哪些 AI 工具？月预算 $30 的完整方案", meta: "2026.05.04 · 选型指南 · Temu", slug: "temu-beginner" },
    { num: "02", title: "TikTok Shop 内容生产：AI 视频脚本 vs 真人拍摄成本对比", meta: "2026.05.03 · 成本分析 · TikTok Shop", slug: "tiktok-content" },
    { num: "03", title: "Shopee 多语言 Listing：Perci.ai vs 谷歌翻译效果实测", meta: "2026.05.02 · 工具对比 · Shopee", slug: "shopee-multilang" },
    { num: "04", title: "独立站新手：Shopify + AI 工具快速启动，月预算 $50 方案", meta: "2026.05.01 · 选型指南 · Shopify", slug: "shopify-starter" }
  ],
  en: [
    { num: "01", title: "Temu Beginner: Essential AI Tools with $30/Month Budget", meta: "2026.05.04 · Guide · Temu", slug: "temu-beginner" },
    { num: "02", title: "TikTok Shop Content: AI Scripts vs Real Shooting Cost Analysis", meta: "2026.05.03 · Analysis · TikTok Shop", slug: "tiktok-content" },
    { num: "03", title: "Shopee Multilingual Listing: Perci.ai vs Google Translate Test", meta: "2026.05.02 · Comparison · Shopee", slug: "shopee-multilang" },
    { num: "04", title: "Shopify Starter: Quick Launch with AI Tools, $50/Month Plan", meta: "2026.05.01 · Guide · Shopify", slug: "shopify-starter" }
  ],
};

export function getArticles(locale: Locale): Article[] {
  return articlesData[locale];
}
