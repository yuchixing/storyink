# StoryInk 领域上下文

> 跨境电商 AI 工具导航站 — 领域术语与概念定义

---

## 核心领域实体

### AITool（AI 工具）

卖家在跨境电商运营中使用的软件工具，通常基于 AI 技术。

**关键属性：**
- `id` — 唯一标识符（如 `helium-10`）
- `name` — 显示名称（如 `"Helium 10"`）
- `slug` — URL 友好标识（如 `"helium-10"`）
- `supportedPlatforms` — **支持的平台**列表，表示该工具可用于哪些电商平台
- `category` — 功能分类（如 `"AI 选品"`、`"Listing 优化"`）
- `pricingType` — 定价模式（`free` | `freemium` | `paid` | `enterprise`）
- `priceLevel` — 价格档位（`free` | `budget` | `standard` | `premium` | `enterprise`）
- `chineseSupport` — 是否支持中文界面/客服
- `freeTrial` — 是否提供免费试用
- `rating` — 用户评分（0-5）

### Guide（使用指南）

针对特定电商平台的新手或进阶教程，推荐合适的 AI 工具组合。

**关键属性：**
- `id` — 唯一标识符（如 `temu-beginner`）
- `slug` — URL 友好标识
- `title` — 指南标题
- `targetPlatform` — **目标平台**，表示该指南针对哪个电商平台
- `difficulty` — 难度等级（`beginner` | `intermediate` | `advanced`）
- `budget` — 预算范围（如 `"<$30/月"`）
- `content` — 指南内容章节
- `recommendedTools` — 推荐的工具 ID 列表

### Marketplace（电商平台）

跨境电商的运营平台，卖家可以选择入驻的渠道。

**关键属性：**
- `id` — 唯一标识符（如 `temu`）
- `slug` — URL 友好标识
- `name` — 完整名称（如 `"Temu 全托管"`）
- `shortName` — 简称（如 `"Temu"`）
- `difficulty` — 运营难度（`beginner` | `intermediate` | `advanced`）
- `startupCost` — 启动成本（如 `"￥0-5000"`）
- `features` — 平台特色功能列表
- `bestFor` — 适合的人群/商家类型

---

## 术语对照表

| 术语 | 定义 | 示例 |
|------|------|------|
| **supportedPlatforms** | 工具支持的平台列表 | `["亚马逊", "Shopify"]` |
| **targetPlatform** | 指南针对的单一平台 | `"Temu 全托管"` |
| **Marketplace** | 电商平台实体 | Temu、TikTok Shop、亚马逊 |
| **Category** | 工具功能分类 | `"AI 选品"`、`"Listing 优化"` |
| **Price Level** | 价格档位 | `free`、`budget`、`standard` |
| **Pricing Type** | 定价模式 | `free`、`freemium`、`paid` |
| **Locale** | 语言代码，用于路由前缀和翻译选择。本项目采用两字母语言代码（非完整 locale） | `'zh'`、`'en'` |
| **TranslationKey** | UI 文本的翻译键，类型安全的联合类型 | `'nav.home'`、`'hero.title'` |
| **Translation Data** | 实体级翻译映射，存储在 `src/i18n/data/` 下，按实体分文件 | `tools.ts`、`guides.ts`、`platforms.ts` |
| **Translated Query** | 自动翻译的查询函数，返回已本地化的实体数据 | `getToolBySlugLocale()` |
| **Static Path Factory** | 为 `[slug].astro` 动态路由生成 `getStaticPaths` 的工厂函数 | `createToolPaths()` |
| **部署 (Deploy)** | 将代码构建产物推送到托管服务商的技术动作 | GitHub Actions 执行 `astro build` 并上传到 Cloudflare Pages |
| **发布 (Publish)** | 新内容（工具/指南/文章）对用户可见的业务动作 | 新增一款 AI 工具数据并上线展示 |
| **托管服务商 (Hosting Provider)** | 静态站点部署目标（Cloudflare/Vercel/Netlify 等），区别于电商平台 | Cloudflare Pages、Vercel、Netlify |

