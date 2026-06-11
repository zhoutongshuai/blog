import type { Theme } from '@/types/theme'

// 设置主题颜色
export const useTheme = () => {
  // 获取本地主题
  const theme = useCookie<Theme>('site-theme', {
    maxAge: 365 * 24 * 3600,
    path: '/'
  })

  // 本地无主题，设置默认值
  if (!theme.value) theme.value = 'light'

  // 当前主题
  const resolvedTheme = computed(() => theme.value)

  // 切换主题
  const togglerTheme = () => theme.value = theme.value === 'light' ? 'dark' : 'light'

  return { resolvedTheme, togglerTheme }
}