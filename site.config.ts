import { defineSiteConfig } from 'valaxy'

export default defineSiteConfig({
  lang: 'zh-CN',
  languages: ['zh-CN'],
  title: 'EdgeCloud 文档',
  url: 'https://docs.byx2020.com/',
  description: 'EdgeCloud（EC）群机器人的使用文档与更新日志，包含信息介绍、指令概览、更新日志和 QQ Bot 搭建导航。',
  seo: {
    ogImage: '/images/social-card.png',
  },
  timezone: 'Asia/Shanghai',
  author: {
    name: '边缘星2020',
    email: 'byx2020@outlook.es',
    link: 'https://github.com/byx2020',
    avatar: '/images/avatar.webp',
  },
  favicon: '/favicon/favicon.ico',
  search: {
    enable: true,
    provider: 'local',
  },
  comment: {
    enable: true,
    lazy: true,
  },
  mediumZoom: {
    enable: true,
  },
  llms: {
    enable: true,
    include: ['**/*.md'],
  },
})
