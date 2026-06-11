<template>
  <section>
    <h1 class="flex justify-between text-4xl font-bold mb-3">
      Markdown编辑器
      <button class="btn btn-primary btn-sm" @click="handleExport">导出</button>
    </h1>
    <div class="lg:flex gap-3">
      <textarea v-model="txt" class="w-full h-[80vh] p-1 border rounded-[5px] flex-1 focus:outline-0" placeholder="输入文章内容"></textarea>
      <div class="markdown-body w-full h-[80vh] p-1 flex-1 border rounded-[5px] mt-3 lg:mt-0" v-html="markdownResult.html"></div>
    </div>
  </section>
</template>

<script setup lang="ts">
useHead({
  title: 'Markdown编辑器',
  meta: [
    { name: 'description', content: '免费的在线Markdown编辑器，支持实时预览、语法高亮和导出功能。' },
    { name: 'keywords', content: 'Markdown编辑器,在线编辑器,MD编辑器,实时预览,文档编辑,写作工具' },
  ],
})

const txt = ref(``)
const markdownResult = computed(() => parseMarkdown(txt.value));

// 导出
const handleExport = () => {
  const blob = new Blob([txt.value], { type: 'text/markdown' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `markdown.md`;
  a.click();
  URL.revokeObjectURL(url);
};
</script>