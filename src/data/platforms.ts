export interface Marketplace {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  description: string;
  icon: string;
  iconBg: string;
  iconColor: string;
  badge: string;
  badgeBg: string;
  badgeColor: string;
  features: string[];
  difficulty: "beginner" | "intermediate" | "advanced";
  startupCost: string;
  bestFor: string[];
  officialUrl: string;
}

export const marketplaces: Marketplace[] = [
  {
    id: "temu",
    slug: "temu",
    name: "Temu 全托管",
    shortName: "Temu",
    description: "拼多多旗下跨境电商平台，采用全托管模式，卖家只需供货，平台负责运营、物流和售后。零佣金、低门槛，最适合中国新手卖家起步。",
    icon: "T",
    iconBg: "#fce4ec",
    iconColor: "#c2185b",
    badge: "零门槛",
    badgeBg: "#e8f5e9",
    badgeColor: "#2e7d32",
    features: ["全托管模式", "零佣金", "国内直发", "平台定价"],
    difficulty: "beginner",
    startupCost: "￥0-5000",
    bestFor: ["工厂", "新手卖家", "低价供应链"],
    officialUrl: "https://www.temu.com",
  },
  {
    id: "tiktok-shop",
    slug: "tiktok-shop",
    name: "TikTok Shop",
    shortName: "TikTok",
    description: "TikTok 旗下电商平台，通过短视频和直播带货。内容即流量，适合有内容创作能力或愿意投入内容生产的卖家。",
    icon: "T",
    iconBg: "#e3f2fd",
    iconColor: "#1565c0",
    badge: "流量红利",
    badgeBg: "#e3f2fd",
    badgeColor: "#1565c0",
    features: ["短视频带货", "直播电商", "内容驱动", "年轻用户"],
    difficulty: "intermediate",
    startupCost: "￥5000-20000",
    bestFor: ["内容创作者", "品牌卖家", "年轻品类"],
    officialUrl: "https://seller.tiktok.com",
  },
  {
    id: "shopee",
    slug: "shopee",
    name: "Shopee",
    shortName: "Shopee",
    description: "东南亚最大电商平台，覆盖新加坡、马来西亚、泰国、越南、印尼等 10+ 市场。多语言、多币种，适合拓展东南亚市场。",
    icon: "S",
    iconBg: "#e8f5e9",
    iconColor: "#2e7d32",
    badge: "东南亚",
    badgeBg: "#fff3e0",
    badgeColor: "#ed6c02",
    features: ["多语言支持", "东南亚市场", "本地化运营", "SLS 物流"],
    difficulty: "intermediate",
    startupCost: "￥3000-10000",
    bestFor: ["东南亚卖家", "多语言运营", "中小卖家"],
    officialUrl: "https://shopee.cn",
  },
  {
    id: "amazon",
    slug: "amazon",
    name: "亚马逊",
    shortName: "亚马逊",
    description: "全球最大电商平台，FBA 物流体系成熟，用户购买力高。竞争激烈但市场空间大，适合有一定资金和运营经验的卖家。",
    icon: "A",
    iconBg: "#fff3e0",
    iconColor: "#ed6c02",
    badge: "FBA",
    badgeBg: "#fce4ec",
    badgeColor: "#c2185b",
    features: ["FBA 物流", "全球站点", "Prime 会员", "品牌注册"],
    difficulty: "advanced",
    startupCost: "￥30000+",
    bestFor: ["品牌卖家", "大卖家", "高客单价品类"],
    officialUrl: "https://sellercentral.amazon.com",
  },
  {
    id: "shopify",
    slug: "shopify",
    name: "Shopify 独立站",
    shortName: "Shopify",
    description: "全球领先的独立站建站平台，给你最大的品牌自主权。需要自行解决流量问题，适合有品牌意识的卖家。",
    icon: "S",
    iconBg: "#e8f5e9",
    iconColor: "#2e7d32",
    badge: "独立站",
    badgeBg: "#e3f2fd",
    badgeColor: "#1565c0",
    features: ["品牌自主", "无平台佣金", "高度定制", "全球销售"],
    difficulty: "intermediate",
    startupCost: "￥10000-30000",
    bestFor: ["品牌卖家", "DTC 品牌", "有流量能力"],
    officialUrl: "https://www.shopify.com",
  },
  {
    id: "alibaba",
    slug: "alibaba",
    name: "阿里巴巴国际站",
    shortName: "阿里国际站",
    description: "中国最大的 B2B 跨境电商平台，连接全球批发商和采购商。RFQ 报价、信保订单等工具帮助工厂和贸易商获取海外订单。",
    icon: "A",
    iconBg: "#fff3e0",
    iconColor: "#ed6c02",
    badge: "B2B",
    badgeBg: "#e8f5e9",
    badgeColor: "#2e7d32",
    features: ["B2B 批发", "RFQ 报价", "信保订单", "AI 生意助手"],
    difficulty: "beginner",
    startupCost: "￥29800/年+",
    bestFor: ["工厂", "贸易商", "B2B 卖家"],
    officialUrl: "https://www.alibaba.com",
  },
];
