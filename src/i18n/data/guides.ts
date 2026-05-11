import type { Locale } from '../types';

export interface GuideTranslation {
  title?: string;
  description?: string;
  content?: {
    id: string;
    title: string;
    content: string;
    tips?: string[];
    tools?: { id: string; usage: string }[];
  }[];
}

export const guideTranslations: Record<string, Record<Locale, GuideTranslation>> = {
  'temu-beginner': {
    en: {
      title: 'Temu Full-Service AI Tool Stack for Beginners',
      description: 'From product selection to shipping, what tools do you need in a zero-commission model? A complete plan with a monthly budget under $30.',
      content: [
        {
          id: "overview",
          title: "Overview",
          content: "Temu Full-Service is one of the most suitable cross-border models for Chinese beginner sellers in 2024-2025. You only need to supply products, while the platform handles operations, logistics, and after-sales. Even so, AI tools can significantly improve efficiency in product selection, pricing, and quality control. This plan targets new sellers with a monthly budget under $30, selecting 5 core tools.",
          tips: ["Full-service model doesn't require advertising tools", "Focus on product selection and quality inspection", "Use free tools to reduce initial costs"]
        },
        {
          id: "product-research",
          title: "Step 1: AI Product Selection",
          content: "Product selection is the first hurdle for Temu sellers. While the platform provides best-selling data, using AI tools to analyze trends and predict hits can give you a head start. Start with free or low-cost tools, focusing on home, pets, and outdoor categories where Temu excels.",
          tools: [
            { id: "dropship-io", usage: "Track TikTok trends and discover potential bestsellers" }
          ]
        },
        {
          id: "listing-optimize",
          title: "Step 2: Listing Optimization",
          content: "Temu listings are relatively simple, but titles and keywords still affect search rankings. Use AI tools to optimize product titles and ensure core keywords are included.",
          tools: [
            { id: "copymonkey", usage: "Generate optimized product titles and descriptions" }
          ]
        },
        {
          id: "pricing",
          title: "Step 3: Pricing Strategy",
          content: "Temu is known for low prices, but blindly underpricing compresses margins. Use AI pricing tools to monitor competitor prices and find the balance between profit and sales volume.",
          tools: [
            { id: "sellersnap", usage: "Monitor competitor price dynamics" }
          ]
        },
        {
          id: "customer-service",
          title: "Step 4: Customer Service & Review Management",
          content: "Temu's customer service is mainly handled by the platform, but sellers still need to pay attention to reviews and return reasons. AI sentiment analysis tools help you quickly identify the causes of negative reviews.",
          tools: [
            { id: "feedbackwhiz", usage: "Analyze review sentiment and identify product issues" }
          ]
        },
        {
          id: "content",
          title: "Step 5: Content Production",
          content: "Product images are key to Temu conversions. AI product photography tools help you quickly generate white background and lifestyle images without professional photography equipment.",
          tools: [
            { id: "flair", usage: "Generate high-quality product lifestyle images" }
          ]
        }
      ]
    }
  },
  'tiktok-content': {
    en: {
      title: 'TikTok Shop Content Production: AI Video Scripts vs. Real Shooting Cost Comparison',
      description: 'How to produce high-quality short videos at low cost? A practical comparison of AI tools and real shooting.',
      content: [
        {
          id: "overview",
          title: "Overview",
          content: "TikTok Shop is one of the biggest opportunities in cross-border e-commerce in 2025. Content is traffic, and traffic is orders. This plan focuses on content production, helping you efficiently produce short videos, live stream scripts, and product display materials using AI tools.",
          tips: ["Content quality matters more than quantity", "Pay attention to TikTok algorithm preferences: the first 3 seconds determine success", "Use AI to lower the barrier to video production"]
        },
        {
          id: "video-script",
          title: "Short Video Script Generation",
          content: "A good script is the foundation of a viral video. AI writing tools can automatically generate multiple script versions based on product features, including hooks, selling points, and CTAs.",
          tools: [
            { id: "jasper", usage: "Generate short video scripts and copy" }
          ]
        },
        {
          id: "video-production",
          title: "Video Production",
          content: "No professional equipment needed. AI video tools help you generate talking head videos and product showcase videos. Digital human technology allows one person to produce content at scale.",
          tools: [
            { id: "synthesia", usage: "Generate multilingual talking head videos" }
          ]
        },
        {
          id: "product-image",
          title: "Product Image Optimization",
          content: "TikTok users have different expectations for product images compared to Amazon, preferring contextual and lifestyle presentations. AI product photography tools quickly generate various styles of product images.",
          tools: [
            { id: "flair", usage: "Generate contextual product lifestyle images" }
          ]
        }
      ]
    }
  },
  'shopee-multilang': {
    en: {
      title: 'Shopee Multi-language Listing: Perci.ai vs. Google Translate Effectiveness Test',
      description: 'Which tool is better for Southeast Asian multi-language Listing? Real data comparison.',
      content: [
        {
          id: "overview",
          title: "Overview",
          content: "Shopee covers 10+ Southeast Asian markets, each with different languages. Multi-language operations are the core challenge for Shopee sellers. This plan helps you choose suitable AI translation and localization tools, as well as multi-language customer service solutions.",
          tips: ["Don't use Google Translate directly for listings", "Pay attention to cultural differences across Southeast Asian countries", "Customer service response speed affects store ratings"]
        },
        {
          id: "translation",
          title: "Listing Translation & Localization",
          content: "AI translation tools not only translate text but also adjust expressions according to local culture, improving conversion rates.",
          tools: [
            { id: "perci", usage: "Multi-language listing optimization and keyword localization" }
          ]
        },
        {
          id: "customer-service",
          title: "Multi-language Customer Service",
          content: "Southeast Asian buyers prefer to communicate in their local languages. AI customer service bots can automatically recognize languages and respond, significantly reducing customer service costs.",
          tools: [
            { id: "tidio", usage: "Multi-language AI customer service with automatic language detection" }
          ]
        }
      ]
    }
  },
  'amazon-beginner': {
    en: {
      title: 'Amazon FBA Beginner: AI Tool Quick Start, Monthly Budget $100 Plan',
      description: 'From product research to advertising, the most cost-effective AI tool combination for new sellers.',
      content: [
        {
          id: "overview",
          title: "Overview",
          content: "Amazon is the most mature cross-border platform and also the most competitive. New sellers need to choose the most core tools within a limited budget. This plan focuses on three major areas: product selection, listing optimization, and review management.",
          tips: ["Try free trials before deciding to purchase", "Choose either Helium 10 or Jungle Scout, not both", "Review management tools are essential"]
        },
        {
          id: "product-research",
          title: "AI Product Selection",
          content: "Product selection determines success or failure. AI product selection tools help you find niche markets with low competition and high profits through big data analysis.",
          tools: [
            { id: "helium-10", usage: "Full-cycle product selection and keyword research" },
            { id: "jungle-scout", usage: "Product research and supplier database" }
          ]
        },
        {
          id: "listing",
          title: "Listing Optimization",
          content: "The core of Amazon SEO is keywords. AI tools help you find high-traffic, low-competition keywords and generate optimized listing content.",
          tools: [
            { id: "copymonkey", usage: "AI-generated optimized listings" }
          ]
        },
        {
          id: "review",
          title: "Review Management",
          content: "Reviews directly affect conversion rates. AI sentiment analysis tools help you monitor review trends and identify product issues in a timely manner.",
          tools: [
            { id: "feedbackwhiz", usage: "Review sentiment analysis and automatic tracking" }
          ]
        }
      ]
    }
  },
  'shopify-starter': {
    en: {
      title: 'Independent Site Beginner: Shopify + AI Tools Quick Start, Monthly Budget $50 Plan',
      description: 'How to quickly launch an independent site with AI tools? A complete guide from 0 to 1.',
      content: [
        {
          id: "overview",
          title: "Overview",
          content: "Shopify independent sites give you the greatest autonomy, but also mean more work. AI tools can significantly improve efficiency in content generation, customer service, advertising, and other areas. This plan is suitable for beginners starting from scratch.",
          tips: ["Independent site traffic costs are higher than platforms", "Content marketing is a long-term traffic source", "Customer service automation can save a lot of time"]
        },
        {
          id: "content",
          title: "Content Generation",
          content: "Independent sites need a lot of content: product descriptions, blog articles, social media posts. AI writing tools help you batch generate high-quality content.",
          tools: [
            { id: "jasper", usage: "Generate marketing copy and blog content" }
          ]
        },
        {
          id: "customer-service",
          title: "AI Customer Service",
          content: "Independent site customer service is entirely the seller's responsibility. AI chatbots can handle 85% of common questions, allowing you to focus on core business.",
          tools: [
            { id: "tidio", usage: "AI customer service bot + ticket system" }
          ]
        }
      ]
    }
  },
  'ali-b2b': {
    en: {
      title: 'Alibaba International B2B: AI Tools for RFQ and Customer Acquisition',
      description: 'How to use AI tools to improve RFQ response rates and customer acquisition efficiency?',
      content: [
        {
          id: "overview",
          title: "Overview",
          content: "Alibaba International Station's AI Business Assistant is a platform-built-in free AI tool covering the entire process from product selection to customer service and marketing. For B2B sellers, this is the best choice for experiencing AI efficiency gains at zero cost.",
          tips: ["AI Business Assistant is completely free", "Focus on learning product listing and customer service features", "RFQ intelligent quoting is a customer acquisition weapon"]
        },
        {
          id: "product",
          title: "AI Product Listing Optimization",
          content: "AI Business Assistant can automatically generate product titles, optimize product detail pages, and recommend keywords based on buyer behavior.",
          tools: [
            { id: "ali-ai", usage: "Full-cycle AI assistant covering product selection, listing, customer service, and marketing" }
          ]
        }
      ]
    }
  },
};

export function getGuideTranslation(guideId: string, locale: Locale): GuideTranslation | undefined {
  return guideTranslations[guideId]?.[locale];
}
