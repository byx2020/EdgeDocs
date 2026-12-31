---
title: '主题配置'
description: 'Valaxy Theme Pure 的配置入口与 ThemeConfig 字段：全站字体、全站日期格式、主题色、导航、页脚、首页内容、目录、文章行为、界面开关与 SSG 动态路由。'
---

## 配置入口与分工

主题遵循 Valaxy 的配置规范，把可调项集中到站点根目录的四个配置文件中，通常不需要修改主题源码或组件：

| 文件 | 负责内容 | 必需 |
| --- | --- | --- |
| `site.config.ts` | 站点身份与通用设置：标题、描述、URL、语言、时区、作者、头像、社交链接、搜索、评论、统计、MediumZoom 等（Valaxy 原生 `defineSiteConfig`） | 推荐 |
| `theme.config.ts` | Pure 主题专属配置：全站字体、全站日期格式、主题色、导航、页脚、首页内容、目录、文章行为、界面开关、SSG 动态路由（`defineThemeConfig` / `ThemeConfig`） | 推荐 |
| `valaxy.config.ts` | 启用主题 `theme: 'pure'`，以及框架能力：`features`、`markdown`、`addons` 等（Valaxy 原生 `defineValaxyConfig`）；也可以在此写 `themeConfig` | 必需 |
| `vite.config.ts` | 可选的 Vite 插件或构建参数；主题默认提供 SSG 分页与标签路由，通常无需配置。若在此自定义 `ssgOptions.includedRoutes`，会覆盖主题默认注入 | 可选 |

主题自带默认配置（`theme/node/config.ts` 的 `defaultThemeConfig`）。站点只需在 `theme.config.ts` 中覆盖需要修改的字段，未填写的字段使用默认值；数组字段（`nav`、`footer.social`、`home.projects.items`、`home.sites.items` 等）会整体替换默认数组。站点根目录的 `theme.config.ts` 由 Valaxy 原生读取并优先于 `valaxy.config.ts` 中的 `themeConfig`。

```ts
// theme.config.ts
import { defineThemeConfig } from 'valaxy-theme-pure'

export default defineThemeConfig({
  // 全站日期格式（默认 yyyy年MM月dd日；占位符：yyyy 年、MM 月、dd 日）
  // dateFormat: 'yyyy/MM/dd',
  colors: { primary: '#9200D1' },
  header: { search: 'auto', backgroundOpacity: 0.5, backgroundBlur: 6 },
  nav: [
    { text: '文章', link: '/posts', icon: 'i-ri-article-line' },
    { text: '友链', link: '/links' },
    { text: '关于', link: '/about' },
    { text: 'GitHub', link: 'https://github.com/byx2020', icon: 'i-ri-github-line' },
  ],
  toc: { enable: true },
  post: {
    backTo: '/posts',
    copyright: true,
    share: ['weibo', 'x', 'bluesky'],
  },
  features: {
    pageInfo: true,
    backToTop: true,
    highlightGradient: true,
  },
  ssg: { enable: true, extraRoutes: [] },
  footer: {
    since: 2020,
    powered: true,
    social: [
      { name: 'GitHub', link: 'https://github.com/byx2020', icon: 'i-ri-github-line' },
    ],
    beian: { enable: false, icp: '' },
  },
  home: {
    // 见「首页配置」
  },
})
```

`defineThemeConfig` 只是对配置对象做类型收窄，返回原对象；类型为 `ThemeUserConfig`（`Partial<ThemeConfig>`），在编辑器中可获得完整字段提示。`valaxy.config.ts` 建议只保留框架级配置：

```ts
// valaxy.config.ts
import { defineValaxyConfig } from 'valaxy'

export default defineValaxyConfig({
  theme: 'pure',
})
```

## 主题配色 `colors`

`theme.config.ts` 的 `colors` 支持亮/暗两套主色与主色上的前景色。主题会把颜色解析为 HSL 通道注入 `.pure-app`，并在同一元素重新声明 `--va-c-*`、`--pure-c-*` 与 `--un-prose-links` 等派生变量，因此正文链接、目录、代码块、按钮、标签与页脚强调色都会随 `colors.primary` 变化；同时会将颜色归一化为十六进制传给 Valaxy 核心 palette（`hsl()` 等写法也可正常参与 Sass 编译）。

| 字段 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `colors.primary` | `string` | `#9200D1` | 亮色模式主色，用于链接、高亮、`theme-color` 元数据、目录进度与部分组件强调色 |
| `colors.darkPrimary` | `string` | 自动推导 | 暗色模式主色；缺省时默认紫色沿用内置 `#9470DB`，自定义其它主色时按亮色主色保留色相/饱和度并提亮到明度不低于 62% |
| `colors.primaryForeground` | `string` | `#ECECEE` | 主色背景上的前景色（如时间轴圆点、步骤编号、选中标签文字） |
| `colors.darkPrimaryForeground` | `string` | `#27272A` | 暗色模式主色背景上的前景色 |

`primary` / `darkPrimary` 支持 `#hex`（3/4/6/8 位）、`rgb()` / `rgba()`、`hsl()` / `hsla()` 颜色值；无法解析时回退默认色。

