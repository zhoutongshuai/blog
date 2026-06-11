// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwind from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css:['~/assets/css/main.css', '~/assets/css/markdown.css'],
  runtimeConfig: {
    public: {
      // 从环境变量读取，开发环境默认本地后端，生产环境自动使用部署地址
      apiBase: 'http://localhost:3000',
      // 全局请求超时时间（毫秒）
      apiTimeout: parseInt(process.env.NUXT_PUBLIC_API_TIMEOUT || '15000')
    }
  },
  vite:{
    plugins:[tailwind()],
  },
  routeRules: {
    '/api/**': {
      proxy: 'http://110.40.185.46/api/**',
    },
  },
})
