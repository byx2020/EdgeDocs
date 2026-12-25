---
title: '主题配置'
description: 'Valaxy Theme Pure 的 ThemeConfig 配置项：主题色、导航、页脚、首页内容与社交图标。'
---

## 配置入口

主题配置写在站点 `valaxy.config.ts` 的 `themeConfig` 中，类型为 `ThemeConfig`（来自 `valaxy-theme-pure`）。站点级配置（标题、作者、语言、时区、搜索、评论开关等）写在 `site.config.ts`，详见[快速开始](/pure/guide/getting-started)。

```ts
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
      social: [
        { name: 'GitHub', link: 'https://github.com/byx2020', icon: 'i-ri-github-line' },
      ],
    },
  },
})
```

## 基础配置项

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `colors.primary` | `string` | 主题主色，默认 `#9200D1`；同时用于链接、高亮、`theme-color` 元数据与部分组件强调色 |
| `nav` | `{ text, link, icon? }[]` | 顶部导航项；`icon` 为可选 Iconify 类名（会加入 UnoCSS safelist） |
| `footer.since` | `number` | 页脚版权起始年份，默认 `2020`；版权行显示为「© 起始年 - 当前年 + 站点 favicon 作为品牌图标 + `siteConfig.author.name`」，桌面端宽度足够时与版本署名并排单行，窄屏自动居中换行 |
| `footer.powered` | `boolean` | 是否显示页脚框架与主题署名，默认 `true`，文案为「由 Valaxy vX 驱动 \| 主题 - Pure vY」（版本号自动读取当前 Valaxy 与主题版本，链接使用主题强调色） |
| `footer.social` | `{ name, link, icon }[]` | 页脚社交链接（Iconify 类名） |
| `footer.beian` | `{ enable, icp }` | ICP 备案信息，`enable: true` 时显示 |
| `home` | 对象 | 首页内容配置，见下文 |

`outline` 等目录相关配置继承 Valaxy 默认主题配置，主题不重复定义。文章过期提示的阈值与开关使用 Valaxy 原生 `siteConfig.frontmatter.time_warning` 与文章 frontmatter `time_warning`，详见[文章 Frontmatter](/pure/guide/frontmatter)。

## 首页配置 `home`

首页由 `themeConfig.home` 驱动，所有内容都属于站点自身，主题只负责渲染。

| 字段 | 说明 |
| --- | --- |
| `avatar` | 首页头像（`public` 路径），缺省回退 `siteConfig.author.avatar` |
| `author` | 首页展示的作者名，缺省取 `siteConfig.author.name` 或站点标题 |
| `socials` | 品牌色社交图标栏，字段见下文 |
| `quote` | 随机语录：`{ enable, server, fallback }`；`server` 默认 `/quotes.json`，`fallback` 为字符串数组 |
| `about` | 关于区块：`{ title, paragraphs, moreText, moreLink }`；`paragraphs` 支持简单 HTML（如 `del`、`br`） |
| `projects` | 主要项目：`{ title, items }`；每个项目为 `{ title, description, link, image? }` |
| `posts` | 首页文章列表：`{ title, limit, moreText, moreLink }`，`limit` 默认 `9` |

```ts
home: {
  avatar: '/images/avatar.webp',
  author: '边缘星2020',
  quote: {
    enable: true,
    server: '/quotes.json',
    fallback: ['众星罗列夜明深，岩点孤灯月未沉'],
  },
  about: {
    title: '关于',
    paragraphs: ['个人简介', '更多介绍'],
    moreText: '更多我的信息',
    moreLink: '/about',
  },
  projects: {
    title: '主要',
    items: [
      {
        title: '项目名称',
        description: '项目简介',
        link: 'https://example.com',
        image: '/images/projects/example.webp',
      },
    ],
  },
  posts: {
    title: '文章',
    limit: 9,
    moreText: '更多我的文章',
    moreLink: '/posts',
  },
}
```

## 首页社交图标

`home.socials` 的每一项支持：