```ts
// theme.config.ts
export default defineThemeConfig({
  colors: {
    primary: '#0078E7',
    // 暗色主色不填则自动由 primary 推导；也可显式指定：
    // darkPrimary: '#6FB3FF',
    // primaryForeground: '#FFFFFF',
  },
})
```

## 全站字体 `font`

需要强制统一全站字体时，只需在 `theme.config.ts` 中设置一个 `font` 选项（0.2.7 起），无需再手写 CSS 覆盖 `--va-font-family-base`。主题会在构建时把它解析为字体栈并注入 `--va-font-family-base` / `--va-font-sans`，全局作用于标题、正文、页面文案与 Waline 评论；代码块、行内代码、日期等原有等宽字体区域保持不变。

| 字段 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `font` | `string \| string[]` | 未配置（系统字体优先栈） | 全站统一字体：可填单个字体名、按优先级排列的字体名数组，或包含通用族（`serif` / `sans-serif` / `monospace` 等）的完整 CSS `font-family` 栈 |

字体栈优先级与兜底规则（从高到低）：

1. `font` 中配置的字体族按填写顺序排在最前；字体名会统一规范化为带引号的 CSS 字体族（如 `PingFang SC` → `"PingFang SC"`），重复项自动去重，引号、逗号分隔写法都支持；
2. 若配置的字体族中没有通用族，主题内置的默认系统字体栈（`-apple-system` → `BlinkMacSystemFont` → `"Segoe UI"` → `Roboto` → `"Helvetica Neue"` → `Arial` → `"PingFang SC"` → `"Hiragino Sans GB"` → `"Microsoft YaHei"` → `"Noto Sans CJK SC"` → `"Noto Sans SC"` → `"Source Han Sans SC"` → `sans-serif`，已配置项不重复）会自动追加在其后，作为配置字体未安装或缺字时的兜底；
3. 若 `font` 中已显式包含通用族（如 `serif`、`sans-serif`），视为用户自带完整回退，主题不再追加默认栈，按填写的字体栈原样生效；
4. 未配置 `font`、留空、数组为空，或值全部非法（空字符串、`inherit` 等 CSS 全局关键字、包含 `;` `{}` `<>` 等特殊字符）时，不注入任何变量，直接使用默认系统字体优先栈（即 0.2.6 起的默认行为：系统字体能显示的字优先使用用户当前系统字体，仅缺字时逐字回退黑体托底）；
5. 站点自定义样式中覆盖 `--va-font-family-base` 仍可生效，作为最终的 CSS 逃生口。

```ts
// theme.config.ts
export default defineThemeConfig({
  // 单个字体名：优先使用该字体，末尾自动追加默认系统字体栈兜底
  font: 'PingFang SC',
  // 也可按优先级填写多个字体：
  // font: ['LXGW WenKai', 'PingFang SC'],
  // 或直接填写含通用族的完整字体栈（原样生效，不再追加默认栈）：
  // font: '"Noto Serif SC", "Songti SC", serif',
})
```

- 配置在构建时注入（SSG 输出的 CSS 即包含最终字体栈），不加载 Web Font、不执行 JS 字体探测，也不会引起首屏字体闪烁或水合差异。
- 修改 `font` 后需重新构建站点或重启开发服务器；未配置该字段的站点升级后外观与之前完全一致。

## 全站日期格式 `dateFormat`

主题所有由文章元数据生成的日期（首页/列表日期、文章页「xxxx年xx月xx日 发布 / 更新」、版权框发布日期、`PureTimeline` 时间线日期）统一读取 `theme.config.ts` 顶层的 `dateFormat`（0.2.9 起）：

| 字段 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `dateFormat` | `string` | `yyyy年MM月dd日` | 全站日期展示格式；支持 `yyyy`（四位年）、`MM`（两位月）、`dd`（两位日）占位符，其余字符原样保留 |

支持的占位符（区分大小写，同时兼容常见的 `YYYY` / `DD` 大写写法）：

| 占位符 | 含义 | 示例 |
| --- | --- | --- |
| `yyyy` / `YYYY` | 四位年份 | `2026` |
| `MM` | 两位月份（补零） | `05` |
| `dd` / `DD` | 两位日期（补零） | `03` |

常用格式：

```ts
// theme.config.ts
export default defineThemeConfig({
  // 默认：2026年05月31日
  // dateFormat: 'yyyy年MM月dd日',
  // 2026/05/31
  dateFormat: 'yyyy/MM/dd',
  // 或 2026-05-31
  // dateFormat: 'yyyy-MM-dd',
})
```

