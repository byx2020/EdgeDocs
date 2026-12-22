# EdgeDocs

[EdgeCloud](https://www.byx2020.com/) 文档站，使用 [Valaxy](https://valaxy.site) 1.7.0 与 `valaxy-theme-press` 构建，目标域名为 <https://docs.byx2020.com/>。

文档内容由旧 Astro-Theme-Pure 仓库的 `src/content/docs-ec` 迁移而来（原地址 `https://www.byx2020.com/docs-ec`）。

## 页面结构

| 路径 | 内容 |
| --- | --- |
| `/` | 文档首页、导航与问题反馈 |
| `/intro/ec` | EdgeCloud 信息介绍 |
| `/intro/help` | EdgeCloud 指令概览 |
| `/log/log` | EdgeCloud 更新日志 |
| `/other/bot` | QQ Bot 搭建导航 |

本地静态资源：`public/images/help/` 为文档演示图片，`public/favicon/` 为站点图标。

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
4. 文档页评论使用 Waline（`https://waline.byx2020.com/`），首次部署后需在 Waline 服务端允许 `docs.byx2020.com` 域名，否则评论区无法加载。

## 配置说明

- `site.config.ts`：站点标题、`https://docs.byx2020.com/` 地址、单语言、本地搜索、评论、图片缩放与 llms 输出。
- `valaxy.config.ts`：`valaxy-theme-press` 主题配置（导航、侧边栏、编辑链接、页脚）与 Waline 评论插件。
- `features.cssI18n: false`：站点为单语内容，关闭 CSS 单页国际化。
