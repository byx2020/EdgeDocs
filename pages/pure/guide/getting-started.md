---
title: '快速开始'
description: '安装 Valaxy Theme Pure，在 Valaxy 站点中启用主题并完成站点、主题与框架配置的分工。'
---

## 环境要求

- Node.js `>= 22.12.0`
- pnpm `10.x`（仓库使用 `packageManager: pnpm@10.34.4`）
- Valaxy `1.7.1` 为当前开发基线，主题 peer 依赖为 `valaxy >=1.0.0-rc.11 <2`

## 在已有站点中安装

在 Valaxy 博客目录下安装主题与框架：

```bash
pnpm add valaxy-theme-pure valaxy
```

在站点 `valaxy.config.ts` 中启用 `pure` 主题：

```ts
// valaxy.config.ts
import { defineValaxyConfig } from 'valaxy'

export default defineValaxyConfig({
  theme: 'pure',
})
```

此时主题就会使用默认配置：默认导航（文章、归档、标签、关于）、主色 `#9200D1`、自动注入的 SSG 分页与标签路由、默认目录与文章行为、默认页脚。接下来在站点根目录按需添加 `site.config.ts` 与 `theme.config.ts` 即可，无需修改主题源码。

## 配置分工

主题遵循 Valaxy 的配置规范，可修改项集中到站点根目录的以下文件：

| 文件 | 负责内容 |
| --- | --- |
| `site.config.ts` | 站点身份与通用设置：标题、描述、URL、语言、时区、作者、社交链接、搜索、评论、统计、MediumZoom、代码折叠阈值等 |
| `theme.config.ts` | 主题专属设置：主题色、导航、页脚、首页内容、目录、文章行为、界面开关与 SSG 路由（`defineThemeConfig`） |
| `valaxy.config.ts` | 启用主题 `theme: 'pure'`，以及框架配置：`features`、`markdown`、`addons` 等 |
| `vite.config.ts` | 可选：额外的 Vite 插件或构建参数。主题默认注入分页与标签路由，一般保持空配置即可；在此自定义 `ssgOptions.includedRoutes` 会覆盖主题默认值 |

一个带站点身份与主题配置的最小示例：

```ts
// site.config.ts
import { defineSiteConfig } from 'valaxy'

export default defineSiteConfig({
  lang: 'zh-CN',
  title: '我的站点',
  url: 'https://example.com/',
  description: '站点描述',
  timezone: 'Asia/Shanghai',
  author: {
    name: '作者名',
    avatar: '/images/avatar.webp',
  },
  search: {
    enable: true,
    provider: 'fuse',
  },
})
```

```ts
// theme.config.ts
import { defineThemeConfig } from 'valaxy-theme-pure'

export default defineThemeConfig({
  colors: { primary: '#9200D1' },
  nav: [
    { text: '文章', link: '/posts' },
    { text: '友链', link: '/links' },
    { text: '关于', link: '/about' },
  ],
  footer: {
    since: 2020,
    powered: true,
  },
  home: {
    author: '作者名',
    avatar: '/images/avatar.webp',
  },
})
```

```ts
// valaxy.config.ts
import { defineValaxyConfig } from 'valaxy'

export default defineValaxyConfig({
  theme: 'pure',
  markdown: {
    externalLinks: { class: 'pure-external-link' },
  },
})
```

也可以继续使用 `valaxy.config.ts` 的 `themeConfig` 编写主题配置（`defineValaxyConfig<ThemeConfig>`）；站点同时存在根目录 `theme.config.ts` 时以 `theme.config.ts` 为准。全部字段说明见[主题配置](/pure/guide/configuration)。

## 从源码预览主题

克隆主题仓库后，以工作区方式运行 `demo/` 预览站点：

```bash
git clone https://github.com/byx2020/Valaxy-Theme-Pure.git
cd Valaxy-Theme-Pure
pnpm install
pnpm dev
```

`demo/` 是主题的本地开发预览站点，以 workspace 方式直接消费 `theme/` 中的主题包；其 `theme.config.ts`、`valaxy.config.ts`、`site.config.ts` 与 `vite.config.ts` 同时也是配置方式的完整示例。修改主题源码后可即时看到效果。

## 本地开发与构建

站点项目中的常用命令：

```bash
pnpm dev        # 启动开发服务器（默认 http://localhost:4859）
pnpm build      # SSG 构建，自动生成分页 /posts/<page> 与标签 /tags/<tag> 页面，输出到站点根目录 dist/
pnpm serve      # 预览构建结果
```

主题仓库以 `demo/` 预览站点验证主题，构建产物输出到 `demo/dist/`：

```bash
pnpm dev              # 启动 demo 开发服务器
pnpm build            # 构建 demo（SSG），输出到 demo/dist/
pnpm --dir demo serve # 预览 demo 构建结果
pnpm lint && pnpm test && pnpm typecheck
pnpm pack:theme       # 打包主题到 artifacts/valaxy-theme-pure-<version>.tgz
```

文章写在 `pages/posts/` 下，首页、关于、友链等自定义页面写在 `pages/` 下。文章字段与封面写法见[文章 Frontmatter](/pure/guide/frontmatter)。

## 下一步

- [主题配置](/pure/guide/configuration)
- [页面与布局](/pure/guide/layouts)
- [SEO 与分享](/pure/guide/seo)
- [搜索（Fuse）](/pure/guide/search)
- [评论（Waline）](/pure/guide/comments)
