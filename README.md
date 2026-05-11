# StoryInk

> 跨境电商 AI 工具导航站 — 帮中国卖家找到真正适合的 AI 工具

---

## 技术栈

| 层级 | 技术 | 版本 |
|------|------|------|
| 框架 | Astro | ^6.2.1 |
| UI 框架 | React | ^19.1.0 |
| 样式 | Tailwind CSS | ^4.1.4 |
| 组件库 | shadcn/ui | - |
| 图标 | Lucide React | ^1.14.0 |
| 测试 | Vitest | ^4.1.5 |
| 包管理 | pnpm | - |

---

## 快速开始

```bash
# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev

# 构建
pnpm build

# 预览构建产物
pnpm preview

# 运行测试
pnpm test
```

---

## 流量监控配置

StoryInk 支持接入以下流量监控服务，所有配置通过环境变量管理。

### 支持的服务

| 服务 | 环境变量 | 是否需要代码 | 说明 |
|------|----------|-------------|------|
| Google Analytics 4 | `PUBLIC_GA4_ID` | 是 | 国际主流分析工具 |
| 百度统计 | `PUBLIC_BAIDU_TONGJI_ID` | 是 | 国内访问稳定，含搜索引擎数据 |
| Microsoft Clarity | `PUBLIC_CLARITY_PROJECT_ID` | 是 | 免费热力图与录屏回放 |
| Cloudflare Web Analytics | 无需配置 | 否 | 纯服务端，无脚本，后台开启即可 |

### 配置步骤

1. 复制环境变量模板：

   ```bash
   cp .env.example .env
   ```

2. 编辑 `.env`，填入你的 Tracking ID：

   ```env
   # Google Analytics 4 - Measurement ID (格式: G-XXXXXXXXXX)
   PUBLIC_GA4_ID=G-XXXXXXXXXX

   # 百度统计 - Tracking ID (格式: 32位字符串)
   PUBLIC_BAIDU_TONGJI_ID=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx

   # Microsoft Clarity - Project ID
   PUBLIC_CLARITY_PROJECT_ID=xxxxxxxxxx
   ```

3. 重新构建并部署：

   ```bash
   pnpm build
   ```

### 各平台 ID 获取方式

#### Google Analytics 4

1. 访问 [Google Analytics](https://analytics.google.com/)
2. 创建账号 → 创建媒体资源
3. 数据流 → Web → 输入网站 URL
4. 复制 **衡量 ID**（格式 `G-XXXXXXXXXX`）

#### 百度统计

1. 访问 [百度统计](https://tongji.baidu.com/)
2. 新增网站，填写网站域名
3. 获取统计代码中的 `hm.js?` 后面的 32 位字符串

#### Microsoft Clarity

1. 访问 [Microsoft Clarity](https://clarity.microsoft.com/)
2. 添加新项目，输入网站 URL
3. 复制项目设置中的 **Project ID**

#### Cloudflare Web Analytics

1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. 选择你的域名 → Analytics → Web Analytics
3. 点击 **开启** 即可，无需前端代码

### 注意事项

- 环境变量留空时，对应监控脚本不会加载，避免开发/预览环境污染数据
- 所有监控服务通过 `Layout.astro` 统一注入，全站 56 个页面自动覆盖
- 多语言版本（`/zh/`、`/en/`）通过 URL 前缀自然区分，无需额外配置
- 当前仅追踪基础页面浏览（PV/UV/停留时长），自定义事件追踪后续按需添加

---

## 项目文档

| 文档 | 说明 |
|------|------|
| [AGENTS.md](AGENTS.md) | Agent 协作手册（项目概览、架构、规范） |
| [CONTEXT.md](CONTEXT.md) | 领域上下文（实体定义、术语、关系图） |
| [DESIGN.md](DESIGN.md) | 设计系统（配色、字体、布局规范） |
| [DEPLOY.md](DEPLOY.md) | 多平台部署指南 |
| `docs/adr/` | 架构决策记录 |

---

## 许可证

MIT
