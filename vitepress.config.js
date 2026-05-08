import { defineConfig } from 'vitepress'

export default defineConfig({
  title: '投资观察台',
  description: '观察池/持仓池/午报晚报',
  lang: 'zh-CN',
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }]
  ],
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '观察池', link: '/watchlist' },
      { text: '持仓池', link: '/holdings' },
      { text: '午报', link: '/reports/midday' },
      { text: '晚报', link: '/reports/evening' }
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/martinye931219/investment-system' }
    ]
  }
})