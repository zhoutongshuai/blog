<template>
<section class="hero min-h-[85vh] flex items-center justify-center py-4 px-4 sm:px-6">
  <div class="hero-content text-left w-full max-w-3xl">
    <div>
      <h1 class="text-4xl sm:text-5xl md:text-6xl font-bold mb-2 sm:mb-4">
      你好，<br>我是 ZhouTongshuai。
      </h1>
      <p class="text-lg sm:text-xl py-4 sm:py-6 opacity-80">
      一线程序员 / AI探索者。<br>喜欢做有趣的项目。<br>热衷于通过代码构建现代、高效且用户体验至上的Web应用的前端开发者。
      </p>
      <div class="flex flex-wrap gap-2 sm:gap-3 mt-4 sm:mt-6">
        <nuxt-link to="https://github.com/zhoutongshuai" class="btn btn-dash btn-sm sm:btn-md" target="_blank" rel="noopener noreferrer">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4 sm:w-5 sm:h-5"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"></path></svg>
        <span>Github</span>
        </nuxt-link>
        <nuxt-link class="btn btn-dash btn-sm sm:btn-md" to="/blog">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4 sm:w-5 sm:h-5"><path d="M19.498 3h-15c-1.381 0-2.5 1.12-2.5 2.5v13c0 1.38 1.119 2.5 2.5 2.5h15c1.381 0 2.5-1.12 2.5-2.5v-13c0-1.38-1.119-2.5-2.5-2.5zm-3.502 12h-2v-1h2v1zm0-3h-2v-1h2v1zm-8.996 3h-2v-7h2v7zm2.996-3h-2v-1h2v1zm0 3h-2v-1h2v1zm4-3h-2v-1h2v1zm4-3h-10v-1h10v1z"></path></svg>
        <span>博客</span>
        </nuxt-link>
      </div>
    </div>
  </div>
</section>
</template>

<script setup lang="ts">
useHead({
  title: 'zhoutongshuai - 个人博客 | 技术分享',
  meta: [
    { name: 'description', content: '欢迎来到zhoutongshuai的个人博客！我是一名前端开发者，AI探索者。在这里分享编程技术、项目经验和创新想法。探索有趣的开发项目和技术思考。' },
    { name: 'keywords', content: 'zhoutongshuai,个人博客,前端开发,AI开发,技术分享,编程,开发者,创新项目' },
  ],
})
</script>
