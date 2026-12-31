# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

首要读者是中文开发者生态中的前端工程师：正在评估是否采用 haploid 接入微前端，或需要把已有的 single-spa 应用迁到 haploid。他们在浏览器里阅读，遇到问题时用站内搜索（Pagefind）定位答案。

次要读者是英文社区的开发者与 haploid 的贡献者，英文页是中文页的镜像，不是独立的信息源。

## Product Purpose

HaploidJS 官方文档站，承载 haploid 框架（npm 包 `haploid`）的官方使用文档。站点存在的理由是让读者能自己完成一次完整接入：读懂并发调度与导航模型、装上依赖、跑通第一个应用、在遇到问题时用诊断信息定位。

成功的判据是「上手即用」：读者读完站点内容后能装上 haploid 并跑通第一个应用，而不是靠源码或 issue 才能走通。

## Positioning

haploid 是一个面向「高并发、多实例」场景的微前端框架，与 single-spa 生命周期兼容。站点是这一定位在中文开发者面前的权威第一入口——它记录的是别的框架没有正面处理的那一类问题：多个嵌套实例并行运行、可取消且可仲裁的导航、失败可见且可恢复。

站点不与 single-spa 比拼生态规模；它明确服务的是「并发实例 + 可控失败」这一族场景。

## Operating Context

- 内容源为 `src/content/docs/`，英文在根目录、中文在 `zh/`，两种语言逐页对应。
- 站点由 Astro + Starlight 构建，产物部署到 GitHub Pages；构建后依次生成旧 URL 重定向、changelog 与 API 索引，再由 `scripts/check-docs.mjs` 做验收。
- changelog 与 API 索引是生成物：从 `../haploid` 仓库的 `CHANGELOG.md` 与源码导出解析而来（`scripts/vendor/` 为快照），框架更新后需刷新快照。
- 维护者以中文交流，文档审校与 issue 处理都在中文语境下进行。
- 文档改动通常与框架仓库 `../haploid` 的实现同批推进，跨仓库协同是常态。

## Capabilities and Constraints

已确认的硬约束（未来工作必须保留）：

- **双语严格对等**：任何一侧新增或修改内容，另一侧必须同步；`check-docs.mjs` 对此有验收断言。
- **禁止虚构数据**：不得编造用户量、评价、性能基准、部署声明或案例；缺失就如实写明缺失。
- **不承诺未验证能力**：不得写出未经源码或实测验证的对比结论与性能声明。
- **与源码一致**：文档描述的 API 与行为必须与 `../haploid` 的实际实现相符。

技术约束：

- 站点为 Starlight 构建，侧边栏由 `astro.config.mjs` 按目录自动生成，新增页面无需手工登记。
- 语言无关页（`/changelog`、`/api`）只有英文，已在验收脚本中豁免双语对等。
- 旧 VuePress URL 通过冻结的重定向映射承接；与干净页同名的旧地址不再生成跳转文件，改由干净页承接流量。
- 搜索由构建期生成的 Pagefind 索引提供，不引入运行时搜索服务。
- 提交走 Conventional Commits，提交前由 lint-staged 执行 Prettier。

未决事项：

- 旧 `docs/` 目录的迁移何时收尾、是否移除，未有定论。
- 除官方文档外，站点是否需要承担案例库、演示站等角色，尚未确认。

## Brand Commitments

- 名称：Haploid / haploid（npm 包名 `haploid`，仓库 `HaploidJS/haploid`）。
- 标志资产：`src/assets/logo.svg`，在 Starlight 中替换标题显示。
- 视觉方向：深色「控制台」基调，琥珀橙强调色（`--sl-color-accent: #ff8a3d`），正文用 Inter；亮色模式单独设 token，文字对比度满足 WCAG AA。这是既有品牌承诺，不可在无用户确认的情况下替换。
- 许可证 MIT，版权归 Kwai, Inc.
- 双语是品牌的一部分，不是可选增强。

## Evidence on Hand

- npm 包 `haploid`（徽章为实时数据，不缓存）与 GitHub 仓库 `HaploidJS/haploid`。
- 框架的 `CHANGELOG.md` 与导出签名，构成 `/changelog` 与 `/api` 两个页面的真实数据来源。
- `scripts/vendor/` 中的框架快照，用于离线构建与内容比对。
- 旧 VuePress 文档副本 `docs/`，仅作迁移参考，不是事实来源。
- 站点自身的 CI 构建状态徽章。

缺失且不得编造：真实用户规模、用户评价、案例研究、性能基准、线上部署规模。

## Product Principles

1. **先让人跑起来**：文档顺序以「装依赖 → 起第一个应用」为主线，概念解释服务于动手，而不是相反。
2. **失败可见**：框架的核心主张是失败可诊断可恢复，文档同样不掩盖坑——超时、路由死循环、加载失败都要写清症状与恢复路径。
3. **双语对等是硬约束**：中文读者与英文读者拿到的是同一份信息量，不允许一侧领先而另一侧欠债。
4. **只写验证过的事**：宁可写「未验证」也不写「可能更快」。
5. **与框架仓库同源**：文档改动与实现改动同批提交，文档站不成为第二个事实来源。

## Accessibility & Inclusion

已确认：亮色模式的文字对比度满足 WCAG AA（见 `src/custom.css`）。

未确认：站点的整体无障碍标准（例如是否以 WCAG 2.1 AA 为验收基线）、是否需要屏幕阅读器专项验证、文档代码块的朗读体验要求。留作待办。
