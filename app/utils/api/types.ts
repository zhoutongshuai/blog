// utils/api/types.ts

/**
 * 后端统一响应格式
 * 与后端约定的标准返回结构
 */
export interface ApiResponse<T = any> {
  code: number
  data: T
  msg: string
}

/**
 * 业务错误类型
 * 用于区分网络错误、HTTP错误和业务逻辑错误
 */
export class ApiError extends Error {
  code: number
  data: any

  constructor(code: number, msg: string, data: any = null) {
    super(msg)
    this.name = 'ApiError'
    this.code = code
    this.data = data

    // 修复原型链问题
    Object.setPrototypeOf(this, ApiError.prototype)
  }
}

/**
 * 通用请求选项类型
 * 同时兼容 useFetch 和 $fetch
 * 只添加我们需要扩展的 timeout 属性
 */
export interface ApiFetchOptions {
  timeout?: number
  [key: string]: any // 允许其他原生属性透传
}