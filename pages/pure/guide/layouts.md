---
title: '页面与布局'
description: 'Valaxy Theme Pure 提供的页面路由、布局结构、自定义页面标题、内容组件与 SSG 路由注入。'
---

## 主题提供的页面

主题在 `pages/` 与 `layouts/` 下提供了完整站点骨架：

| 路由 / 布局 | 源文件 | 说明 |
| --- | --- | --- |
| `/` | `pages/index.vue`（`home` 布局） | 首页：头像、作者、品牌色社交图标栏、随机语录、关于、主要项目卡片、最近文章（数量由 `themeConfig.home.posts.limit` 控制，默认 9；按 `hideOnPageTypes: home` 与原生 `hide: 'index'` 过滤）与子站卡片区（`themeConfig.home.sites`，位于文章列表之后；卡片含标题、简介、右侧背景图与 GitHub / 站点 / 文档等圆形链接按钮） |
| `/posts`、`/posts/2` … | `pages/posts/index.vue`、`pages/posts/[page].vue` | 文章列表与分页；侧栏按文章数展示标签。列表标题为 18px 半粗体；桌面端（`>= 768px`）带封面的卡片将标题、摘要、元信息与标签统一限制在卡片左侧 60%，右侧留给封面与箭头，标题按正常规则自然换行（不使用 `text-wrap: balance`）；首页、归档等精简卡片不受影响；分页数量由 `siteConfig.pageSize` 决定，`/posts/2` … `/posts/N` 由主题自动注入 SSG 路由 |
| `/archives` | `pages/archives/index.vue` | 按年份分组的归档，按 `updated` 优先分组、组内倒序；卡片保持 16px 常规字重与整行标题 |
| `/tags`、`/tags/:tag` | `pages/tags/index.vue`、`pages/tags/[tag].vue` | 标签云与标签文章列表；标签文章列表复用与 `/posts` 相同的详细卡片与标题样式；`/tags/<tag>` 路由由主题自动注入 SSG |
| `/search` | `pages/search/index.vue` | 基于 Valaxy `useFuseSearch` 的全文搜索 |
| 404 | `pages/404.md` + `layouts/404.vue` | 404 页面与布局 |
| 文章页 | `layouts/post.vue` + `components/ValaxyMain.vue` | 封面（`heroImage`）、元信息、标题、摘要、文章过期提示（`PureMdTimeWarning`，按 `updated` / `date` 与可配置的 `time_warning` 阈值显示）、右侧目录（`PureTOC`，对齐上游的章节进度条与圆角高亮）、移动端目录抽屉、正文、版权框、上下篇与评论；返回按钮指向 `themeConfig.post.backTo`（默认 `/posts`），目录受 `themeConfig.toc.enable` 控制（默认开启） |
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

`PurePageInfo` 按当前页面 path 显示 Waline 浏览数与评论数，并将「评论」链接锚定到 `PureComment` 的 `#waline` 根元素；显示与否受 `themeConfig.features.pageInfo` 控制（默认开启），行为与配置说明见[评论（Waline）](/pure/guide/comments)。

页面顶部返回按钮的目标由 `themeConfig.post.backTo`（文章页默认 `/posts`）或 frontmatter 的 `back` 字段统一控制；目录标题与开关读取 `themeConfig.toc`（`enable`、`title`），单篇可用 frontmatter `toc: false` 关闭。

如果页面正文使用 `.markdown-body` 排版，请把 `<PureComment />` 放在 `.markdown-body` 容器之外（与旧站 `not-prose` 评论区一致），避免正文的段落、图片与链接样式影响评论组件。

### 时间轴（`PureTimeline`）

主题内置对齐上游 astro-pure `Timeline` 的时间轴组件，适合网站历史、友链历史等按日期排列的内容。向 `events` 传入 `{ date, content }` 数组即可，`content` 支持 HTML：

```ts
const timeline = [
  { date: '2020-05-02', content: '网站诞生，基于 <a href="https://hexo.io/" target="_blank" rel="noopener">Hexo</a> 框架构建' },
]
```

