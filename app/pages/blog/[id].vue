<template>
  <section>
    <div class="flex gap-3">
      <div class="markdown-body flex-1" v-html="articleHtml"></div>
      <div class="card w-[300px] bg-base-100 shadow-sm h-fit sticky top-20 hidden lg:flex">
        <div class="card-body h-auto">
          <h2 class="card-title border-b border-gray-300 pb-2">
            <svg data-v-6b0cfe62="" class="toc-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path data-v-6b0cfe62="" d="M4 6h16M4 12h16M4 18h12"></path></svg>
            文章目录
          </h2>
          <ul>
            <li
             v-for="item in anchorList"
            :key="item.level"
            class="toc-item"
            :class="`toc-level-${item.level}`"
            :style="{ paddingLeft: item.level * 10 + 'px' }"
            @click="scrollToAnchor(item.id)"
            >
          <span class="toc-link">{{ item.title }}</span>
          </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
import { articleService } from '~/services/article.service'
const route = useRoute()

// 获取文章详情数据
const { data: detail } = await articleService.getArticleDetail(Number(route.params.id!))
// 获取转换后的HTML及目录数据
const { html: articleHtml, toc: anchorList } = parseMarkdown(detail.value?.data.content as string)

const profile = computed(() => detail.value?.data)
useHead({
  title: computed(() => profile.value?.title),
  meta: [
    {
      name: 'description',
      content: profile.value?.summary || `阅读zhoutongshuai的文章：${profile.value?.title}`,
    },
    {
      name: 'keywords',
      content: `${profile.value?.title},zhoutongshuai,技术博客`,
    },
  ],
})

// 点击锚点滚动到对应标题
const scrollToAnchor = (id: string) => {
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    })
  }
}
</script>

<style scoped>
@reference "tailwindcss";
.toc-item {
  @apply relative my-[2px] cursor-pointer transition-all;
}
.toc-item::before {
  @apply content-[''] absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-4 rounded-[2px] bg-[#e4e6e9] transition-all;
}
.toc-item:hover::before {
  @apply bg-[#8f959e];
}
.toc-item.active::before {
  @apply bg-[#1e80ff];
}

/* 层级缩进 */
.toc-level-2 { @apply pl-3 }
.toc-level-3 { @apply pl-7 }
.toc-level-4 { @apply pl-11 }
.toc-level-5 { @apply pl-15 }
.toc-level-6 { @apply pl-19 }

/* h2 左侧线 */
.toc-level-2::before { @apply h-5 w-[4px]; }

/* h3~h6 虚线 */
.toc-level-3::before,
.toc-level-4::before,
.toc-level-5::before,
.toc-level-6::before {
  @apply h-3 w-[2px] bg-[repeating-linear-gradient(180deg,#e4e6e9_0px,#e4e6e9_2px,transparent_2px,transparent_4px)];
}

.toc-link {
  @apply 
    relative 
    text-[#515767] 
    no-underline 
    text-[0.85rem] 
    leading-normal 
    block 
    py-1.5 px-2 
    rounded-md 
    transition-all
    whitespace-nowrap 
    overflow-hidden 
    text-ellipsis;
}
.toc-link:hover {
  @apply text-[#1e80ff] bg-[#f4f5f7];
}
</style>