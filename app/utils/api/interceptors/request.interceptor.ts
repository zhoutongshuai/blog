// utils/api/interceptors/request.interceptor.ts
import type { ApiFetchOptions } from '../types'
import { TOKEN_COOKIE_KEY, AUTH_HEADER_PREFIX } from '../constants'

/**
 * 请求拦截器：自动添加基础URL
 * 支持绝对URL跳过拼接
 */
const addBaseUrlInterceptor = (url: string): string => {
  const config = useRuntimeConfig()
  const baseURL = config.public.apiBase
  // console.log(baseURL)

  // 如果是绝对URL（http:// 或 https:// 开头），直接返回
  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url
  }

  // 拼接基础URL，处理末尾斜杠问题
  return `${baseURL.replace(/\/$/, '')}/${url.replace(/^\//, '')}`
}

/**
 * 请求拦截器：自动添加 Authorization 请求头
 * 从 Cookie 中获取 token
 */
const addTokenInterceptor = (options: ApiFetchOptions) => {
  const token = useCookie(TOKEN_COOKIE_KEY).value

  if (token) {
    options.headers = {
      ...options.headers,
      Authorization: `${AUTH_HEADER_PREFIX} ${token}`
    }
  }

  return options
}

/**
 * 请求拦截器：设置请求超时
 * 优先使用用户自定义的超时时间，否则使用全局配置
 */
const addTimeoutInterceptor = (options: ApiFetchOptions) => {
  const config = useRuntimeConfig()
  const globalTimeout = config.public.apiTimeout

  // 用户自定义超时 > 全局配置超时
  options.timeout = options.timeout || globalTimeout

  return options
}

/**
 * 统一请求拦截器入口
 * 按顺序执行所有请求拦截器
 */
export const requestInterceptor = (
  url: string,
  options: ApiFetchOptions = {}
) => {
  const finalUrl = addBaseUrlInterceptor(url)
  addTokenInterceptor(options)
  addTimeoutInterceptor(options)

  return {
    url: finalUrl,
    options
  }
}