---

## 关系图

```
Marketplace (电商平台)
    │
    ├── has many ──► AITool (通过 supportedPlatforms)
    │
    ├── has many ──► Guide (通过 targetPlatform)
    │
    └── has many ──► features, bestFor

Guide (指南)
    │
    ├── targets ──► Marketplace (targetPlatform)
    │
    └── recommends ──► AITool (通过 recommendedTools)

AITool (工具)
    │
    ├── supports ──► Marketplace[] (supportedPlatforms)
    │
    └── belongs to ──► Category
```

---

## 国际化 (i18n) 架构

### 分层设计（重构后）

```
┌─────────────────────────────────────────┐
│  页面层 (Pages) — .astro 文件            │
│  使用 queries-translated.ts 获取已翻译数据 │
├─────────────────────────────────────────┤
│  翻译查询层 (queries-translated.ts)       │
│  合并原 queries.ts + queries-i18n.ts     │
│  内部封装翻译逻辑，外部暴露统一 API       │
│  强制翻译，防止遗漏                      │
├─────────────────────────────────────────┤
│  纯数据层 (queries.ts)                   │
│  纯函数查询，无框架依赖                  │
│  返回原始中文数据                        │
├─────────────────────────────────────────┤
│  翻译数据层 (i18n/data/*.ts)             │
│  按实体分文件存储翻译映射                │
│  tools.ts / guides.ts / platforms.ts    │
│  scene-guide.ts（页面级数据翻译）        │
└─────────────────────────────────────────┘
```

### 关键设计决策

1. **查询与翻译合并**：`queries-translated.ts` 是查询层的唯一入口，页面不再直接导入 `queries.ts`
2. **自动回退机制**：`mergeTranslated<T>` 泛型函数实现翻译字段自动回退到原始数据
3. **数据与翻译分离**：原始数据保持中文，翻译映射存储在独立的 `i18n/data/` 目录
4. **页面数据翻译化**：场景向导等页面级数据也提取到 `i18n/data/`，消除页面内的条件渲染

### 开发规范

- **页面组件**必须导入 `queries-translated.ts`，不能直接导入 `queries.ts`
- `queries-translated.ts` 中的函数名以 `Locale` 结尾（如 `getFeaturedToolsLocale`）
- 品牌名和平台固有名称不翻译（如 "Temu"、"Shopify"、"亚马逊"）
- UI 标签和描述文本必须翻译
- 新增实体翻译时，在 `i18n/data/` 下创建对应文件，并在 `queries-translated.ts` 中注册

---

## 路由与静态生成

### 动态路由工厂

为减少 `[slug].astro` 页面的样板代码，使用 `src/i18n/paths.ts` 中的工厂函数：

| 工厂函数 | 用途 | 对应页面 |
|----------|------|----------|
| `createToolPaths()` | 生成工具详情页路径 | `tools/[slug].astro` |
| `createGuidePaths()` | 生成指南详情页路径 | `guides/[slug].astro` |
| `createPlatformPaths()` | 生成平台详情页路径 | `platforms/[slug].astro` |
| `createCategoryPaths()` | 生成分类页路径 | `category/[slug].astro` |

### 设计原则

- 工厂函数与 `src/i18n/index.ts` 分离，避免循环依赖
- 工厂函数直接导入数据模块（`@/data/tools` 等），不通过参数传递
- 新增动态路由时，优先创建工厂函数而非内联 `generateLocalePaths`

---

## 命名约定

- **实体名**：PascalCase（`AITool`、`Guide`、`Marketplace`）
- **属性名**：camelCase（`supportedPlatforms`、`targetPlatform`）
- **Slug**：kebab-case（`helium-10`、`temu-beginner`）
- **ID**：kebab-case，通常与 slug 一致
- **翻译文件名**：与对应数据文件同名（`tools.ts` → `i18n/data/tools.ts`）
- **工厂函数名**：`create` + 实体名 + `Paths`（`createToolPaths`）
