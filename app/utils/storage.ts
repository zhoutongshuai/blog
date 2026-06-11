export const storage = {
  set(key: string, value: any) {
    if (import.meta.client) localStorage.setItem(key, JSON.stringify(value))
  },

  get(key: string) {
    if (import.meta.client) {
      const item = localStorage.getItem(key)
      if (!item) return null
      try {
        return JSON.parse(item)
      } catch {
        return item
      }
    }
    return null
  },

  remove(key: string) {
    if (import.meta.client) localStorage.removeItem(key)
  }
}