<template>
  <div class="container mx-auto">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-12 my-12">
        <div class="space-y-6">
          <h2 class="text-2xl font-bold">你好，我是 zhoutongshuai </h2>
          <p>
            欢迎来到我的博客！我是一名一线程序员，AI探索者，热衷于通过代码构建现代、高效且用户体验至上的Web应用的前端开发者。
          </p>
          <p>
            我喜欢编程，喜欢写一些简单的代码和好玩的小东西，不断探索计算机世界的新可能性。
          </p>

          <h2 class="text-2xl font-bold mt-8">我的爱好</h2>
          <p>除了编程，我还有很多其他的兴趣爱好：</p>
          <ul class="list-disc pl-6 space-y-2">
            <li>喜欢尝试各种新鲜事物和折腾</li>
            <li>动漫</li>
            <li>听音乐</li>
            <li>享受美味的食物</li>
            <li>目前正在写一些好玩的项目，欢迎给我点star</li>
          </ul>
        </div>

        <div>
          <div class="card bg-base-100 shadow-xl overflow-hidden">
            <figure>
              <img
                src="./../../assets/images/6a2105a1e5cd02f6rjmuyj9529.webp"
                alt="Team Image"
                class="w-full h-auto scale-101"
              />
            </figure>
            <div class="card-body">
              <h3 class="card-title">访客计数</h3>
              <p>
                这是我记录技术探索、分享学习心得的个人空间。欢迎访问我的博客！
              </p>
              <div class="mt-4">
                <img
                  src="https://count.getloli.com/get/@zhoutongshuai?theme=meborru"
                  alt="访客计数"
                  class="mx-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
</template>

<script lang="ts" setup>
useHead({
  title: '关于我 | zhoutongshuai - 前端开发者的个人介绍',
  meta: [
    { name: 'description', content: '了解zhoutongshuai - 一名前端开发者，AI探索者。分享我的技术背景、兴趣爱好和博客创建的故事。' },
    { name: 'keywords', content: '关于zhoutongshuai,个人介绍,前端开发者，AI探索者,开源爱好者,动漫' },
  ],
})
</script>