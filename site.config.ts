import { defineSiteConfig } from 'valaxy'

export default defineSiteConfig({
  lang: 'zh-CN',
  languages: ['zh-CN'],
  title: '边缘文档',
  url: 'https://docs.byx2020.com/',
  description: '边缘星2020的文档站，收录 EdgeCloud、主题文档、自修室与 QQ 相关的四套文档。',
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
  favicon: '/favicon/document-purple.svg',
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
