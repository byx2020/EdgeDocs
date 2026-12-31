---
title: 'Valaxy Theme Pure 文档'
description: 'Valaxy Theme Pure 主题文档：安装、配置、页面布局、Markdown 阅读体验、搜索、评论、SEO 与开发发布。'
comment: false
---

## 简介

**Valaxy Theme Pure** 是面向 [Valaxy](https://valaxy.site) 的 Pure 风格主题，视觉与阅读体验移植自上游 [astro-theme-pure](https://github.com/cworld1/astro-theme-pure)：紫色主题色、系统字体栈、极简单栏 + 文章右侧目录、移动端目录抽屉、Pure 风格的 Markdown 排版与阅读时长；当前 [www.byx2020.com](https://www.byx2020.com/) 即基于本主题构建。

- 当前主题版本：`valaxy-theme-pure@0.4.9`（配置集中化版本：主题色、导航、页脚、首页内容、目录、文章行为、界面开关与 SSG 路由全部集中到站点根目录的 `site.config.ts`、`theme.config.ts`、`valaxy.config.ts`（可选 `vite.config.ts`），无需修改组件或源码；新增内置中英文界面文案、默认注入 SSG 分页与标签路由、主题色自动推导暗色主色、页脚备案信息与社交回退；0.2.1 修正自定义主色在 `--va-c-*` / `--pure-c-*` 与正文链接上的生效范围、SSG 路由优先级与标签编码/社交空数组语义；0.2.2 为首屏首个项目图与列表首张封面启用优先加载以改善 LCP；0.2.3 新增首页渐进动态头像（`home.avatarAnimated`，首帧海报先显示、空闲后低优先级加载动画并淡入，弱网/减少动态/失败保持静态）；0.2.4 新增首页语录重访刷新（`home.quote.refresh`：返回首页优先换一条并缓存列表）；0.2.5 统一标题与正文字体栈，修复移动端文章页/关于页标题楷体与正文黑体不一致；0.2.6 改为系统字体优先，仅在系统字体缺字时逐字回退黑体托底；0.2.7 新增全站字体配置 `font`，在 `theme.config.ts` 设置一个选项即可统一全站字体，未配置时仍回退系统字体优先栈；0.2.8 新增文章首行缩进（`post.firstLineIndent` 全站开关 + 单篇 frontmatter `firstLineIndent` 覆盖，开启后统一 2em 缩进并清理段首原有空格）；0.2.9 新增全站日期格式 `dateFormat`（默认 `yyyy年MM月dd日`，支持 `yyyy/MM/dd`、`yyyy-MM-dd` 等），覆盖列表/文章页/版权框/时间线，发布与更新同日时隐藏更新日期；0.3.10 将 `header.backgroundOpacity` 默认值调整为 `0.5` 并将项目许可统一为 Apache License 2.0 单一许可；0.4.0 新增顶栏与移动端展开菜单共用的背景模糊配置 `header.backgroundBlur`（0–20 px，默认 `6`，`0` 关闭模糊并输出 `none`，非法值回退 `6`）；0.4.1 新增友链卡片内容组件 `PureLinkCard`（头像虚化背景、悬停遮罩与箭头动画）；0.4.2 新增首页子站卡片区 `home.sites`（标题/简介、右侧背景图与 GitHub / 站点 / 文档等圆形链接按钮，位于文章列表之后）；0.4.3 首页默认标题改为「文章列表 / 子站列表」，桌面端将「列表」折至第二行、移动端保持单行，新增 `home.sectionTitleWidth`（默认 `80px`，范围 0–320，非法值回退 `80`）控制标题列宽度，并补充标题无障碍标签；0.4.4 新增 `home.socials[].flip`（默认关闭），可为单个首页社交图标启用 6 秒周期的左右镜像翻转纯 CSS 动效，在 `prefers-reduced-motion: reduce` 下自动停用，无新增脚本、请求或依赖；0.4.5 将镜像翻转周期调整为 8 秒（翻转 0.8 秒、镜像与正常停留各 3.2 秒），并让 `footer.social` 支持 `custom:*` 自绘图标（如页脚 QQ 群图标），页脚图标不参与翻转；0.4.6 为 `footer.social` 新增可选 `scale` 视觉缩放系数，用于校准页脚自绘图标与 Iconify 图标的视觉高度，不改变布局盒；0.4.7 为 `home.projects[]` 增加可选 `imageSrcset` / `imageSizes`，支持项目卡片背景图按屏幕像素密度选择 400w / 800w 等候选；0.4.8 新增 `home.avatarAnimatedSmall`，可按 DPR 为动态头像配置小尺寸文件（`devicePixelRatio ≤ 1.5` 时优先加载），高像素密度屏幕仍使用原动画；0.4.9 子站卡片改为紧凑整卡跳转样式（一行标题 + 最多两行简介、移除默认按钮行、整卡悬停轻微变暗，保留可选 `links` 兼容能力，背景图建议 `800×360`））
- 许可证：Apache License 2.0（单一许可；上游归属与修改声明见仓库 `NOTICE`，Valaxy 主题模板的 MIT 声明见 `THIRD-PARTY-NOTICES.md`）
- 当前开发基线：Valaxy `1.7.1`（peer 依赖 `>=1.0.0-rc.11 <2`）
- 仓库地址：[byx2020/Valaxy-Theme-Pure](https://github.com/byx2020/Valaxy-Theme-Pure)
- 线上示例：[www.byx2020.com](https://www.byx2020.com/)

::: tip 配置优先与站点/主题分工
站点的身份与通用设置写在 `site.config.ts`，主题专属可调项写在 `theme.config.ts`（或 `valaxy.config.ts` 的 `themeConfig`），框架能力写在 `valaxy.config.ts`；文章和自定义页面放在使用方站点仓库。主题只负责布局、组件、样式、SEO 补充与渲染逻辑，保持可复用，并且分页与标签路由由主题默认注入，站点 `vite.config.ts` 通常保持空配置即可；站点自定义 `ssgOptions.includedRoutes` 会覆盖主题默认值。
:::

## 文档导航

### 开始

- [快速开始](/pure/guide/getting-started)：安装主题、配置分工与最小示例、本地运行。

### 指南

- [主题配置](/pure/guide/configuration)：`theme.config.ts` 配置入口与全部字段：主题色、导航、页脚、首页内容、目录、文章行为、界面开关与 SSG 路由。
- [页面与布局](/pure/guide/layouts)：主题提供的路由、布局、自定义页面标题、内容组件与 SSG 动态路由自动注入。
- [文章 Frontmatter](/pure/guide/frontmatter)：`heroImage`、`language`、`hideOnPageTypes`、`toc`、`back`、`copyright` 等扩展字段。
- [Markdown 与阅读体验](/pure/guide/markdown)：阅读时长、目录抽屉、外链箭头、长代码折叠与 `demo` 代码块。
- [国际化与本地化](/pure/guide/i18n)：CSS i18n、本地化标题、语言校验与 `pure.*` 界面文案覆盖。

### 集成

- [SEO 与分享](/pure/guide/seo)：页面标题、分享图回退链路与主题色元数据。
- [搜索（Fuse）](/pure/guide/search)：索引配置、构建行为与键盘检索。
- [评论（Waline）](/pure/guide/comments)：懒加载评论、path 规则与关闭方式。

### 开发

- [开发与发布](/pure/guide/development)：仓库结构、配置字段新增流程、检查命令、打包与 npm Trusted Publishing（OIDC）发布流程。
- [兼容性与常见问题](/pure/guide/faq)：版本基线、已知限制与常见问题排查。

## 特性一览

- **配置集中化**：站点级 `site.config.ts`、主题级 `theme.config.ts`（`defineThemeConfig`，主题提供带默认值的 `ThemeConfig`）、框架级 `valaxy.config.ts` 与可选 `vite.config.ts`；导航、页脚、首页、主题色、目录、版权分享、界面开关与 SSG 路由均可在配置中完成，无需改动主题源码。
- **页面**：首页（`themeConfig.home` 配置驱动，社交图标未配置时回退站点 `social`，显式 `[]` 可关闭）、文章列表与分页、按年归档、标签云与标签文章、Fuse 全文搜索、404；关于/友链/条款等自定义页面放在站点仓库，复用主题外壳、页面标题、返回按钮目标、`PureTOC` 目录与移动端目录抽屉。
- **文章**：`heroImage` 封面（模糊背景随滚动分三段渐隐）、日期（以「xxxx年xx月xx日 发布 / 更新」格式展示，更新日期使用日历 2 图标 `i-ri-calendar-2-line`，发布日期使用日历图标 `i-ri-calendar-line`，点击可切换）/字数统计/中文阅读时长/语言/标签元信息，文章列表卡片将日期、字数与阅读时长统一放在标题下方同一行（文章列表页标题为 18px 半粗体；桌面端带封面卡片的标题、摘要、元信息与标签限制在卡片左侧 60%，右侧留给封面与箭头，标题自然换行）、文章页与自定义页面的浏览量/评论数分别带眼睛图标（`i-ri-eye-line`）与对话框图标（`i-ri-chat-4-line`）、文章过期提示（`PureMdTimeWarning`，基准取 `updated` 回退 `date`，阈值可用 `siteConfig.frontmatter.time_warning` 与单篇 `time_warning` 配置）、右侧粘性目录（`PureTOC`，对齐上游的章节进度条与当前章节圆角高亮，标题与开关可配置）、移动端目录抽屉、版权框（复制链接/二维码/微博/X/Bluesky，平台可配置，协议自动按站点 license 生成）、上下篇与 Waline 评论；页面滚动后返回顶部按钮显示阅读百分比。
- **Markdown**：Valaxy 原生 Shiki 双主题、KaTeX、代码复制、medium-zoom、交互式 Vue 演示容器（`demo` 代码块），叠加 Pure 风格引用块、2px 网格表格、行内代码换行、图片无阴影、外链 `↗`、长代码块折叠。
- **视觉细节**：主题主色支持 `#hex` / `rgb()` / `hsl()` 并自动推导暗色主色；首页社交图标支持内置自绘 `custom:*` 图标与 `scale` 视觉高度归一；首页与文章页按钮统一为可见边框与悬停反馈；日期默认 `yyyy年MM月dd日`（`themeConfig.dateFormat` 可配置为 `yyyy/MM/dd`、`yyyy-MM-dd` 等），日期文案采用「xxxx年xx月xx日 发布 / 更新」格式（存在独立更新日期时默认显示更新日期与日历 2 图标，点击可切换为发布日期与日历图标），同一天时只显示发布日期；0.2.11 起文章语言标识在用户浏览器语言与文章语言一致时自动隐藏，文章未设置 `language` 时回退 `site.config.ts` 的 `lang`；页脚显示「© 起始年 - 当前年 + 站点图标 + 作者名」与「由 Valaxy vX 驱动 | 主题 - Pure vY」（版本号分别读取当前依赖，链接使用主题强调色；桌面端宽度足够时并排单行，窄屏居中换行），支持 ICP 与公安备案号。
- **国际化**：CSS i18n（`::: zh-CN` / `::: en`）、目录按语言过滤、`useLocaleTitle` 解析本地化标题；主题界面文案全部走 `vue-i18n` 的 `pure.*` 键，内置 `zh-CN` 与 `en` 两套语言包，站点可在 `locales/` 中覆盖或补齐其他语言，组件不再硬编码中文。
- **SEO 与分享**：沿用 Valaxy 核心 title / description / canonical / Open Graph / Twitter Card，补充 `.vue` 页面标题、`heroImage` 分享图映射与 `theme-color`。
- **SSG 就绪**：主题默认注入分页 `/posts/<page>` 与编码后的标签 `/tags/<tag>` 路由，支持 `ssg.extraRoutes` 追加自定义路由；站点在 `vite.config.ts` 或 `valaxy.config.ts` 中自定义 `ssgOptions.includedRoutes` 时会覆盖主题默认值，不会被静默替换。

## 相关链接

- [Valaxy 框架文档](https://valaxy.site)
- [主题仓库](https://github.com/byx2020/Valaxy-Theme-Pure)
- [主题 npm 包](https://www.npmjs.com/package/valaxy-theme-pure)
- [问题反馈](https://github.com/byx2020/Valaxy-Theme-Pure/issues)
