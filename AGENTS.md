# StoryInk — Agent 协作手册

> 跨境电商 AI 工具导航站（Astro + React + Tailwind CSS）

---

## 1. 项目概览

### 1.1 定位与目标
StoryInk（跨境智选）是一个专注服务**中国跨境电商新手卖家**的 AI 工具导航站。核心价值不是"收录最全"，而是"场景化推荐"——通过平台、预算、运营环节等维度，帮卖家找到真正适合的 AI 工具，降低选型成本。

### 1.2 技术栈
| 层级 | 技术 | 版本 | 用途 |
|------|------|------|------|
| 框架 | Astro | ^6.2.1 | 静态站点生成、SSG 路由、内容页面 |
| UI 框架 | React | ^19.1.0 | 交互组件（Sidebar、Header 等） |
| 样式 | Tailwind CSS | ^4.1.4 | 原子化 CSS、响应式布局 |
| 组件库 | shadcn/ui | - | Button、Card、Input、Badge 等基础组件 |
| 图标 | Lucide React | ^1.14.0 | 图标系统 |
| 校验 | Zod | ^3.23.8 | 数据 Schema 校验 |
| 测试 | Vitest | ^4.1.5 | 单元测试 |
| 包管理 | pnpm | - | 依赖管理 |

### 1.3 设计系统
项目采用 **Minimal White Monospace** 设计系统（详见 [DESIGN.md](DESIGN.md)）：
- **主色调**：纯白 `#ffffff` 背景 + 近黑 `#0a0a0a` 强调
- **字体**：IBM Plex Mono（等宽字体）+ Noto Sans SC（中文回退）
- **风格**：极简、技术感、精密工程感
- **交互**：hover 统一为黑底白字反色效果
- **布局**：左侧固定 Sidebar + 中间内容区 + 可选右侧边栏

---

## 2. 项目结构

```
StoryInk/
├── public/                     # 静态资源
│   └── favicon.svg
├── src/
│   ├── components/             # 组件层
│   │   ├── ui/                 # shadcn/ui 基础组件
│   │   │   ├── badge.tsx
│   │   │   ├── button.tsx      # 自定义变体：pill, pill-outline
│   │   │   ├── card.tsx
│   │   │   └── input.tsx
│   │   ├── Footer.tsx          # 页脚（React）
│   │   ├── Header.tsx          # 顶部导航（React，当前未使用）
│   │   ├── PageShell.astro     # 页面外壳：布局骨架 + 顶部栏 + Sidebar 容器
│   │   ├── Sidebar.tsx         # 左侧导航（React，client:load）
│   │   ├── ToolCard.tsx        # 工具卡片（React，预留）
│   │   ├── ToolGrid.tsx        # 工具网格（React，预留）
│   │   └── ToolListItem.astro  # 工具列表项（Astro，主要展示组件）
│   ├── data/                   # 数据层 —— 核心领域数据
│   │   ├── tools.ts            # AI 工具数据 + 类型定义 + 常量
│   │   ├── platforms.ts        # 电商平台数据 + 类型定义
│   │   ├── guides.ts           # 选型指南数据 + 类型定义
│   │   ├── queries.ts          # 数据查询/筛选函数（纯函数）
│   │   ├── queries.test.ts     # 查询函数单元测试（Vitest）
│   │   └── validation.ts       # Zod Schema + 校验函数
│   ├── layouts/                # 布局层
│   │   └── Layout.astro        # 根布局：HTML 骨架、字体加载、SEO Meta
│   ├── lib/                    # 工具库
│   │   └── utils.ts            # cn() 工具函数（clsx + tailwind-merge）
│   ├── pages/                  # 页面路由（Astro 文件路由）
│   │   ├── index.astro         # 首页（Hero + 指南卡片 + 热门工具 + 文章列表）
│   │   ├── tools.astro         # 工具目录页（筛选器 + 工具列表）
│   │   ├── tools/
│   │   │   └── [slug].astro    # 工具详情页（SSG）
│   │   ├── guides.astro        # 指南列表页
│   │   ├── guides/
│   │   │   └── [slug].astro    # 指南详情页（SSG）
│   │   ├── platforms.astro     # 平台列表页
│   │   ├── platforms/
│   │   │   └── [slug].astro    # 平台详情页（SSG）
│   │   ├── category/
│   │   │   └── [slug].astro    # 分类页（SSG）
│   │   ├── scene-guide.astro   # 场景选择向导（4 步问卷）
│   │   └── trending.astro      # 趋势洞察页（数据统计视图）
│   └── styles/
│       └── global.css          # 全局样式 + Tailwind 主题变量
├── .trae/skills/               # Trae Agent Skills（项目自定义技能）
│   ├── improve-codebase-architecture/
│   ├── grill-with-docs/
│   ├── tdd/
│   ├── to-issues/
│   ├── to-prd/
│   ├── design-consultation/
│   ├── frontend-design/
│   ├── grill-me/
│   └── huashu-design-master/
├── astro.config.mjs            # Astro 配置（React 集成 + Tailwind Vite 插件）
├── tsconfig.json               # TypeScript 配置（astro/tsconfigs/strict）
├── vitest.config.ts            # Vitest 测试配置
├── package.json
├── pnpm-lock.yaml
├── CONTEXT.md                  # 领域上下文（实体定义、术语、关系图）
└── DESIGN.md                   # 设计系统文档
```

