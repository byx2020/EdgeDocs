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

## 页面信息（浏览 / 评论）

文章页标题下方以及自定义页面可放置 `<PurePageInfo />`，显示 `X 浏览 | Y 评论`（浏览量与评论数前分别带 `i-ri-eye-line` 眼睛图标与 `i-ri-chat-4-line` 对话框图标，14px 斜体、muted 色；「评论」链接指向 `#waline`）：

- 组件复用 `valaxy-addon-waline` 的页头元信息同步：浏览数通过访问级 claim 与评论区 `WalineClient` 共享，每次访问只自增一次，滚动到评论区不会重复计数；评论数为只读查询。
- 即使 addon 未显式配置 `pageview` / `comment` 选项，组件也会按默认选择器（`.waline-pageview-count` / `.waline-comment-count`）同步；配置为 `true` 或自定义选择器时与评论区客户端自动去重。
- `PureComment` 的根元素带 `id="waline"`，点击「评论」会滚动到评论区并按 `comment.lazy` 触发懒加载。
- 组件仅依赖 Waline `serverURL` 与 `comment.enable`：未配置 Waline 或关闭评论时不渲染，也不会发起请求。

## 样式与主题变量

主题在 `theme/styles/waline.scss` 中内置了与上游 astro-theme-pure 对齐的 `#waline` 样式，颜色映射到 `--pure-*` 语义变量，亮/暗色随 `html.dark` 自动切换：

- **表单与正文**：`--waline-theme-color` 使用 `--pure-foreground`（提交按钮、激活态文字为中性色），`--waline-active-color` 使用 `--pure-primary`，正文 `--waline-color` 为 `--pure-muted-foreground`，表单底色 `--waline-bg-color` 为 `--pure-muted`。
- **点赞（reaction）**：隐藏 Waline 默认的标题与文字标签，只显示心形图标 + 数量 + 「赞」；选中态使用 `--waline-theme-color` 背景与 `--waline-bg-color` 文字，暗色模式下图标自动反色。
- **评论者 UA**：`.wl-meta` 中由 Waline 根据服务端返回的 `addr` / `browser` / `os` 字段渲染的标签（如 `Edge148.0`、`Windows 10`）保持默认显示；主题只做换行兜底，不要在站点样式中隐藏 `.wl-meta`。Waline 并没有 `showMeta` 选项，旧配置中的 `showMeta: false` 不会影响 UA 标签，请直接移除。
- **排版隔离**：`<PureComment />` 建议放在 `.markdown-body` 之外（与旧站 `not-prose` 评论容器一致）；主题对 `#waline` 的字体、`.wl-content p` 与 `.wl-user-avatar` 做了兜底重置，即使嵌入正文容器也不会继承正文排版。

如需调整 Waline 外观，请在站点 `styles/index.scss` 中把 `--waline-*` 覆盖写到 `#waline` 选择器上（主题变量定义在 `#waline`，`:root` 上的同名变量不会覆盖它），例如：

```scss
#waline {
  --waline-theme-color: hsl(var(--pure-primary));
}
```

## 部署提示

- 后端服务（如独立部署的 Waline）需要允许站点域名跨域访问。
- 从旧评论系统迁移时，如果旧评论 key 与新站点 path 不一致，需要在安装 Waline 数据前完成 path 映射或数据导入。
