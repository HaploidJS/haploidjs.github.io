---
name: Haploid Docs
description: A console-dark manual for engineers — the working surface where haploid is explained and read.
colors:
  signal-amber: "#ff8a3d"
  signal-amber-ink: "#ffc08a"
  signal-amber-deep: "#b85200"
  signal-amber-deep-ink: "#8a3d00"
  signal-amber-tint: "#ffe7d2"
  console-black: "#0a0c10"
  console-surface: "#0d1017"
  code-surface: "#161b26"
  code-block-surface: "#23262f"
  code-block-surface-light: "#f6f7f9"
  hairline: "#1e2531"
  hairline-strong: "#c1c3c8"
  text-primary: "#e6e9f0"
  text-primary-light: "#353841"
  text-muted: "#9aa4b2"
  ultraviolet: "#6300B9"
  ultraviolet-bright: "#9C00DE"
typography:
  display:
    fontFamily: "Inter, PingFang SC, Hiragino Sans GB, Microsoft YaHei, Noto Sans CJK SC, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.8125rem – 4rem (clamp 0.25rem + 5vw)"
    fontWeight: 600
    lineHeight: 1.2
  headline:
    fontFamily: "Inter, PingFang SC, Hiragino Sans GB, Microsoft YaHei, Noto Sans CJK SC, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.8125rem"
    fontWeight: 600
    lineHeight: 1.2
  title:
    fontFamily: "Inter, PingFang SC, Hiragino Sans GB, Microsoft YaHei, Noto Sans CJK SC, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.2
  body:
    fontFamily: "Inter, PingFang SC, Hiragino Sans GB, Microsoft YaHei, Noto Sans CJK SC, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.75
  label:
    fontFamily: "Inter, PingFang SC, Hiragino Sans GB, Microsoft YaHei, Noto Sans CJK SC, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.75
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.65
rounded:
  none: "0px"
  code: "1px"
  chip: "0.25rem"
  pill: "999rem"
spacing:
  hairline: "1px"
  tight: "0.5rem"
  base: "1rem"
  wide: "1.5rem"
  content-width: "45rem"
  sidebar-width: "18.75rem"
  code-pad-block: "0.75rem"
  code-pad-inline: "1rem"
components:
  button-primary:
    backgroundColor: "{colors.signal-amber}"
    textColor: "{colors.console-black}"
    rounded: "{rounded.pill}"
    padding: "0.9375rem 1.25rem"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.pill}"
    padding: "0.9375rem 1.25rem"
  capability-row:
    backgroundColor: "transparent"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.none}"
    padding: "0.875rem 0"
  badge:
    backgroundColor: "{colors.console-surface}"
    textColor: "{colors.text-muted}"
    rounded: "{rounded.chip}"
    height: "24px"
  code-block:
    backgroundColor: "{colors.code-block-surface}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.none}"
    padding: "0.75rem 1rem"
  inline-code:
    backgroundColor: "{colors.code-surface}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.chip}"
    padding: "0.125rem 0.25rem"
  pager-card:
    backgroundColor: "transparent"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.none}"
    padding: "1rem"
  aside-note:
    backgroundColor: "{colors.signal-amber-tint}"
    textColor: "{colors.signal-amber-deep-ink}"
    rounded: "{rounded.none}"
    padding: "1rem"
---

# Design System: Haploid Docs

## Overview

**Creative North Star: "The Engineer's Bench"**

这套视觉是一张工作台：工具、量具、说明，都摆在那里，等着手去用。它不讨好读者，也不推销框架；它把 haploid 的技术事实摆在深色台面上，让读者能翻、能查、能对照着写代码。暗色是常态而非气氛——文档站的读者多半在编辑器旁边读文档，明亮台面反而让长文刺眼，所以深色承担了「长时间阅读的舒适」这一层。

克制的另一半是精度。琥珀色只在真正需要指出的地方出现：链接、当前页、提示框。层次靠 1px 的发丝线（hairline）和色调的深浅区分，不靠投影、不靠色块。紫色只出现在标志里。页面结构是手册式的：编号的操作步骤、按含义分组的能力索引、页尾的「下一步」索引——不是一堆等大的卡片。

**Key Characteristics:**

- 深色为主、亮色为辅；亮色模式被刻意压低存在感，让深色成为主调。
- 琥珀是唯一信号色；正文强调与链接一律用它，紫色永不用于正文强调。
- 扁平分层：全站没有带投影的组件，投影只留给真正浮起的层（菜单、弹出）。
- 形状克制：代码块、索引行、分页卡片零圆角，控件多为小圆角或胶囊。
- 排版服务扫读：正文 1.75 行高、标题紧行高，代码用等宽字体且行高略紧于正文。

## Colors

琥珀橙与近黑的底子，像控制台上唯一亮着的一盏指示灯；紫色只出现在标志里。

### Primary