---

## 3. 架构设计

### 3.1 分层架构

```
┌─────────────────────────────────────────────────────────────┐
│  页面层 (Pages) — Astro .astro 文件                          │
│  index | tools | guides | platforms | scene-guide | trending │
├─────────────────────────────────────────────────────────────┤
│  组件层 (Components)                                         │
│  PageShell | Sidebar | ToolListItem | Footer | Header        │
├─────────────────────────────────────────────────────────────┤
│  数据层 (Data) — 纯 TypeScript 模块，无框架依赖              │
│  tools.ts | platforms.ts | guides.ts | queries.ts            │
├─────────────────────────────────────────────────────────────┤
│  校验层 (Validation)                                         │
│  Zod Schemas: AITool | Guide | Marketplace                   │
└─────────────────────────────────────────────────────────────┘
```

### 3.2 核心设计原则

1. **数据与视图分离**：所有数据定义在 `src/data/` 中，页面仅负责消费和渲染
2. **纯函数查询**：`queries.ts` 中所有函数均为纯函数，输入 → 输出，无副作用
3. **SSG 优先**：所有动态路由（`[slug].astro`）使用 `getStaticPaths()` 生成静态页面
4. **零后端依赖**：数据以 TypeScript 常量形式内联，无需 API 或数据库
5. **类型安全**：全链路 TypeScript，Zod 运行时校验补充编译时类型

### 3.3 数据流

```
用户请求 → Astro 路由匹配 → getStaticPaths() / 页面 frontmatter
                ↓
        调用 queries.ts 纯函数筛选数据
                ↓
        注入 Astro.props → .astro 模板渲染
                ↓
        React 组件（client:load）处理客户端交互
```

---

## 4. 核心领域模型

### 4.1 实体关系

```
Marketplace（电商平台）
    │
    ├── has many ──► AITool（通过 supportedPlatforms）
    │
    ├── has many ──► Guide（通过 targetPlatform）
    │
    └── has many ──► features, bestFor

Guide（指南）
    │
    ├── targets ──► Marketplace（targetPlatform）
    │
    └── recommends ──► AITool（通过 recommendedTools）

AITool（工具）
    │
    ├── supports ──► Marketplace[]（supportedPlatforms）
    │
    └── belongs to ──► Category
```

### 4.2 关键类型定义

| 实体 | 文件 | 核心字段 |
|------|------|----------|
| `AITool` | `tools.ts` | id, name, slug, category, supportedPlatforms[], pricingType, priceLevel, chineseSupport, freeTrial, rating, tags[] |
| `Guide` | `guides.ts` | id, slug, title, targetPlatform, difficulty, budget, content[], recommendedTools[] |
| `Marketplace` | `platforms.ts` | id, slug, name, shortName, difficulty, startupCost, features[], bestFor[] |

### 4.3 查询函数（queries.ts）

| 函数 | 用途 |
|------|------|
| `getToolBySlug` | 通过 slug 获取单个工具 |
| `getToolsByCategory` | 按分类筛选 |
| `getToolsByPlatform` | 按支持平台筛选 |
| `getToolsByPriceLevel` | 按价格档位筛选 |
| `getSimilarTools` | 获取同类工具（同分类） |
| `getFeaturedTools` | 获取精选工具 |
| `getTopRatedTools` | 按评分排序 |
| `getAffordableTools` | 按最高价格筛选 |
| `getGuideBySlug` | 通过 slug 获取指南 |
| `getGuidesByPlatform` | 按目标平台筛选指南 |
| `getCategoryBySlug` | slug → 分类名映射 |

