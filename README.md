# ZhouTongShuai Blog

我的个人博客，采用 Nuxt.js 前端架构，前后端分离模式进行开发。

## 技术栈

| 层级 | 技术 |
|------|------|
| 前端 | Nuxt.js 4 + TypeScript + TailwindCSS v4 + DaisyUI v5 |
| 后端 | Node + Koa2 |
| 数据库 | MySQL |

## 本地开发

### 前置条件

- Node.js 20+

### 启动

```bash
# 1. 启动
npm run dev

# 2. 访问 http://localhost:3001
```

## 项目结构

```
app/             #应用的主目录
  assets/        #构建工具（Vite 或 webpack）将处理的网站资源文件
  components/    #应用中的公用 Vue 组件
  composables/   #Vue 组合式函数
  layouts/       #布局模板 - 避免在页面间重新渲染的 Vue 组件
  pages/         #基于文件的路由，同为路由及页面组件
  types/         #公共类型
  utils/         #全局函数
  app.vue        #入口文件
public/          #公共文件
  .env           #基础环境变量
  .env.dev       #开发环境变量
  .env.prod      #生产环境变量
  nuxt.config.ts #配置文件
  tsconfig.json  #TS配置文件
```

## 感谢

- [DaisyUI](https://daisyui.com/)

## 协议
[MIT](LICENSE)