- 日期先按 `site.config.ts` 的 `timezone`（未配置回退 `Asia/Shanghai`）解析为日历日，再套用 `dateFormat`；归档页按真实年份分组，不受日期格式影响。
- **同一天隐藏更新日期**：文章页的 `updated` 与 `date` 格式化后为同一天（同一日历日）时，只显示「xxxx年xx月xx日 发布」；更新日期不同时按下方交互规则展示。
- **更新日期优先与点击切换**（0.2.10 起，0.3.2 调整）：文章存在独立更新日期时，文章页默认显示「更新日期 + 更新」（如「2026年06月15日 更新」）；点击该日期内容后切换为「发布日期 + 发布」（如「2026年06月15日 发布」），再次点击切回更新日期。更新日期使用 Valaxy yun 主题同款的日历 2 图标（`i-ri-calendar-2-line`），发布日期使用日历图标（`i-ri-calendar-line`），切换时图标同步变化。文章列表卡片中的日期与字数、阅读时长合并为标题下方同一元信息行，同样采用「xxxx年xx月xx日 发布 / 更新」格式与对应图标；版权框日期也采用日期居前、发布在后的格式。该交互使用原生 `<button>`，支持键盘聚焦与回车/空格操作，并通过 `title` 与 `aria-label` 提示切换方向；初始渲染与 SSR 一致，无水合差异。
- 未配置、留空、非字符串或格式不包含任何占位符时自动回退默认 `yyyy年MM月dd日`，不会输出异常日期。
- 覆盖范围：首页/文章列表、`/posts`、`/archives`、标签页、文章页头部、版权框与 `PureTimeline`（版权框始终显示发布日期；列表优先显示更新日期，与发布日期同日时显示发布日期，均不参与点击切换）；不改变正文手写日期、文章过期提示的相对时间（如「7 个月前」）、页脚年份、Waline 评论时间与 Feed/LLMS 日期。
- 配置只影响展示字符串，不增加网络请求或运行时依赖；修改后需重新构建站点或重启开发服务器。

## 文章语言标识与语言兜底

文章页头与文章列表的语言标识（`frontmatter.language`，如 `中文` / `English` / `日本語`）自 0.2.11 起支持两项逻辑：

- **用户语言一致时自动隐藏**：客户端检测用户浏览器的语言偏好（依次读取 `navigator.languages` 与 `navigator.language`），与文章语言一致时不再显示语言标识；文章语言与用户语言不一致（或浏览器未提供语言）时保持显示。
  - 浏览器语言通常跟随操作系统语言，但浏览器自身设置可能覆盖系统语言；出于隐私，网页无法单独获取操作系统语言，因此以浏览器可用语言列表为准。
  - 文章语言与浏览器语言都会归一化为基础语言后比较：`中文`、`简体中文`、`繁體中文`、`zh-CN`、`zh-TW` 均视为 `zh`；`English`、`en-US` 视为 `en`；`日本語`、`ja-JP` 视为 `ja`；用户偏好列表中的任一种语言命中即隐藏。
  - 语言检测在客户端挂载后执行，SSR 初始 HTML 不变（避免水合不一致）；不发起额外请求，检测结果在模块级缓存，文章列表多张卡片共享一次检测。
- **文章未设置语言时回退主题 / 站点语言**：文章 frontmatter 未填写 `language` 或为空时，使用 `site.config.ts` 的 `lang` 推导展示文案（如 `zh-CN` → 中文、`zh-TW` → 繁體中文、`en` / `en-US` → English、`ja` → 日本語，未命中映射时原样展示该配置值）。文章显式设置的 `language` 始终优先。
  - 站点未配置语言时 Valaxy 默认 `lang: 'en'`，此时未设置语言的文章会作为 `English` 展示。
  - 该兜底只影响主题展示语言标识，不改变 `lang` / `languages`、界面文案语言、搜索、Feed 与 LLMS 输出。

### 评论时间格式 `comments.walineDateFormat`

Waline 评论超过 8 天后由组件自身输出固定的 `YYYY-MM-DD` 绝对日期（近 8 天为相对时间），不读取主题 `dateFormat`。主题自 0.2.12 起在评论区域（`PureComment`）通过轻量 DOM 监听对 `.wl-time` 做格式重排，并新增配置项：

| 字段 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `comments.walineDateFormat` | `'theme' \| string \| false` | `'theme'` | Waline 评论绝对日期格式；`'theme'` 跟随 `dateFormat`，字符串按 `yyyy` / `MM` / `dd` 占位符自定义（如 `'yyyy/MM/dd'`），`false` 关闭处理保持 Waline 原生 `YYYY-MM-DD` |

```ts
// theme.config.ts
export default defineThemeConfig({
  dateFormat: 'yyyy年MM月dd日',
  comments: {
    // 跟随全站 dateFormat（默认）：2026年10月14日
    walineDateFormat: 'theme',
    // 单独指定评论日期格式：
    // walineDateFormat: 'yyyy/MM/dd',
    // 关闭评论时间格式化，保持 Waline 原始 2026-10-14：
    // walineDateFormat: false,
  },
})
```

- 仅处理 Waline 超过 8 天输出的 `YYYY-MM-DD` 绝对日期；近 8 天的相对时间（如「3 天」「5 分钟」）保持 Waline 原生显示，不做近似换算。
- 日期按 Waline 当前展示的日历日做字符串重排，不按站点时区重新换算，不会产生跨日偏移。
- 通过 `MutationObserver` 监听评论容器，自动覆盖评论异步加载、分页、回复子评论与时间刷新；组件卸载时自动断开，不增加网络请求，不影响评论提交、回复、点赞、浏览统计等其他功能。
- 未配置、留空或格式不包含占位符时回退 `'theme'` 规则下的默认日期格式；依赖 Waline 的 `.wl-time` 类名，找不到节点时自动跳过。

