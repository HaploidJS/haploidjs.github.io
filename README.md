# haploidjs.github.io

HaploidJS 官方文档站，中英双语，基于 [Astro](https://astro.build) + [Starlight](https://starlight.astro.build)。

![build status](https://github.com/HaploidJS/haploidjs.github.io/actions/workflows/github-pages.yml/badge.svg)

## 常用命令

```sh
npm ci
npm run dev        # 本地开发预览
npm run build      # 构建站点，并在 postbuild 生成重定向/changelog/API 索引
npm run preview    # 预览构建产物（dist）
npm test           # 运行 scripts/*.test.mjs
npm run update:sources          # 从 ../haploid 刷新 scripts/vendor 快照
node scripts/check-docs.mjs   # 构建后的验收检查（重定向、双语对等、Pagefind）
```

## 目录

- `src/content/docs/` —— 内容源：中文在根，英文在 `en/`；语言无关页（`/changelog`、`/api`）两个语言各一份，正文仅英文。
- `src/content/docs/index.mdx` —— 中文落地页；`src/content/docs/en/index.mdx` 为英文落地页（均为 Starlight splash）。
- `astro.config.mjs` —— 侧边栏是显式的 slug 列表（阅读顺序是产品决策），新增页面需在这里登记。
- `src/custom.css` —— 深色“控制台”视觉 token。
- `scripts/` —— 构建脚本与验收脚本。
- `docs/` —— 旧 VuePress 内容副本，仅作迁移参考，不参与构建。

详见 [AGENTS.md](./AGENTS.md)。
