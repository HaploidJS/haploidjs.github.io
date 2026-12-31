# AGENTS.md — haploidjs.github.io

HaploidJS 官方文档站，中英双语。技术栈为 **Astro + Starlight**（不再是 VuePress），构建产物部署到 GitHub Pages。旧 `docs/` 目录仅作内容迁移参考，不参与构建。

## 技术栈

- Astro 7 + `@astrojs/starlight`，配置在 `astro.config.mjs`。
- 视觉：深色“控制台”方向，token 定义在 `src/custom.css`（琥珀橙强调色；亮色模式单独 token 且文字对比度满足 WCAG AA）。
- 搜索：Starlight 内置 Pagefind（构建时生成 `dist/pagefind/`）。

## 命令

- `npm run dev`：本地开发预览。
- `npm run build`：`astro build`，随后 `postbuild` 依次运行 `generate-redirects.mjs`、`build-changelog.mjs`、`build-api-index.mjs`。
- `npm run preview`：预览 `dist/`。
- `npm test`：`node --test 'scripts/*.test.mjs'`（脚本单测）。
- `npm run update:sources`：从本地 `../haploid` checkout 刷新 `scripts/vendor/` 快照（`--check` 校验，`--root <path>` 指定仓库）。
- `node scripts/check-docs.mjs`：验收门禁，需在构建后运行。
- pre-commit 会执行 `npx lint-staged`（Prettier），提交耗时较长属正常。

## 内容与双语约定

- 内容源：`src/content/docs/`，**中文在根、英文在 `en/`**（默认语言是中文，`defaultLocale: 'root'`）；两种语言结构互相对应。
- 侧边栏是 `astro.config.mjs` 里的显式 slug 列表（阅读顺序是产品决策，不是文件名顺序）：**新增页面必须在两个语言各补一份，并在 `astro.config.mjs` 登记 slug**，否则它不会出现在侧栏。分组标签用 `translations` 按 `lang`（不是 locale key）本地化。
- 语言无关页（`/changelog`、`/api`）正文仅英文，两个语言各有一份，frontmatter 由生成脚本本地化；已在 `check-docs.mjs` 的 `LANGUAGE_NEUTRAL_PAGES` 中豁免双语对等。
- changelog/API 索引是生成物：`build-changelog.mjs` 解析 haploid 的 `CHANGELOG.md`，`build-api-index.mjs` 用 TS AST 提取其导出。二者默认读取 `scripts/vendor/` 中的快照（CI 无 sibling checkout 也能构建），不要手改生成结果；框架更新后用 `npm run update:sources` 刷新快照。
- 落地页：`src/content/docs/index.mdx`（中文）与 `src/content/docs/en/index.mdx`（英文），均为 Starlight splash，共用头部、侧栏与主题切换。

## 重定向（旧 VuePress URL 与旧 `/zh` 地址）

- `scripts/generate-redirects.mjs` 维护冻结的 `LEGACY_REDIRECTS` 映射（49 条），并在生成时裁剪“会遮蔽同名干净页”的影子项。
- 规则：若旧 URL（如 `/guide/preload.html`）与已存在的干净页 `/guide/preload` 同名，则**不**生成跳转文件，否则 GitHub Pages 会用 `.html` 遮蔽目录 index 造成自跳转循环。此时旧地址返回 404，由干净页承接流量。
- 默认语言切成中文后，旧 `/zh/...` 地址由 `deriveMovedLocaleRoutes()` 从内容树派生（每页一条，写成目录 index 以免与同目录的旧 `.html` 桩冲突），新增页面自动获得跳转。
- 旧英文 `.html` 地址分两类：与中文干净页同名的（如 `/guide/preload.html`）保持被裁剪、由中文干净页承接；没有同名干净页的旧英文子页（如 `/guide/sandbox/events.html`）指向 `/en/...` 对应章节。
- 新增旧 URL 时同步更新映射与 `generate-redirects.test.mjs` 的全量覆盖断言。

## 验收

`node scripts/check-docs.mjs` 检查：

1. 每条旧 URL 要么有跳转页，要么其干净目标已存在于构建产物；
2. 每条旧 `/zh/...` 地址都有跳转到根路径的页面；
3. 中英内容页逐一对等（落地页与语言无关页豁免）；
4. Pagefind 索引存在；
5. 所有重定向目标真实存在。

CI（`.github/workflows/github-pages.yml`）：PR 构建 + main 部署，上传 `./dist`。

## 提交规范

Conventional Commits，`type ∈ feat/fix/docs/style/refactor/test/revert/chore`，subject 至少 10 个字符（注意：没有 `polish`/`ci` 类型）。