---

## 5. 路由与页面

### 5.1 路由表

| 路由 | 页面文件 | 类型 | 说明 |
|------|----------|------|------|
| `/` | `index.astro` | 静态 | 首页，含 Hero、指南卡片、热门工具 |
| `/tools` | `tools.astro` | 静态 | 工具目录，含筛选器 |
| `/tools/:slug` | `tools/[slug].astro` | SSG | 工具详情页 |
| `/guides` | `guides.astro` | 静态 | 指南列表 |
| `/guides/:slug` | `guides/[slug].astro` | SSG | 指南详情页 |
| `/platforms` | `platforms.astro` | 静态 | 平台列表 |
| `/platforms/:slug` | `platforms/[slug].astro` | SSG | 平台详情页 |
| `/category/:slug` | `category/[slug].astro` | SSG | 分类页 |
| `/scene-guide` | `scene-guide.astro` | 静态 | 场景选择向导 |
| `/trending` | `trending.astro` | 静态 | 趋势洞察 |

### 5.2 页面布局模式

**标准三栏布局（首页）**：
```
┌──────────┬──────────────────────────────┬──────────┐
│ Sidebar  │        Main Content          │ Right    │
│ (fixed)  │                              │ Panel    │
│          │                              │ (可选)   │
└──────────┴──────────────────────────────┴──────────┘
```

**双栏布局（其他页面）**：
```
┌──────────┬──────────────────────────────┐
│ Sidebar  │        Main Content          │
│ (fixed)  │                              │
└──────────┴──────────────────────────────┘
```

### 5.3 页面外壳（PageShell）

`PageShell.astro` 是所有页面的统一外壳，提供：
- **Sidebar 容器**：桌面端固定左侧，移动端抽屉式
- **顶部 Header**：面包屑、搜索框、登录/订阅按钮
- **主内容区**：`<slot />`
- **右侧边栏（可选）**：`showRightPanel={true}` 时显示

---

## 6. 组件规范

### 6.1 组件分类

| 类型 | 示例 | 技术 | 加载策略 |
|------|------|------|----------|
| 布局组件 | PageShell, Layout | Astro | 服务端渲染 |
| 展示组件 | ToolListItem | Astro | 服务端渲染 |
| 交互组件 | Sidebar | React | `client:load` |
| UI 基础组件 | Button, Input, Badge | React | 按需加载 |

### 6.2 组件命名约定

- Astro 组件：PascalCase + `.astro`（`PageShell.astro`）
- React 组件：PascalCase + `.tsx`（`Sidebar.tsx`）
- 数据组件：camelCase + `.ts`（`queries.ts`）

### 6.3 样式规范

- **优先使用 Tailwind 工具类**，避免自定义 CSS
- **颜色硬编码**：项目未使用 CSS 变量，直接使用 `#0a0a0a`、 `#f5f5f5` 等值
- **字体**：`font-mono` 用于数据/标签，`font-semibold` 用于标题
- **间距**：以 4px 为基数的 Tailwind 间距体系

---

## 7. 数据管理

### 7.1 数据存储方式

当前所有数据以 **TypeScript 常量数组** 形式内联在 `src/data/` 中：
- `aiTools`: 16 款工具
- `marketplaces`: 6 个平台
- `guides`: 6 篇指南

**未来演进方向**：
- 小型 JSON 文件 + 构建时导入
- CMS（如 Sanity/Strapi）
- 轻量级数据库（SQLite/Supabase）

### 7.2 数据校验

`validation.ts` 提供 Zod Schema 和校验函数：
- `validateAITools(data)` — 返回校验通过的数据
- `validateGuides(data)`
- `validateMarketplaces(data)`

**使用场景**：数据迁移、外部数据导入时的运行时校验。

### 7.3 测试覆盖

`queries.test.ts` 覆盖所有查询函数：
- 正常查询场景
- 空结果场景
- 边界条件（limit 参数、不存在的 slug 等）

运行测试：`pnpm test`

---

## 8. 开发规范

### 8.1 命令

```bash
# 开发服务器
pnpm dev

# 构建（SSG）
pnpm build

# 预览构建产物
pnpm preview

# 测试
pnpm test

# 测试覆盖率
pnpm test:coverage
```

### 8.2 代码风格

