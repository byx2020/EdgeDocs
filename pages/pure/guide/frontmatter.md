---
title: '文章 Frontmatter'
description: 'Valaxy Theme Pure 的文章 frontmatter 字段：原生字段、heroImage、language、hideOnPageTypes 与评论开关。'
---

## 原生字段

文章沿用 Valaxy 原生 frontmatter 字段：`title`、`date`、`updated`、`tags`、`categories`、`description`、`hide`、`draft`、`top`、`comment` 等。主题额外扩展了 `heroImage`、`language`、`hideOnPageTypes`、`toc`、`back`、`copyright`、`firstLineIndent` 与 `time_warning`。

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

主题展示日期时使用 `theme.config.ts` 的 `dateFormat`（默认 `yyyy年MM月dd日`，见[主题配置 · 全站日期格式](/pure/guide/configuration)）。文章页中当 `updated` 与 `date` 为同一天时只显示发布日期；更新日期与发布日期不同时，默认显示「更新日期 + 更新」（如「2026年06月15日 更新」），点击日期可切换为「发布日期 + 发布」，再次点击切回；过期提示仍以 `updated`（未设置回退 `date`）计算。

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

- 未设置或为空时，回退 `site.config.ts` 的 `lang`（如 `zh-CN` → `中文`、`en` → `English`、`ja` → `日本語`）；显式设置的 `language` 始终优先。
- 0.2.11 起支持按用户浏览器语言自动隐藏：当用户浏览器语言与文章语言一致（按基础语言比较，如 `中文` 与 `zh-CN` / `zh-TW` 视为一致）时，文章页头与文章列表不再显示该语言标识；语言不同（如中文站点文章被英文浏览器访问）时继续显示。详见[主题配置 · 文章语言标识与语言兜底](/pure/guide/configuration)。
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
readingTime: 5    # 显示为 5 分钟
wordCount: 1200   # 显示为 1200 字
```

阅读时长超过 60 分钟时会进位为中文小时表述，如 `75` → `1 小时 15 分钟`；`wordCount` 由 Valaxy `statistics` 生成时可能为 `1.2k` 这类缩写，主题会按 `1.2k 字` 原样追加单位。

## 文章过期提示 `time_warning`

文章页会在文章长时间未更新时显示过期提示（主题组件 `PureMdTimeWarning`，默认 180 天），文案取 Valaxy 内置国际化文案「本文最后更新于 {ago}，文中所描述的信息可能已发生改变。」（英文站点自动使用英文文案）：

- **基准时间**：优先取 `updated`，未设置时回退到 `date`（发布时间），按站点时区解析；提示中的相对时间通过 dayjs `fromNow` 生成。
- **站点全局阈值**：在 `site.config.ts` 的 `frontmatter.time_warning` 设置，单位为毫秒；设为 `false` 可关闭全站提示。Valaxy 默认值为 `180 * 24 * 60 * 60 * 1000`（180 天）。
- **单篇覆盖**：在文章 frontmatter 中设置 `time_warning`：
  - 数字：覆盖该篇文章的过期阈值（毫秒），超过阈值即显示；
  - `true`：始终显示提示；
  - `false`：该篇文章不显示提示。

```ts
// site.config.ts
import { defineSiteConfig } from 'valaxy'

export default defineSiteConfig({
  frontmatter: {
    // 超过 90 天未更新即提示；false 关闭全站提示
    time_warning: 90 * 24 * 60 * 60 * 1000,
  },
})
```

```yaml
---
title: 示例文章
date: 2020-01-01 00:00:00
updated: 2025-01-01 00:00:00
# 单篇阈值：30 天（毫秒数）；也可写 true / false
time_warning: 2592000000
---
```

视觉上采用 Pure 风格：`--pure-border` 细边框、左侧 4px 琥珀色警示竖条（沿用 `PureAside` caution 的警示色）、7% 琥珀底色与时钟图标，亮/暗色自动适配；桌面端与正文同宽、移动端自动换行。与 Yun 主题一致，提示在 `<ClientOnly>` 中渲染，避免 SSG 构建时间与浏览时间差异导致的相对时间水合不一致。

## 页面行为覆盖

主题的目录、返回按钮与版权框都支持站点级配置（见[主题配置](/pure/guide/configuration)）与单页覆盖：

```yaml
# 关闭该篇的目录与移动端目录抽屉（站点配置为 themeConfig.toc.enable）
toc: false
# 覆盖该篇顶部「返回」按钮指向（文章默认取 themeConfig.post.backTo，即 /posts）
back: /archives
# 关闭该篇底部的版权框（站点配置为 themeConfig.post.copyright）
copyright: false
```

- `toc`：`false` 时隐藏右侧目录与移动端目录抽屉；缺省跟随 `themeConfig.toc.enable`。
- `back`：任意页面（含自定义页面）的返回按钮目标路径；缺省时文章页取 `themeConfig.post.backTo`，非文章页取 `/terms` 前缀对应的 `/terms` 或 `/`。
- `copyright`：`false` 时隐藏文章底部版权与分享框；缺省跟随 `themeConfig.post.copyright` 与站点 `license.enabled`。
- `firstLineIndent`：`boolean`，单篇覆盖 `themeConfig.post.firstLineIndent`（见[主题配置 · 文章首行缩进](/pure/guide/configuration)）。`false` 时该篇不缩进且不清理段首空格；`true` 时即使全站关闭也会启用缩进并清理段首原有空格/制表符。

## 评论开关

站点开启评论后，单篇文章可用 `comment: false` 关闭评论区：

```yaml
comment: false
```

`draft: true` 的草稿文章在生产构建中默认不生成页面；站点开启评论时，也可用 `comment: false` 关闭单篇文章评论区。