```vue
<PureTimeline :events="timeline" />
```

- 布局：桌面端每行左侧为 82px 最小宽度的等宽右对齐日期列，右侧为内容；`< 640px` 时日期变为浅色胶囊并叠在内容上方。
- 日期格式：`event.date` 会按 `themeConfig.dateFormat` 统一格式化（默认 `yyyy年MM月dd日`），仍建议按 `YYYY-MM-DD` 或完整时间字符串传入，方便解析与排序。
- 节点与连线：每个节点为 2px 描边的圆形，鼠标悬停时放大到 1.25 倍；除最后一项外由 4px 竖线连接下一节点。
- 配色：圆形描边与正文使用 `--pure-muted-foreground`，连线使用 `--pure-border`，内容链接为 `--pure-foreground` 并在悬停时变为 `--pure-primary`，移动端日期胶囊底色为 `--pure-primary-foreground`，亮/暗色自动切换。

## 内容组件

主题内置一组对齐上游 astro-pure `User Components` 的 Vue 内容组件，可直接在 Markdown 与自定义 `.vue` 页面中使用（自动导入，无需手动 import），不依赖 MDX。组件样式使用 scoped CSS 与 `--pure-*` 变量，自动适配亮色与暗色。

```md
<PureCard heading="Lorem ipsum" subheading="Lorem ipsum dolor sit amet." date="August 2021">

卡片正文支持 **Markdown**。

</PureCard>

<PureCollapse title="折叠面板">

折叠内容，展开后可再次点击标题收起。

</PureCollapse>

<PureAside type="tip">

支持 Markdown、列表与代码块。

</PureAside>

<PureSteps>

1. 第一步
2. 第二步
3. 第三步

</PureSteps>

<PureButton title="简单按钮" />
<PureButton as="a" href="#top" title="链接样式" variant="ahead" />
<PureSpoiler>隐藏内容</PureSpoiler>
<PureFormattedDate date="2021-08-01" :date-time-options="{ month: 'short' }" />
```

标签页、卡片列表与二维码：

```md
<PureTabs>

<PureTabItem label="恒星">

天狼星、织女星、参宿四

</PureTabItem>

<PureTabItem label="卫星">

木卫一、木卫二、木卫三

</PureTabItem>

</PureTabs>

<PureCardList title="一个列表" :list="cardList" />

<PureCardList title="折叠列表" :list="cardList" collapse />

<PureQRCode content="https://www.byx2020.com/" class="max-w-44 rounded-lg border bg-muted p-3" />
```

其中 `cardList` 可在页面的 `<script setup>` 中定义，例如：

```ts
const cardList = [
  { title: 'Lorem ipsum', link: '#card' },
  { title: 'Dolor sit amet', children: [{ title: 'Vidit suscipit', link: '#' }] },
]
```

| 组件 | 用途 | 主要属性 / 插槽 |
| --- | --- | --- |
| `PureCard` | 卡片容器，带 `href` 时显示悬停边框与阴影 | `heading`、`subheading`、`date`、`href`、`as`；默认插槽 |
| `PureCollapse` | 可折叠面板 | `title`、`open`（支持 `v-model:open`）；默认插槽、`#before` |
| `PureTabs` / `PureTabItem` | 标签页；`PureTabItem` 通过 `label` 提供标签标题 | `PureTabs`：`defaultIndex`、`label`；`PureTabItem`：`label`（必填）；默认插槽 |
| `PureAside` | 侧边提示框 | `type`（`note` / `tip` / `caution` / `danger`）、`title`；默认插槽 |
| `PureSteps` | 带编号圆点与竖向连线的步骤列表 | 默认插槽内放一个 Markdown 有序列表 |
| `PureCardList` | 数据驱动卡片列表，支持嵌套子项与折叠模式 | `title`、`list`（`{ title, link?, children? }[]`）、`collapse` |
| `PureLinkCard` | 友链卡片，带头像虚化背景与悬停遮罩箭头 | `name`、`intro`、`link`、`avatar`、`target`（默认 `_blank`） |
| `PureButton` | 按钮 / 链接，带箭头动画 | `title`、`href`、`variant`（`button` / `pill` / `back` / `ahead`）、`as`；默认插槽、`#before`、`#after` |
| `PureSpoiler` | 悬停显示的剧透文本 | `as`；默认插槽 |
| `PureLabel` | 居中对齐的图标 / 文字标签 | `title`、`href`、`as`；`#icon`、默认插槽 |
| `PureFormattedDate` | 格式化日期（`<time>`） | `date`、`dateTimeOptions`、`locale`；未传 `locale` 时使用站点语言 |
| `PureQRCode` | 客户端生成二维码图片 | `content`（缺省当前页面链接）、`width`（默认 `176`）、`margin`（默认 `1`）；`class` 等属性透传到根元素 |

