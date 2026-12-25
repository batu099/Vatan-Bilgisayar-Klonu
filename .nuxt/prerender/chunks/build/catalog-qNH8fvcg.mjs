import { h as defineStore, b as useRuntimeConfig } from './server.mjs';
import { ref } from 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/vue/index.mjs';

const useCatalogStore = defineStore("catalog", () => {
  const products = ref([]);
  const totalProducts = ref(0);
  const categories = ref([]);
  const brands = ref([]);
  const campaigns = ref([]);
  const banners = ref([]);
  const loading = ref(false);
  const error = ref(null);
  const filters = ref({
    page: 1,
    pageSize: 12,
    sort: ""
  });
  function apiBase() {
    return useRuntimeConfig().public.apiBaseUrl;
  }
  async function fetchProducts(customFilters) {
    var _a, _b;
    if (customFilters) {
      filters.value = { ...filters.value, ...customFilters };
    }
    loading.value = true;
    error.value = null;
    try {
      const params = new URLSearchParams();
      if (filters.value.category) params.set("category", filters.value.category);
      if ((_a = filters.value.brand) == null ? void 0 : _a.length) params.set("brand", filters.value.brand.join(","));
      if (typeof filters.value.minPrice === "number") params.set("minPrice", String(filters.value.minPrice));
      if (typeof filters.value.maxPrice === "number") params.set("maxPrice", String(filters.value.maxPrice));
      if (filters.value.inStock) params.set("inStock", "true");
      if (filters.value.campaign) params.set("campaign", "true");
      if (filters.value.sort) params.set("sort", filters.value.sort);
      params.set("page", String(filters.value.page));
      params.set("pageSize", String(filters.value.pageSize));
      const res = await $fetch(`${apiBase()}/products?${params.toString()}`);
      products.value = res.data;
      totalProducts.value = (_b = res.total) != null ? _b : res.data.length;
    } catch (err) {
      error.value = err instanceof Error ? err.message : "\xDCr\xFCnler y\xFCklenemedi.";
    } finally {
      loading.value = false;
    }
  }
  async function fetchMeta() {
    try {
      const [catRes, brandRes, cmpRes, bnrRes] = await Promise.all([
        $fetch(`${apiBase()}/categories`),
        $fetch(`${apiBase()}/brands`),
        $fetch(`${apiBase()}/campaigns`),
        $fetch(`${apiBase()}/banners`)
      ]);
      categories.value = catRes.data;
      brands.value = brandRes.data;
      campaigns.value = cmpRes.data;
      banners.value = bnrRes.data;
    } catch (err) {
      error.value = err instanceof Error ? err.message : "Katalog meta verileri al\u0131namad\u0131.";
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
  };
});

export { useCatalogStore as u };
//# sourceMappingURL=catalog-qNH8fvcg.mjs.map
