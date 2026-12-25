import { u as useCatalogStore } from './catalog-qNH8fvcg.mjs';
import { b as useRuntimeConfig } from './server.mjs';
import { computed } from 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/vue/index.mjs';

function useProducts() {
  const catalog = useCatalogStore();
  const apiBase = useRuntimeConfig().public.apiBaseUrl;
  async function getProductByIdOrSlug(idOrSlug) {
    try {
      const res = await $fetch(`${apiBase}/products/${idOrSlug}`);
      return res.data;
    } catch {
      return null;
    }
  }
  async function getRelatedProducts(productId) {
    try {
      const res = await $fetch(`${apiBase}/products/${productId}/related`);
      return res.data;
    } catch {
      return [];
    }
  }
  async function searchProducts(query, page = 1, pageSize = 12) {
    const params = new URLSearchParams({
      q: query,
      page: String(page),
      pageSize: String(pageSize)
    });
    return await $fetch(`${apiBase}/search?${params.toString()}`);
  }
  async function getSuggestions(query) {
    const res = await $fetch(
      `${apiBase}/search/suggestions?q=${encodeURIComponent(query)}`
    );
    return res.data;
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
  };
}

export { useProducts as u };
//# sourceMappingURL=useProducts-BsC3WdIX.mjs.map
