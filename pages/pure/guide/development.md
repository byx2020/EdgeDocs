---
title: '开发与发布'
description: 'Valaxy Theme Pure 仓库结构、开发检查命令、打包与 npm 发布流程。'
---

## 仓库结构

```text
theme/    可发布主题包（npm: valaxy-theme-pure）
demo/     本地开发预览站点（以 workspace 方式消费主题）
scripts/  主题初始化脚本
tests/    单元测试
```

- `theme/` 是实际发布的主题包，包含 `components/`、`composables/`、`layouts/`、`pages/`、`styles/`、`node/`、`utils/`、`types/` 与 `valaxy.config.ts`。
- `demo/` 以 workspace 方式直接消费主题源码，修改主题后可立即预览。
- 正式主题文档维护在 [docs.byx2020.com/pure/](https://docs.byx2020.com/pure/)，源码位于 [EdgeDocs](https://github.com/byx2020/EdgeDocs) 仓库；主题仓库不再内置文档站。
- 使用 Vue 3 `<script setup lang="ts">`，遵循 Valaxy 的 `ValaxyMain` → `ValaxyMd` 渲染契约与布局流；不要修改 Valaxy 核心。
- 主题保持可复用：站点身份、导航、首页内容与自定义页面放在使用方站点仓库。
- 仓库提交信息统一使用简体中文。

## 常用命令

```bash
pnpm install
pnpm dev                 # 启动 demo 开发服务器
pnpm lint                # ESLint（含 Vue、YAML 与 Markdown 格式检查）
pnpm test                # 单元测试
pnpm typecheck           # vue-tsc --noEmit --skipLibCheck
pnpm build               # 构建 demo（SSG）
pnpm pack:theme          # 输出 artifacts/valaxy-theme-pure-<version>.tgz
```

补充检查命令：

```bash
pnpm --dir demo exec valaxy check --changed --vue --json
pnpm --dir demo exec valaxy build --ssg --output dist-verify-<n>
```

> Valaxy 1.7.0 已消除 1.6.x 的两条上游 `TS2578` 类型噪声，仓库不再维护自定义类型检查过滤脚本；`pnpm typecheck` 覆盖 `theme/` 与 `demo/`。主题文档统一在 [docs.byx2020.com/pure/](https://docs.byx2020.com/pure/) 维护，仓库不再包含 `docs/` 工作区。

## 发版流程

1. 修改 `theme/package.json` 的版本号（当前 `0.1.10`）。
2. 运行 `pnpm lint && pnpm test && pnpm typecheck`，并确认 `pnpm build` 通过。
3. 执行 `pnpm pack:theme`，生成 `artifacts/valaxy-theme-pure-<version>.tgz`。
4. 提交并推送仓库（提交信息使用简体中文）。
5. 发布到 npm（使用官方源）：

   ```bash
   npm publish ./artifacts/valaxy-theme-pure-<version>.tgz \
     --registry=https://registry.npmjs.org \
     --access public
   ```

6. 使用方站点升级 `valaxy-theme-pure` 依赖，重新安装并构建验证。
7. 如需在发版前验证源码包，可在使用方站点临时安装本地 tarball（`pnpm add file:../Valaxy-Theme-Pure/artifacts/valaxy-theme-pure-<version>.tgz`），确认无误后再切换回 npm 版本号。

::: tip npm 源同步
发布后 npm 官方源元数据通常需要几十秒到数分钟才能被镜像或包管理器查询到；升级站点依赖时如遇 `No matching version`，可稍候重试并指定 `--registry=https://registry.npmjs.org/`。
:::

## 兼容性基线

- Valaxy `1.7.1` 为当前开发基线；peer 依赖 `valaxy >=1.0.0-rc.11 <2`、`vue ^3.5.41`、`vue-router ^5.0.3`。
- 工作区统一 Vue `^3.5.46`、Vue Router `^5.6.0`、`@waline/client ^3.18.0`、`@valaxyjs/utils 1.7.1`、Press `1.7.1`。
- 新版本 Valaxy 发布后，先同步工作区依赖与基线文档，再运行完整检查与 demo 构建。