友链卡片可在自定义页面中循环渲染，头像同时用作左侧渐隐背景，悬停时显示遮罩与箭头动画：

```vue
<PureLinkCard
  v-for="friend in friends"
  :key="friend.link"
  :name="friend.name"
  :intro="friend.intro"
  :link="friend.link"
  :avatar="friend.avatar"
/>
```

写法要点：

- **Markdown 中的组件标签保持单行**（属性写在同一行）；多行标签会被 Vue 模板编译器判定为非法结束标签。
- 容器组件内包含 Markdown 内容时，在开始与结束标签前后各留一个空行；`<template #before>` 等具名插槽同样需要空行分隔。
- 组件默认不包裹 `<p>`，连续多个组件会按行内流排布；需要横向排列时可自行用 `<div style="display: flex; gap: 0.5rem">` 包裹。
- `PureTabs` 的标签标题来自 `PureTabItem` 的 `label`，请保持标签名称在同一个标签页组内唯一；支持点击与 `←` / `→` / `Home` / `End` 键盘切换，未激活面板设置为 `display: none`。
- `PureQRCode` 在浏览器挂载后生成图片，SSG 输出阶段为等尺寸占位；传入 `content` 时按该内容生成，否则使用当前页面完整链接。

与上游实现的合理差异：

- 交互组件使用 Vue 状态与原生 `<button>` / `aria-expanded` 实现，替代上游自定义元素与内联脚本；折叠内容收起时带 `inert`，内部链接不可聚焦。
- `PureTabs` 使用 `provide/inject` 与插槽驱动，未实现上游 Starlight 的 `syncKey` 跨页签同步与本地存储恢复脚本；默认从第一个标签开始，可通过 `defaultIndex` 指定初始项。
- `PureSteps` 直接包装 Markdown 有序列表并绘制编号，不依赖 rehype 插件，编号固定从 1 开始（不读取 `start` 属性）。
- `PureCardList` 递归渲染 `children` 子列表并用 CSS 列表标记替代上游递归组件，`collapse` 模式复用 `PureCollapse`。
- `PureQRCode` 复用主题已有的 `qrcode` 依赖在客户端生成 PNG，不加载外部 CDN 脚本；图片 `alt` 使用「二维码：内容」。
- `PureCard`、`PureCollapse`、`PureAside` 为插槽内容重置首尾外边距，避免与 `.markdown-body` 段落间距叠加；不引入额外运行时依赖或外部脚本。

### 原生能力与其他组件

- **图标（Icon）**：不单独提供 `PureIcon`，直接使用 Valaxy 集成的 UnoCSS 图标类，如 `<i class="i-ri-information-line" />`；站点配置中的 `social[].icon`、项目图标等也使用 `i-ri-*` / `i-simple-icons-*` 类名。
- **图片放大（MediumZoom）**：使用 Valaxy 原生 `siteConfig.mediumZoom`，无需额外组件或脚本。例如在 `site.config.ts` 中配置 `{ enable: true, selector: '.markdown-body img:not(.no-zoom)', options: { background: 'hsl(var(--pure-background) / 0.9)' } }`。
- **MDX Repl**：使用 Valaxy 原生 `demo` 代码块（围栏语言写 `demo`，内容为自动注册的 Vue 组件名）展示交互与源码，见「在 Markdown 中使用 Vue」。
- **暂不内置**：`GithubCard` 与 `LinkPreview` 依赖运行时请求 GitHub API 或构建期抓取 Open Graph 数据，在纯静态站点中会引入限流与构建期网络依赖，主题暂不提供；确有需要时可在站点侧用 Vue 组件自行封装。