## 顶栏与导航 `nav` / `header`

| 字段 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `nav` | `NavItem[]` | 文章 `/posts`、归档 `/archives`、标签 `/tags`、关于 `/about` | 顶部导航。每项为 `{ text, link, icon?, target? }` |
| `nav[].text` | `string` | — | 导航文字 |
| `nav[].link` | `string` | — | 站内路由（如 `/posts`）或外部链接（`https://…`、`mailto:` 等） |
| `nav[].icon` | `string` | — | 可选的 Iconify 类名（如 `i-ri-github-line`），主题会自动加入 UnoCSS safelist |
| `nav[].target` | `'_self' \| '_blank'` | 外链默认 `_blank` | 外链打开方式；仅对外链生效，站内路由始终使用 `RouterLink` |
| `header.search` | `boolean \| 'auto'` | `'auto'` | 顶栏搜索入口：`'auto'` 跟随 `site.config.ts` 的 `search.enable`，也可强制显示或隐藏 |
| `header.backgroundOpacity` | `number` | `0.5` | 吸顶导航栏与移动端展开菜单共用的半透明背景不透明度（0–1）；未配置或超出范围时回退 `0.5` |
| `header.backgroundBlur` | `number` | `6` | 吸顶导航栏与移动端展开菜单共用的背景模糊半径（px，0–20）；`0` 仅关闭模糊并输出 `none`，不改动 `backgroundOpacity`；未配置或超出范围时回退 `6` |

- 站内 `link` 使用 `RouterLink` 无刷新跳转；外部链接渲染为 `<a>`，默认新标签页打开并附带 `rel="noopener noreferrer"`；需要当前页打开时设置 `target: '_self'`。
- `header.search` 默认为 `'auto'`，在站点未启用 `search.enable` 时隐藏顶栏搜索入口；从 0.2.0 之前版本升级、仍希望始终显示搜索图标的站点可设为 `true`。
- 顶栏搜索入口的本地化文案与无障碍标签来自主题语言包（`pure.header.*`），可在站点 `locales/` 中覆盖，见[国际化与本地化](/pure/guide/i18n)。
- 0.3.6 起搜索入口位于工具栏并采用与明暗模式按钮一致的细线边框：桌面端顺序为导航链接、明暗模式、搜索；移动端顶栏为明暗模式、搜索、更多（0.3.8 起三个按钮间距统一为 `6px`），展开的菜单仅保留导航链接，并使用半透明磨砂背景。0.3.9 起吸顶导航栏与展开菜单的 `50%` 固定值改为由 `header.backgroundOpacity` 统一控制（0.3.10 起默认 `0.5`，0.3.9 默认 `0.6`），修复嵌套 `backdrop-filter` 导致菜单模糊失效的问题，亮/暗模式同步适配。0.4.0 起两者的模糊半径由 `header.backgroundBlur` 统一控制（默认 `6px`，范围 0–20；`0` 输出 `none` 仅关闭模糊，不改变背景不透明度；非法值回退 `6`），并为不支持 `backdrop-filter` 的浏览器提供不透明背景兜底。

```ts
// theme.config.ts
export default defineThemeConfig({
  header: { search: 'auto', backgroundOpacity: 0.5, backgroundBlur: 6 },
  nav: [
    { text: '文章', link: '/posts', icon: 'i-ri-article-line' },
    { text: '归档', link: '/archives', icon: 'i-ri-archive-line' },
    { text: '标签', link: '/tags', icon: 'i-ri-price-tag-3-line' },
    { text: '关于', link: '/about' },
    { text: '文档', link: 'https://docs.byx2020.com/pure/', target: '_blank' },
  ],
})
```

## 页脚 `footer`

| 字段 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `footer.since` | `number` | `2020` | 版权起始年份；版权行显示「© 起始年 - 当前年 + 站点 favicon 品牌图标 + `siteConfig.author.name`」 |
| `footer.powered` | `boolean` | `true` | 是否显示框架与主题署名，文案为「由 Valaxy vX 驱动 \| 主题 - Pure vY」；版本号自动读取当前 Valaxy 与主题版本，链接使用主题强调色 |
| `footer.social` | `{ name, link, icon, scale? }[]` | 未配置 | 页脚社交链接（Iconify 类名或 `custom:*` 自绘图标，与首页社交图标共用）；`scale` 为可选视觉缩放系数（缺省 `1`，只缩放图标视觉、不改变 `1.25rem` 布局盒，用于校准不同图标的视觉高度，如 `custom:qq-group` 可设为 `1.2`）；**未配置时回退** `site.config.ts` 的 `social`，显式设为 `[]` 则不显示 |
| `footer.beian` | `{ enable, icp, icpLink?, police?, policeLink? }` | `enable: false` | 备案信息；`enable: true` 时显示 ICP 备案号与（可选）公安备案号 |