- **TypeScript**: 严格模式（`astro/tsconfigs/strict`）
- **JSX**: `react-jsx` 转换
- **导入别名**: `@/` 指向 `src/`
- **无分号**: 项目未强制分号
- **注释**: 使用 `// ─── Section ───` 风格分隔代码区块

### 8.3 新增页面的标准模板

```astro
---
import PageShell from "@/components/PageShell.astro";
// 导入数据/查询函数

// 获取数据（构建时执行）
const data = ...;
---

<PageShell title="页面标题 — 跨境智选" breadcrumb={[
  { label: "首页", href: "/" },
  { label: "当前页" }
]}>
  <div class="p-4 sm:p-6 lg:p-8 max-w-[1100px] mx-auto">
    <!-- 页面内容 -->
  </div>
</PageShell>
```

---

## 9. 已知问题与技术债

### 9.1 当前问题

| 问题 | 位置 | 影响 | 建议修复 |
|------|------|------|----------|
| 筛选器无实际功能 | `tools.astro`, `guides.astro` | 筛选标签仅为 UI，点击无响应 | 添加客户端 JS 或 URL query 参数筛选 |
| 分页无实际功能 | 多个列表页 | 分页按钮禁用状态 | 实现分页逻辑或虚拟滚动 |
| 搜索框无实际功能 | `PageShell.astro` | 搜索输入无响应 | 实现客户端搜索或跳转搜索页 |
| 订阅表单无后端 | 多个页面 | 表单提交无处理 | 接入邮件服务或移除 |
| Sidebar 激活状态硬编码 | `Sidebar.tsx` | 刷新后激活状态丢失 | 基于当前路径计算激活状态 |
| 重复的布局代码 | `platforms.astro`, `scene-guide.astro`, `trending.astro` | 未使用 PageShell，Header/Sidebar 逻辑重复 | 统一使用 PageShell |

### 9.2 架构改进机会

1. **深度模块 — queries.ts**：当前接口较宽（20+ 函数），可按实体拆分为 `toolQueries.ts`、`guideQueries.ts`、`platformQueries.ts`
2. **深度模块 — 页面布局**：`platforms.astro` 等页面未使用 `PageShell`，导致 Header/Sidebar/移动端逻辑重复，应统一收敛到 `PageShell`
3. **接缝 — 数据源**：当前数据硬编码，可抽象 `DataSource` 接口，支持内存/JSON/API 多种适配器
4. **接缝 — 推荐引擎**：`scene-guide.astro` 的推荐逻辑硬编码，可抽象为 `RecommendationEngine` 模块

---

## 10. 扩展指南

### 10.1 添加新工具

1. 在 `src/data/tools.ts` 的 `aiTools` 数组中添加新对象
2. 确保字段完整，符合 `AITool` 接口
3. 运行 `pnpm test` 确保查询测试通过
4. 如需校验，运行 `validateAITools(aiTools)`

### 10.2 添加新页面

1. 在 `src/pages/` 下创建 `.astro` 文件
2. 使用 `PageShell` 包裹内容
3. 如需动态路由，使用 `getStaticPaths()`
4. 在 `Sidebar.tsx` 中添加导航项

### 10.3 添加新分类

1. 在 `tools.ts` 的 `categories` 数组中添加
2. 在 `queries.ts` 的 `categorySlugMap` 中添加 slug 映射
3. 在 `categoryDescriptions`（`category/[slug].astro`）中添加描述
4. 在 `Sidebar.tsx` 的 `categoryItems` 中添加导航

---

## 11. 依赖关系图

```
Layout.astro
  └── global.css
  └── Google Fonts (IBM Plex Mono, Noto Sans SC)

PageShell.astro
  └── Layout.astro
  └── Sidebar.tsx (client:load)

pages/*.astro
  └── PageShell.astro
  └── queries.ts
  └── data/*.ts

Sidebar.tsx
  └── lib/utils.ts (cn)

data/queries.ts
  └── data/tools.ts
  └── data/guides.ts
  └── data/platforms.ts

data/validation.ts
  └── zod
```

---

## 12. 外部资源

- [Astro 文档](https://docs.astro.build/)
- [Tailwind CSS 文档](https://tailwindcss.com/)
- [shadcn/ui 文档](https://ui.shadcn.com/)
- [CONTEXT.md](CONTEXT.md) — 领域术语与概念定义
- [DESIGN.md](DESIGN.md) — 设计系统完整规范
