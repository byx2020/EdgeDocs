---
title: '评论（Waline）'
description: '通过 valaxy-addon-waline 启用懒加载 Waline 评论，配置 path 规则与单页关闭。'
---

## 安装与启用

主题内置 `PureComment.vue`，懒加载 `valaxy-addon-waline` 的 `WalineClient`。先在站点中安装插件：

```bash
pnpm add valaxy-addon-waline
```

在站点 `valaxy.config.ts` 中注册：

```ts
import { addonWaline } from 'valaxy-addon-waline'

export default defineValaxyConfig({
  addons: [
    addonWaline({
      serverURL: 'https://waline.example.com/',
      emoji: ['qq', 'tieba', 'bmoji', 'weibo'],
      reaction: ['/icons/heart-item.svg'],
    }),
  ],
})
```

在 `site.config.ts` 中开启评论与懒加载：

```ts
import { defineSiteConfig } from 'valaxy'

export default defineSiteConfig({
  comment: {
    enable: true,
    lazy: true,
  },
})
```

- `comment.enable = true`：文章页与自定义页面底部显示评论区。
- `comment.lazy = true`：评论区进入视口后再加载 Waline 脚本与评论数据；设为 `false` 则页面加载时立即初始化。
- 评论区与文章信息（浏览量/评论数）都依赖 `serverURL`；未配置 Waline 时不会发起请求。

## 评论 path 规则

评论标识使用 addon 默认的页面 path：

```ts
route.path.replace(/\/$/, '') || '/'
```

即统一去掉末尾斜杠（如 `/posts/hello/` → `/posts/hello`，首页为 `/`），与 Astro Pure 站点 `location.pathname.replace(/\/+$/, '') || '/'` 的评论数据规则一致。

## 单页关闭

站点开启评论后，可通过 frontmatter 在某篇文章或页面关闭评论区：

```yaml
comment: false
```

`draft: true` 的草稿文章同样不会显示评论区与页面信息。

## 样式与主题变量

主题内置了与 Pure 配色对齐的 Waline 样式，使用 `--pure-primary`、`--pure-background`、`--pure-border` 等语义变量，亮/暗色模式自动适配。如需调整 Waline 外观，可在站点 `styles/index.scss` 中覆盖 `--waline-*` 变量。

## 部署提示

- 后端服务（如独立部署的 Waline）需要允许站点域名跨域访问。
- 从旧评论系统迁移时，如果旧评论 key 与新站点 path 不一致，需要在安装 Waline 数据前完成 path 映射或数据导入。
