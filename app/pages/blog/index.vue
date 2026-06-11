<template>
  <section class="blog flex max-w-6xl mx-auto gap-6">
    <div class="flex flex-1 flex-col gap-6">
      <div class="card bg-base-100 shadow-sm" v-for="item in article?.data.list">
        <div class="card-body">
          <h2 class="card-title text-2xl">{{ item.title }}</h2>
          <div class="meta gap-5 hidden sm:flex">
            <div class="meta-item text-text-fourth">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
              <!-- 2026-05-18 16:44 -->
              {{ dayjs(item.create_time).format('YYYY-MM-DD HH:mm') }}
            </div>
            <div class="meta-item text-text-fourth">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                <circle cx="12" cy="12" r="3"></circle>
              </svg>
              {{ item.views }}
            </div>
            <div class="meta-item text-text-fourth">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
              </svg>
              {{ getTypeName(item.category_id) }}
            </div>
          </div>
          <p class="text-text-fourth">{{ item.summary }}</p>
          <div class="card-actions">
            <nuxt-link class="btn btn-primary btn-dash" :to="`/blog/${item.id}`">阅读全文</nuxt-link>
          </div>
        </div>
      </div>
    </div>
    <div class="sidebar hidden lg:flex w-75">
      <div class="card bg-base-100 shadow-sm w-full h-fit sticky top-20">
        <div class="card-body h-auto">
          <h2 class="card-title border-b border-gray-300 pb-2">
            <svg data-v-6b0cfe62="" class="toc-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path data-v-6b0cfe62="" d="M4 6h16M4 12h16M4 18h12"></path></svg>
            分类
          </h2>
          <ul class="category [&>li:last-child]:border-0">
            <li
              v-for="item in category?.data"
              :key="item.id"
              @click="handleCategory(item.id)"
              class="border-b border-gray-300 h-7 pt-1 text-text-fourth hover:text-primary hover:border-b hover:pl-1 cursor-pointer transition-all"
            >{{ item.name }}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
import dayjs from 'dayjs'
import { articleService } from '~/services/article.service'

useHead({
  title: '博客',
  meta: [
    { name: 'description', content: '欢迎来到zhoutongshuai的的技术博客，分享前端开发、AI开发和技术思考' }
  ],
})

const params = reactive<{
  page: number
  size: number
  category_id?: number | null
}>({
  page: 1,
  size: 10,
  category_id: null
})

// 获取文章列表
const { data: article } = await articleService.getArticleList(params)
// 获取文章类别
const { data: category } = await articleService.getCategoryList()

// 获取类型名称
const getTypeName = (id: number): string => {
  const type = category.value?.data.find(item => item.id === id);
  return type ? type.name : '未知类型';
}

// 根据类别加载数据
const handleCategory = (id:number) => {
  params.page = 1
  params.size = 10
  params.category_id = id
}
</script>

<style scoped>
@reference "tailwindcss";

.meta-item {
  @apply flex items-center h-7.5 gap-1
}
</style>