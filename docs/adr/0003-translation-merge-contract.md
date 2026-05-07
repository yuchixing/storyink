# ADR 0003: 翻译数据合并契约（mergeTranslated<T>）

## 状态

已接受 (Accepted)

## 背景

国际化实现初期，`ToolTranslation` 接口所有字段都是可选的（`name?: string`），导致每个 `translateXxx` 函数都要写防御式回退：

```ts
// 旧实现（queries-i18n.ts）
return {
  ...tool,
  name: trans.name ?? tool.name,
  shortDescription: trans.shortDescription ?? tool.shortDescription,
  description: trans.description ?? tool.description,
  tags: trans.tags ?? tool.tags,
};
```

这种模式的问题：
1. **重复**：每个翻译函数都要手动展开每个字段
2. **易遗漏**：新增字段时，容易忘记在翻译函数中添加 `??` 回退
3. **脆弱**：翻译数据与原始数据的字段映射散落在多个文件中

## 决策

引入 **泛型合并函数 `mergeTranslated<T>`**，自动将翻译字段覆盖到原始数据上：

```ts
function mergeTranslated<T extends Record<string, unknown>>(
  original: T,
  translation: Partial<T> | undefined
): T {
  if (!translation) return original;
  return { ...original, ...translation };
}
```

翻译函数简化为：

```ts
function translateTool(tool: AITool, locale: Locale): AITool {
  if (locale === "zh") return tool;
  const trans = getToolTranslation(tool.id, locale);
  return mergeTranslated(tool, trans);
}
```

## 权衡分析

### 方案对比

| 方案 | 实现复杂度 | 新增字段成本 | 类型安全 | 决策 |
|------|------------|--------------|----------|------|
| 手动 `??` 回退 | 低（每个字段一行） | 高（需改所有翻译函数） | 中 | ❌ 易遗漏 |
| `mergeTranslated<T>` 泛型 | 低（一行合并） | 低（自动覆盖） | 高 | ✅ 推荐 |
| Proxy 自动拦截 | 高（需理解 Proxy 语义） | 低 | 低（运行时魔法） | ❌ 过度设计 |

### 关键权衡

1. **是否保留可选字段？**
   - 选择：保留。`ToolTranslation` 字段仍为可选，允许部分翻译
   - 理由：并非所有字段都需要翻译（如 `rating`、`freeTrial` 等通用字段），强制全量翻译会增加维护成本

2. **如何处理未翻译字段？**
   - 选择：自动回退到原始数据（通过对象展开 `...original`）
   - 理由：用户看到中文比看到空值更好，且与现有行为一致

3. **是否对 `zh` 特殊处理？**
   - 选择：是。`locale === 'zh'` 时直接返回原始数据，跳过翻译查找
   - 理由：中文是默认语言，避免不必要的对象创建和查找开销

## 后果

### 积极影响

- 翻译函数从 8-10 行减少到 3-4 行
- 新增字段时，只需在 `ToolTranslation` 接口中添加，无需修改 `translateTool` 函数
- 翻译回退逻辑集中在一处（`mergeTranslated`），便于统一调整策略
- 类型安全：TypeScript 会检查 `Partial<T>` 的字段是否属于 `T`

### 消极影响

- 对象展开会创建新对象，有轻微的性能开销（在 SSG 构建时不敏感）
- 如果翻译数据包含原始数据中不存在的字段，TypeScript 不会报错（但运行时会被 `T` 类型约束）

## 边界情况

1. **翻译字段为 `null` 或空字符串**：对象展开会覆盖原始值，可能导致显示空内容
   - 缓解：`getToolTranslation` 等查找函数应过滤掉空值（当前实现已如此）

2. **嵌套对象翻译**：`mergeTranslated` 只做浅合并，嵌套对象（如 `content` 数组）需要单独处理
   - 缓解：当前数据模型中没有需要深度合并的嵌套对象，如有需要可扩展为 `deepMerge`

## 相关术语

根据项目 [CONTEXT.md](../../CONTEXT.md)：

- **Translation Data**：`i18n/data/*.ts` 中按实体分文件存储的翻译映射，字段为 `Partial<T>`
- **Translated Query**：通过 `mergeTranslated` 生成的已本地化实体数据

## 参考

- [CONTEXT.md](../../CONTEXT.md) — 国际化架构设计
- `src/data/queries-translated.ts` — `mergeTranslated<T>` 实现
- `src/i18n/data/tools.ts` — `ToolTranslation` 接口定义
