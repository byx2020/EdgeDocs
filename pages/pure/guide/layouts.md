---
title: '页面与布局'
description: 'Valaxy Theme Pure 提供的页面路由、布局结构、自定义页面标题与 SSG 路由注入。'
---

## 主题提供的页面

主题在 `pages/` 与 `layouts/` 下提供了完整站点骨架：

| 路由 / 布局 | 源文件 | 说明 |
| --- | --- | --- |
| `/` | `pages/index.vue`（`home` 布局） | 首页：头像、作者、品牌色社交图标栏、随机语录、关于、主要项目卡片、最近 9 篇文章（按 `hideOnPageTypes: home` 与原生 `hide: 'index'` 过滤） |
| `/posts`、`/posts/2` … | `pages/posts/index.vue`、`pages/posts/[page].vue` | 文章列表与分页；侧栏按文章数展示标签，分页路由需站点注入 SSG 路由 |
| `/archives` | `pages/archives/index.vue` | 按年份分组的归档，按 `updated` 优先分组、组内倒序 |
| `/tags`、`/tags/:tag` | `pages/tags/index.vue`、`pages/tags/[tag].vue` | 标签云与标签文章列表；各标签路由需站点注入 SSG 路由 |
| `/search` | `pages/search/index.vue` | 基于 Valaxy `useFuseSearch` 的全文搜索 |
| 404 | `pages/404.md` + `layouts/404.vue` | 404 页面与布局 |
| 文章页 | `layouts/post.vue` + `components/ValaxyMain.vue` | 封面（`heroImage`）、元信息、标题、摘要、右侧目录、移动端目录抽屉、正文、版权框、上下篇与评论 |
| 外壳布局 | `layouts/default.vue`、`layouts/posts.vue`、`layouts/home.vue` | 顶栏、页脚与页面内容壳子 |

::: tip 单语言站点
单语站点可在 `valaxy.config.ts` 设置 `features: { cssI18n: false }`，关闭 CSS 单页国际化以减小运行时与样式开销；主题页面与组件本身已支持单语与多语言两种模式。
:::

## 自定义页面

站点自己的页面（如关于、友链、条款）放在使用方仓库的 `pages/` 下，使用与 Valaxy 相同的文件路由约定。例如：

```text
pages/
  about.vue
  links.vue
  terms/
    index.vue
    privacy-policy.md
  posts/
    hello-world/
      index.md
```

主题组件自动导入，自定义 `.vue` 页面可直接使用主题提供的 `usePageTitle` 设置页面标题：

```ts
import { usePageTitle } from 'valaxy-theme-pure/client'

usePageTitle('关于')
```

页面标题优先级为：`frontmatter.title`（若存在）> 传入标题 > 站点 `title`。`usePageTitle` 仅写入 `title`、`og:title`、`twitter:title`，不修改 description、canonical 与 robots。主题内置页面（首页、文章、归档、标签、搜索等）已经自带标题，无需手动调用。

自定义页面也可以直接复用主题的页面信息栏与评论区组件（与旧站关于、友链页一致）：

```vue
<h1 class="pure-page-title">
  关于
</h1>
<PurePageInfo class="doc-page-info" />

<!-- 正文 -->

<PureComment />
```

`PurePageInfo` 按当前页面 path 显示 Waline 浏览数与评论数，并将「评论」链接锚定到 `PureComment` 的 `#waline` 根元素；行为与配置说明见[评论（Waline）](/pure/guide/comments)。

如果页面正文使用 `.markdown-body` 排版，请把 `<PureComment />` 放在 `.markdown-body` 容器之外（与旧站 `not-prose` 评论区一致），避免正文的段落、图片与链接样式影响评论组件。

## SSG 路由注入

主题提供动态路由 `/posts/[page]` 与 `/tags/[tag]`。使用 SSG 构建时，站点需要在 `vite.config.ts` 的 `ssgOptions.includedRoutes` 中注入分页路由与所有标签路由，否则只会生成 `/posts` 与 `/tags` 入口页：

```ts
// vite.config.ts（示意）
import { defineConfig } from 'vite'

export default defineConfig({
  ssgOptions: {
    includedRoutes(routes) {
      const result = routes.filter(route => !route.includes(':') && !route.includes('*'))
      // 1. 统计文章页数量，注入 /posts/2 ... /posts/N
      // 2. 读取 articles 的 tags，注入 /tags/<tag>
      return result
    },
  },
})
```

完整的 `collectTags()` 与分页注入实现可参考示例站点 [EdgeSite 的 vite.config.ts](https://github.com/byx2020/EdgeSite/blob/valaxy/vite.config.ts)。实现要点：

- 过滤掉包含 `:` 或 `*` 的动态路由；
- 按站点 `pageSize`（默认 `10`）计算总页数，从第 2 页开始注入 `/posts/<n>`；
- 遍历 `pages/posts/**/*.md` 的 frontmatter `tags`，为每个标签注入 `/tags/<tag>`；
- 去重后再返回，避免重复生成。

## 页面级隐藏

首页文章列表支持通过 frontmatter 的 `hideOnPageTypes: home` 隐藏指定文章（仅影响首页列表，文章在其他页面和搜索、Feed 中仍然可见）；原生 `hide: 'index'` 与 `hide: true` 的 Valaxy 语义保持不变。详见[文章 Frontmatter](/pure/guide/frontmatter)。
