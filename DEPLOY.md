# StoryInk 多平台部署指南

> 本文档说明如何通过 GitHub Actions 将 StoryInk 部署到多个静态托管服务商。
>
> 注意：本文档中的"托管服务商"指 Cloudflare、Vercel 等部署目标，与业务领域中的"电商平台（Marketplace）"不同。
>
> 架构决策记录：[ADR 0001: 多托管服务商部署策略](../docs/adr/0001-multi-platform-deployment.md)

---

## 部署架构

```
Git Push to main
       │
       ▼
┌──────────────┐
│ GitHub Actions │  ← 单次构建 Astro 站点
│   Build Job    │
└──────────────┘
       │
       ▼
   dist/ 产物
       │
       ├───► Cloudflare Pages (自动，主站)
       ├───► Vercel (手动触发)
       ├───► Netlify (手动触发)
       └───► GitHub Pages (手动触发)
```

---

## 快速开始

### 1. 配置 Secrets

在 GitHub Repo → Settings → Secrets and variables → Actions → Repository secrets 中添加以下密钥：

#### Cloudflare Pages（主站，必需）

| Secret | 获取方式 |
|--------|----------|
| `CLOUDFLARE_API_TOKEN` | Cloudflare Dashboard → My Profile → API Tokens → Create Token → 使用 "Cloudflare Pages" 模板 |
| `CLOUDFLARE_ACCOUNT_ID` | Cloudflare Dashboard → 右侧栏 Account ID |
| `CLOUDFLARE_PROJECT_NAME` | Cloudflare Pages 项目名称 |

**Token 权限要求**：
- Zone:Read
- Page:Edit

#### Vercel（可选）

| Secret | 获取方式 |
|--------|----------|
| `VERCEL_TOKEN` | Vercel Dashboard → Settings → Tokens → Create |
| `VERCEL_ORG_ID` | 本地运行 `vercel login` 后查看 `.vercel/project.json` 中的 `orgId` |
| `VERCEL_PROJECT_ID` | 同上，查看 `projectId` |

#### Netlify（可选）

| Secret | 获取方式 |
|--------|----------|
| `NETLIFY_AUTH_TOKEN` | Netlify Dashboard → User Settings → Applications → Personal Access Tokens |
| `NETLIFY_SITE_ID` | Site Settings → General → Site Details → Site ID |

#### GitHub Pages（可选）

无需额外配置，Actions 自带 `GITHUB_TOKEN`。

需要在 Repo Settings → Pages → Source 中选择 "GitHub Actions"。

---

## 触发部署

### 自动部署（Cloudflare Pages）

每次 push 到 `main` 分支，会自动构建并部署到 Cloudflare Pages。

### 手动部署（多服务商 + 环境选择）

1. 进入 GitHub Repo → Actions → Deploy to Multiple Platforms
2. 点击 "Run workflow"
3. 选择部署环境：
   - `production`（默认）— 正式环境
   - `staging` — 预览/测试环境
4. 勾选要部署的托管服务商：
   - Deploy to Cloudflare Pages (Primary) — 默认勾选
   - Deploy to Vercel
   - Deploy to Netlify
   - Deploy to GitHub Pages
5. 点击 "Run workflow"

**环境行为差异**：

| 环境 | Vercel | Netlify | Cloudflare |
|------|--------|---------|------------|
| `production` | `--prod` 部署到生产域名 | `--prod` 部署到生产域名 | 部署到 `main` 分支 |
| `staging` | 部署到预览 URL | 部署到预览 URL | 部署到 `staging` 分支 |

---

## 各托管服务商特点

| 托管服务商 | 国内访问 | 免费额度 | 适用场景 |
|------|----------|----------|----------|
| **Cloudflare Pages** | 优秀 | 无限请求，500 构建/月 | 主站推荐 |
| **Vercel** | 一般 | 6000 分钟构建/月 | 生态丰富，函数支持 |
| **Netlify** | 一般 | 300 分钟构建/月 | 表单处理，边缘函数 |
| **GitHub Pages** | 一般 | 完全免费 | 简单兜底 |

---

## 本地 CLI 部署

除了 GitHub Actions，你也可以使用本地 CLI 直接部署。