```ts
interface PureHomeSocial {
  name: string
  link: string
  icon: string
  color?: string
  darkColor?: string
  scale?: number
}
```

- `icon`：Iconify 类名（如 `i-ri-github-line`），或主题内置自绘图标 `custom:<name>`。
- `color`：图标颜色，通常使用平台品牌色。
- `darkColor`：暗色模式下的图标颜色；缺省沿用 `color`（如 Steam 图标在暗色背景可改用浅色）。
- `scale`：视觉缩放系数（默认 `1`），只缩放图标视觉，不改变布局盒尺寸，用于把不同设计密度的图标统一到相同视觉高度。

### 内置自绘图标

主题内置了常用平台的自绘 SVG 图标（`custom:*`），无需额外安装图标包：

| 图标 | `icon` | 推荐 `scale` |
| --- | --- | --- |
| 邮箱 | `custom:email` | `1.0125` |
| 百度贴吧 | `custom:tieba` | `0.8416` |
| 小红书 | `custom:xiaohongshu` | `0.9474` |
| 哔哩哔哩 | `custom:bilibili` | `0.8733` |
| 网易云音乐 | `custom:netease` | `0.8526` |
| Steam | `custom:steam` | `0.9529` |
| QQ 群 | `custom:qq-group` | `1` |

以上 `scale` 系数以本主题线上示例 [www.byx2020.com](https://www.byx2020.com/) 的社交图标视觉高度为基准。`custom:xiaohongshu` 使用裁切后的宽字标 `viewBox`（`1.68 6.88 20.64 10.24`），高度固定为 `1.5rem`、宽度按原比例自动撑开；其余内置图标使用方形画布。

```ts
home: {
  socials: [
    { name: '邮箱', link: 'mailto:hi@example.com', icon: 'custom:email', color: '#0078D4', scale: 1.0125 },
    { name: '百度贴吧', link: 'https://tieba.baidu.com/', icon: 'custom:tieba', color: '#306EFF', scale: 0.8416 },
    { name: '小红书', link: 'https://www.xiaohongshu.com/', icon: 'custom:xiaohongshu', color: '#FF2442', scale: 0.9474 },
    { name: '哔哩哔哩', link: 'https://space.bilibili.com/', icon: 'custom:bilibili', color: '#FB7299', scale: 0.8733 },
    { name: 'Steam', link: 'https://steamcommunity.com/', icon: 'custom:steam', color: '#1B2838', darkColor: '#C7D5E0', scale: 0.9529 },
    { name: 'GitHub', link: 'https://github.com/byx2020', icon: 'i-ri-github-line', color: '#181717' },
  ],
}
```

图标使用父级 `color` 渲染（SVG 内部为 `currentColor`），悬停时透明度降低；所有图标以 `1.5rem` 高度为基准，通过 `scale` 归一视觉高度。

## 其他相关站点配置

以下配置位于 `site.config.ts` 或 `valaxy.config.ts` 顶层，但会直接影响主题渲染：

- **时区**：`site.config.ts` 的 `timezone`（如 `Asia/Shanghai`）用于文章日期展示与 Valaxy 1.7.1 的 Feed / LLMS 日期解析；主题日期展示未配置时回退 `Asia/Shanghai`。
- **搜索**：`site.config.ts` 的 `search.provider: 'fuse'` 与 `fuse` 选项，见[搜索（Fuse）](/pure/guide/search)。
- **评论**：`site.config.ts` 的 `comment.enable`、`comment.lazy` 与 `valaxy-addon-waline`，见[评论（Waline）](/pure/guide/comments)。
- **SEO 分享图**：`site.config.ts` 的 `seo.ogImage` 与 `valaxy.config.ts` 的 `features.extractFirstImage`，见[SEO 与分享](/pure/guide/seo)。
- **外链箭头与代码折叠**：`valaxy.config.ts` 的 `markdown.externalLinks` 与 `site.config.ts` 的 `codeHeightLimit`，见[Markdown 与阅读体验](/pure/guide/markdown)。
