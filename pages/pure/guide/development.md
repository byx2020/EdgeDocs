---
title: '开发与发布'
description: 'Valaxy Theme Pure 仓库结构、开发检查命令、打包与 npm Trusted Publishing 发布流程。'
---

## 仓库结构

```text
theme/    可发布主题包（npm: valaxy-theme-pure）
demo/     本地开发预览站点（以 workspace 方式消费主题）
scripts/  主题初始化脚本
tests/    单元测试
```

- `theme/` 是实际发布的主题包，包含 `components/`、`composables/`、`layouts/`、`pages/`、`styles/`、`locales/`、`node/`、`utils/`、`types/` 与 `valaxy.config.ts`、`vite.config.ts`。
  - `theme/types/index.d.ts`：`ThemeConfig`、`ThemeUserConfig` 与各配置字段类型；
  - `theme/node/config.ts`：主题默认配置 `defaultThemeConfig` 与 `defineThemeConfig`；
  - `theme/node/ssg.ts`：基于 SSG 路由记录中的已发布文章标签，按 `pageSize` 生成分页与编码后的标签路由，并支持站点自定义覆盖；
  - `theme/vite.config.ts`：承接 `theme/node/ssg.ts` 生成的默认 `ssgOptions.includedRoutes`，使站点 `vite.config.ts` 的同名配置可覆盖主题默认值；
  - `theme/node/index.ts`：`themePlugin`（向 Valaxy 核心 palette 注入归一化后的 SCSS 主色变量）与 `generateSafelist`（导航、页脚、首页与站点社交图标 safelist）；
  - `theme/utils/color.ts`：解析 `colors` 为 `--pure-*` HSL 通道、自动推导暗色主色，并归一化十六进制颜色供 Sass 与 `theme-color` 使用；
  - `theme/locales/`：`zh-CN.yml`、`en.yml` 中的主题界面文案（`pure.*`），站点可通过 `locales/` 覆盖。
- `demo/` 以 workspace 方式直接消费主题源码，修改主题后可立即预览；其 `site.config.ts`、`theme.config.ts`、`valaxy.config.ts` 与 `vite.config.ts` 是配置方式的完整示例。
- 正式主题文档维护在 [docs.byx2020.com/pure/](https://docs.byx2020.com/pure/)，源码位于 [EdgeDocs](https://github.com/byx2020/EdgeDocs) 仓库；主题仓库不再内置文档站。
- 使用 Vue 3 `<script setup lang="ts">`，遵循 Valaxy 的 `ValaxyMain` → `ValaxyMd` 渲染契约与布局流；不要修改 Valaxy 核心。
- 主题保持可复用：站点身份与通用设置放在 `site.config.ts`，主题专属可调项放在 `theme.config.ts`，自定义页面放在使用方站点仓库；组件中避免硬编码站点内容或文案，界面文案统一走 `vue-i18n` 的 `pure.*` 键。
- 新增配置字段时需同步：`theme/types/index.d.ts` 类型 → `theme/node/config.ts` 默认值 → 组件通过 `useThemeConfig()` 读取 → EdgeDocs `configuration.md` 文档。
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

主题 npm 包通过 **npm Trusted Publishing（受信任的发布者 / OIDC）** 发布。npm 包设置中已绑定发布者：GitHub Actions、仓库 `byx2020/Valaxy-Theme-Pure`、工作流 `release.yml`（允许 `npm publish` 与 `npm stage publish`）；仓库不再保存 npm 发布 token。

1. 按语义化版本更新 `theme/package.json` 的版本号（当前 `0.3.10`；遵循 [SemVer](https://semver.org/lang/zh-CN/)：仅缺陷修复用补丁号，兼容的新功能用次版本号，破坏性变更才升主版本号；不要为单个普通小改动频繁发版，可合并到同一版本发布）。
2. 运行 `pnpm lint && pnpm test && pnpm typecheck`，并确认 `pnpm build` 通过。
3. 以简体中文提交信息提交并推送仓库。
4. 触发 Release 工作流：推送版本标签（`git tag v<version> && git push origin v<version>`），或在 GitHub Actions 的 **Release** 工作流中点击 **Run workflow**。
5. 工作流依次执行 `pnpm install --frozen-lockfile`、`pnpm check`、`npm install -g npm@latest`（满足 npm CLI ≥ 11.5.1 要求），再在 `theme/` 目录执行 `pnpm publish --access public --no-git-checks --registry=https://registry.npmjs.org/`；OIDC 发布会自动生成 provenance 证明。推送标签时还会运行 `changelogithub` 创建 GitHub Release，手动 `workflow_dispatch` 触发时跳过该步骤。
6. 发布后 npm 可能需要几十秒到数分钟处理版本元数据；确认 `registry.npmjs.org/valaxy-theme-pure` 出现新版本后，在站点升级 `valaxy-theme-pure` 依赖，重新安装并构建验证。
7. 如需在发版前验证源码包，可执行 `pnpm pack:theme` 并在使用方站点临时安装本地 tarball（`pnpm add file:../Valaxy-Theme-Pure/artifacts/valaxy-theme-pure-<version>.tgz`），确认无误后再切换回 npm 版本号。

注意：

- 许可：项目整体按 Apache License 2.0 单一许可分发；`theme/package.json` 的 `files` 必须包含 `LICENSE`、`NOTICE` 与 `THIRD-PARTY-NOTICES.md`，修改许可或第三方归属时需同步更新根目录与 `theme/` 下的对应文件，不得删除上游归属及主题模板 MIT 声明。
- 修改 `release.yml` 时需保留 `permissions.id-token: write` 与前置的 npm CLI 升级步骤；工作区依赖使用 `catalog:`，发布继续通过 `pnpm publish`（由 pnpm 打包并改写依赖版本，再调用 npm CLI 走 OIDC）。
- 包的发布访问已设为「Require two-factor authentication and disallow bypass 2fa tokens」，长期 token 不能绕过 2FA 发布；本地手工发布仅作兜底，需要维护者账号的 2FA 动态码：

  ```bash
  pnpm pack:theme
  npm publish ./artifacts/valaxy-theme-pure-<version>.tgz \
    --registry=https://registry.npmjs.org \
    --access public \
    --otp=<6位动态码>
  ```

::: tip npm 源同步
发布后 npm 官方源元数据通常需要几十秒到数分钟才能被镜像或包管理器查询到；升级站点依赖时如遇 `No matching version`，可稍候重试并指定 `--registry=https://registry.npmjs.org/`。
:::

## 兼容性基线

- Valaxy `1.7.1` 为当前开发基线；peer 依赖 `valaxy >=1.0.0-rc.11 <2`、`vue ^3.5.41`、`vue-router ^5.0.3`。
- 工作区统一 Vue `^3.5.46`、Vue Router `^5.6.0`、`@waline/client ^3.18.0`、`@valaxyjs/utils 1.7.1`、Press `1.7.1`。
- 新版本 Valaxy 发布后，先同步工作区依赖与基线文档，再运行完整检查与 demo 构建。
