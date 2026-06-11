<template>
  <nuxt-layout>
    <NuxtPage />
  </nuxt-layout>
</template>

<script lang="ts" setup>
const { resolvedTheme } = useTheme()

useHead({
  htmlAttrs: {
    'data-theme': resolvedTheme,
  },
})
</script>