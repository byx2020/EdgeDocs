---
title: '快速开始'
description: '安装 Valaxy Theme Pure，在 Valaxy 站点中启用主题并完成最小配置。'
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
import type { ThemeConfig } from 'valaxy-theme-pure'
import { defineValaxyConfig } from 'valaxy'

export default defineValaxyConfig<ThemeConfig>({
  theme: 'pure',
})
```

此时主题会使用默认导航（文章、归档、标签、关于）、默认主题色 `#9200D1` 与默认页脚配置。建议按[主题配置](/pure/guide/configuration)补充站点自己的导航、页脚与首页内容。

## 从源码预览主题

克隆主题仓库后，以工作区方式运行 `demo/` 预览站点：

```bash
git clone https://github.com/byx2020/Valaxy-Theme-Pure.git
cd Valaxy-Theme-Pure
pnpm install
pnpm dev
```

`demo/` 是主题的本地开发预览站点，以 workspace 方式直接消费 `theme/` 中的主题包，修改主题源码后可即时看到效果。

## 站点配置与主题配置的分工

| 文件 | 负责内容 |
| --- | --- |
| `site.config.ts` | 站点标题、描述、URL、语言、作者、`timezone`、SEO 默认图、搜索 provider、评论开关、代码折叠阈值等站点级设置 |
| `valaxy.config.ts` | `theme: 'pure'`、`themeConfig`（主题色、导航、页脚、首页内容）、Waline 插件、Markdown 选项等框架与主题配置 |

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
// valaxy.config.ts
import type { ThemeConfig } from 'valaxy-theme-pure'
import { defineValaxyConfig } from 'valaxy'

export default defineValaxyConfig<ThemeConfig>({
  theme: 'pure',
  themeConfig: {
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
  },
})
```

## 本地开发与构建

站点项目中的常用命令：

```bash
pnpm dev        # 启动开发服务器（默认 http://localhost:4859）
pnpm build      # SSG 构建，输出到站点根目录 dist/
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
