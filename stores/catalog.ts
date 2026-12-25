import { defineStore } from 'pinia'
import type { ApiResponse, Banner, Brand, Campaign, Category, Product } from '~/types'

export interface CatalogFilters {
  category?: string
  brand?: string[]
  minPrice?: number
  maxPrice?: number
  inStock?: boolean
  campaign?: boolean
  sort?: 'price_asc' | 'price_desc' | 'rating_desc' | 'newest' | ''
  page: number
  pageSize: number
}

export const useCatalogStore = defineStore('catalog', () => {
  const products = ref<Product[]>([])
  const totalProducts = ref(0)
  const categories = ref<Category[]>([])
  const brands = ref<Brand[]>([])
  const campaigns = ref<Campaign[]>([])
  const banners = ref<Banner[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  const filters = ref<CatalogFilters>({
    page: 1,
    pageSize: 12,
    sort: ''
  })

  function apiBase(): string {
    return useRuntimeConfig().public.apiBaseUrl
  }

  async function fetchProducts(customFilters?: Partial<CatalogFilters>): Promise<void> {
    if (customFilters) {
      filters.value = { ...filters.value, ...customFilters }
    }
    loading.value = true
    error.value = null
    try {
      const params = new URLSearchParams()
      if (filters.value.category) params.set('category', filters.value.category)
      if (filters.value.brand?.length) params.set('brand', filters.value.brand.join(','))
      if (typeof filters.value.minPrice === 'number') params.set('minPrice', String(filters.value.minPrice))
      if (typeof filters.value.maxPrice === 'number') params.set('maxPrice', String(filters.value.maxPrice))
      if (filters.value.inStock) params.set('inStock', 'true')
      if (filters.value.campaign) params.set('campaign', 'true')
      if (filters.value.sort) params.set('sort', filters.value.sort)
      params.set('page', String(filters.value.page))
      params.set('pageSize', String(filters.value.pageSize))

      const res = await $fetch<ApiResponse<Product[]>>(`${apiBase()}/products?${params.toString()}`)
      products.value = res.data
      totalProducts.value = res.total ?? res.data.length
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Ürünler yüklenemedi.'
    } finally {
      loading.value = false
    }
  }

  async function fetchMeta(): Promise<void> {
    try {
      const [catRes, brandRes, cmpRes, bnrRes] = await Promise.all([
        $fetch<ApiResponse<Category[]>>(`${apiBase()}/categories`),
        $fetch<ApiResponse<Brand[]>>(`${apiBase()}/brands`),
        $fetch<ApiResponse<Campaign[]>>(`${apiBase()}/campaigns`),
        $fetch<ApiResponse<Banner[]>>(`${apiBase()}/banners`)
      ])
      categories.value = catRes.data
      brands.value = brandRes.data
      campaigns.value = cmpRes.data
      banners.value = bnrRes.data
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Katalog meta verileri alınamadı.'
    }
  }

  return {
    products,
    totalProducts,
    categories,
    brands,
    campaigns,
    banners,
    loading,
    error,
    filters,
    fetchProducts,
    fetchMeta
  }
})
