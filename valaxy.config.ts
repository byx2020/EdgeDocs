import type { PressTheme } from 'valaxy-theme-press'
import { defineValaxyConfig } from 'valaxy'
import { addonWaline } from 'valaxy-addon-waline'

export default defineValaxyConfig<PressTheme.Config>({
  theme: 'press',

  features: {
    // 单语站点，关闭 CSS 单页国际化以减小运行时与样式开销
    cssI18n: false,
  },

  // 自定义构建产物文件名：规避本地搜索索引 chunk 文件名中的 "@" 引发的 307 重定向。
  // 背景：Valaxy 内置本地搜索插件（localSearchPlugin）会以虚拟模块 "@localSearchIndex"
  // 及 "@localSearchIndex<locale>" 生成索引入口与索引数据，默认输出名形如
  // assets/@localSearchIndex.[hash].js。Cloudflare 静态资源服务在匹配文件前会将路径中的
  // "@" 规范化为 "%40" 并返回 307，浏览器需再请求一次 %40 路径才能拿到文件，
  // 导致首次打开搜索弹窗时每个索引 chunk 都多一次重定向往返。
  // 设计意图：只把 "@" 前缀替换为可读的 "localSearchIndex"，仍保留 /assets 目录与内容哈希，
  // 其余 chunk 维持 Valaxy 默认命名（assets/[name].[hash].js），不改源码 import、不影响搜索逻辑。
  // 维护提示：此规则依赖 chunk 名以 "@localSearchIndex" 开头；若未来 Valaxy 调整虚拟模块命名，
  // 规则匹配不到时只会退回原有 307 行为，不会破坏构建或搜索功能，升级后检查产物文件名即可。
  vite: {
    build: {
      rolldownOptions: {
        output: {
          chunkFileNames(chunk) {
            // 仅去掉本地搜索索引 chunk 的 "@" 前缀（slice(1)），其余 chunk 保持默认命名
            if (chunk.name.startsWith('@localSearchIndex'))
              return `assets/${chunk.name.slice(1)}.[hash].js`
            return 'assets/[name].[hash].js'
          },
        },
      },
    },
  },

  themeConfig: {
    logo: '/favicon/document-purple.svg',
    colors: {
      primary: '#9200D1',
    },
    nav: [
      { text: '首页', link: '/' },
      { text: '主站', link: 'https://www.byx2020.com/' },
    ],
    sidebar: {
      '/ec': [
        {
          text: '介绍',
          items: [
            { text: 'EdgeCloud信息介绍', link: '/ec/intro/ec' },
            { text: 'EdgeCloud指令概览', link: '/ec/intro/help' },
          ],
        },
        {
          text: '日志',
          items: [
            { text: 'EdgeCloud更新日志', link: '/ec/log/log' },
          ],
        },
        {
          text: '其他',
          items: [
            { text: 'QQ Bot搭建导航', link: '/ec/other/bot' },
          ],
        },
      ],
      '/pure': [
        {
          text: '开始',
          items: [
            { text: '快速开始', link: '/pure/guide/getting-started' },
          ],
        },
        {
          text: '指南',
          items: [
            { text: '主题配置', link: '/pure/guide/configuration' },
            { text: '页面与布局', link: '/pure/guide/layouts' },
            { text: '文章 Frontmatter', link: '/pure/guide/frontmatter' },
            { text: 'Markdown 与阅读体验', link: '/pure/guide/markdown' },
            { text: '国际化与本地化', link: '/pure/guide/i18n' },
          ],
        },
        {
          text: '集成',
          items: [
            { text: 'SEO 与分享', link: '/pure/guide/seo' },
            { text: '搜索（Fuse）', link: '/pure/guide/search' },
            { text: '评论（Waline）', link: '/pure/guide/comments' },
          ],
        },
        {
          text: '开发',
          items: [
            { text: '开发与发布', link: '/pure/guide/development' },
            { text: '兼容性与常见问题', link: '/pure/guide/faq' },
          ],
        },
      ],
      '/zxs': [
        {
          text: '介绍',
          items: [
            { text: '自修室各群状态一览', link: '/zxs/intro/group' },
            { text: '通用群规', link: '/zxs/intro/regulation' },
          ],
        },
        {
          text: '日志',
          items: [
            { text: '自修室建立一周年致辞(2020)', link: '/zxs/log/2020' },
            { text: '自修室建立二周年致辞(2021)', link: '/zxs/log/2021' },
          ],
        },
        {
          text: '其他',
          items: [
            { text: '自修室各组织简介', link: '/zxs/other/organization' },
            { text: '自修室群管理要求及职责', link: '/zxs/other/manage' },
            { text: '自修室群公告暂存箱', link: '/zxs/other/announcement' },
            { text: '自修室杂记', link: '/zxs/other/fvngnm' },
          ],
        },
      ],
      '/qq': [
        {
          text: '介绍',
          items: [
            { text: 'QQ相关链接汇总', link: '/qq/intro/url' },
          ],
        },
        {
          text: '日志',
          items: [
            { text: 'QQ群被封申诉教程', link: '/qq/log/ban' },
          ],
        },
        {
          text: '其他',
          items: [
            { text: 'QQ群群名片颜色代码', link: '/qq/other/color' },
          ],
        },
      ],
    },
    editLink: {
      pattern: 'https://github.com/byx2020/EdgeDocs/edit/main/:path',
      text: '在 GitHub 上编辑此页',
    },
    footer: {
      message: '边缘文档仍在持续完善中，欢迎在 GitHub 提交反馈。',
      copyright: 'Copyright © 2020-present <a href="https://github.com/byx2020" target="_blank" rel="noopener">边缘星2020</a>',
    },
    socialLinks: [
      {
        icon: 'i-ri-github-line',
        link: 'https://github.com/byx2020/EdgeDocs',
        ariaLabel: 'EdgeDocs on GitHub',
      },
    ],
    comment: {
      enable: true,
    },
  },

  addons: [
    addonWaline({
      serverURL: 'https://waline.byx2020.com/',
      cdn: 'https://cdn.jsdelivr.net/npm/',
      types: [],
      emoji: [
        'https://cdn.jsdelivr.net/npm/@waline/emojis@1.2.0/qq',
        'https://cdn.jsdelivr.net/npm/@waline/emojis@1.2.0/tieba',
        'https://cdn.jsdelivr.net/npm/@waline/emojis@1.2.0/bmoji',
        'https://cdn.jsdelivr.net/npm/@waline/emojis@1.2.0/weibo',
      ],
      reaction: ['/icons/heart-item.svg'],
      search: false,
      pageview: true,
      comment: true,
      imageUploader: false,
      dark: 'html.dark',
      locale: {
        reaction0: '点赞',
        placeholder: '欢迎评论留言。\n（填写邮箱后可在评论区显示你的Gravatar头像，同时在你的评论被他人回复时会收到邮件通知，无需登录）',
      },
    }),
  ],
})
