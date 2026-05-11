# ADR 0002: 合并查询层（queries-i18n + queries-locale → queries-translated）

## 状态

已接受 (Accepted)

## 背景

国际化重构后，查询层被拆分为三个文件：

- `queries.ts` — 纯数据查询，返回原始中文数据
- `queries-i18n.ts` — 翻译函数（`translateTool`、`translateGuide`、`translatePlatform`）
- `queries-locale.ts` — 将前两者粘合，提供 `getXxxLocale()` 函数

这形成了**传递链**（pass-through chain）：`queries-locale.ts` 几乎只是 `queries.ts` 和 `queries-i18n.ts` 的组合，而 `queries-i18n.ts` 只是字段映射。两个模块都是浅层传递器。

## 决策

将 `queries-i18n.ts` 和 `queries-locale.ts` **合并为单一的 `queries-translated.ts`**：

- 内部保留 `translateTool`、`translateGuide`、`translatePlatform` 作为私有函数
- 外部暴露统一的 `getXxxLocale()` API
- 页面层只导入 `queries-translated.ts`，不再直接导入 `queries.ts`

### 架构变化

```
Before:
  页面 → queries-locale.ts → queries.ts
                ↓
         queries-i18n.ts → i18n/data/*.ts

After:
  页面 → queries-translated.ts → queries.ts
                ↓
         i18n/data/*.ts
```

## 权衡分析

### 方案对比

| 方案 | 模块数量 | 接口复杂度 | 测试表面 | 决策 |
|------|----------|------------|----------|------|
| 保持三层分离 | 3 | 高（需理解传递关系） | 大 | ❌ 过度拆分 |
| 合并为 queries-translated.ts | 1 | 低（单一入口） | 小 | ✅ 深度模块 |
| 把翻译逻辑推入 queries.ts | 1 | 中（污染纯数据层） | 中 | ❌ 违反单一职责 |

### 关键权衡

1. **queries.ts 是否应该知道 i18n？**
   - 选择：否。`queries.ts` 保持纯数据查询，不依赖任何 i18n 模块
   - 理由：数据层应该对 UI 语言无感知，便于未来接入外部数据源

2. **翻译函数是否公开？**
   - 选择：内部私有，但通过 `export { translateTool, translateGuide, translatePlatform }` 提供给需要手动翻译的场景
   - 理由：页面有时需要直接翻译（如 `guides/[slug].astro` 中的 `relatedGuides`），但大部分场景应使用 `getXxxLocale()`

3. **删除还是保留旧文件？**
   - 选择：删除 `queries-i18n.ts` 和 `queries-locale.ts`
   - 理由：避免维护者困惑，防止页面继续导入已废弃的模块

## 后果

### 积极影响

- 查询层从 3 个文件减少到 1 个，心智负担降低
- 翻译逻辑集中在一处，新增查询时只需改一个文件
- 页面导入路径统一，不再需要在 `queries.ts` / `queries-locale.ts` / `queries-i18n.ts` 之间选择
- 测试只需覆盖 `queries-translated.ts` 的接口

### 消极影响

- `queries-translated.ts` 文件行数增加（约 120 行），但接口更小
- 需要一次性更新所有页面的导入路径（已完成）

## 相关术语

根据项目 [CONTEXT.md](../../CONTEXT.md)：

- **Translated Query**：`queries-translated.ts` 中返回已本地化实体数据的查询函数
- **Translation Data**：`i18n/data/*.ts` 中按实体分文件存储的翻译映射

## 参考

- [CONTEXT.md](../../CONTEXT.md) — 国际化架构分层设计
- `src/data/queries-translated.ts` — 合并后的查询层实现
