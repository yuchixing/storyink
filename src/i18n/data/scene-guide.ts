import type { Locale } from "../types";

export interface SceneGuideStep {
  num: string;
  title: string;
  desc: string;
}

export interface SceneGuideData {
  steps: SceneGuideStep[];
  platforms: string[];
  operations: string[];
  budgets: string[];
  stepTitles: {
    platform: string;
    operation: string;
    budget: string;
  };
}

const sceneGuideData: Record<Locale, SceneGuideData> = {
  zh: {
    steps: [
      { num: "01", title: "选择目标平台", desc: "你想在哪个平台销售？" },
      { num: "02", title: "确定运营环节", desc: "你目前最需要解决什么问题？" },
      { num: "03", title: "设定预算范围", desc: "每月愿意为 AI 工具投入多少？" },
      { num: "04", title: "获取推荐", desc: "基于你的选择生成工具组合" },
    ],
    platforms: ["Temu", "TikTok Shop", "Shopee", "亚马逊", "Shopify"],
    operations: [
      "AI 选品",
      "Listing 优化",
      "广告投放",
      "内容生成",
      "AI 客服",
      "库存管理",
    ],
    budgets: ["<$50/月", "$50-200/月", ">$200/月"],
    stepTitles: {
      platform: "选择目标平台",
      operation: "确定运营环节",
      budget: "设定预算范围",
    },
  },
  en: {
    steps: [
      { num: "01", title: "Choose Platform", desc: "Which platform do you want to sell on?" },
      { num: "02", title: "Identify Operation", desc: "What problem do you need to solve most?" },
      { num: "03", title: "Set Budget", desc: "How much are you willing to invest monthly?" },
      { num: "04", title: "Get Recommendations", desc: "Generate tool combinations based on your choices" },
    ],
    platforms: ["Temu", "TikTok Shop", "Shopee", "Amazon", "Shopify"],
    operations: [
      "AI Product Research",
      "Listing Optimization",
      "Ad Campaigns",
      "Content Generation",
      "AI Customer Service",
      "Inventory Management",
    ],
    budgets: ["<$50/mo", "$50-200/mo", ">$200/mo"],
    stepTitles: {
      platform: "Choose Target Platform",
      operation: "Identify Operation",
      budget: "Set Budget Range",
    },
  },
};

export function getSceneGuideData(locale: Locale): SceneGuideData {
  return sceneGuideData[locale];
}
