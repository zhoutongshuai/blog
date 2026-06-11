export interface DataList<T> {
  limit: number
  page: number
  total: number
  list: T[]
}

export interface Pagination {
  page: number
  size: number
}

