import type { Locale } from '../types';

export interface ToolTranslation {
  name?: string;
  shortDescription?: string;
  description?: string;
  tags?: string[];
}

export const toolTranslations: Record<string, Record<Locale, ToolTranslation>> = {
  'helium-10': {
    en: {
      shortDescription: 'Amazon full-suite AI tool kit',
      description: 'Amazon full-suite AI tool kit covering product research, Listing optimization, keyword research, and inventory management.',
    }
  },
  'jungle-scout': {
    en: {
      shortDescription: 'Product research + supplier database',
      description: 'Product research and supplier database with AI-powered opportunity scoring and competitor analysis.',
    }
  },
  'copymonkey': {
    en: {
      shortDescription: 'AI Listing optimization',
      description: 'AI-powered Listing optimization tool that generates SEO-friendly product titles and descriptions.',
    }
  },
  'perpetua': {
    en: {
      shortDescription: 'AI advertising optimization',
      description: 'AI advertising optimization platform for Amazon and Walmart, automating bid management and campaign optimization.',
    }
  },
  'tidio': {
    en: {
      shortDescription: 'AI chatbot + ticketing',
      description: 'AI chatbot and customer service ticketing system with multilingual support and automated responses.',
    }
  },
  'jasper': {
    en: {
      shortDescription: 'AI content generation',
      description: 'AI content generation platform for marketing copy, product descriptions, and social media content.',
    }
  },
  'flair': {
    en: {
      shortDescription: 'AI product photography',
      description: 'AI product photography tool that generates professional product images without physical photoshoots.',
    }
  },
  'synthesia': {
    en: {
      shortDescription: 'AI video generation',
      description: 'AI video generation platform with virtual presenters, supporting 120+ languages for global marketing.',
    }
  },
  'sellersnap': {
    en: {
      shortDescription: 'AI repricing tool',
      description: 'AI-powered repricing tool for Amazon sellers, automatically adjusting prices based on competitor analysis.',
    }
  },
  'feedbackwhiz': {
    en: {
      shortDescription: 'Review management + automation',
      description: 'Amazon review management and automation platform for monitoring feedback and improving seller ratings.',
    }
  },
  'autods': {
    en: {
      shortDescription: 'Dropshipping automation',
      description: 'Dropshipping automation platform supporting multiple suppliers and automatic order fulfillment.',
    }
  },
  'dropship-io': {
    en: {
      shortDescription: 'Product research tool',
      description: 'Product research tool tracking TikTok trends and social media to discover potential winning products.',
    }
  },
  'ali-ai': {
    en: {
      shortDescription: 'Alibaba AI assistant',
      description: 'Alibaba International AI assistant for product sourcing, supplier communication, and order management.',
    }
  },
  'dianxiaomi': {
    en: {
      shortDescription: 'Cross-border ERP',
      description: 'Cross-border e-commerce ERP system supporting multi-platform order management and inventory synchronization.',
    }
  },
  'lingxing': {
    en: {
      shortDescription: 'Amazon operations ERP',
      description: 'Amazon operations ERP with financial accounting, inventory management, and data analytics.',
    }
  },
  'perci': {
    en: {
      shortDescription: 'AI Listing optimization',
      description: 'AI Listing optimization tool for Amazon, generating high-converting titles, bullets, and descriptions.',
    }
  },
};

export function getToolTranslation(toolId: string, locale: Locale): ToolTranslation | undefined {
  return toolTranslations[toolId]?.[locale];
}
