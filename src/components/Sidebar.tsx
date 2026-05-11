import { cn } from "@/lib/utils";
import { translations } from "@/i18n/translations";
import { categorySlugs } from "@/data/tools";
import type { Locale, TranslationKey } from "@/i18n";

interface NavItem {
  icon: string;
  labelKey: string;
  count?: number;
  href: string;
  matchPath: string;
}

interface CategoryItem {
  icon: string;
  labelZh: string;
  labelEn: string;
  count: number;
  slug: string;
}

function getNavItems(locale: Locale): NavItem[] {
  // matchPath is used for active state detection based on URL
  return [
    { icon: "⌂", labelKey: 'nav.home', href: "/", matchPath: `/${locale}`, count: undefined },
    { icon: "◈", labelKey: 'nav.tools', href: "/tools", matchPath: `/${locale}/tools`, count: 16 },
    { icon: "✦", labelKey: 'nav.guides', href: "/guides", matchPath: `/${locale}/guides`, count: 6 },
    { icon: "◎", labelKey: 'nav.platforms', href: "/platforms", matchPath: `/${locale}/platforms`, count: 6 },
    { icon: "▲", labelKey: 'nav.trending', href: "/trending", matchPath: `/${locale}/trending`, count: undefined },
  ];
}

function getCategoryItems(): CategoryItem[] {
  return [
    { icon: "◉", labelZh: "AI 选品", labelEn: "AI Product Research", count: 18, slug: categorySlugs["AI 选品"] },
    { icon: "◉", labelZh: "Listing 优化", labelEn: "Listing Optimization", count: 15, slug: categorySlugs["Listing 优化"] },
    { icon: "◉", labelZh: "广告投放", labelEn: "Ad Campaigns", count: 12, slug: categorySlugs["广告投放"] },
    { icon: "◉", labelZh: "AI 客服", labelEn: "AI Customer Service", count: 9, slug: categorySlugs["AI 客服"] },
    { icon: "◉", labelZh: "内容生成", labelEn: "Content Generation", count: 21, slug: categorySlugs["内容生成"] },
    { icon: "◉", labelZh: "库存管理", labelEn: "Inventory Management", count: 8, slug: categorySlugs["库存管理"] },
  ];
}

function t(locale: Locale, key: TranslationKey): string {
  return translations[locale][key] ?? key;
}

function isActiveNavItem(pathname: string, matchPath: string): boolean {
  // Exact match for home, prefix match for others
  if (matchPath === `/${matchPath.split('/')[1]}`) {
    return pathname === matchPath;
  }
  return pathname.startsWith(matchPath);
}

interface SidebarProps {
  locale?: Locale;
}

export default function Sidebar({ locale = 'zh' }: SidebarProps) {
  // Use URL pathname instead of React state for active detection
  // This ensures active state survives refreshes and matches browser history
  const pathname = typeof window !== 'undefined' ? window.location.pathname : '';

  const mainNavItems = getNavItems(locale);
  const categoryItems = getCategoryItems();

  return (
    <aside className="w-[220px] h-full border-r border-[#e0e0e0] bg-white overflow-y-auto">
      {/* Logo */}
      <div className="px-4 py-4 mb-2">
        <a href={`/${locale}`} className="flex items-center gap-2 text-[15px] font-semibold text-[#0a0a0a] font-mono">
          <span className="text-sm text-[#ff6b35]">◆</span>
          {t(locale, 'site.title').split(' — ')[0]}
        </a>
      </div>

      {/* Main Navigation */}
      <nav className="px-2">
        {mainNavItems.map((item) => {
          const label = t(locale, item.labelKey as TranslationKey);
          const isActive = isActiveNavItem(pathname, item.matchPath);
          return (
            <a
              key={item.labelKey}
              href={`/${locale}${item.href}`}
              className={cn(
                "flex items-center gap-2.5 px-3 py-2 rounded-md text-[13px] transition-all duration-150 mb-0.5 font-mono",
                isActive
                  ? "bg-[#f5f5f5] text-[#0a0a0a] font-medium"
                  : "text-[#404040] hover:bg-[#f5f5f5] hover:text-[#0a0a0a]"
              )}
            >
              <span className="w-[18px] h-[18px] flex items-center justify-center text-sm opacity-60">
                {item.icon}
              </span>
              <span>{label}</span>
              {item.count !== undefined && (
                <span className="ml-auto text-[11px] text-[#808080]">
                  {item.count}
                </span>
              )}
            </a>
          );
        })}
      </nav>

      {/* Categories Section */}
      <div className="mt-4 px-4">
        <div className="text-[10px] font-semibold uppercase text-[#808080] tracking-wider py-2 font-mono">
          {t(locale, 'tools.filter.category')}
        </div>
      </div>
      <nav className="px-2">
        {categoryItems.map((item) => (
          <a
            key={item.labelEn}
            href={`/${locale}/category/${item.slug}`}
            className="flex items-center gap-2.5 px-3 py-2 rounded-md text-[13px] text-[#404040] hover:bg-[#f5f5f5] hover:text-[#0a0a0a] transition-all duration-150 mb-0.5 font-mono"
          >
            <span className="w-[18px] h-[18px] flex items-center justify-center text-sm opacity-60">
              {item.icon}
            </span>
            <span>{locale === 'zh' ? item.labelZh : item.labelEn}</span>
            <span className="ml-auto text-[11px] text-[#808080]">
              {item.count}
            </span>
          </a>
        ))}
      </nav>
    </aside>
  );
}
