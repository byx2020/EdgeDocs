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
      primary: '#9200D1',
    },
    nav: [
      { text: '首页', link: '/' },
      { text: 'EdgeCloud', link: '/ec/' },
      { text: '主题文档', link: '/pure/' },
      { text: '自修室', link: '/zxs/' },
      { text: 'QQ 相关', link: '/qq/' },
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
          text: '设置',
          items: [
            { text: '快速开始', link: '/pure/setup/getting-started' },
            { text: '创作内容', link: '/pure/setup/content' },
            { text: '部署', link: '/pure/setup/deployment' },
            { text: '配置', link: '/pure/setup/configuration' },
          ],
        },
        {
          text: '集成',
          items: [
            { text: '用户组件', link: '/pure/integrations/components' },
            { text: '高级组件', link: '/pure/integrations/advanced' },
            { text: '评论系统', link: '/pure/integrations/comment' },
            { text: '友链', link: '/pure/integrations/links' },
            { text: 'Shiki Code', link: '/pure/integrations/code' },
            { text: 'UnoCSS & 样式', link: '/pure/integrations/unocss' },
            { text: '其他集成', link: '/pure/integrations/others' },
          ],
        },
        {
          text: '高级',
          items: [
            { text: '更新主题', link: '/pure/advanced/update' },
            { text: '自定义主题', link: '/pure/advanced/customize' },
            { text: '优化你的网站', link: '/pure/advanced/optimize' },
            { text: '常见问题', link: '/pure/advanced/faq' },
            { text: '致谢', link: '/pure/advanced/thanks' },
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
      message: '边缘星云文档仍在持续完善中，欢迎在 GitHub 提交反馈。',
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
