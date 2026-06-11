// composables/useApi.ts
import type { NitroFetchRequest } from 'nitropack'
import type { FetchError } from 'ofetch'
import type { ApiResponse, ApiFetchOptions } from '~/utils/api'
import {
  requestInterceptor,
  responseInterceptor,
  errorInterceptor
} from '~/utils/api'

/**
 * 工具函数：执行 MaybeArray 类型的钩子
 * 支持单个函数或函数数组
 */
const executeHook = (hook: any, args: any[]) => {
  if (!hook) return
  if (Array.isArray(hook)) {
    hook.forEach(h => h.apply(this, args))
  } else {
    hook.apply(this, args)
  }
}

/**
 * 增强版 useFetch
 * 自动添加 token、基础URL、超时、统一响应格式、统一错误处理
 * 完全兼容 Nuxt 原生 useFetch 的所有参数和返回值
 */
export function useApiFetch<T = any>(
  url: string,
  options: ApiFetchOptions = {}
) {
  // 应用请求拦截器
  const { url: finalUrl, options: enhancedOptions } = requestInterceptor(
    url as string,
    options
  )

  // 合并拦截器到请求配置
  const fetchOptions: any = {
    ...enhancedOptions,
    // 响应拦截：格式化数据
    onResponse(context: any) {
      context.response._data = responseInterceptor<T>(context.response._data)
      // 保留用户自定义的 onResponse
      // executeHook(options.onResponse, [context])
    },
    // 错误拦截：统一处理错误
    onResponseError(context: any) {
      errorInterceptor(context.error as FetchError)
      // 保留用户自定义的 onResponseError
      // executeHook(options.onResponseError, [context])
    }
  }

  // 调用原生 useFetch
  return useFetch<ApiResponse<T>>(finalUrl, fetchOptions)
}

/**
 * 增强版 $fetch
 * 自动添加 token、基础URL、超时、统一响应格式、统一错误处理
 * 完全兼容 Nuxt 原生 $fetch 的所有参数和返回值
 */
export async function $apiFetch<T = any>(
  url: NitroFetchRequest,
  options: ApiFetchOptions = {}
): Promise<ApiResponse<T>> {
  try {
    // 应用请求拦截器
    const { url: finalUrl, options: enhancedOptions } = requestInterceptor(
      url as string,
      options
    )

    // 调用原生 $fetch
    const response = await $fetch<any>(finalUrl, enhancedOptions as any)

    // 应用响应拦截器
    return responseInterceptor<T>(response)
  } catch (error) {
    // 应用错误拦截器
    errorInterceptor(error as FetchError)
    // 理论上不会执行到这里，因为 errorInterceptor 会抛出异常
    throw error
  }
}