- 页脚在桌面端宽度足够时版权行与版本署名单行并排，窄屏自动居中换行。
- `footer.beian.icpLink` 默认 `https://beian.miit.gov.cn/`；`footer.beian.police` 的链接 `policeLink` 默认 `https://beian.mps.gov.cn/`。只填写 `icp` 或 `police` 时只渲染已填写的一项。

```ts
// theme.config.ts
export default defineThemeConfig({
  footer: {
    since: 2020,
    powered: true,
    social: [
      { name: 'GitHub', link: 'https://github.com/byx2020', icon: 'i-ri-github-line' },
      { name: 'RSS', link: '/atom.xml', icon: 'i-ri-rss-line' },
      // 可选 scale：校准自绘图标视觉高度（不改变布局盒尺寸，不启用翻转）
      { name: 'QQ 群', link: 'https://jq.qq.com/', icon: 'custom:qq-group', scale: 1.2 },
    ],
    beian: {
      enable: true,
      icp: '苏ICP备2023000000号-1',
      police: '苏公网安备 32000002000000号',
    },
  },
})
```

## 首页配置 `home`

首页由 `themeConfig.home` 驱动，所有内容都属于站点自身，主题只负责渲染；所有字段均可省略。

| 字段 | 说明 |
| --- | --- |
| `avatar` | 首页头像（`public` 路径），缺省回退 `siteConfig.author.avatar`；配置 `avatarAnimated` 时作为首帧海报与失败兜底 |
| `avatarAnimated` | 可选动态头像地址（建议 Animated WebP 并用内容哈希命名）。`avatar` 随 HTML 立即显示，动态图在 `load` 后空闲时段低优先级加载，解码完成后淡入循环播放；`prefers-reduced-motion: reduce`、`saveData`、2G/慢速网络或加载失败时只保留静态首帧，不阻塞首屏、不自动重试 |
| `avatarAnimatedSmall` | 可选低像素密度动态头像小图地址（建议 180×180 Animated WebP 并用内容哈希命名）。配置后 `devicePixelRatio ≤ 1.5` 的设备优先加载该文件以减少流量，高像素密度屏幕仍加载 `avatarAnimated`；未配置时始终使用 `avatarAnimated`，其余加载时机与降级行为同上 |
| `author` | 首页展示的作者名，缺省回退 `siteConfig.author.name` 或站点标题 |
| `socials` | 品牌色社交图标栏；**未配置时回退** `siteConfig.social`，显式设为 `[]` 则不显示（如需 `custom:*` 自绘图标、`darkColor`、`scale` 归一或 `flip` 镜像翻转动效，请在此显式配置） |
| `quote` | 随机语录：`{ enable, server, fallback, refresh }`；`server` 默认 `/quotes.json`，`fallback` 为字符串数组；`refresh` 为重访刷新开关（见下方说明），默认关闭 |
| `about` | 关于区块：`{ title, paragraphs, moreText, moreLink }`；`paragraphs` 支持简单 HTML（如 `del`、`br`、链接） |
| `projects` | 主要项目：`{ title, items }`；每个项目为 `{ title, description, link, image?, imageSrcset?, imageSizes? }`；`imageSrcset` / `imageSizes` 透传到背景 `<img>` 的原生 `srcset` / `sizes`，可按 DPR 提供 400w/800w 等不同宽度候选 |
| `sectionTitleWidth` | 首页区块标题列宽度（px，0–320），控制标题文案与右侧内容之间的留白；默认 `80`，桌面端（`≥768px`）生效；未配置或超出范围时回退 `80` |
| `posts` | 首页文章列表：`{ title, limit, moreText, moreLink }`，缺省标题为「文章列表」，`limit` 默认 `9`；仍会跳过 `hide: 'index'`、`hide: true` 与 `hideOnPageTypes: home` 的文章 |
| `sites` | 首页子站卡片区（位于文章列表之后）：`{ title, items }`，缺省标题为「子站列表」；每项为 `{ title, description, link, background?, links? }`；整张卡片点击跳转到 `link`，默认仅显示一行标题与最多两行简介；可选 `links` 为 `{ type, href }[]` 兼容旧版底部圆形按钮，`type` 支持 `github` / `site` / `doc` / `release`（未知类型回退 `site`）；未配置或 `items` 为空时不渲染 |

