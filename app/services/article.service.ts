import type { ApiResponse } from '~/utils/api'
import type { DataList, Pagination } from '@/types/api'

interface Article {
  author_id: number 
  category_id: number
  cover?: string
  create_time: string
  content?: string
  id: number
  is_top: number
  summary: string
  title: string
  views: number
}

interface Category {
  id: number
  name: string
  sort: number
  status: number
}

export const articleService = {
  getArticleList: (params: MaybeRef<Pagination & { category_id?: number | null }>) => useApiFetch<DataList<Article>>('/article/list', {
    method: 'GET',
    params
  }),
  getCategoryList: () => useApiFetch<Category[]>('/article/category'),
  getArticleDetail: (id: number) => useApiFetch<Article>(`/article/detail/${id}`),
  // fetchArticleList: async (params: any): Promise<ApiResponse<DataList<Article>>> => {
  //   return await $apiFetch<DataList<Article>>('/article/list', {
  //     method: 'GET',
  //     params
  //   })
  // }
}
