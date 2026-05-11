#!/usr/bin/env node

/**
 * StoryInk 本地部署脚本
 *
 * 支持部署到多个托管服务商：
 * - Cloudflare Pages
 * - Vercel
 * - Netlify
 * - GitHub Pages
 *
 * 用法：
 *   pnpm deploy:cf      # 部署到 Cloudflare Pages
 *   pnpm deploy:vercel  # 部署到 Vercel
 *   pnpm deploy:netlify # 部署到 Netlify
 *   pnpm deploy:gh      # 部署到 GitHub Pages
 *   pnpm deploy:all     # 部署到所有已配置的平台
 */

import { execSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'

// ─── 配置 ───

const DEPLOY_TARGETS = {
  cloudflare: {
    name: 'Cloudflare Pages',
    cli: 'wrangler',
    cliInstall: 'npm install -g wrangler',
    env: ['CLOUDFLARE_API_TOKEN', 'CLOUDFLARE_ACCOUNT_ID', 'CLOUDFLARE_PROJECT_NAME'],
    command: (env) => `npx --prefer-offline wrangler pages deploy dist --project-name=${env.CLOUDFLARE_PROJECT_NAME} --branch=main`,
  },
  vercel: {
    name: 'Vercel',
    cli: 'vercel',
    cliInstall: 'npm install -g vercel',
    env: ['VERCEL_TOKEN', 'VERCEL_ORG_ID', 'VERCEL_PROJECT_ID'],
    command: (env) => `npx --prefer-offline vercel deploy dist --prod --token=${env.VERCEL_TOKEN}`,
  },
  netlify: {
    name: 'Netlify',
    cli: 'netlify',
    cliInstall: 'npm install -g netlify-cli',
    env: ['NETLIFY_AUTH_TOKEN', 'NETLIFY_SITE_ID'],
    command: (env) => `npx --prefer-offline netlify deploy --dir=dist --prod --site=${env.NETLIFY_SITE_ID} --auth=${env.NETLIFY_AUTH_TOKEN}`,
  },
  github: {
    name: 'GitHub Pages',
    env: ['GITHUB_TOKEN'],
    command: () => {
      console.log('GitHub Pages 建议使用 GitHub Actions 部署。')
      console.log('或者手动推送到 gh-pages 分支：')
      console.log('  git subtree push --prefix dist origin gh-pages')
      process.exit(0)
    },
  },
}

// ─── 工具函数 ───

function log(message, type = 'info') {
  const colors = {
    info: '\x1b[36m',    // cyan
    success: '\x1b[32m', // green
    error: '\x1b[31m',   // red
    warning: '\x1b[33m', // yellow
    reset: '\x1b[0m',
  }
  console.log(`${colors[type]}[${type.toUpperCase()}]${colors.reset} ${message}`)
}

function checkEnv(vars) {
  const env = {}
  const missing = []

  for (const key of vars) {
    const value = process.env[key]
    if (!value) {
      missing.push(key)
    } else {
      env[key] = value
    }
  }

  if (missing.length > 0) {
    log(`缺少环境变量: ${missing.join(', ')}`, 'error')
    log('请确保已设置以下环境变量：', 'info')
    missing.forEach((key) => console.log(`  - ${key}`))
    return null
  }

  return env
}

function checkCli(cliName, installCommand) {
  if (!cliName) return true

  try {
    execSync(`${cliName} --version`, { stdio: 'pipe' })
    return true
  } catch {
    log(`${cliName} CLI 未安装`, 'warning')
    log(`建议安装: ${installCommand}`, 'info')
    log('或者使用 npx（可能需要下载，首次较慢）', 'info')
    console.log('')
    return false
  }
}

function run(command, options = {}) {
  try {
    execSync(command, {
      stdio: 'inherit',
      cwd: resolve(process.cwd()),
      ...options,
    })
    return true
  } catch (error) {
    return false
  }
}

function buildSite() {
  log('开始构建 Astro 站点...', 'info')

  if (!existsSync(resolve('dist'))) {
    log('dist/ 目录不存在，需要构建', 'warning')
  } else {
    log('dist/ 目录已存在，将使用现有构建产物', 'warning')
    log('如需重新构建，请先运行: pnpm build', 'info')
  }

  const shouldBuild = process.argv.includes('--build') || process.argv.includes('-b')

  if (shouldBuild || !existsSync(resolve('dist'))) {
    log('执行构建...', 'info')
    if (!run('pnpm build')) {
      log('构建失败', 'error')
      process.exit(1)
    }
    log('构建完成', 'success')
  }
}

function deploy(targetKey) {
  const target = DEPLOY_TARGETS[targetKey]

  if (!target) {
    log(`未知的部署目标: ${targetKey}`, 'error')
    log(`可用目标: ${Object.keys(DEPLOY_TARGETS).join(', ')}`, 'info')
    process.exit(1)
  }

  log(`准备部署到 ${target.name}...`, 'info')

  // 检查 CLI 是否安装
  checkCli(target.cli, target.cliInstall)

  const env = checkEnv(target.env)
  if (!env) {
    log(`无法部署到 ${target.name}，缺少必要的环境变量`, 'error')
    process.exit(1)
  }

  const command = typeof target.command === 'function'
    ? target.command(env)
    : target.command

  if (!command) {
    log('部署命令未定义', 'error')
    process.exit(1)
  }

  log(`执行部署命令...`, 'info')

  if (!run(command, { env: { ...process.env, ...env } })) {
    log(`部署到 ${target.name} 失败`, 'error')
    log('排查建议：', 'info')
    log('  1. 检查网络连接（特别是访问 npm registry）', 'info')
    log('  2. 确认 API Token 权限正确', 'info')
    log('  3. 查看上方 CLI 输出的具体错误信息', 'info')
    process.exit(1)
  }

  log(`成功部署到 ${target.name}!`, 'success')
}

// ─── 主逻辑 ───

function main() {
  const args = process.argv.slice(2)
  const targetArg = args.find((arg) => !arg.startsWith('-'))

  log('StoryInk 本地部署工具', 'info')
  console.log('')

  // 显示帮助
  if (!targetArg || targetArg === 'help' || targetArg === '--help' || targetArg === '-h') {
    console.log('用法:')
    console.log('  node scripts/deploy.mjs <target> [options]')
    console.log('')
    console.log('部署目标:')
    console.log('  cloudflare  部署到 Cloudflare Pages (主站)')
    console.log('  vercel      部署到 Vercel')
    console.log('  netlify     部署到 Netlify')
    console.log('  github      部署到 GitHub Pages')
    console.log('  all         部署到所有已配置的平台')
    console.log('')
    console.log('选项:')
    console.log('  --build, -b   强制重新构建站点')
    console.log('')
    console.log('示例:')
    console.log('  node scripts/deploy.mjs cloudflare       # 使用现有构建产物部署到 Cloudflare')
    console.log('  node scripts/deploy.mjs cloudflare --build  # 先构建再部署')
    console.log('  pnpm deploy:cf                           # 使用 package.json 脚本')
    console.log('')
    process.exit(0)
  }

  // 构建站点
  buildSite()

  // 执行部署
  if (targetArg === 'all') {
    log('开始部署到所有平台...', 'info')
    console.log('')

    for (const [key, target] of Object.entries(DEPLOY_TARGETS)) {
      log(`--- ${target.name} ---`, 'info')

      // 检查 CLI 是否安装
      checkCli(target.cli, target.cliInstall)

      const env = checkEnv(target.env)
      if (!env) {
        log(`跳过 ${target.name}（缺少环境变量）`, 'warning')
        console.log('')
        continue
      }

      const command = typeof target.command === 'function'
        ? target.command(env)
        : target.command

      if (run(command, { env: { ...process.env, ...env } })) {
        log(`${target.name} 部署成功`, 'success')
      } else {
        log(`${target.name} 部署失败`, 'error')
      }
      console.log('')
    }

    log('全部部署完成', 'success')
  } else {
    deploy(targetArg)
  }
}

main()
