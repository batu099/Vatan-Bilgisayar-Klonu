import type { ApiResponse, Product, SearchSuggestion } from '~/types'

export function useProducts() {
  const catalog = useCatalogStore()
  const apiBase = useRuntimeConfig().public.apiBaseUrl

  async function getProductByIdOrSlug(idOrSlug: string): Promise<Product | null> {
    try {
      const res = await $fetch<ApiResponse<Product>>(`${apiBase}/products/${idOrSlug}`)
      return res.data
    } catch {
      return null
    }
  }

  async function getRelatedProducts(productId: string): Promise<Product[]> {
    try {
      const res = await $fetch<ApiResponse<Product[]>>(`${apiBase}/products/${productId}/related`)
      return res.data
    } catch {
      return []
    }
  }

  async function searchProducts(query: string, page = 1, pageSize = 12) {
    const params = new URLSearchParams({
      q: query,
      page: String(page),
      pageSize: String(pageSize)
    })
    return await $fetch<ApiResponse<Product[]>>(`${apiBase}/search?${params.toString()}`)
  }

  async function getSuggestions(query: string): Promise<SearchSuggestion[]> {
    const res = await $fetch<ApiResponse<SearchSuggestion[]>>(
      `${apiBase}/search/suggestions?q=${encodeURIComponent(query)}`
    )
    return res.data
  }

  return {
    products: computed(() => catalog.products),
    totalProducts: computed(() => catalog.totalProducts),
    categories: computed(() => catalog.categories),
    brands: computed(() => catalog.brands),
    campaigns: computed(() => catalog.campaigns),
    banners: computed(() => catalog.banners),
    loading: computed(() => catalog.loading),
    error: computed(() => catalog.error),
    filters: computed(() => catalog.filters),
    fetchProducts: catalog.fetchProducts,
    fetchMeta: catalog.fetchMeta,
    getProductByIdOrSlug,
    getRelatedProducts,
    searchProducts,
    getSuggestions
  }
}
