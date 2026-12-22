---
title: '搜索（Fuse）'
description: '配置 Valaxy 原生 fuse 搜索 provider，生成索引并在 /search 页面按标题、摘要、标签与正文检索。'
---

## 启用搜索

搜索页 `pages/search/index.vue` 使用 Valaxy 原生的 `useFuseSearch` 与 `fuse` provider 生成的索引，展示文章标题、摘要与标签，支持防抖检索、加载失败重试，以及 `↑` / `↓` / `Enter` / `Esc` 键盘操作。

在 `site.config.ts` 中启用并限定索引范围：

```ts
import { defineSiteConfig } from 'valaxy'

export default defineSiteConfig({
  search: {
    enable: true,
    provider: 'fuse',
  },
  fuse: {
    // 默认 pages/**/*.md 会把条款页等也收进来，仅索引文章
    pattern: 'pages/posts/**/*.md',
    options: {
      // 生成器以 includes('content') 判断是否写入正文，必须保留纯字符串 'content'
      keys: ['title', 'tags', 'excerpt', 'content'],
      threshold: 0.35,
      ignoreLocation: true,
    },
  },
})
```

## 索引生成

- `pnpm build` 会自动执行 `valaxy fuse`，把索引写入 `public/valaxy-fuse-list.json` 与 `dist/`，静态托管可直接访问。
- 本地 `pnpm dev` 不会触发 fuse 构建钩子；新增或修改文章后，需要手动执行 `pnpm exec valaxy fuse` 更新索引。
- `pattern` 决定索引范围；`options.keys` 中必须保留纯字符串 `'content'`，否则生成器不会写入正文。
- `threshold` 与 `ignoreLocation` 可按站点内容量调整匹配宽松度。

## 过滤规则

- 遵循 Valaxy 原生语义：`hide: true` 的文章不会进入索引。
- `hideOnPageTypes` 不影响搜索索引；`search: false` 对 fuse 生成器同样不生效。需要从索引中排除页面时，请调整 `fuse.pattern` 或为文章设置 `hide`。

## 常见问题

- **搜索页一直加载或为空**：确认 `search.provider` 为 `fuse`，且构建后 `valaxy-fuse-list.json` 已生成。
- **搜索不到新文章**：开发模式下执行 `pnpm exec valaxy fuse`，或重新 `pnpm build`。
- **条款等非文章页面出现在结果中**：把 `fuse.pattern` 限定为 `pages/posts/**/*.md`。
