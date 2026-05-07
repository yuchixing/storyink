import type { Locale } from '../types';

export interface PlatformTranslation {
  name?: string;
  description?: string;
  badge?: string;
  features?: string[];
}

export const platformTranslations: Record<string, Record<Locale, PlatformTranslation>> = {
  'temu': {
    en: {
      name: 'Temu Full-Service',
      description: 'PDD\'s cross-border e-commerce platform with full-service model. Sellers only need to supply goods, while the platform handles operations, logistics, and after-sales. Zero commission, low barrier to entry, best for Chinese beginner sellers.',
      badge: 'Zero Barrier',
      features: ['Full-Service Model', 'Zero Commission', 'Domestic Direct Shipping', 'Platform Pricing'],
    }
  },
  'tiktok-shop': {
    en: {
      name: 'TikTok Shop',
      description: 'TikTok\'s e-commerce platform selling through short videos and live streaming. Content is traffic, suitable for sellers with content creation capabilities or willing to invest in content production.',
      badge: 'Traffic Bonus',
      features: ['Short Video Sales', 'Live Commerce', 'Content-Driven', 'Young Users'],
    }
  },
  'shopee': {
    en: {
      description: 'Southeast Asia\'s largest e-commerce platform, covering 10+ markets including Singapore, Malaysia, Thailand, Vietnam, and Indonesia. Multi-language, multi-currency, suitable for expanding into Southeast Asian markets.',
      badge: 'Southeast Asia',
      features: ['Multi-language Support', 'Southeast Asian Markets', 'Localized Operations', 'SLS Logistics'],
    }
  },
  'amazon': {
    en: {
      description: 'The world\'s largest e-commerce platform with mature FBA logistics system and high user purchasing power. Highly competitive but large market space, suitable for sellers with certain capital and operational experience.',
      badge: 'Global Leader',
      features: ['FBA Logistics', 'Global Market', 'Prime Members', 'Brand Protection'],
    }
  },
  'shopify': {
    en: {
      description: 'The world\'s leading independent site building platform, allowing quick creation of brand official websites. High autonomy but requires self-driven traffic, suitable for sellers with brand awareness.',
      badge: 'Independent Site',
      features: ['Quick Site Building', 'High Autonomy', 'Rich Apps', 'Brand Official Site'],
    }
  },
  'alibaba': {
    en: {
      name: 'Alibaba International',
      description: 'China\'s largest B2B cross-border e-commerce platform, connecting global buyers. Suitable for factories and traders, with large order sizes but longer sales cycles.',
      badge: 'B2B Leader',
      features: ['B2B Wholesale', 'Global Buyers', 'RFQ Quotes', 'Trade Assurance'],
    }
  },
};

export function getPlatformTranslation(platformId: string, locale: Locale): PlatformTranslation | undefined {
  return platformTranslations[platformId]?.[locale];
}
