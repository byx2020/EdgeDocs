---
title: '兼容性与常见问题'
description: 'Valaxy Theme Pure 的兼容性说明、已知限制与常见问题排查（配置入口、SSG 路由、主题色、社交图标等）。'
---

## 兼容性与限制

- **版本基线**：Valaxy `1.7.1` 为当前开发基线，主题 `0.2.0` 起采用配置集中化方案（`site.config.ts` / `theme.config.ts` / `valaxy.config.ts` / 可选 `vite.config.ts`），`0.2.1` 修正主色派生变量、SSG 路由优先级与若干边界行为，`0.2.2` 优化首屏首个项目图与列表首张封面的加载优先级，`0.2.3` 新增首页渐进动态头像（`home.avatarAnimated`），`0.2.4` 新增首页语录重访刷新（`home.quote.refresh`）；peer 依赖 `>=1.0.0-rc.11 <2`；Vue `^3.5.41`、Vue Router `^5.0.3`、`@waline/client ^3.18.0`。
- **日期与时区**：Valaxy 1.7.1 起 Feeds 与 LLMS 对无时区日期按站点 `timezone` 解析并按站点日历日输出；Pure 主题的日期展示沿用站点 `timezone`，未配置时回退 `Asia/Shanghai`。
- **图片**：主题暂未做响应式尺寸/WebP 优化（沿用站点源文件），Valaxy 无 `astro:assets`。
- **目录与抽屉**：目录高亮与移动端抽屉依赖 `useOutline()` 与客户端挂载后生成；SSR HTML 先输出正文与标题，客户端接管后补齐目录交互。
- **SSG 动态路由**：分页 `/posts/<page>` 与 `/tags/<tag>` 依赖 `valaxy build --ssg`（Vite 的 `ssgOptions.includedRoutes`），主题默认通过主题根 `vite.config.ts` 自动注入；纯 SPA 构建（不带 `--ssg`）不会生成这些静态页。站点自定义 `ssgOptions.includedRoutes` 会覆盖主题默认值。
- **文档站**：主题文档统一在 [docs.byx2020.com/pure/](https://docs.byx2020.com/pure/) 维护，源码位于 [EdgeDocs](https://github.com/byx2020/EdgeDocs) 仓库；主题仓库不再内置文档站。

## 常见问题

### 配置应该写在哪里？

按职责拆分到站点根目录的四个文件（详见[主题配置](/pure/guide/configuration)与[快速开始](/pure/guide/getting-started)）：

- `site.config.ts`：站点标题、作者、语言、时区、社交、搜索、评论、统计等站点身份与通用设置；
- `theme.config.ts`：主题色、导航、页脚、首页内容、目录、文章行为、界面开关与 SSG 路由（`defineThemeConfig`）；
- `valaxy.config.ts`：启用主题 `theme: 'pure'`，以及 `features`、`markdown`、`addons` 等框架配置；
- `vite.config.ts`：可选，一般保持空配置即可；主题默认注入分页与标签路由。若在此声明 `ssgOptions.includedRoutes`，会覆盖主题默认值（追加站点路由优先用 `ssg.extraRoutes`）。

### 如何修改主题色？暗色模式颜色不一致？

在 `theme.config.ts` 中设置 `colors.primary`（如 `#0078E7`、`hsl(209 100% 45%)`）。暗色模式主色缺省会自动由亮色主色推导（保留色相/饱和度、明度不低于 62%），也可以显式设置 `colors.darkPrimary`；主色上的前景色用 `colors.primaryForeground` / `colors.darkPrimaryForeground` 调整。`primary` 支持 `#hex`、`rgb()`、`hsl()`；主题会在 `.pure-app` 上同步重声明 `--va-c-*`、`--pure-c-*` 等派生变量，正文链接、目录、按钮与高亮都会跟随主色，无法解析时回退默认色，详见[主题配置](/pure/guide/configuration)。

### 如何修改全站日期格式？同一天更新为什么只显示一个日期？

在站点根目录 `theme.config.ts` 设置顶层 `dateFormat`（0.2.9 起；默认 `yyyy年MM月dd日`）：

```ts
// theme.config.ts
export default defineThemeConfig({
  dateFormat: 'yyyy/MM/dd', // 2026/05/31
  // dateFormat: 'yyyy-MM-dd',   // 2026-05-31
  // dateFormat: 'yyyy年MM月dd日', // 默认
})
```

- 支持 `yyyy`（年）、`MM`（月）、`dd`（日）占位符，也兼容常见大写写法 `YYYY` / `DD`；其余字符原样保留。
- 未配置、留空或格式中不含任何占位符时自动回退 `yyyy年MM月dd日`。
- 作用于首页/列表、文章页发布与更新日期、版权框日期和 `PureTimeline`；不改变正文手写日期、文章过期提示的相对时间（如「7 个月前」）、页脚年份、Waline 评论时间及 Feed/LLMS。
- 文章页的发布日期 `date` 与更新日期 `updated` 为同一天时只显示「xxxx年xx月xx日 发布」；不同日期时默认显示「更新日期 + 更新」（如「2026年06月15日 更新」），点击日期可切换为「发布日期 + 发布」，再次点击切回（0.3.2 起统一为日期在前的「xxxx年xx月xx日 发布 / 更新」格式）。修改配置后需重新构建站点或重启开发服务器。

### 如何强制统一全站字体？

在站点根目录 `theme.config.ts` 设置 `font` 即可（0.2.7 起），无需再手写 CSS 覆盖：

```ts
// theme.config.ts
export default defineThemeConfig({
  font: 'PingFang SC',
  // font: ['LXGW WenKai', 'PingFang SC'],
  // font: '"Noto Serif SC", "Songti SC", serif',
})
```

- 未设置 `font`（或留空）时保持默认「系统字体优先」栈，仍遵循用户设备当前系统字体（如手机楷体）。
- 设置后全站统一用于标题、正文与界面文字；若配置中未写通用族（`serif` / `sans-serif` 等），主题内置系统字体栈会追加在其后作为缺字/未安装兜底；显式写入通用族则按填写的字体栈原样生效。
- 代码块、行内代码与日期等仍使用原有等宽字体，不受 `font` 影响；修改后需重新构建站点或重启开发服务器。完整优先级规则见[主题配置 · 全站字体](/pure/guide/configuration#全站字体-font)。

### 如何开启文章首行缩进？单篇如何关闭？

全站开启：在站点根目录 `theme.config.ts` 设置 `post.firstLineIndent: true`（默认 `false` 关闭）：

```ts
// theme.config.ts
export default defineThemeConfig({
  post: {
    firstLineIndent: true,
  },
})
```

单篇覆盖：在文章 frontmatter 中设置 `firstLineIndent`，优先级高于全站默认值：

```yaml
---
# 全站开启时单独关闭本篇：不缩进，也不清理段首原有空格/制表符
firstLineIndent: false
# 或全站关闭时单独开启本篇：缩进并清理段首原有空格/制表符
# firstLineIndent: true
---
```

启用后正文与引用块段落统一缩进两个字符（`2em`）；段首已有的全角/半角空格、制表符、`&nbsp;` 与零宽空格会被清理并替换为统一缩进，避免双倍缩进；列表项、提示容器、脚注与表格不参与。完整规则见[主题配置 · 文章首行缩进](/pure/guide/configuration)。

### 导航里的外链怎么在新标签页打开？

主题会自动识别外链（`https://…`、`//…`、`mailto:`、`tel:`）并默认使用 `_blank` 与 `rel="noopener noreferrer"`；站内路由使用 `RouterLink`。如需显式控制外链打开方式，可在外链导航项上写 `target: '_self'` 或 `target: '_blank'`（`target` 对站内路由不生效）。

### 构建后没有生成 `/posts/2`、`/tags/<tag>` 页面？

- 确认构建命令带 `--ssg`（如 `valaxy build --ssg`）；
- 确认 `theme.config.ts` 的 `ssg.enable` 没有被设为 `false`，且站点没有在 `vite.config.ts` / `valaxy.config.ts` 的 `vite.ssgOptions.includedRoutes` 中覆盖主题默认注入；
- 标签路由来自 SSG 路由记录中已发布文章的 frontmatter `tags`：草稿会按 `site.config.ts` 的 `publishing` 策略过滤（默认不发布），需写在文章而非页面的 `tags` 中；含 `/`、`\`、`.`、`..` 的标签不会生成静态页；
- 分页数量按 `site.config.ts` 的 `pageSize`（Valaxy 默认 `7`）计算，文章数不足一页时不会生成 `/posts/2`；
- 站点自定义路由可通过 `theme.config.ts` 的 `ssg.extraRoutes` 追加；只有完全接管路由时才需要关闭 `ssg.enable` 并自行编写 `ssgOptions.includedRoutes`。

### 如何关闭目录、返回顶部、信息栏或版权框？

这些开关都在 `theme.config.ts` 中，无需修改组件或样式：

| 需求 | 配置 |
| --- | --- |
| 关闭文章目录与移动端目录抽屉 | `toc: { enable: false }`；单篇用 frontmatter `toc: false` |
| 修改目录标题 | `toc: { title: '本页目录' }` |
| 关闭「浏览 / 评论」信息栏 | `features: { pageInfo: false }` |
| 关闭返回顶部按钮 | `features: { backToTop: false }` |
| 关闭首页与文章页渐变光晕 | `features: { highlightGradient: false }` |
| 关闭文章版权框 | `post: { copyright: false }`；单篇用 frontmatter `copyright: false` |
| 调整版权框分享平台 | `post: { share: ['weibo', 'x', 'bluesky'] }`，设为 `[]` 仅保留复制链接与二维码 |
| 修改文章页返回按钮指向 | `post: { backTo: '/posts' }`；单篇用 frontmatter `back` |
| 隐藏顶栏搜索入口 | `header: { search: false }`（`'auto'` 跟随 `search.enable`） |

### 为什么 Waline 评论时间不跟随全站日期格式？如何调整？

Waline 组件对超过 8 天的评论固定输出 `YYYY-MM-DD`，8 天内输出相对时间，且不读取主题 `dateFormat`。自 0.2.12 起主题新增 `theme.config.ts` 配置 `comments.walineDateFormat`：默认 `'theme'` 跟随全站 `dateFormat`；可改为 `'yyyy/MM/dd'` 等自定义格式，或设为 `false` 关闭。主题只重排超过 8 天的绝对日期文本，近 8 天相对时间仍由 Waline 控制。详见[主题配置 · 评论时间格式](/pure/guide/configuration)。

### 文章语言标识为什么有时显示、有时不显示？

自 0.2.11 起，文章页和文章列表的语言标识会根据访问者浏览器语言自动隐藏：当浏览器语言与文章语言一致（按基础语言比较，`中文` / `zh-CN` / `zh-TW` 均视为 `zh`）时不再显示；语言不一致时保持显示。检测在客户端完成，使用 `navigator.languages` 与 `navigator.language`，浏览器语言通常跟随系统语言；无额外网络请求。

如果文章未设置 frontmatter `language`，主题会使用 `site.config.ts` 的 `lang` 作为该文章的语言（如 `zh-CN` → 中文、`en` → English、`ja` → 日本語）；文章显式设置的 `language` 始终优先。详见[主题配置](/pure/guide/configuration)与 [Frontmatter](/pure/guide/frontmatter)。

### 如何修改返回、目录、搜索框等界面文案？支持哪些语言？

主题所有内置文案位于语言包 `pure.*` 下（`theme/locales/zh-CN.yml`、`en.yml`）。在站点根目录新建 `locales/zh-CN.yml`，按相同结构覆盖需要修改的键即可，无需改动主题源码；目录标题也可直接用 `theme.config.ts` 的 `toc.title` 设置。详见[国际化与本地化](/pure/guide/i18n)。

主题内置语言包仅提供 `zh-CN` 与 `en`（与 Valaxy 官方主题一致）。如果站点 `lang` / `languages` 使用其他语言（如 `ja`、`zh-TW`），请在站点 `locales/<lang>.yml` 中补齐 `pure.*` 文案；否则该语言下未翻译的主题文案可能直接显示为 `pure.*` 键名。

### 从旧版升级到 0.2.x，原来的 `themeConfig` 还能用吗？

可以。`valaxy.config.ts` 中的 `themeConfig` 仍然受支持，类型与字段与 `theme.config.ts` 一致；推荐迁移到根目录的 `theme.config.ts` 并使用 `defineThemeConfig`（站点同时存在 `theme.config.ts` 时优先使用它）。0.2.0 新增及调整的字段：

- 新增：`colors.darkPrimary`、`colors.primaryForeground`、`colors.darkPrimaryForeground`；
- 新增：`header.search`、`toc.enable` / `toc.title`、`post.backTo` / `post.copyright` / `post.share`、`features.pageInfo` / `features.backToTop` / `features.highlightGradient`、`ssg.enable` / `ssg.extraRoutes`；
- 新增：`footer.beian.icpLink` / `footer.beian.police` / `footer.beian.policeLink`；
- 新增：`nav[].icon`、`nav[].target`；
- 回退：`home.socials`、`footer.social` 未配置时回退 `site.config.ts` 的 `social`；显式设为 `[]` 表示不显示（0.2.1 起可明确关闭）；
- 迁移：`vite.config.ts` 中的分页/标签路由注入代码可以删除，主题默认自动注入；保留的站点自定义 `includedRoutes` 会覆盖主题默认值。

0.2.1 的其他行为修正与兼容提示：

- `colors` 的类型改为 `Partial<PureColorConfig>`，可以只设置 `darkPrimary` 等部分字段；自定义主色（包括 `hsl()` / `rgb()`）会同时作用于 `--va-c-*` 与 `--pure-c-*`，正文链接不再固定为默认紫色；
- 主题默认 `ssgOptions.includedRoutes` 改由主题根 `vite.config.ts` 提供，站点自定义 `includedRoutes` 不会再被主题静默覆盖；
- `header.search` 默认 `'auto'`：站点未启用 `search.enable` 时顶栏搜索图标会隐藏，需要始终显示时设置 `header.search: true`；
- 导航外链默认在新标签页打开并附带 `rel="noopener noreferrer"`（`target: '_self'` 可改回当前页）；版权框会尊重 `siteConfig.license.enabled: false` 与单篇 frontmatter `copyright: false`；
- 标签页不再重复解码 URL 参数，含空格、`#`、`?`、`%` 等字符的标签可正常匹配；SSG 标签路由统一编码；含 `/`、`\`、`.`、`..` 的标签不生成静态页；
- 0.2.2 起首页首个项目图与文章列表首张封面使用 `loading="eager"` 与 `fetchpriority="high"`，其余图片保持 `loading="lazy"`，用于改善首屏 LCP。
- 0.2.4 新增可选 `home.quote.refresh`：默认关闭时保持原有每次挂载随机语录的行为；开启后返回/重新进入首页会排除上次句子优先换一条，并会话内缓存去重后的语录列表避免重复请求。SSR 仍输出兜底首句，语录单行省略以避免切换时布局跳动。
- 0.2.6 调整字体策略为“系统字体优先”：默认不强制黑体，`--va-font-family-base` 先列系统字体别名（`-apple-system`、`BlinkMacSystemFont`、`Segoe UI`、`Roboto`、`Helvetica Neue`、`Arial`），再列中文黑体托底；系统字体（如手机楷体）能显示的字优先使用系统字体，仅缺字时由浏览器按字符回退黑体。不引入 Web Font 或 JS 探测；0.2.7 起需要强制字体时在 `theme.config.ts` 设置 `font`（仍可覆盖 `--va-font-family-base`）。
- 0.2.7 新增全站字体配置项 `font`（`theme.config.ts`）：填写字体名、字体名数组或完整 CSS 栈即可全局统一主题字体，构建时注入 `--va-font-family-base` / `--va-font-sans`；未配置、留空或无效时回退 0.2.6 的系统字体优先栈；配置字体未含通用族时默认系统字体栈自动追加为兜底，显式包含通用族（`serif` / `sans-serif` 等）则按填写字体栈原样生效；代码块等宽字体不受影响。
- 0.2.8 新增文章首行缩进：全站由 `theme.config.ts` 的 `post.firstLineIndent` 控制（默认 `false`），单篇用 frontmatter `firstLineIndent` 覆盖且优先级更高；开启后正文顶层段落与引用块段落统一缩进 `2em`，并移除段首原有的空格/制表符/不换行空格/零宽空格，列表项、提示容器、脚注与表格保持原样；单篇关闭时不做任何处理，也不清理空格。
- 0.2.9 新增全站日期格式配置 `dateFormat`（`theme.config.ts`）：默认 `yyyy年MM月dd日`，支持 `yyyy/MM/dd`、`yyyy-MM-dd` 等（占位符 `yyyy`/`MM`/`dd`，兼容大写 `YYYY`/`DD`）；覆盖首页/列表、文章页、版权框与 `PureTimeline` 时间线；未配置或格式无效回退默认格式；文章发布日期与更新日期为同一天时只显示发布日期；正文手写日期、相对时间提示、页脚年份与 Waline 评论时间不受影响。
- 0.2.10 文章页日期文案「更新于」改为「编辑于」；存在独立编辑日期时默认只显示编辑日期，点击日期在编辑日期与发布日期间切换，再次点击切回；无编辑日期或与发布日期同一天时固定显示发布日期，列表、归档与版权框日期不变。
- 0.2.11 新增文章语言标识智能隐藏与语言兜底：文章未设置 `language` 时回退 `site.config.ts` 的 `lang`（`zh-CN` → 中文等）；文章页与文章列表基于 `navigator.languages` 等客户端语言偏好判断，用户语言与文章语言一致时隐藏语言标识，不一致时显示；不增加请求与阻塞脚本。
- 0.2.12 新增评论时间格式配置 `comments.walineDateFormat`（默认 `'theme'` 跟随 `dateFormat`，可自定义格式或 `false` 关闭）：在评论区域监听 Waline 渲染结果，将超过 8 天的评论日期重排为主题日期格式，近 8 天相对时间保持不变，不增加请求，不影响评论其他功能。
- 0.3.0 阅读时长单位统一为中文（`X 分钟`、`X 小时`、`X 小时 Y 分钟`）；文章页与文章列表新增字数统计（`X 字`，图标与 Valaxy yun 主题一致）；编辑日期改用编辑图标、发布日期使用日历图标，点击切换时同步切换图标。
- 0.3.1 文章日期文案「编辑于」改回「更新于」；更新日期图标改用 Valaxy yun 主题同款的 `i-ri-calendar-2-line`（发布日期仍为 `i-ri-calendar-line`，切换时同步变化）；文章列表卡片移除标题上方的独立日期，将日期与字数、阅读时长合并为标题下方同一元信息行，并统一图标与字号样式。
- 0.3.2 文章日期统一改为「xxxx年xx月xx日 发布 / 更新」格式（文章页、文章列表、版权框与中英文文案同步）；文章列表标题增大为 18px 半粗体，桌面端带封面卡片文字区域限制在卡片左侧 60%，右侧留给封面与箭头；浏览量改用 Valaxy yun 主题的眼睛图标 `i-ri-eye-line`、评论数改用对话框图标 `i-ri-chat-4-line`，文章页与关于/友链等使用 `PurePageInfo` 的页面统一生效。
- 0.3.3 撤销 0.3.2 对列表标题换行的调整：移除全局 `text-wrap: balance`，撤回列表标题 18px 加粗与标题的 60% 宽度限制，恢复标题 16px 常规字重与整行显示，修复文章列表、首页与归档页标题被提前折成参差短行的问题；桌面端 60% 宽度限制仅保留于带封面卡片的摘要、元信息与标签，日期格式与浏览/评论图标保持不变。
- 0.3.4 仅在文章列表页（`/posts` 分页与标签文章列表的详细卡片）将标题设为 18px 半粗体，并将桌面端带封面卡片的标题与摘要、元信息、标签统一限制在左侧 60%，标题按正常规则自然换行（不使用 `text-wrap: balance`）；首页、归档等精简卡片保持 16px 常规字重与整行宽度不变，纯 CSS 调整，不影响加载性能、交互与其他功能。
- 0.3.5 修复移动端导航下拉面板固定撑满宽度的问题：面板改为随最宽菜单项文字自适应收缩并保持右对齐，边框与内容贴合；桌面端导航保持不变，纯 CSS 调整，不影响加载性能与菜单交互。
- 0.3.6 调整顶栏工具栏：搜索入口由导航区移入工具栏并采用与明暗模式按钮一致的细线边框；桌面端顺序为导航链接、明暗模式、搜索（交换原搜索与明暗模式位置），移动端顺序为明暗模式、搜索、更多；移动端展开菜单改为半透明磨砂背景（`82%` 不透明度 + `blur(12px)`）且只保留导航链接，文字保持清晰可读；按钮点击、菜单展开与主题切换逻辑不变。
- 0.3.7 移动端展开菜单背景不透明度由 `82%` 降至 `65%`（保留 `blur(12px)` 磨砂），半透明效果更明显且文字清晰可读；移动端顶栏三个工具按钮间距由 `1rem` 缩短为 `0.5rem`，最右侧菜单按钮位置及其到页面右边界的距离保持不变；桌面端与其他页面样式不受影响。
- 0.3.8 吸顶导航栏（`.is-not-top`，亮/暗模式同步）与移动端展开菜单统一采用 `50%` 不透明度的半透明背景与 `blur(12px)` 磨砂模糊；移动端三个工具按钮间距（顶部与吸顶状态）统一调整为 `6px`；其他布局、尺寸与样式保持不变。
- 0.3.9 修复吸顶导航栏与移动端展开菜单半透明观感不一致：将导航栏的背景色与 `backdrop-filter` 移至 `.pure-header::before` 伪元素，避免父级 `backdrop-filter` 形成 Backdrop Root 导致子菜单的模糊不生效；新增 `theme.config.ts` 的 `header.backgroundOpacity`（0–1，默认 `0.6`，未配置或越界回退 `0.6`）同时控制两者背景不透明度；暗色模式下两者统一使用 `--pure-muted` 底色，亮/暗模式均应用 `blur(12px)`。
- 0.3.10 将 `theme.config.ts` 的 `header.backgroundOpacity` 默认值与回退值正式调整为 `0.5`（显式配置不受影响，效果与 0.3.8 的 50% 一致）；项目许可统一为 Apache License 2.0 单一许可：`LICENSE` 为 Apache-2.0 原文，`NOTICE` 保留上游 astro-theme-pure 归属、来源与修改声明，`THIRD-PARTY-NOTICES.md` 单独保留 Valaxy 主题模板的 MIT 声明（仅第三方归属，不代表双许可），npm 包随附上述文件；0.3.9 及更早版本的 npm 元数据仍为 MIT。
- 0.4.0 新增 `theme.config.ts` 的 `header.backgroundBlur`：统一控制吸顶导航栏与移动端展开菜单的背景模糊半径（`0–20` px，未配置或非法值回退 `6`）；默认值由固定 `12px` 调整为 `6`；设为 `0` 时仅关闭模糊并输出 `none`，不改动 `backgroundOpacity`，可读性由用户自行调高不透明度控制；为不支持 `backdrop-filter` 的浏览器增加不透明背景兜底；不新增请求、脚本或布局变化。
- 0.4.1 新增内容组件 `PureLinkCard`：用于友链/链接卡片，使用同一头像作为左侧渐隐背景（低透明度 + 渐变遮罩），悬停或键盘聚焦时卡片底色切换为 `muted`、头像叠加半透明遮罩并滑入箭头；支持 `name`、`intro`、`link`、`avatar`、`target`（默认 `_blank`，自动附带 `noopener noreferrer`）；纯 HTML/CSS 与内联 SVG，无新增依赖、脚本或图片地址，不改变主题布局与配置。
- 0.4.9 优化首页子站卡片：默认紧凑布局仅保留一行标题与最多两行简介（不配置 `links` 时不再渲染底部链接按钮行，桌面卡片高度约由 126px 降至 88px），整张卡片可点击跳转至 `link`（通过标题链接拉伸伪元素实现，保留键盘焦点样式，支持新标签页/右键新窗口打开）；悬停时整卡叠加轻量变暗遮罩（浅色 4.5%、暗色 16%，`prefers-reduced-motion` 关闭过渡）；`links` 仍作为可选兼容能力保留且按钮可独立点击；背景图建议尺寸调整为 `800×360` 以匹配矮卡右侧区域比例；纯模板/CSS 调整，不新增脚本、请求或依赖。
- 0.4.8 新增 `home.avatarAnimatedSmall` 可选低像素密度动态头像小图：`devicePixelRatio ≤ 1.5` 的设备优先加载 180×180 小图以减少首页流量（约 268KB 替代 445KB，节省约 40%），DPR > 1.5 的屏幕仍加载 `home.avatarAnimated` 原图；仍遵守空闲加载、低优先级、减少动态效果与弱网降级逻辑，未配置时行为与 0.4.7 完全一致，不新增依赖。
- 0.4.7 新增项目卡片响应式背景图支持：`PureProjectItem` 增加可选 `imageSrcset` / `imageSizes`，`PureProjectCard` 透传到 `<img>` 的 `srcset` / `sizes`；`image` 仍作为默认回退图。可按 1 倍屏 / 2 倍屏提供 400w / 800w 候选，不改变组件布局、懒加载与首图优先加载逻辑，无新增依赖。
- 0.4.6 新增 `footer.social[].scale` 可选视觉缩放系数（缺省 `1`），透传给 `PureSocialIcon`，仅通过 `transform: scale()` 调整页脚图标视觉高度、不改变 `1.25rem` 布局盒尺寸；站点将页脚 QQ 群自绘图标设为 `scale: 1.2`，使其视觉高度与 GitHub / RSS 图标更协调；不影响链接、hover、其他图标、翻转动效与页面加载。
- 0.4.5 调整首页社交图标镜像翻转节奏为 8 秒周期（翻转 0.8 秒、镜像停留 3.2 秒、翻回 0.8 秒、正常停留 3.2 秒，停留时间不少于 3 秒）；`PureFooter` 改用统一的社交图标组件渲染 `footer.social`，支持 `custom:*` 自绘图标（修复页脚右下角 QQ 群图标不显示），页脚图标固定 `1.25rem` 且不启用翻转；不新增脚本、请求或依赖。
- 0.4.4 新增首页社交图标按项镜像翻转动效：`home.socials[].flip` 设为 `true` 时，仅对对应图标应用 6 秒周期的纯 CSS 左右镜像翻转（`scaleX`，翻转约 0.48 秒、镜像停留约 2 秒、翻回后正常停留约 3 秒），在 `prefers-reduced-motion: reduce` 下自动关闭；不影响链接跳转、布局、其他图标或暗色模式，不新增脚本、请求或依赖。
- 0.4.3 首页默认标题改为「文章列表」「子站列表」：桌面端（`≥768px`）将「列表」拆到第二行显示，移动端保持单行完整文案，标题补充 `aria-label`；新增主题配置 `home.sectionTitleWidth`（默认 `80px`，范围 0–320，非法值回退 `80`）控制首页区块标题列宽度与右侧内容之间的留白；子站卡片底部按钮顺序可按 `links` 配置自由调整；不新增网络请求、脚本或依赖。
- 0.4.2 新增首页子站卡片区：`theme.config.ts` 的 `home.sites`（`{ title, items }`；每项 `{ title, description, link, background?, links? }`，`links[].type` 支持 `github` / `site` / `doc` / `release`，未知类型回退 `site`）位于文章列表与“更多”按钮之后，移动端单列、`≥640px` 两列；卡片右侧背景图按 50% 宽铺满高度（`opacity: 0.4`、从左透明到右不透明的渐变遮罩，暗色模式 `0.18`），标题单行、简介两行截断，底部圆形按钮使用 Iconify 图标；未配置或 `items` 为空时不渲染，默认标题取语言包「子站 / Sites」，无新增依赖与运行时脚本。首页既有“关于 / 主要 / 文章”三区不变。
- 0.2.5 统一全站字体栈：标题与正文均使用 `--va-font-family-base`（中文字体前置于 Roboto 等拉丁字体），并让 `--va-font-sans` 指向同一栈，修复手机端文章页与关于页标题显示楷体、正文黑体的不一致；`PurePostTitle`、页面标题与 Markdown 标题显式声明该字体，避免被移动浏览器默认标题字体覆盖。
- 0.2.3 新增可选 `home.avatarAnimated`：`home.avatar` 作为首帧海报随 HTML 立即显示，动态图在页面 `load` 后的浏览器空闲时段低优先级加载，解码完成后淡入并循环播放；`prefers-reduced-motion: reduce`、`saveData`、2G/慢速网络不请求动画，加载失败保持静态首帧且单次会话不重试；未配置 `avatarAnimated` 时行为与 0.2.2 完全一致。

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

### 首页社交图标大小不一致？社交图标不显示？

- 首页社交图标优先读取 `theme.config.ts` 的 `home.socials`；未配置时回退 `site.config.ts` 的 `social`，显式设为 `[]` 则不显示。如需 `custom:*` 自绘图标、`darkColor` 或 `scale` 视觉归一，请在 `home.socials` 中显式配置。
- `footer.social` 同样未配置时回退 `site.config.ts` 的 `social`，显式设为 `[]` 则不显示。
- 优先使用主题内置自绘图标 `custom:*`，并按[主题配置](/pure/guide/configuration)中的推荐表设置 `scale`。仅使用 Iconify 类名时，不同图标集的画布留白不同，也可能出现视觉高度差异；`scale` 对所有图标生效。
- 自定义的 Iconify 图标类名（`i-*`）会自动加入 UnoCSS safelist，无需手动配置。

### 文章日期在 Feed / LLMS 中偏移？

在 `site.config.ts` 设置 `timezone: 'Asia/Shanghai'`，并确认 Valaxy 版本不低于 1.7.1；无时区的 `YYYY-MM-DD HH:mm:ss` 会按站点时区解析。

### 移动端目录按钮不出现？

- 目录按钮仅在窄屏（`< 768px`）且页面滚动超过 `300px` 后出现。
- 页面需要有可提取的标题（`useOutline`）；自定义 `.vue` 页面可向 `PureTOC` 传入 `headers`，并用 `PureTOCDrawer` 包裹移动端目录抽屉。
- 检查 `theme.config.ts` 的 `toc.enable` 与 frontmatter `toc` 是否被设为 `false`。

### 文章页返回按钮样式不合适？

主题默认使用可见边框、浅色背景与悬停反馈的按钮样式（与首页「更多」按钮一致）。如需站点级调整，可在站点 `styles/index.scss` 中覆盖 `.pure-back-btn` 的背景色、边框与颜色；返回目标通过 `post.backTo` 或 frontmatter `back` 调整。

### 主题升级后如何验证？

使用方站点执行 `pnpm install`（必要时指定官方 npm 源）后重新构建；建议同时检查首页、文章页、列表/归档、`/posts/2` 与标签详情、搜索、评论区与移动端布局，并确认控制台无水合或资源错误。
