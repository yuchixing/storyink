export interface Guide {
  id: string;
  slug: string;
  title: string;
  description: string;
  targetPlatform: string;
  icon: string;
  iconBg: string;
  iconColor: string;
  badge: string;
  badgeBg: string;
  badgeColor: string;
  budget: string;
  time: string;
  toolCount: number;
  difficulty: "beginner" | "intermediate" | "advanced";
  publishedAt: string;
  updatedAt: string;
  content: GuideSection[];
  recommendedTools: string[]; // tool ids
}

export interface GuideSection {
  id: string;
  title: string;
  content: string;
  tips?: string[];
  tools?: { id: string; usage: string }[];
}

export const guides: Guide[] = [
  {
    id: "temu-beginner",
    slug: "temu-beginner",
    title: "Temu 全托管新手卖家的 AI 工具栈",
    description: "从选品到发货，零佣金模式下需要哪些工具？月预算控制在 $30 以内的完整方案。",
    targetPlatform: "Temu 全托管",
    icon: "T",
    iconBg: "#fce4ec",
    iconColor: "#c2185b",
    badge: "零门槛",
    badgeBg: "#e8f5e9",
    badgeColor: "#2e7d32",
    budget: "<$30/月",
    time: "1-2 周",
    toolCount: 5,
    difficulty: "beginner",
    publishedAt: "2026-05-01",
    updatedAt: "2026-05-04",
    content: [
      {
        id: "overview",
        title: "方案概览",
        content: "Temu 全托管模式是 2024-2025 年最适合中国新手卖家的跨境模式之一。你只需负责供货，平台负责运营、物流和售后。但即便如此，AI 工具在选品、定价、质量把控等环节仍能大幅提升效率。本方案针对月预算 $30 以内的新手卖家，精选 5 款核心工具。",
        tips: ["全托管模式无需广告投放工具", "重点投入选品和质量检测", "利用免费工具降低初期成本"]
      },
      {
        id: "product-research",
        title: "第一步：AI 选品",
        content: "选品是 Temu 卖家的第一关。虽然平台会提供热销数据，但用 AI 工具分析趋势、预测爆款能让你快人一步。推荐从免费或低价工具入手，重点关注家居、宠物、户外等 Temu 优势类目。",
        tools: [
          { id: "dropship-io", usage: "追踪 TikTok 趋势，发现潜力爆款" }
        ]
      },
      {
        id: "listing-optimize",
        title: "第二步：Listing 优化",
        content: "Temu 的 Listing 相对简单，但标题和关键词仍然影响搜索排名。使用 AI 工具优化产品标题，确保包含核心关键词。",
        tools: [
          { id: "copymonkey", usage: "生成优化后的产品标题和描述" }
        ]
      },
      {
        id: "pricing",
        title: "第三步：定价策略",
        content: "Temu 以低价著称，但盲目低价会压缩利润。使用 AI 定价工具监控竞品价格，找到利润和销量的平衡点。",
        tools: [
          { id: "sellersnap", usage: "监控竞品价格动态" }
        ]
      },
      {
        id: "customer-service",
        title: "第四步：客服与评价管理",
        content: "Temu 的客服主要由平台处理，但卖家仍需关注评价和退货原因。AI 情感分析工具帮你快速识别差评原因。",
        tools: [
          { id: "feedbackwhiz", usage: "分析评价情感，识别产品问题" }
        ]
      },
      {
        id: "content",
        title: "第五步：内容生产",
        content: "产品图是 Temu 转化的关键。AI 产品摄影工具帮你快速生成白底图、场景图，无需专业摄影设备。",
        tools: [
          { id: "flair", usage: "生成高质量产品场景图" }
        ]
      }
    ],
    recommendedTools: ["dropship-io", "copymonkey", "sellersnap", "feedbackwhiz", "flair"]
  },
  {
    id: "tiktok-content",
    slug: "tiktok-content",
    title: "TikTok Shop 新手起步：内容生产工具包",
    description: "短视频脚本、产品图、直播助手...帮你搞定 TikTok 内容生产的全套 AI 工具。",
    targetPlatform: "TikTok Shop",
    icon: "T",
    iconBg: "#e3f2fd",
    iconColor: "#1565c0",
    badge: "流量红利",
    badgeBg: "#e3f2fd",
    badgeColor: "#1565c0",
    budget: "<$50/月",
    time: "2-3 周",
    toolCount: 7,
    difficulty: "beginner",
    publishedAt: "2026-04-28",
    updatedAt: "2026-05-03",
    content: [
      {
        id: "overview",
        title: "方案概览",
        content: "TikTok Shop 是 2025 年跨境电商的最大红利之一。内容即流量，流量即订单。本方案聚焦内容生产环节，帮你用 AI 工具高效产出短视频、直播脚本和产品展示素材。",
        tips: ["内容质量比数量更重要", "关注 TikTok 算法偏好：前 3 秒决定生死", "利用 AI 降低视频制作门槛"]
      },
      {
        id: "video-script",
        title: "短视频脚本生成",
        content: "好的脚本是爆款视频的基础。AI 写作工具可以根据产品特点自动生成多个脚本版本，包含钩子、卖点和 CTA。",
        tools: [
          { id: "jasper", usage: "生成短视频脚本和文案" }
        ]
      },
      {
        id: "video-production",
        title: "视频制作",
        content: "无需专业设备，AI 视频工具帮你生成口播视频、产品展示视频。数字人技术让一个人也能批量产出内容。",
        tools: [
          { id: "synthesia", usage: "生成多语言口播视频" }
        ]
      },
      {
        id: "product-image",
        title: "产品图优化",
        content: "TikTok 用户对产品图的要求与亚马逊不同，更偏好场景化、生活化的展示。AI 产品摄影工具快速生成多种风格的产品图。",
        tools: [
          { id: "flair", usage: "生成场景化产品图" }
        ]
      }
    ],
    recommendedTools: ["jasper", "synthesia", "flair"]
  },
  {
    id: "shopee-multilang",
    slug: "shopee-multilang",
    title: "Shopee 东南亚市场：多语言运营工具指南",
    description: "泰语、越南语、印尼语...跨语言 Listing 优化和客服自动化的工具选择。",
    targetPlatform: "Shopee",
    icon: "S",
    iconBg: "#e8f5e9",
    iconColor: "#2e7d32",
    badge: "东南亚",
    badgeBg: "#fff3e0",
    badgeColor: "#ed6c02",
    budget: "<$40/月",
    time: "2-4 周",
    toolCount: 6,
    difficulty: "intermediate",
    publishedAt: "2026-04-25",
    updatedAt: "2026-05-02",
    content: [
      {
        id: "overview",
        title: "方案概览",
        content: "Shopee 覆盖东南亚 10+ 市场，每个市场语言不同。多语言运营是 Shopee 卖家的核心挑战。本方案帮你选择适合的 AI 翻译和本地化工具，以及多语言客服解决方案。",
        tips: ["不要直接用谷歌翻译 Listing", "注意东南亚各国的文化差异", "客服响应速度影响店铺评分"]
      },
      {
        id: "translation",
        title: "Listing 翻译与本地化",
        content: "AI 翻译工具不仅翻译文字，还能根据当地文化调整表达方式，提高转化率。",
        tools: [
          { id: "perci", usage: "多语言 Listing 优化和关键词本地化" }
        ]
      },
      {
        id: "customer-service",
        title: "多语言客服",
        content: "东南亚买家习惯用当地语言沟通。AI 客服机器人可以自动识别语言并回复，大幅降低客服成本。",
        tools: [
          { id: "tidio", usage: "多语言 AI 客服，自动识别买家语言" }
        ]
      }
    ],
    recommendedTools: ["perci", "tidio"]
  },
  {
    id: "amazon-beginner",
    slug: "amazon-beginner",
    title: "亚马逊新手：$50/月预算的 AI 工具组合",
    description: "从选品到广告投放，亚马逊新手卖家最需要的 AI 工具组合，控制预算的同时最大化效率。",
    targetPlatform: "亚马逊",
    icon: "A",
    iconBg: "#fff3e0",
    iconColor: "#ed6c02",
    badge: "FBA",
    badgeBg: "#fce4ec",
    badgeColor: "#c2185b",
    budget: "$50/月",
    time: "3-4 周",
    toolCount: 8,
    difficulty: "beginner",
    publishedAt: "2026-04-20",
    updatedAt: "2026-05-01",
    content: [
      {
        id: "overview",
        title: "方案概览",
        content: "亚马逊是最成熟的跨境平台，也是竞争最激烈的。新手卖家需要在有限预算内选择最核心的工具。本方案聚焦选品、Listing 优化和评论管理三大环节。",
        tips: ["先免费试用再决定购买", "Helium 10 和 Jungle Scout 选其一即可", "评论管理工具必不可少"]
      },
      {
        id: "product-research",
        title: "AI 选品",
        content: "选品决定成败。AI 选品工具通过大数据分析帮你找到竞争小、利润高的细分市场。",
        tools: [
          { id: "helium-10", usage: "全链路选品和关键词研究" },
          { id: "jungle-scout", usage: "产品研究和供应商数据库" }
        ]
      },
      {
        id: "listing",
        title: "Listing 优化",
        content: "亚马逊 SEO 的核心是关键词。AI 工具帮你找到高流量低竞争的关键词，并生成优化的 Listing 内容。",
        tools: [
          { id: "copymonkey", usage: "AI 生成优化后的 Listing" }
        ]
      },
      {
        id: "review",
        title: "评论管理",
        content: "评论直接影响转化率。AI 情感分析工具帮你监控评论趋势，及时发现产品问题。",
        tools: [
          { id: "feedbackwhiz", usage: "评论情感分析和自动追踪" }
        ]
      }
    ],
    recommendedTools: ["helium-10", "jungle-scout", "copymonkey", "feedbackwhiz"]
  },
  {
    id: "shopify-starter",
    slug: "shopify-starter",
    title: "独立站新手：Shopify + AI 工具快速启动",
    description: "Shopify 独立站搭建到运营，月预算 $50 的 AI 工具方案，从零到出单。",
    targetPlatform: "Shopify",
    icon: "S",
    iconBg: "#e8f5e9",
    iconColor: "#2e7d32",
    badge: "独立站",
    badgeBg: "#e3f2fd",
    badgeColor: "#1565c0",
    budget: "$50/月",
    time: "2-3 周",
    toolCount: 6,
    difficulty: "beginner",
    publishedAt: "2026-04-18",
    updatedAt: "2026-04-30",
    content: [
      {
        id: "overview",
        title: "方案概览",
        content: "Shopify 独立站给你最大的自主权，但也意味着更多工作。AI 工具可以在内容生成、客服、广告投放等环节大幅提效。本方案适合从零开始的独立站新手。",
        tips: ["独立站流量成本高于平台", "内容营销是长期流量来源", "客服自动化能节省大量时间"]
      },
      {
        id: "content",
        title: "内容生成",
        content: "独立站需要大量内容：产品描述、博客文章、社交媒体帖子。AI 写作工具帮你批量生成高质量内容。",
        tools: [
          { id: "jasper", usage: "生成营销文案和博客内容" }
        ]
      },
      {
        id: "customer-service",
        title: "AI 客服",
        content: "独立站客服完全由卖家负责。AI 聊天机器人可以处理 85% 的常见问题，让你专注于核心业务。",
        tools: [
          { id: "tidio", usage: "AI 客服机器人 + 工单系统" }
        ]
      }
    ],
    recommendedTools: ["jasper", "tidio"]
  },
  {
    id: "ali-b2b",
    slug: "ali-b2b",
    title: "阿里国际站：AI 生意助手全链路使用指南",
    description: "阿里国际站内置 AI 工具的深度使用指南，从选品到客服的全链路提效方案。",
    targetPlatform: "阿里巴巴国际站",
    icon: "A",
    iconBg: "#fff3e0",
    iconColor: "#ed6c02",
    badge: "B2B",
    badgeBg: "#e8f5e9",
    badgeColor: "#2e7d32",
    budget: "免费",
    time: "1-2 周",
    toolCount: 1,
    difficulty: "beginner",
    publishedAt: "2026-04-15",
    updatedAt: "2026-04-28",
    content: [
      {
        id: "overview",
        title: "方案概览",
        content: "阿里国际站的 AI 生意助手是平台内置的免费 AI 工具，覆盖选品、发品、客服、营销全流程。对于 B2B 卖家来说，这是零成本体验 AI 提效的最佳选择。",
        tips: ["AI 生意助手完全免费", "重点学习发品和客服功能", "RFQ 智能报价是获客利器"]
      },
      {
        id: "product",
        title: "AI 发品优化",
        content: "AI 生意助手可以自动生成产品标题、优化产品详情页，还能根据买家行为推荐关键词。",
        tools: [
          { id: "ali-ai", usage: "全链路 AI 助手，选品发品客服营销全覆盖" }
        ]
      }
    ],
    recommendedTools: ["ali-ai"]
  }
];
