# AGENTS.md — haploidjs.github.io

HaploidJS 官方文档站，中英双语，构建产物部署到 GitHub Pages。

## 技术栈

- VuePress **2.0.0-rc.33**（精确锁版），默认主题 `@vuepress/theme-default`，打包器用 `@vuepress/bundler-webpack`（三者版本配套，见下）。
- `@vuepress/bundler-vite` 同版本组合会因上游缺陷 `@internal/routes` 在 SSR 渲染阶段失败（vuepress/core#1587、#1570），因此本项目选用 webpack 打包器；若换回 vite，先确认该问题已修复。
- 代码高亮用 `@vuepress/plugin-shiki`，主题 `material-theme`。
- 周边包（theme、plugin、bundler）需与 `vuepress` 主版本保持配套，升级前用 `npm view <pkg> peerDependencies.vuepress` 核对。

## 内容与配置

- 内容源在 `docs/`：英文 `docs/*.md`，中文 `docs/zh/**`，两种语言的目录结构应互相对应。
- 导航：`configs/navbar/{en,zh}.ts`；侧边栏：`configs/sidebar/{en,zh}.ts`。**新增页面必须登记进对应语言的 sidebar，并在另一语言补齐**。
- shiki 语言白名单在 `vuepress.config.ts` 的 `langs`；代码块用到白名单外的语言时先扩它。
- 样式：`docs/.vuepress/styles/index.scss`；静态资源：`docs/.vuepress/public/`（logo、插图等）。
- 没有 `.prettierrc`，使用 prettier 默认（2 空格）；`npm run format` 会格式化全仓（已忽略 dist/cache/lockfile）。

## 命令与提交

- 脚本见 `package.json`：`dev`（本地预览）、`build`（产物在 `docs/.vuepress/dist`）、`format`。
- pre-commit 是 `npx lint-staged && npm run build`：提交前必然完整构建一次，提交耗时较长属正常。
- commitlint 为 conventional，type ∈ `feat/fix/docs/style/refactor/test/revert/chore`，subject 至少 10 个字符。