完整预览见主题仓库 `demo/pages/posts/components.md`。

## SSG 动态路由（主题默认 + 可覆盖）

主题提供动态路由 `/posts/[page]` 与 `/tags/[tag]`。使用 `valaxy build --ssg` 时，主题通过主题根 `vite.config.ts` 提供默认的 `ssgOptions.includedRoutes`，自动注入分页路由与编码后的标签路由，**站点无需再手写 `vite.config.ts`**：

- 过滤掉包含 `:` 或 `*` 的动态路由；
- 按站点 `pageSize`（`site.config.ts` 的 `pageSize`，Valaxy 默认 `7`）计算总页数，从第 2 页开始注入 `/posts/<n>`；
- 在 SSG 回调执行时读取 Valaxy 路由记录中已发布文章的 `meta.frontmatter.tags`（草稿/发布策略与 frontmatter 解析由 Valaxy 统一处理），按标签去重排序后注入编码后的 `/tags/<tag>`；
- 追加 `themeConfig.ssg.extraRoutes` 中的站点自定义路由并去重；
- 含 `/`、`\`、`.`、`..` 的标签无法作为单个静态路由段安全写入产物，不生成对应静态页；其余特殊字符通过 `encodeURIComponent` 处理。

相关配置位于 `theme.config.ts`：

| 字段 | 默认 | 说明 |
| --- | --- | --- |
| `ssg.enable` | `true` | 设为 `false` 后主题不提供默认 `includedRoutes`，由站点自行接管全部 SSG 路由 |
| `ssg.extraRoutes` | `[]` | 在主题自动路由基础上追加需要预渲染的站点路由（如 `/series/1`、自定义动态路由） |

```ts
// theme.config.ts
import { defineThemeConfig } from 'valaxy-theme-pure'

export default defineThemeConfig({
  ssg: {
    enable: true,
    extraRoutes: ['/custom-dynamic-route'],
  },
})
```

只有需要完全自定义 SSG 路由时才需要自己编写 `includedRoutes`（建议同时设置 `ssg.enable: false` 表明已接管）。站点在 `vite.config.ts` 或 `valaxy.config.ts` 的 `vite.ssgOptions.includedRoutes` 中提供的函数会覆盖主题默认值，不会被主题静默替换：

```ts
// valaxy.config.ts（或 vite.config.ts 的 ssgOptions）
import { defineValaxyConfig } from 'valaxy'

export default defineValaxyConfig({
  theme: 'pure',
  vite: {
    ssgOptions: {
      includedRoutes(routes, routeRecords) {
        const result = routes.filter(route => !route.includes(':') && !route.includes('*'))
        // 追加站点自己的动态路由
        return result
      },
    },
  },
})
```

::: tip
`theme.config.ts` 的 `ssg.extraRoutes` 会在主题自动注入的分页与标签路由基础上追加，通常只需使用它；自定义 `includedRoutes` 会整体替换主题默认路由（而不是叠加），升级前在 `vite.config.ts` 中已有自定义路由注入的站点无需删除原有逻辑，它会继续生效。
:::

示例站点的 `vite.config.ts` 保持 `defineConfig({})` 即可，默认路由生成实现见主题源码 `theme/node/ssg.ts` 与主题根 `vite.config.ts`。

## 页面级隐藏

首页文章列表支持通过 frontmatter 的 `hideOnPageTypes: home` 隐藏指定文章（仅影响首页列表，文章在其他页面和搜索、Feed 中仍然可见）；原生 `hide: 'index'` 与 `hide: true` 的 Valaxy 语义保持不变。详见[文章 Frontmatter](/pure/guide/frontmatter)。
