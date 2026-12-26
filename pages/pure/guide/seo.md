---
title: 'SEO 与分享'
description: '页面标题、分享图回退链路与 theme-color 元数据配置。'
---

## 框架负责的部分

标题、描述、canonical、Open Graph、Twitter Card 由 Valaxy 核心的 `useValaxyApp` / `usePageSeo` / `useValaxyHead` 统一生成，主题**不重复接管**。站点在 `site.config.ts` 中配置 `title`、`description`、`url`、`author`、`seo.ogImage` 即可。

主题仅补充：

1. 主题页面的页面级标题；
2. `heroImage` 封面到分享图的映射；
3. `theme-color` 与 `msapplication-TileColor` 元数据。

## 页面标题 `usePageTitle`

主题内置页面（首页、文章、归档、标签、搜索等）已经带有标题。站点自定义 `.vue` 页面可以调用：

```ts
import { usePageTitle } from 'valaxy-theme-pure/client'

usePageTitle('关于')
```

优先级：`frontmatter.title`（若存在）> 传入标题 > 站点 `title`。`usePageTitle` 仅写入 `title`、`og:title`、`twitter:title`，不修改 description、canonical 与 robots。

## 文章分享图

分享图按以下优先级确定：

1. frontmatter 显式提供 `ogImage`、`image`、`cover`、`firstImage` 时完全交给 Valaxy 核心；
2. 否则存在 `heroImage` 时，自动以解析后的封面作为 `og:image` / `twitter:image`；
3. 两者都没有时回退站点默认图 `siteConfig.seo.ogImage`。

推荐配置：

```ts
// site.config.ts
import { defineSiteConfig } from 'valaxy'

export default defineSiteConfig({
  seo: {
    ogImage: '/images/social-card.jpg',
  },
})
```

```ts
// valaxy.config.ts
import { defineValaxyConfig } from 'valaxy'

export default defineValaxyConfig({
  features: {
    // 关闭自动从正文提取首图，避免正文配图或异常值覆盖分享图
    extractFirstImage: false,
  },
})
```

## 主题色元数据

`theme/App.vue` 会输出 `theme-color` 与 `msapplication-TileColor`，取值来自静态的 `themeConfig.colors.primary`（默认 `#9200D1`，会自动归一化为 `#RRGGBB`），避免暗色模式切换导致水合差异：

```ts
// theme.config.ts
import { defineThemeConfig } from 'valaxy-theme-pure'

export default defineThemeConfig({
  colors: {
    primary: '#9200D1',
  },
})
```

## 检查清单

- 站点 `url` 配置为最终域名（含协议与末尾斜杠习惯一致），保证 canonical 与分享链接正确。
- 文章有稳定封面时使用 `heroImage`，并配置默认 `seo.ogImage` 作为兜底。
- 自定义 `.vue` 页面调用 `usePageTitle`，避免页面标题只显示站点标题。