- 动态头像采用两层结构：`avatar` 使用 `loading="eager"` 与 `fetchpriority="high"` 立即显示首帧；`avatarAnimated` 仅在页面加载完成且浏览器空闲后创建单个低优先级请求，解码完成后淡入叠在首帧之上（约 200ms 透明度过渡）。动画层固定在同一 7rem 圆形盒内，不产生布局跳动；离开再返回首页会复用会话内已就绪状态，不重复请求。需要一张与动画第 1 帧一致的静态海报，以及一份 Animated WebP 动画文件（建议带内容哈希文件名并配置长期缓存）。可再提供一份 180×180 的 `avatarAnimatedSmall`：`devicePixelRatio ≤ 1.5` 的 1x / 1.25x / 1.5x 屏优先加载小图（首页约节省 40% 动画体积），DPR > 1.5 的屏幕仍加载 `avatarAnimated` 原图；组件在挂载时按 DPR 选定一次，SSR 首屏 HTML 不变。
- 语录重访刷新（`quote.refresh`）：默认关闭，关闭时每次挂载首页都会请求语录并随机选择一条（原有行为）；设为 `true` 或 `{ enable: true }` 后，首次进入仍随机选择，之后每次返回/重新进入首页会排除上次显示的句子再随机，尽量保证换一条，并在会话内缓存去重后的语录列表（返回首页不再重复请求 `quotes.json`）。可用 `{ enable: true, onRevisit: false }` 保留缓存但不强制换句。该能力仅在客户端执行，SSR 仍输出 `fallback` 首句，不改变首屏 HTML 与 SEO；不监听页面滚动或浏览器标签页切换，若需要“滚动离开视口后刷新”得另行开启离屏监听。语录固定单行省略展示，长句不会在切换时引起移动端换行和页面高度跳动。
- 字体：默认不强制某款字体，全站标题与正文共用 `--va-font-family-base`，优先用户设备当前系统字体（`-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial`；国产 Android ROM 中 `Roboto` / `Arial` 会映射到用户当前系统主题字体），仅当系统字体缺少对应字形时由浏览器按字符回退到黑体类托底（`PingFang SC`、`Hiragino Sans GB`、`Microsoft YaHei`、`Noto Sans CJK SC`、`Noto Sans SC`、`Source Han Sans SC`，最后 `sans-serif`）；`--va-font-sans` 指向同一栈。检测由浏览器按字符自动完成，不加载 Web Font、不执行 JS 字体探测。需要强制统一字体时，在 `theme.config.ts` 设置 `font`（见[全站字体](#全站字体-font)）即可；站点样式中覆盖 `--va-font-family-base` 仍可作为最终逃生口。
- `about.moreLink`、`posts.moreLink` 为站内路由时使用 `RouterLink`，为外部链接（`https://…`）时自动渲染为普通 `<a>` 新标签页打开。
- `about.title`、`about.moreText`、`projects.title`、`posts.title`、`posts.moreText`、`sites.title` 未配置时使用主题语言包内置文案。首页 `posts` / `sites` 的标题若以「列表」结尾（如默认的「文章列表」「子站列表」），桌面端会把「列表」折到标题下方第二行，移动端（`<768px`）保持单行显示；`home.sectionTitleWidth` 控制桌面端标题列宽度与右侧留白。
- 首页子站卡片区（`home.sites`）：位于文章列表区块与“更多”按钮之后，保持既有“关于 / 主要 / 文章列表”三区不变；移动端单列、`≥640px` 两列。每项 `title` 单行、`description` 最多两行；默认紧凑布局仅保留标题与简介文本高度（不配置 `links` 时不渲染底部按钮行），整张卡片通过标题链接的拉伸伪元素可点击跳转至 `link`（新标签页打开），悬停时整卡叠加轻微变暗遮罩（浅色 `4.5%`，暗色 `16%`），并保留键盘焦点内描边；可选 `links` 仍兼容渲染底部圆形图标按钮（`github` / `site` / `doc` / `release`），配置后按钮位于整卡点击层之上、可独立点击。`background` 为 `public` 下的背景图路径（`loading="lazy"`、装饰性 `alt=""`，建议 `800×360` 浅色低对比图以匹配卡片右侧区域比例），以 `50%` 宽度贴在卡片右侧、`opacity: 0.4` 并从左透明到右不透明渐变融入（暗色模式 `0.18`）；未配置 `background` 时不显示背景图。

```ts
// theme.config.ts
export default defineThemeConfig({
  home: {
    sectionTitleWidth: 80,
    avatar: '/images/avatar.webp',
    // 可选：动态头像（Animated WebP，首帧海报由 avatar 提供，动画在页面加载完成后空闲加载）
    avatarAnimated: '/images/avatar-anim.<hash>.webp',
    // 可选：低像素密度屏幕（devicePixelRatio ≤ 1.5）优先加载的小图，减少流量
    avatarAnimatedSmall: '/images/avatar-anim-180.<hash>.webp',
    author: '边缘星2020',
    quote: {
      enable: true,
      server: '/quotes.json',
      fallback: ['众星罗列夜明深，岩点孤灯月未沉'],
      // 可选：返回/重新进入首页时换一条不同于上次的语录（true 等价于 { enable: true }）
      refresh: true,
    },
    about: {
      title: '关于',
      paragraphs: ['个人简介', '更多介绍，支持 <a href="/about">链接</a> 等简单 HTML'],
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
      title: '文章列表',
      limit: 9,
      moreText: '更多我的文章',
      moreLink: '/posts',
    },
    sites: {
      title: '子站列表',
      items: [
        {
          title: 'docs.example.com',
          description: '文档站：项目文档与使用说明',
          link: 'https://docs.example.com/',
          background: '/images/sites/docs.svg',
          // 可选：需要底部圆形链接按钮时再配置 links（整张卡片始终可点击跳转到 link）
          // links: [{ type: 'github', href: 'https://github.com/example/docs' }],
        },
      ],
    },
  },
})
```

### 首页社交图标

`home.socials` 的每一项支持：

```ts
interface PureHomeSocial {
  name: string
  link: string
  icon: string
  color?: string
  darkColor?: string
  scale?: number
  flip?: boolean
}
```

- `icon`：Iconify 类名（如 `i-ri-github-line`），或主题内置自绘图标 `custom:<name>`。
- `color`：图标颜色，通常使用平台品牌色。
- `darkColor`：暗色模式下的图标颜色；缺省沿用 `color`（如 Steam 图标在暗色背景可改用浅色）。
- `scale`：视觉缩放系数（默认 `1`），只缩放图标视觉，不改变布局盒尺寸，用于把不同设计密度的图标统一到相同视觉高度。
- `flip`：设为 `true` 时为该图标启用周期性左右镜像翻转动效（默认关闭；8 秒一个周期：翻转 0.8 秒、镜像停留 3.2 秒、翻回 0.8 秒、正常停留 3.2 秒；`prefers-reduced-motion: reduce` 时自动停用）；仅作用于首页社交图标，不影响其他图标、链接与布局。

#### 内置自绘图标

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

## 文章目录 `toc`

| 字段 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `toc.enable` | `boolean` | `true` | 是否启用文章右侧目录与移动端目录抽屉；单篇仍可用 frontmatter `toc: false` 关闭 |
| `toc.title` | `string` | 语言包 `pure.toc.title`（中文「目录」） | 目录标题，同时用于桌面目录、移动端目录抽屉 |

```ts
// theme.config.ts
export default defineThemeConfig({
  toc: {
    enable: true,
    title: '目录',
  },
})
```

## 文章行为 `post`

| 字段 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `post.backTo` | `string` | `'/posts'` | 文章页顶部「返回」按钮指向；非文章页默认返回 `/terms` 或 `/`，单页可用 frontmatter `back` 覆盖 |
| `post.copyright` | `boolean` | `true` | 是否显示文章底部版权框；需同时满足 `siteConfig.license.enabled !== false`，单篇可用 `copyright: false` 关闭 |
| `post.share` | `('weibo' \| 'x' \| 'bluesky')[]` | `['weibo', 'x', 'bluesky']` | 版权框分享平台列表；设为 `[]` 时仅保留复制链接与二维码按钮 |
| `post.firstLineIndent` | `boolean` | `false` | 全站文章正文首行缩进开关；开启后正文与引用块段落统一缩进 `2em` 并清理段首原有空白，单篇可用 frontmatter `firstLineIndent` 覆盖 |

版权框的协议名称与链接根据 `site.config.ts` 的 `license.type`、`license.language` 自动生成（如 `CC BY-NC-SA 4.0`），无需手写文案。

```ts
// theme.config.ts
export default defineThemeConfig({
  post: {
    backTo: '/posts',
    copyright: true,
    share: ['weibo', 'x', 'bluesky'],
    // 全站文章正文首行缩进，默认关闭
    // firstLineIndent: true,
  },
})
```

### 文章首行缩进 `firstLineIndent`

文章排版支持「全站默认 + 单篇覆盖」两层配置（0.2.8 起），配置入口分别为 `theme.config.ts` 的 `post.firstLineIndent` 与文章 frontmatter 的 `firstLineIndent`：

| 全站 `post.firstLineIndent` | 单篇 `firstLineIndent` | 最终效果 |
| --- | --- | --- |
| `false` / 未配置 | 未配置 | 不缩进，不清理段首空格（默认，保持原有排版） |
| `true` | 未配置 | 缩进并清理段首空格 |
| `true` | `false` | **不缩进，也不清理段首空格**（单篇关闭优先级最高） |
| `false` / 未配置 | `true` | 缩进并清理段首空格（单篇开启可覆盖全站关闭） |

启用后的处理规则：

- 每个正文顶层段落与引用块内段落统一添加 `2em`（两个汉字宽度）的首行缩进；
- 若段首已存在全角/半角空格、制表符、不换行空格（含 `&nbsp;`）或零宽空格，会在 Markdown 解析阶段先移除这些原有空白，再统一使用主题缩进，避免出现「双倍缩进」；
- 列表项、提示/自定义容器、脚注、表格与代码块内的段落保持原样，不参与缩进与空白清理；
- 单篇关闭时不做任何缩进处理，也不清理段首空格；
- 缩进与清理均在构建期完成（SSG 与客户端一致），不增加运行时 JS；修改配置后需重新构建站点或重启开发服务器。

```ts
// theme.config.ts
export default defineThemeConfig({
  post: {
    firstLineIndent: true, // 全站开启
  },
})
```

```yaml
# 单篇文章 frontmatter：单独关闭（不缩进，也不清理段首空格）
firstLineIndent: false
# 或全站关闭时，单篇单独开启
# firstLineIndent: true
```

## 界面开关 `features`

| 字段 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `features.pageInfo` | `boolean` | `true` | 是否在文章头部与自定义页面自动显示「浏览 / 评论」信息栏（仍需启用评论并配置 Waline `serverURL`） |
| `features.backToTop` | `boolean` | `true` | 是否显示页面滚动超过 300px 后的返回顶部按钮（显示阅读百分比，悬停切换为箭头） |
| `features.highlightGradient` | `boolean` | `true` | 是否显示首页与文章页顶部的渐变光晕装饰 |

```ts
// theme.config.ts
export default defineThemeConfig({
  features: {
    pageInfo: true,
    backToTop: true,
    highlightGradient: true,
  },
})
```

## SSG 动态路由 `ssg`

主题提供 `/posts/[page]` 与 `/tags/[tag]` 两个动态路由。使用 SSG 构建时，主题通过主题根 `vite.config.ts` 提供默认的 `ssgOptions.includedRoutes`，自动注入分页路由与标签路由，**站点无需再手写 `vite.config.ts`**。

| 字段 | 类型 | 默认 | 说明 |
| --- | --- | --- | --- |
| `ssg.enable` | `boolean` | `true` | 是否由主题自动注入分页与标签路由；设为 `false` 后主题不提供默认 `includedRoutes` |
| `ssg.extraRoutes` | `string[]` | `[]` | 额外注入 SSG 渲染的站点路由（如自定义动态路由 `/series/1`），会在自动路由之后追加并去重 |

自动注入规则：

- 过滤包含 `:` 或 `*` 的动态路由；
- 按 `siteConfig.pageSize`（Valaxy 默认 `7`）与文章总数计算页数，注入 `/posts/2` … `/posts/N`；
- 在 SSG 构建调用回调时，从 Valaxy 提供的路由记录 `meta.frontmatter.tags` 收集标签（已按 `siteConfig.publishing` 的草稿/发布策略与 Valaxy frontmatter 解析规则处理，不额外同步扫描 Markdown 文件），按标签排序去重后注入编码后的 `/tags/<tag>`；
- 追加 `ssg.extraRoutes` 并去重。

::: tip 路由优先级
主题默认的 `includedRoutes` 位于主题根 `vite.config.ts`，按 Valaxy 的合并顺序（主题 → 站点 `vite.config.ts` → `options.config.vite`）先被加载。站点在 `vite.config.ts` 或 `valaxy.config.ts` 的 `vite.ssgOptions.includedRoutes` 中自定义时会**覆盖**主题默认值，而不会被主题静默替换；需要保留主题自动路由并追加站点路由时，优先使用 `ssg.extraRoutes`。
:::

关于特殊字符与限制：

- 标签路由使用 `encodeURIComponent` 生成，空格、`#`、`?`、`%` 等字符可正常访问；
- 含路径分隔符（`/`、`\`）或 `.` / `..` 的标签无法作为单个静态路由段安全写入产物，因此不会生成对应 SSG 静态页（客户端 SPA 路由仍可访问）。

```ts
// theme.config.ts
export default defineThemeConfig({
  ssg: {
    enable: true,
    extraRoutes: [],
  },
})
```

如需完全自定义 SSG 路由，可在 `theme.config.ts` 中设置 `ssg: { enable: false }`，并在 `valaxy.config.ts` 的 `vite.ssgOptions.includedRoutes`（或站点 `vite.config.ts`）中自行实现；详见[页面与布局](/pure/guide/layouts)。

## 其他相关站点配置

以下配置位于 `site.config.ts` 或 `valaxy.config.ts` 顶层，但会直接影响主题渲染：

- **时区**：`site.config.ts` 的 `timezone`（如 `Asia/Shanghai`）用于文章日期展示与 Valaxy 1.7.1 的 Feed / LLMS 日期解析；主题日期展示未配置时回退 `Asia/Shanghai`。日期展示格式由 `themeConfig.dateFormat` 控制（默认 `yyyy年MM月dd日`）。
- **搜索**：`site.config.ts` 的 `search.provider: 'fuse'` 与 `fuse` 选项，见[搜索（Fuse）](/pure/guide/search)；顶栏搜索入口由 `theme.config.ts` 的 `header.search` 控制。
- **评论**：`site.config.ts` 的 `comment.enable`、`comment.lazy` 与 `valaxy.config.ts` 的 `addons: [addonWaline(...)]`，见[评论（Waline）](/pure/guide/comments)。
- **SEO 分享图**：`site.config.ts` 的 `seo.ogImage` 与 `valaxy.config.ts` 的 `features.extractFirstImage`，见[SEO 与分享](/pure/guide/seo)。
- **许可证**：`site.config.ts` 的 `license.type`、`license.language`，决定版权框的协议名称与链接。
- **外链箭头与代码折叠**：`valaxy.config.ts` 的 `markdown.externalLinks` 与 `site.config.ts` 的 `codeHeightLimit`，见[Markdown 与阅读体验](/pure/guide/markdown)。
- **社交链接兜底**：`site.config.ts` 的 `social` 会在 `themeConfig.home.socials` 或 `themeConfig.footer.social` **未配置**时作为回退数据渲染；显式设为 `[]` 表示明确不显示。
- **界面文案**：主题所有内置文案（返回、更多、目录、搜索占位符、评论加载、版权框提示等）位于主题语言包 `pure.*` 下，可在站点根目录 `locales/zh-CN.yml` / `locales/en.yml` 中按语言覆盖；内置语言包仅包含 `zh-CN` 与 `en`，其他语言请参考[国际化与本地化](/pure/guide/i18n)。
