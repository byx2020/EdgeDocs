---
title: '兼容性与常见问题'
description: 'Valaxy Theme Pure 的兼容性说明、已知限制与常见问题排查。'
---

## 兼容性与限制

- **版本基线**：Valaxy `1.7.1` 为当前开发基线，peer 依赖 `>=1.0.0-rc.11 <2`；Vue `^3.5.41`、Vue Router `^5.0.3`、`@waline/client ^3.18.0`。
- **日期与时区**：Valaxy 1.7.1 起 Feeds 与 LLMS 对无时区日期按站点 `timezone` 解析并按站点日历日输出；Pure 主题的日期展示沿用站点 `timezone`，未配置时回退 `Asia/Shanghai`。
- **图片**：主题暂未做响应式尺寸/WebP 优化（沿用站点源文件），Valaxy 无 `astro:assets`。
- **目录与抽屉**：目录高亮与移动端抽屉依赖 `useOutline()` 与客户端挂载后生成；SSR HTML 先输出正文与标题，客户端接管后补齐目录交互。
- **文档站**：主题文档统一在 [docs.byx2020.com/pure/](https://docs.byx2020.com/pure/) 维护，源码位于 [EdgeDocs](https://github.com/byx2020/EdgeDocs) 仓库；主题仓库不再内置文档站。

## 常见问题

### 首页看不到某篇文章？

检查以下两种情况：

- 文章设置了 `draft: true` 或原生 `hide: true`；
- 文章设置了 `hideOnPageTypes: home`（仅从首页隐藏），或 `hide: 'index'`。

需要从搜索、Feed 与 LLMS 中一并排除时，使用 Valaxy 原生 `hide: true`。

### 搜索页没有结果或索引为空？

- 确认 `site.config.ts` 的 `search.provider` 为 `fuse`，且 `fuse.pattern` 覆盖了文章目录。
- 确认 `fuse.options.keys` 中包含纯字符串 `'content'`。
- 本地 `pnpm dev` 不会自动生成索引，执行 `pnpm exec valaxy fuse` 或重新 `pnpm build`。

### 评论区没有显示？

- 检查 `site.config.ts` 的 `comment.enable` 是否为 `true`，文章 frontmatter 是否写了 `comment: false`。
- 检查 `valaxy.config.ts` 的 `addons` 中是否注册了 `addonWaline` 并填写有效 `serverURL`。
- 确认 Waline 服务端允许当前站点域名跨域访问。
- 旧评论未显示时，检查评论 path 是否与迁移前站点一致（规则：去掉末尾斜杠，首页为 `/`）。

### 分享图不是文章封面？

- 确认文章使用了 `heroImage`，且 `valaxy.config.ts` 的 `features.extractFirstImage` 为 `false`，避免正文首图覆盖。
- 如果 frontmatter 显式写了 `ogImage` / `image` / `cover` / `firstImage`，它们优先级高于 `heroImage`。
- 配置 `site.config.ts` 的 `seo.ogImage` 作为兜底默认图。

### 首页社交图标大小不一致？

优先使用主题内置自绘图标 `custom:*`，并为每个图标设置 `scale`（见[主题配置](/pure/guide/configuration)中的推荐表）。仅使用 Iconify 类名时，不同图标集的画布留白不同，也可能出现视觉高度差异；`scale` 对所有图标生效。

### 文章日期在 Feed / LLMS 中偏移？

在 `site.config.ts` 设置 `timezone: 'Asia/Shanghai'`，并确认 Valaxy 版本不低于 1.7.1；无时区的 `YYYY-MM-DD HH:mm:ss` 会按站点时区解析。

### 移动端目录按钮不出现？

- 目录按钮仅在窄屏（`< 768px`）且页面滚动超过 `300px` 后出现。
- 页面需要有可提取的标题（`useOutline`）；自定义 `.vue` 页面可向 `PureTOC` 传入 `headers`，并用 `PureTOCDrawer` 包裹移动端目录抽屉。

### 文章页返回按钮样式不合适？

主题默认使用可见边框、浅色背景与悬停反馈的按钮样式（与首页「更多」按钮一致）。如需站点级调整，可在站点 `styles/index.scss` 中覆盖 `.pure-back-btn` 的背景色、边框与颜色。

### 主题升级后如何验证？

使用方站点执行 `pnpm install`（必要时指定官方 npm 源）后重新构建；建议同时检查首页、文章页、列表/归档、搜索、评论区与移动端布局，并确认控制台无水合或资源错误。
