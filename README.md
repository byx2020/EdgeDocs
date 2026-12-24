# 边缘文档（EdgeDocs）

边缘星2020 的文档站（<https://docs.byx2020.com/>），站名为「边缘文档」，使用 [Valaxy](https://valaxy.site) 1.7.1 与 `valaxy-theme-press` 构建，统一收录四套彼此独立的文档。

## 文档分区

采用单一站点 + 路径前缀的方案，根路径 `/` 为文档门户，各分区入口与对应来源如下：

| 分区 | 入口 | 内容 |
| --- | --- | --- |
| EdgeCloud 文档 | `/ec` | EC 信息介绍、指令概览、更新日志、QQ Bot 搭建导航 |
| 主题文档 | `/pure` | Valaxy Theme Pure 主题文档（快速开始、主题配置、页面与布局、Markdown、搜索、评论、SEO、开发发布） |
| 自修室文档 | `/zxs` | 各群状态、通用群规、周年致辞、群公告、组织简介与管理要求 |
| QQ 相关文档 | `/qq` | QQ 相关链接汇总、群被封申诉教程、群名片颜色代码 |

EdgeCloud、自修室与 QQ 文档由早期文档内容迁移而来，路径保持原目录层级并加上分区前缀（例如 `/ec/intro/help`、`/zxs/intro/group`、`/qq/log/ban`）；主题文档 `/pure/` 是 [Valaxy-Theme-Pure](https://github.com/byx2020/Valaxy-Theme-Pure) 的正式文档（主题仓库与 npm 包 README 的文档链接统一指向 <https://docs.byx2020.com/pure/>），按主题当前实现维护，使用 `/pure/guide/*` 路径。

- 四套文档彼此独立：仅首页 `/` 提供四套文档的统一入口；分区页面顶部只保留「首页 / 主站」导航，侧边栏与上下页按路径前缀（`/ec`、`/pure`、`/zxs`、`/qq`）分别渲染，页脚不包含其他文档链接，页面内搜索仅返回当前分区结果。
- 站点为单语内容：通过 `components/PressNavBarTranslations.vue`、`components/PressNavScreenTranslations.vue` 禁用翻译按钮。
- 站点主色统一为紫色 `#9200D1`（`valaxy.config.ts` 的 `themeConfig.colors.primary`，与主站保持一致）；站点名称与 favicon 分别为「边缘文档」与 `public/favicon/document-purple.svg`。
- 本地静态资源：`public/images/help/` 为 EdgeCloud 演示图片，`public/images/qq/ban/` 为 QQ 申诉教程图片。

## 本地开发

```bash
pnpm install
pnpm dev
```

## 构建

```bash
pnpm build
```

默认构建产物输出到 `dist/`。验证性构建可使用独立输出目录，避免覆盖已有产物：

```bash
pnpm exec valaxy build --ssg --log info --output dist-verify
```

## Cloudflare Workers 部署

`wrangler.jsonc` 已按 Workers Static Assets 配置（Worker 名称 `edgedocs`，输出目录 `./dist`，自动尾斜杠与 `404.html`）。

1. 在 Cloudflare Workers 中创建/连接 `byx2020/EdgeDocs` 仓库，构建命令 `pnpm build`，输出目录 `dist`。
2. 或本地登录 Wrangler 后执行：

   ```bash
   pnpm build
   pnpm dlx wrangler deploy
   ```

3. 在 Worker 的 **Settings → Domains & Routes** 中添加自定义域名 `docs.byx2020.com`，并确保 DNS 解析由 Cloudflare 托管。
4. 文档页评论使用 Waline（`https://waline.byx2020.com/`），首次部署后需在 Waline 服务端允许 `docs.byx2020.com` 域名，否则评论区无法加载。评论与浏览量默认以页面路径为标识；旧评论 path 映射由维护者另行处理。
5. 站点验证文件：`public/baidu_verify_codeva-2RwUbunmSf.txt`（百度）与 `public/ByteDanceVerify.txt`（字节跳动）保存校验原文，`public/_redirects` 分别将对应的 `.html` 校验地址以 `200` 代理到 `.txt`，绕过 Workers Static Assets `auto-trailing-slash` 对 `.html` 的 307 重定向，同时不引入 Worker 脚本、不改动 `wrangler.jsonc`。

## 配置说明

- `site.config.ts`：站点标题「边缘文档」、`https://docs.byx2020.com/` 地址、单语言、本地搜索、评论、图片缩放与 llms 输出。
- `valaxy.config.ts`：`valaxy-theme-press` 主题配置（紫色主题色、顶部「首页 / 主站」导航、四分区侧边栏、编辑链接、页脚）与 Waline 评论插件。
- `components/ValaxyLocalSearch.vue`：覆盖核心本地搜索组件，在分区页面内只返回当前分区的搜索结果。
- `components/PressNavBarTranslations.vue`、`components/PressNavScreenTranslations.vue`：禁用单语站点的翻译入口。
- `styles/index.scss`：站点级样式补充（正文超长链接自动换行）。
- `features.cssI18n: false`：站点为单语内容，关闭 CSS 单页国际化。
