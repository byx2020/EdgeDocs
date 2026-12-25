---
title: 'Valaxy Theme Pure 文档'
description: 'Valaxy Theme Pure 主题文档：安装、配置、页面布局、Markdown 阅读体验、搜索、评论、SEO 与开发发布。'
comment: false
---

## 简介

**Valaxy Theme Pure** 是面向 [Valaxy](https://valaxy.site) 的 Pure 风格主题，视觉与阅读体验参考上游 [astro-theme-pure](https://github.com/cworld1/astro-theme-pure)：紫色主题色、系统字体栈、极简单栏 + 文章右侧目录、移动端目录抽屉、Pure 风格的 Markdown 排版与阅读时长；当前 [www.byx2020.com](https://www.byx2020.com/) 即基于本主题构建。

- 当前主题版本：`valaxy-theme-pure@0.1.14`（新增文章过期提示：对齐 Yun 主题逻辑，按 `updated` / `date` 与可配置的 `time_warning` 阈值显示 Pure 风格的过期提醒；页脚改为品牌图标 + 版权年份与 Valaxy/Pure 版本署名，桌面端宽度足够时单行并排、窄屏居中换行；修复 Waline 评论区「订阅本文评论」RSS 链接被压成竖排；包含时间轴与内容组件、页面浏览/评论信息栏、Waline 评论区主题样式与评论者 UA 标签；改用 Valaxy 原生 `statistics` 阅读时长与字数，并支持目录分段阅读进度、返回顶部阅读百分比与封面模糊背景滚动渐隐）
- 当前开发基线：Valaxy `1.7.1`（peer 依赖 `>=1.0.0-rc.11 <2`）
- 仓库地址：[byx2020/Valaxy-Theme-Pure](https://github.com/byx2020/Valaxy-Theme-Pure)
- 线上示例：[www.byx2020.com](https://www.byx2020.com/)

::: tip 站点与主题的分工
站点身份、导航、首页内容（`themeConfig.home`）、文章和自定义页面放在使用方站点仓库；主题只负责布局、组件、样式、SEO 补充与渲染逻辑，保持可复用。
:::

## 文档导航

### 开始

- [快速开始](/pure/guide/getting-started)：安装主题、最小配置与本地运行。

### 指南

- [主题配置](/pure/guide/configuration)：`ThemeConfig` 全量字段、首页内容与社交图标。
- [页面与布局](/pure/guide/layouts)：主题提供的路由、布局、自定义页面标题与 SSG 路由注入。
- [文章 Frontmatter](/pure/guide/frontmatter)：`heroImage`、`language`、`hideOnPageTypes` 等扩展字段。
- [Markdown 与阅读体验](/pure/guide/markdown)：阅读时长、目录抽屉、外链箭头、长代码折叠与 `demo` 代码块。
- [国际化与本地化](/pure/guide/i18n)：CSS i18n、本地化标题与语言校验。

### 集成

- [SEO 与分享](/pure/guide/seo)：页面标题、分享图回退链路与主题色元数据。
- [搜索（Fuse）](/pure/guide/search)：索引配置、构建行为与键盘检索。
- [评论（Waline）](/pure/guide/comments)：懒加载评论、path 规则与关闭方式。

### 开发

- [开发与发布](/pure/guide/development)：仓库结构、检查命令、打包与 npm Trusted Publishing（OIDC）发布流程。
- [兼容性与常见问题](/pure/guide/faq)：版本基线、已知限制与常见问题排查。

## 特性一览

- **页面**：首页（`themeConfig.home` 配置驱动）、文章列表与分页、按年归档、标签云与标签文章、Fuse 全文搜索、404；关于/友链/条款等自定义页面放在站点仓库，复用主题外壳、页面标题与移动端目录抽屉。
- **文章**：`heroImage` 封面（模糊背景随滚动分三段渐隐）、日期/更新日期/阅读时长/语言/标签元信息、文章过期提示（`PureMdTimeWarning`，基准取 `updated` 回退 `date`，阈值可用 `siteConfig.frontmatter.time_warning` 与单篇 `time_warning` 配置）、右侧粘性目录（含分段阅读进度）、移动端目录抽屉、版权框（复制链接/二维码/微博/X/Bluesky）、上下篇与 Waline 评论；页面滚动后返回顶部按钮显示阅读百分比。
- **Markdown**：Valaxy 原生 Shiki 双主题、KaTeX、代码复制、medium-zoom、交互式 Vue 演示容器（`demo` 代码块），叠加 Pure 风格引用块、2px 网格表格、行内代码换行、图片无阴影、外链 `↗`、长代码块折叠。
- **视觉细节**：首页社交图标支持内置自绘 `custom:*` 图标与 `scale` 视觉高度归一；首页与文章页按钮统一为可见边框与悬停反馈；日期统一为 `YYYY/MM/DD` 与「发布于 / 更新于」文案；页脚显示「© 起始年 - 当前年 + 站点图标 + 作者名」与「由 Valaxy vX 驱动 | 主题 - Pure vY」（Valaxy 与 Pure 版本号分别读取当前依赖，链接使用主题强调色；桌面端宽度足够时并排单行，窄屏居中换行）。
- **国际化**：CSS i18n（`::: zh-CN` / `::: en`）、目录按语言过滤、`useLocaleTitle` 解析本地化标题。
- **SEO 与分享**：沿用 Valaxy 核心 title / description / canonical / Open Graph / Twitter Card，补充 `.vue` 页面标题、`heroImage` 分享图映射与 `theme-color`。

## 相关链接

- [Valaxy 框架文档](https://valaxy.site)
- [主题仓库](https://github.com/byx2020/Valaxy-Theme-Pure)
- [主题 npm 包](https://www.npmjs.com/package/valaxy-theme-pure)
- [问题反馈](https://github.com/byx2020/Valaxy-Theme-Pure/issues)
