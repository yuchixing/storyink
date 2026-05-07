# ADR 0004: 动态路由静态路径工厂（Static Path Factories）

## 状态

已接受 (Accepted)

## 背景

StoryInk 使用 Astro 的 `getStaticPaths()` 生成 SSG 动态路由。国际化后，每个 `[slug].astro` 页面都需要为每种语言生成路径，导致重复样板：

```ts
// tools/[slug].astro
export function getStaticPaths() {
  return generateLocalePaths(aiTools, { propName: 'tool' });
}

// guides/[slug].astro
export function getStaticPaths() {
  return generateLocalePaths(guides, { propName: 'guide' });
}

// platforms/[slug].astro
export function getStaticPaths() {
  return generateLocalePaths(marketplaces, { propName: 'platform' });
}
```

6 个动态路由中，有 4 个遵循完全相同的模式：导入数据数组 → 调用 `generateLocalePaths` → 指定 `propName`。只有 `category/[slug].astro` 稍有不同（使用 `categorySlugs` 映射）。

## 决策

创建 **静态路径工厂函数**，封装 `generateLocalePaths` 的调用：

```ts
// src/i18n/paths.ts
export function createToolPaths() {
  return generateLocalePaths(aiTools, { propName: 'tool' });
}

export function createGuidePaths() {
  return generateLocalePaths(guides, { propName: 'guide' });
}

export function createPlatformPaths() {
  return generateLocalePaths(marketplaces, { propName: 'platform' });
}

export function createCategoryPaths() {
  // 特殊处理：category 使用 slug 映射而非数组
  const paths = [];
  for (const locale of locales) {
    for (const category of categories) {
      const slug = categorySlugs[category];
      if (slug) paths.push({ params: { locale, slug }, props: {} });
    }
  }
  return paths;
}
```

页面简化为：

```ts
import { createToolPaths } from "@/i18n/paths";
export function getStaticPaths() {
  return createToolPaths();
}
```

### 文件隔离

工厂函数放在独立的 `src/i18n/paths.ts` 中，而非 `src/i18n/index.ts`：

- **原因**：避免循环依赖。`guides/[slug].astro` 导入 `@/i18n`，而 `@/i18n` 如果直接导入 `@/data/guides` 会形成循环
- **效果**：`paths.ts` 直接导入数据模块，页面导入 `paths.ts`，与 `index.ts` 解耦

## 权衡分析

### 方案对比

| 方案 | 样板代码 | 循环依赖风险 | 语义清晰度 | 决策 |
|------|----------|--------------|------------|------|
| 内联 `generateLocalePaths` | 中（每个页面 3-5 行） | 低 | 中 | ❌ 重复 |
| 工厂函数（同文件） | 低（每个页面 1 行） | 高 | 高 | ❌ 循环依赖 |
| 工厂函数（独立文件） | 低（每个页面 1 行） | 低 | 高 | ✅ 推荐 |

### 关键权衡

1. **工厂函数是否接受参数？**
   - 选择：不接受。工厂函数直接导入数据模块，不通过参数传递
   - 理由：参数化会增加接口复杂度，而当前每个工厂的行为是固定的。如果未来需要参数（如过滤条件），再扩展为接受 `options`

2. **`generateLocalePaths` 是否保留公开？**
   - 选择：保留，但移至 `paths.ts`。用于工厂函数内部和特殊场景（如 `category` 的自定义逻辑）
   - 理由：保持灵活性，允许非标准路由自定义路径生成

3. **是否用高阶函数替代？**
   - 选择：否。使用具名工厂函数而非 `createPathsFor(data, propName)`
   - 理由：具名函数在 IDE 中自动补全更友好，且能承载特殊逻辑（如 `category` 的 `categorySlugs` 映射）

## 后果

### 积极影响

- 动态路由页面的 `getStaticPaths` 从 3-5 行减少到 1 行
- 新增动态路由时，只需选择对应的工厂函数，降低出错概率
- 路径生成逻辑集中在一处，便于统一调整（如未来支持第三种语言时）
- 页面文件更专注于渲染逻辑，而非路径生成细节

### 消极影响

- 增加了一个文件（`src/i18n/paths.ts`），但这是独立的 seam，不影响其他模块
- 工厂函数直接导入数据模块，意味着 `paths.ts` 会随数据模块加载。但在 SSG 构建时这不是问题

## 边界情况

1. **非标准动态路由**：如果未来有路由不遵循 `/{locale}/{entity}/{slug}` 模式，可直接使用 `generateLocalePaths` 或自定义逻辑
2. **动态参数**：`getStaticPaths` 不支持真正的运行时参数，工厂函数仅用于构建时路径生成

## 相关术语

根据项目 [CONTEXT.md](../../CONTEXT.md)：

- **Static Path Factory**：为 `[slug].astro` 动态路由生成 `getStaticPaths` 的工厂函数
- **Locale**：两字母语言代码，用于路由前缀（`'zh'`、`'en'`）

## 参考

- [CONTEXT.md](../../CONTEXT.md) — 路由与静态生成设计
- `src/i18n/paths.ts` — 工厂函数实现
- `src/pages/[locale]/tools/[slug].astro` — 使用工厂的示例页面
