---
title: '文章 Frontmatter'
description: 'Valaxy Theme Pure 的文章 frontmatter 字段：原生字段、heroImage、language、hideOnPageTypes 与评论开关。'
---

## 原生字段

文章沿用 Valaxy 原生 frontmatter 字段：`title`、`date`、`updated`、`tags`、`categories`、`description`、`hide`、`draft`、`top`、`comment` 等。主题额外扩展了 `heroImage`、`language` 与 `hideOnPageTypes`。

一个完整的文章示例：

```yaml
---
title: 文章标题
date: 2026-06-15 19:00:00
updated: 2026-06-15 19:11:00
description: 文章摘要，会用于列表与分享描述
tags:
  - 随笔
  - 建站
language: 中文
heroImage: { src: 'image/my-post_600x200.webp', color: '#6D5AE6' }
hideOnPageTypes: home
comment: true
---

正文内容……
```

日期建议在 `site.config.ts` 设置 `timezone: 'Asia/Shanghai'`，这样无时区的 `YYYY-MM-DD HH:mm:ss` 会按站点时区解析；Valaxy 1.7.1 起 Feed 与 LLMS 也使用同一站点时区。

## 封面 `heroImage`

```yaml
heroImage:
  src: image/my-post_600x200.webp
  color: '#B4C6DA'
```

- `src` 相对文章目录解析。以文章 `pages/posts/my-post/index.md` 为例，封面可放在 `pages/posts/my-post/image/my-post_600x200.webp`。
- 构建时主题优先通过 glob 匹配文章目录下的图片；未命中时回退到站点公共路径 `/images/covers/<slug>.webp`。使用迁移脚本的站点通常两处都会保留一份。
- `color` 为文章强调色，可用于封面背景与页面高亮。

## 语言 `language`

`language` 会在文章元信息中显示，例如：

```yaml
language: 中文
```

## 页面级隐藏 `hideOnPageTypes`

主题自定义的 frontmatter 字段，用于控制文章在哪些主题页面列表中隐藏。当前仅 `home` 生效：

```yaml
# 仅在首页文章列表隐藏，文章详情页、/posts、/archives 等仍然可见
hideOnPageTypes: home
```

- 支持单个值或数组，后续可扩展 `posts`、`archives`、`tags` 等页面类型。
- 只影响主题渲染的页面列表（当前仅首页），**不会**改变 Valaxy 核心生成的搜索索引、Feed、LLMS 与 sitemap。
- 原生 `hide: 'index'` / `hide: true` 的 Valaxy 既有语义保持不变；需要从搜索与 Feed 一并隐藏时请使用原生 `hide`。

其他页面类型仅预留 `PurePageType` 与 `isPostHiddenOnPage` 过滤接口，尚未接入具体过滤逻辑。

## 阅读时长覆盖

主题默认使用 Valaxy 原生 `statistics` 统计阅读时长与字数（详见[Markdown 与阅读体验](/pure/guide/markdown)）；站点可通过 `site.config.ts` 的 `statistics.readTime.speed` 调整每分钟阅读速度。如果文章显式写了 `readingTime` 或 `wordCount`，则优先使用 frontmatter 中的值：

```yaml
readingTime: 5
wordCount: 1200
```

## 评论开关

站点开启评论后，单篇文章可用 `comment: false` 关闭评论区：

```yaml
comment: false
```

`draft: true` 的草稿文章在生产构建中默认不生成页面；站点开启评论时，也可用 `comment: false` 关闭单篇文章评论区。
