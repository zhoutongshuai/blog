// utils/api/interceptors/error.interceptor.ts
import type { FetchError } from 'ofetch'
import type { ApiResponse } from '../types'
import { ApiError } from '../types'
import { TOKEN_COOKIE_KEY } from '../constants'

/**
 * 错误拦截器：统一处理所有请求错误
 * 区分网络错误、超时错误、HTTP状态码错误和业务逻辑错误
 */
export const errorInterceptor = (error: FetchError) => {
  // 超时错误（Nuxt 超时会抛出 message 包含 'timeout' 的错误）
  if (error.message.includes('timeout')) {
    throw new ApiError(-2, '请求超时，请稍后再试')
  }

  // 网络错误或服务器无响应
  if (!error.response) {
    throw new ApiError(-1, '网络连接失败，请检查您的网络')
  }

  // HTTP 状态码错误（4xx/5xx）
  const status = error.response.status
  const responseData = error.data as Partial<ApiResponse>

  // 优先使用后端返回的错误信息
  const errorMsg = responseData?.msg || `请求失败 (${status})`
  const errorCode = responseData?.code || status

  // 特殊状态码处理
  switch (status) {
    case 401:
      // 未授权，清除 token 并跳转到登录页
      useCookie(TOKEN_COOKIE_KEY).value = null
      navigateTo('/', { replace: true })
      throw new ApiError(401, '登录已过期，请重新登录')

    case 403:
      throw new ApiError(403, '您没有权限执行此操作')

    case 404:
      throw new ApiError(404, '请求的资源不存在')

    case 500:
      throw new ApiError(500, '服务器内部错误，请稍后再试')

    default:
      throw new ApiError(errorCode, errorMsg, responseData?.data)
  }
}