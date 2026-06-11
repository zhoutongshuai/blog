// utils/api/interceptors/response.interceptor.ts
import type { ApiResponse } from '../types'

/**
 * 响应拦截器：将后端原始响应转换为标准 ApiResponse 格式
 * 确保无论后端返回什么结构，前端都能拿到统一的 { code, data, msg }
 */
export const responseInterceptor = <T>(response: any): ApiResponse<T> => {
  // 如果后端已经返回了标准格式，直接返回
  if (
    response &&
    typeof response === 'object' &&
    'code' in response &&
    'data' in response &&
    'msg' in response
  ) {
    return response as ApiResponse<T>
  }

  // 兼容非标准返回，统一包装成标准格式
  return {
    code: 200,
    data: response as T,
    msg: 'success'
  }
}