- **Signal Amber** (#ff8a3d): 暗色模式的强调色——链接文字、主按钮底色、侧栏当前页、说明提示框。
- **Signal Amber Ink** (#ffc08a): 暗色模式下强调色的浅变体（Starlight 的 `--sl-color-accent-high`），用于需要减弱的强调。
- **Signal Amber Deep** (#b85200): 亮色模式的强调色（`--sl-color-accent`），比暗色版本压暗，保证白底上的对比度。
- **Signal Amber Deep Ink** (#8a3d00): 亮色模式的文字强调色与主按钮底色（`--sl-color-accent-high`）——亮色模式的链接与按钮实际用的是它，不是 Signal Amber Deep。
- **Signal Amber Tint** (#ffe7d2): 亮色模式的极浅强调底色，说明提示框的底色。

### Neutral

- **Console Black** (#0a0c10): 暗色模式页面底色，深色「控制台」的基面。
- **Console Surface** (#0d1017): 导航栏与侧栏底色，比页面底色略浅一档，用来切出框架。
- **Code Surface** (#161b26): 行内代码底色。
- **Code Block Surface** (#23262f): 暗色模式代码块底色，比行内代码再浅一档；亮色模式是 #f6f7f9。
- **Hairline** (#1e2531): 暗色模式的 1px 分隔线颜色——导航栏下缘、索引行、面板边框。
- **Hairline Strong** (#c1c3c8): 亮色模式的 1px 分隔线颜色——代码块边框实际用的是它（Starlight 的 gray-5），比 Hairline 更实。
- **Text Primary** (#e6e9f0): 暗色模式正文与标题文字；亮色模式是 #353841。
- **Text Muted** (#9aa4b2): 次要文字：说明、图注、元信息、索引行的描述。

### Decorative

- **Ultraviolet** (#6300B9) 与 **Ultraviolet Bright** (#9C00DE): 来自 haploid 标志的紫，只用于标志与图形装饰，不得用于文字强调或交互反馈。

### Named Rules

**The Single Signal Rule.** 琥珀是唯一的信号色。需要指出的东西只有一种颜色；一旦出现第二个语义色，读者就分不清哪个是提示、哪个是装饰。

**The Decorative Violet Rule.** 紫色只画图形。文字里的强调一律用琥珀——这套分工是站里写定的：紫色取自 haploid 标志，仅作装饰，正文强调永远走琥珀。

**The Severity Exception.** 提示框按严重程度分级：说明（note）用琥珀，与信号色一致；当心（caution）用橙；危险（danger）用红。它们是状态色，不是装饰色，所以是这条规则唯一的例外。tip 目前全站未使用。

## Typography

**Inter（拉丁）与系统 CJK 字体（PingFang SC / 微软雅黑 / Noto Sans CJK SC），配 JetBrains Mono（代码）**：一个中性、字面清楚的无衬线，加上平台自带的中文字体，字符像被排版过的表格——不圆滑、不弹跳，读起来是给人用的而不是给人看的。

### Hierarchy

- **Display**（600，`clamp(1.8125rem, 0.25rem + 5vw, 4rem)` / 行高 1.2）：首屏主标题。窄屏 1.8125rem（29px），宽屏到 4rem（64px）。
- **Headline**（600，1.8125rem / 行高 1.2）：二级标题，页面小节的开头。
- **Title**（600，1.5rem / 行高 1.2）：三级标题；能力索引的组标题另用 0.875rem（600）。
- **Body**（400，1rem / 行高 1.75）：正文与列表，行高刻意放宽，长段落不挤。
- **Label**（400，0.875rem / 行高 1.75）：徽章、侧栏里的元信息、索引行的描述。
- **Mono**（400，0.875rem / 行高 1.65）：代码块与行内代码；行高比正文略紧，代码读起来更密。

字号阶梯（12 / 13 / 14 / 16 / 18 / 20 / 24 / 29 / 35 / 42 / 64px）由 Starlight 提供，本文只用到其中六档。

## Layout

内容列一律 **45rem**（720px），落地页与文档页相同——落地页靠 `custom.css` 把它从 Starlight 默认的 67.5rem 钉回来。侧栏 18.75rem（300px），导航栏高约 56px，侧栏与正文之间是一道发丝线。密度偏紧：侧栏内边距 1rem（宽屏 1.5rem）。

首屏 hero 是唯一的破格：背景通栏铺满，最小高度 20rem、最大 30rem；标题、按钮、徽章行收在 45rem 内容列内，靠一层从左到右减弱的遮罩保证在画面最忙的右侧仍然可读。窄屏（≤50rem）换成自上而下的遮罩且全程不透明，因为文案在窄屏是竖排的，横向遮罩护不住。

落地页的结构是手册式的三段：**三步跑通**（编号步骤 + 命令）、**它能做什么**（两组能力索引，每行是一个链接）、**下一步**（页尾索引）。能力索引用 `repeat(auto-fit, minmax(18rem, 1fr))` 排版：宽屏两列并排，窄屏一列。

## Elevation & Depth

**Shadow Vocabulary.** 全站是扁平分层：索引行、代码块、提示框、分页卡片都只有 1px 边框或一道发丝线，没有投影。真正浮起的地方才用阴影，取自 Starlight 的三档：sm 用于贴近的小浮层，md 用于菜单，lg 用于模态。

首屏的质感来自背景图与遮罩，而不是投影：图像先经 `backdrop-filter` 去饱和压暗，再叠一层遮罩，让琥珀保持唯一信号色。

**The Flat Layer Rule.** 需要区分层次时，先想发丝线和色调，别先想阴影。台面上加投影等于把工具书的平整纸页变成悬浮卡片。这条规则目前没有例外。

## Shapes

圆角克制，且分寸明确：代码块、索引行、分页卡片、提示框零圆角，徽章 0.25rem，行动按钮是胶囊形 999rem。大圆角在这套系统里没有位置——它会把「工程台」变成消费应用。

边框统一 1px：代码块用 Hairline Strong，其余用 Hairline。

## Components

**行动按钮（Link Button）** — 胶囊形。主按钮用 Signal Amber 底 + Console Black 字（亮色模式是 Signal Amber Deep Ink 底 + 白字）；次按钮透明底、继承描边与文字色，1px 描边。桌面内边距 0.9375rem/1.25rem，窄屏 0.75rem/1.25rem 以保住 44px 触控目标。

**能力索引行（Capability Row）** — 图标 + 标题 + 一行描述 + 悬停时滑入的箭头，整行是链接；行间一道发丝线，没有边框和底色。组标题 0.875rem / 600，底部一道发丝线。索引行是列表，不是卡片——同尺寸的图标+标题+文字卡片网格不作为页面结构使用。

**编号步骤（Steps）** — 圆形编号（Starlight 的 `sl-steps`）+ 一条贯穿的竖向引导线，步骤内容是命令与代码块。序列本身携带信息，所以编号是内容的一部分。

**徽章（Badge）** — 构建期生成的本地 SVG 芯片（`scripts/build-badges.mjs`），导航底色 + 1px 发丝线 + 中性文字，只有 CI 状态词用琥珀；高 24px，整行收在首屏 hero 的文案区。不依赖任何外部图片服务。

**代码块（Code Block）** — Code Block Surface 底、1px 描边、零圆角，块内边距 0.75rem/1rem，JetBrains Mono 0.875rem，行高 1.65。溢出时左右两侧有渐隐提示；复制按钮常驻可见。行内代码用 Code Surface 底 + 0.25rem 圆角，明显更轻。

**提示框（Aside）** — 左侧一道 0.25rem 语义色边框 + 1rem 内边距，标题用对应语义色的 high 变体。note 用琥珀，caution 用橙，danger 用红（见 The Severity Exception）。

**页尾分页卡片（Pager Card）** — 两张并排的导航卡，透明底、1px 发丝线、16px 内边距、零圆角、无投影。

**首屏面板（Hero Surface）** — 通栏、零圆角、满幅图像（WebP，带 JPEG 回退，窄屏用小图）+ 左重右轻的遮罩 + 左下角琥珀光晕；标题、按钮、徽章行收在内容列内。

## Do's and Don'ts

### Do:

- **Do** 用 Signal Amber 作为唯一的强调色——链接、当前页、说明提示框、主按钮底色都归它。
- **Do** 用 1px 发丝线与色调深浅来区分层次，而不是投影；投影只属于真正浮起的层。
- **Do** 保持代码块、索引行与分页卡片零圆角、1px 描边。
- **Do** 让亮色模式的每个文字 token 对白底满足 WCAG AA（≥4.5:1），并保持亮色模式整体比暗色安静。
- **Do** 让首屏通栏铺开、而首屏里的文字与按钮仍收在 45rem 内容列内。
- **Do** 让徽章行留在首屏 hero 内，高度不低于 24px。
- **Do** 用列表、编号步骤与索引行组织内容，让每一行都能被单独指认。

### Don't:

- **Don't** 使用大圆角卡片、鹅卵石形状或任何圆润可爱风。
- **Don't** 用同尺寸的图标+标题+文字卡片网格充当页面结构——内容按含义分组，用发丝线而不是盒子。
- **Don't** 用紫色或装饰性彩色承担正文强调——正文强调、链接、当前页一律用 Signal Amber。
- **Don't** 堆营销式渐变背景、巨大首屏图像或发光标题——首屏靠内容，不靠视觉冲力。
- **Don't** 给普通组件加投影；投影只属于真正浮起的层。
- **Don't** 把正文行高压到 1.5 以下，或让代码块的行高偏离正文的 1.75。
