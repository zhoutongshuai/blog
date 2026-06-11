<!-- components/MarkdownEditor.vue -->
<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { markdownUtils, type TocItem } from '~/utils/markdown'

interface Props {
  modelValue: string
  placeholder?: string
  readonly?: boolean
}

interface Emits {
  (e: 'update:modelValue', value: string): void
  (e: 'change', value: string): void
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: '请输入Markdown内容...',
  readonly: false
})

const emit = defineEmits<Emits>()

const isEditMode = ref(!props.readonly)
const tocItems = ref<TocItem[]>([])
const activeSlug = ref('')

// 渲染后的HTML（使用工具类）
const renderedContent = computed(() => {
  const result = markdownUtils.renderWithToc(props.modelValue)
  tocItems.value = result.toc
  return result.html
})

// 滚动监听更新激活项
const updateActiveItem = () => {
  const container = document.querySelector('.markdown-preview')
  if (!container) return

  const headings = container.querySelectorAll('h1, h2, h3, h4')
  let currentSlug = ''

  headings.forEach((heading) => {
    const rect = heading.getBoundingClientRect()
    if (rect.top <= 100) {
      currentSlug = heading.id
    }
  })

  activeSlug.value = currentSlug
}

// 跳转到指定锚点
const scrollToHeading = (slug: string) => {
  const element = document.getElementById(slug)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

// 监听输入变化
const handleInput = (e: Event) => {
  const value = (e.target as HTMLTextAreaElement).value
  emit('update:modelValue', value)
  emit('change', value)
}

onMounted(() => {
  window.addEventListener('scroll', updateActiveItem, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', updateActiveItem)
})


const targetMode = () => {
  console.log('222')
  isEditMode.value = !isEditMode.value
}
</script>

<template>
  <div class="grid grid-cols-1 lg:grid-cols-4 gap-6">
    <!-- 编辑/预览区域 -->
    <div class="lg:col-span-3">
      <!-- 模式切换按钮 -->
      <div class="flex gap-2 mb-4">
        <button
          @click="targetMode()"
          :class="[
            'px-4 py-2 rounded-lg transition-colors',
            isEditMode 
              ? 'bg-primary text-white' 
              : 'bg-gray-200 dark:bg-slate-700 text-gray-700 dark:text-gray-300'
          ]"
        >
          编辑模式{{ isEditMode }}
        </button>
        <button
          @click="isEditMode = false"
          :class="[
            'px-4 py-2 rounded-lg transition-colors',
            !isEditMode 
              ? 'bg-primary text-white' 
              : 'bg-gray-200 dark:bg-slate-700 text-gray-700 dark:text-gray-300'
          ]"
        >
          预览模式
        </button>
      </div>

      <!-- 编辑区 -->
      <textarea
        v-if="isEditMode && !readonly"
        :value="modelValue"
        :placeholder="placeholder"
        @input="handleInput"
        class="w-full min-h-[600px] p-4 rounded-lg border resize-none transition-colors duration-200 font-mono text-sm"
        style="
          background-color: var(--color-editor-bg);
          border-color: var(--color-editor-border);
          color: var(--color-editor-text);
        "
      />

      <!-- 预览区 -->
      <div
        v-else
        class="markdown-preview min-h-[600px] p-4 rounded-lg border transition-colors duration-200"
        style="
          background-color: var(--color-editor-bg);
          border-color: var(--color-editor-border);
        "
        v-html="renderedContent"
      />
    </div>

    <!-- 锚点目录 -->
    <div class="lg:col-span-1">
      <div class="toc-container">
        <h3 class="text-lg font-bold mb-4 pb-2 border-b" style="border-color: var(--color-editor-border)">
          目录
        </h3>
        <div v-if="tocItems.length > 0" class="space-y-1">
          <div
            v-for="item in tocItems"
            :key="item.slug"
            :class="[
              'toc-item',
              `toc-level-${item.level}`,
              { active: activeSlug === item.slug }
            ]"
            @click="scrollToHeading(item.slug)"
          >
            {{ item.title }}
          </div>
        </div>
        <div v-else class="text-gray-500 text-sm">
          暂无目录
        </div>
      </div>
    </div>
  </div>
</template>