### 前置要求

1. 安装各平台的 CLI 工具（脚本会自动通过 `npx` 调用）：
   ```bash
   # 可选：全局安装以加速
   npm install -g wrangler vercel netlify-cli
   ```

2. 配置环境变量（两种方式任选其一）：

   **方式 A：使用 .env 文件（推荐）**
   ```bash
   # 复制示例文件
   cp .env.deploy.example .env.deploy
   # 编辑 .env.deploy，填入你的 Token
   # 脚本会自动加载 .env.deploy 中的变量
   ```

   **方式 B：直接设置系统环境变量**
   ```bash
   # Windows PowerShell
   $env:CLOUDFLARE_API_TOKEN="your-token"
   $env:CLOUDFLARE_ACCOUNT_ID="your-account-id"
   $env:CLOUDFLARE_PROJECT_NAME="storyink"

   # macOS/Linux
   export CLOUDFLARE_API_TOKEN="your-token"
   export CLOUDFLARE_ACCOUNT_ID="your-account-id"
   export CLOUDFLARE_PROJECT_NAME="storyink"
   ```

### 部署命令

```bash
# 部署到 Cloudflare Pages（主站）
pnpm deploy:cf

# 部署到 Vercel
pnpm deploy:vercel

# 部署到 Netlify
pnpm deploy:netlify

# 部署到 GitHub Pages（提示手动操作）
pnpm deploy:gh

# 部署到所有已配置的平台
pnpm deploy:all

# 强制重新构建后再部署
pnpm deploy:cf --build
```

### 本地构建测试

```bash
# 构建正式环境站点
pnpm build

# 构建测试环境站点（如需要区分环境变量）
ASTRO_ENV=staging pnpm build

# 预览构建产物
pnpm preview
```

---

## 故障排查

### Cloudflare Pages 部署失败

1. 检查 `CLOUDFLARE_API_TOKEN` 是否有 `Page:Edit` 权限
2. 确认 `CLOUDFLARE_PROJECT_NAME` 与 Pages 项目名一致
3. 首次部署需要在 Cloudflare Dashboard 手动创建项目

### Vercel 部署失败

1. 确认已在 Vercel Dashboard 创建项目
2. 检查 `VERCEL_ORG_ID` 和 `VERCEL_PROJECT_ID` 是否正确
3. 本地运行 `vercel --version` 确认 CLI 正常

### Netlify 部署失败

1. 确认 `NETLIFY_SITE_ID` 正确
2. 检查 Token 是否有站点部署权限

---

## 扩展：添加新托管服务商

如需添加更多托管服务商（如 AWS S3、DigitalOcean App Platform）：

1. 在 `.github/workflows/deploy.yml` 中新增 job
2. 使用 `needs: build` 依赖构建产物
3. 使用 `actions/download-artifact@v4` 下载 `dist/` 目录
4. 调用对应平台的 CLI 或 Action 进行部署

---

## 安全建议

### Token 管理

1. **不要**将 API Token 提交到代码仓库
2. **定期轮换** Token（建议每 3-6 个月）
3. **最小权限原则**：Token 只授予必要的权限
4. **启用分支保护**：防止未授权的 push 触发部署

### 本地部署安全

1. **`.env.deploy` 已加入 `.gitignore`**，不会被意外提交
2. **预提交钩子**会自动检查敏感信息：
   - 阻止提交环境变量文件（`.env`、`.env.deploy` 等）
   - 检测包含 Token 关键字的代码变更
   - 检查 `.env.deploy` 是否被正确忽略
3. **如果误提交 Token**：
   ```bash
   # 1. 立即撤销 Token（在对应平台 Dashboard 中）
   # 2. 生成新的 Token 并更新 .env.deploy
   # 3. 从 Git 历史中移除敏感信息
   git filter-branch --force --index-filter \
     'git rm --cached --ignore-unmatch .env.deploy' \
     --prune-empty --tag-name-filter cat -- --all
   ```

### 安装预提交钩子

```bash
# 安装 husky（已添加到 devDependencies）
pnpm install

# 确认钩子已启用
git config core.hooksPath .husky

# 测试钩子（尝试提交 .env.deploy 会被阻止）
```
