---
title: 'Markdown 与阅读体验'
description: '阅读时长、目录抽屉、外链箭头、长代码块折叠、Pure 排版细节与交互式 Vue 演示。'
---

## 阅读时长

主题直接使用 Valaxy 原生 `statistics` 统计阅读时长与字数，不再维护自定义统计钩子。站点在 `site.config.ts` 中启用后，Valaxy 会基于原始 Markdown 文本统计中英文数量并写入 `readingTime` / `wordCount`；主题自 0.3.0 起在文章页与文章列表元信息中同时展示字数（`X 字`）和阅读时长（`X 分钟`，达到 1 小时显示 `X 小时` 或 `X 小时 Y 分钟`），0.3.1 起文章列表将日期与字数、阅读时长合并为标题下方同一元信息行并统一添加图标，0.3.2 起桌面端带封面卡片的摘要、元信息与标签限制在左侧 60%，0.3.3 起标题恢复整行显示与 16px 常规字重，避免提前折行；0.3.4 起文章列表页（`/posts` 分页与标签文章列表）标题改为 18px 半粗体并纳入左侧 60% 宽度限制，按正常规则自然换行，首页与归档等精简卡片保持 16px 常规字重与整行显示。

```ts
export default defineSiteConfig({
  statistics: {
    enable: true,
    // 可选：调整中英文每分钟阅读速度，使结果更接近旧站口径
    readTime: {
      speed: {
        cn: 200,
        en: 200,
      },
    },
  },
})
```

- 文章 frontmatter 显式写了 `readingTime` / `wordCount` 时优先保留。
- 统计口径基于原始 Markdown 文本（包含语法符号），与旧站去除 Markdown 后的口径可能相差 1~2 分钟。

## 右侧目录与移动端抽屉

- 桌面端（`>= 768px`）文章页右侧显示粘性目录，样式对齐上游 astro-theme-pure：不再绘制整条左侧轨道线，而是每个章节独立 2px 竖条，随该章节进入视口按比例填充；当前可视章节使用主题主色（进度 90% 内随滚动增长），已读完章节回退为 `--pure-input` 浅灰，未读章节不显示。当前视口覆盖的连续章节会合并为一组 `--pure-muted` 圆角高亮（组首/组尾 1rem 圆角、主色 500 字重），条目为 16px/24px、左右 12px 内边距与左侧 8px 外边距。目录通过 Valaxy 核心 `useOutline()` 生成，会自动按当前 CSS i18n 语言过滤其他语言容器内的标题。
- 移动端（`< 768px`）在文章页与使用 `ValaxyMain` 的自定义页面中，滚动超过 `300px` 后显示右下角目录按钮，点击打开右侧抽屉。
- 抽屉支持遮罩点击关闭、`Esc` 关闭、关闭按钮、点击目录项后关闭并平滑滚动、打开时锁定页面滚动、路由切换与窗口放大到桌面断点时自动关闭。
- 目录整体开关与标题在 `theme.config.ts` 中配置：`toc.enable`（默认 `true`）控制是否渲染目录与移动端目录抽屉，`toc.title` 自定义目录标题（默认读取语言包 `pure.toc.title`，中文为「目录」）；单篇可在 frontmatter 中写 `toc: false` 关闭。

```ts
// theme.config.ts
import { defineThemeConfig } from 'valaxy-theme-pure'

export default defineThemeConfig({
  toc: {
    enable: true,
    title: '目录',
  },
})
```

自定义 `.vue` 页面可复用 `PureTOC` 与 `PureTOCDrawer`：

```vue
<script setup lang="ts">
import { useOutline } from 'valaxy'

const { headers } = useOutline()
</script>

<template>
  <aside>
    <PureTOC :headers="headers" />
  </aside>
  <PureTOCDrawer :enabled="headers.length > 0">
    <template #default="{ close }">
      <PureTOC :headers="headers" :show-title="false" @select="close" />
    </template>
  </PureTOCDrawer>
</template>
```

> `useOutline()` 返回 `{ headers }`，每一项包含 `title`、`link`、`level` 以及可选的 `children`；`PureTOC` 也接受只含 `title` / `link` / `level` 的静态数组（类型 `PureTocHeader`，例如自定义页面手写的标题清单），`PureTOCDrawer` 的默认插槽会透传 `{ close, headers }`。

## 封面模糊渐隐与返回顶部

- 文章页使用 `heroImage` 时，封面下方叠加一层模糊背景；它随滚动位置分三段降低不透明度（`0.6 → 0.45 → 0.3 → 0.15`），避免封面长时间遮挡标题与正文。
- 页面滚动超过 `300px` 后，右下角显示返回顶部按钮：默认显示当前阅读百分比，悬停时或阅读进度达到 `100%` 时切换为向上箭头；点击后平滑回到顶部（遵循 `prefers-reduced-motion`）。
- 返回顶部按钮可在 `theme.config.ts` 中通过 `features.backToTop: false` 关闭；首页与文章页顶部渐变光晕由 `features.highlightGradient` 控制（默认开启）。

## 外链箭头

在站点 `valaxy.config.ts` 为正文外链追加类名：

```ts
export default defineValaxyConfig({
  markdown: {
    externalLinks: { class: 'pure-external-link' },
  },
})
```

主题 `theme/styles/markdown.scss` 会为匹配的外链输出不可选中的 `↗` 标记。

## 长代码块折叠

在 `site.config.ts` 设置 `codeHeightLimit`（px）启用 Valaxy 内置的 `useCollapseCode`：

```ts
export default defineSiteConfig({
  // 约 15 行代码的高度；主题折叠高度对齐 Pure 排版 15rem
  codeHeightLimit: 384,
})
```

超过阈值的长代码块会添加 `.folded` 并显示展开按钮，点击后完整展开；短代码块不受影响。

## Pure 风格排版细节

主题在 Valaxy 原生 Markdown 渲染基础上对齐上游 [astro-theme-pure](https://github.com/cworld1/astro-theme-pure) 的排版风格：

- 图片无阴影；引用块 2px 边框 + 圆角 + 底部投影 + 大引号装饰。
- 表格 2px 网格边框，无表头底色与行 hover。
- 行内代码 `pre-wrap` 换行，内边距与圆角对齐上游设计。
- 列表标记淡化；标题 `scroll-margin-top: 6rem` 且无下边框。
- 外链 `↗` 与长代码块折叠样式。
- 文章页与自定义页面的返回按钮采用可见边框、浅色背景与悬停反馈，与首页「更多」按钮样式保持一致。

## 交互式 Vue 演示（Valaxy 1.7.0+）

站点在 `components/` 中放置 Vue 组件（如 `DemoCounter.vue`）后，可在 Markdown 中用 `demo` 代码块嵌入完整源码预览、重置与源码折叠：

````md
```demo
DemoCounter
```
````

Valaxy 会生成 `ValaxyDemo` 容器（`.va-demo`）；主题按 Pure 的卡片、边框与主题色变量补充了容器外观，亮/暗色自动适配。

- `demo` 代码块内容不会进入摘要、Feed 与搜索索引。
- 组件名需为已注册的 PascalCase 名称。

## 其他能力

- 代码高亮：Valaxy 原生 Shiki 双主题。
- 数学公式：Valaxy 原生 KaTeX。
- 图片预览：Valaxy 原生 medium-zoom（在 `site.config.ts` 配置 `mediumZoom`）。
- 代码复制：Valaxy 原生。
