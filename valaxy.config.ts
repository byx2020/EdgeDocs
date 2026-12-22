import type { PressTheme } from 'valaxy-theme-press'
import { defineValaxyConfig } from 'valaxy'
import { addonWaline } from 'valaxy-addon-waline'

export default defineValaxyConfig<PressTheme.Config>({
  theme: 'press',

  features: {
    // 单语站点，关闭 CSS 单页国际化以减小运行时与样式开销
    cssI18n: false,
  },

  themeConfig: {
    logo: '/favicon/favicon.ico',
    colors: {
      primary: '#0078E7',
    },
    nav: [
      { text: '首页', link: '/' },
      {
        text: '介绍',
        items: [
          { text: 'EdgeCloud信息介绍', link: '/intro/ec' },
          { text: 'EdgeCloud指令概览', link: '/intro/help' },
        ],
      },
      { text: '更新日志', link: '/log/log' },
      { text: 'Bot导航', link: '/other/bot' },
      { text: '主站', link: 'https://www.byx2020.com/' },
    ],
    sidebar: [
      {
        text: '介绍',
        items: [
          { text: 'EdgeCloud信息介绍', link: '/intro/ec' },
          { text: 'EdgeCloud指令概览', link: '/intro/help' },
        ],
      },
      {
        text: '日志',
        items: [
          { text: 'EdgeCloud更新日志', link: '/log/log' },
        ],
      },
      {
        text: '其他',
        items: [
          { text: 'QQ Bot搭建导航', link: '/other/bot' },
        ],
      },
    ],
    editLink: {
      pattern: 'https://github.com/byx2020/EdgeDocs/edit/main/pages/:path',
      text: '在 GitHub 上编辑此页',
    },
    footer: {
      message: 'EdgeCloud 文档仍在持续完善中，欢迎在 GitHub 提交反馈。',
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
      showMeta: false,
      dark: 'html.dark',
      locale: {
        reaction0: '点赞',
        placeholder: '欢迎评论留言。\n（填写邮箱后可在评论区显示你的Gravatar头像，同时在你的评论被他人回复时会收到邮件通知，无需登录）',
      },
    }),
  ],
})
