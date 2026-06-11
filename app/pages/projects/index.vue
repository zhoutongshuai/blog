<template>
  <section class="max-w-6xl mx-auto px-4 py-8">
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    <div class="card bg-base-100 shadow-sm">
      <div class="card-body h-auto">
        <h2 class="card-title border-b border-gray-300 pb-2">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"></path></svg>
          个人博客
        </h2>
        <p>基于现代技术栈构建的个人博客系统，采用前后端分离架构设计。</p>
        <div class="flex flex-wrap gap-2 mb-4">
          <div class="badge badge-primary">Nuxt</div>
          <div class="badge badge-secondary">TypeScript</div>
          <div class="badge badge-info">TailwindCSS</div>
          <div class="badge badge-ghost">DaisyUI</div>
          <div class="badge badge-accent">Node</div>
          <div class="badge badge-success">Koa2</div>
        </div>
        <div>
          <div><strong>前端：</strong>Nuxtjs + TypeScript + TailwindCSS + DaisyUI</div>
          <div><strong>服务端：</strong>Node.js + Koa2 + MySQL</div>
          <div><strong>部署：</strong>PM2 + Nginx</div>
        </div>
        <div class="mt-4">
          <h4 class="font-semibold mb-2">主要功能：</h4>
          <ul class="text-sm space-y-1">
            <li>• 响应式设计</li>
            <li>• 主题切换（亮 / 暗）</li>
            <li>• SEO 优化</li>
            <li>• 文章目录导航</li>
          </ul>
        </div>
        <div class="flex justify-end mt-6">
          <nuxt-link to="https://github.com/zhoutongshuai/blog" class="btn btn-outline btn-sm mr-1.5" target="_blank">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
            GitHub
          </nuxt-link>
          <nuxt-link class="btn btn-primary btn-sm" to="/blog">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
            查看博客
          </nuxt-link>
        </div>
      </div>
    </div>
    <div class="card bg-base-100 shadow-sm">
      <div class="card-body h-auto">
        <h2 class="card-title border-b border-gray-300 pb-2">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>
          个人AI助手
          <div class="badge badge-soft badge-success">开发中</div>
        </h2>
        <p>基于 Vue3+Koa2 搭建 AI 对话系统，支持流式输出、向量存储与会话持久化。</p>
        <div class="flex flex-wrap gap-2 mb-4">
          <div class="badge badge-primary">langChain</div>
          <div class="badge badge-secondary">Chroma</div>
          <div class="badge badge-info">GPT</div>
          <div class="badge badge-ghost">向量检索</div>
        </div>
        <div>
          <div><strong>前端：</strong>Vue 3 + TypeScript + TailwindCSS 4.x + Vite + Axios + Pinia</div>
          <div><strong>服务端：</strong>Koa2 + TypeScript + langChain + GPT5.5 + Chroma</div>
          <div><strong>部署：</strong>PM2 + Nginx</div>
        </div>
        <div class="mt-4">
          <h4 class="font-semibold mb-2">核心能力：</h4>
          <ul class="text-sm space-y-1">
            <li>• AI 智能对话</li>
            <li>• 流式响应</li>
            <li>• 会话持久化</li>
            <li>• 向量存储检索</li>
          </ul>
        </div>
         <div class="flex justify-end mt-6">
          <!-- <nuxt-link to="https://github.com/zhoutongshuai/DevHelper" class="btn btn-outline btn-sm mr-1.5" target="_blank">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
            GitHub
          </nuxt-link> -->
         </div>
      </div>
    </div>
    <div class="card bg-base-100 shadow-sm h-fit opacity-50">
      <div class="card-body h-auto">
        <h2 class="card-title border-b border-gray-300 pb-2">
          <svg data-v-6b0cfe62="" class="toc-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path data-v-6b0cfe62="" d="M4 6h16M4 12h16M4 18h12"></path></svg>
          更多项目
        </h2>
        更多有趣的项目正在开发中...
      </div>
    </div>
  </div>
  </section>
</template>

<script lang="ts" setup>
useHead({
  title: '我的项目',
  meta: [
    { name: 'description', content: 'zhoutongshuai的个人项目展示，包括博客系统、 个人AI助手等开源项目。使用Vue、Nodejs、TypeScript等技术栈。' },
    { name: 'keywords', content: 'zhoutongshuai项目,开源项目,全栈开发,Vue,Nodejs,TypeScript,个人博客' },
  ],
})
</script>