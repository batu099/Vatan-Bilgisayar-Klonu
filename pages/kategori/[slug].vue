<script setup lang="ts">
import type { ApiResponse, Category, Product } from '~/types'

const route = useRoute()
const slug = computed(() => String(route.params.slug || ''))
const config = useRuntimeConfig().public
const catalog = useCatalogStore()

const selectedBrands = ref<string[]>([])
const inStockOnly = ref(false)
const sort = ref('')
const page = ref(1)

const { data: categoryRes } = await useAsyncData(`cat-${slug.value}`, () =>
  $fetch<ApiResponse<Category>>(`${config.apiBaseUrl}/categories/${slug.value}`)
)

const { data: productsRes, pending, refresh } = await useAsyncData(
  `cat-products-${slug.value}`,
  () => {
    const params = new URLSearchParams({
      category: slug.value,
      page: String(page.value),
      pageSize: '12'
    })
    if (selectedBrands.value.length) params.set('brand', selectedBrands.value.join(','))
    if (inStockOnly.value) params.set('inStock', 'true')
    if (sort.value) params.set('sort', sort.value)
    return $fetch<ApiResponse<Product[]>>(`${config.apiBaseUrl}/products?${params.toString()}`)
  },
  { watch: [slug, selectedBrands, inStockOnly, sort, page] }
)

useSeoMeta({
  title: categoryRes.value?.data.name ?? 'Kategori',
  description: `${categoryRes.value?.data.name ?? 'Kategori'} ürünleri, filtreleme ve karşılaştırma.`
})

function toggleBrand(brandSlug: string) {
  selectedBrands.value = selectedBrands.value.includes(brandSlug)
    ? selectedBrands.value.filter((s) => s !== brandSlug)
    : [...selectedBrands.value, brandSlug]
  page.value = 1
}
</script>

<template>
  <div class="vtn-container">
    <MoleculesBreadcrumbNav
      :items="[{ label: 'Ana Sayfa', to: '/' }, { label: categoryRes?.data.name ?? slug }]"
    />
    <div class="vtn-catalog-layout">
      <OrganismsFilterSidebar
        :brands="catalog.brands"
        :selected-brands="selectedBrands"
        :in-stock-only="inStockOnly"
        :sort="sort"
        @toggle-brand="toggleBrand"
        @toggle-in-stock="(v) => { inStockOnly = v; page = 1 }"
        @change-sort="(v) => { sort = v; page = 1 }"
      />
      <div>
        <h1>{{ categoryRes?.data.name ?? 'Kategori' }}</h1>
        <MoleculesEmptyState
          v-if="!pending && (productsRes?.data.length ?? 0) === 0"
          title="Ürün bulunamadı"
          description="Seçili filtrelerle eşleşen ürün yok."
        >
          <AtomsVButton @click="selectedBrands = []; inStockOnly = false; refresh()">Filtreleri Sıfırla</AtomsVButton>
        </MoleculesEmptyState>
        <OrganismsProductGrid v-else :products="productsRes?.data ?? []" :loading="pending" />
        <MoleculesPaginationBar
          :page="page"
          :total="productsRes?.total ?? 0"
          :page-size="12"
          @change="(p) => (page = p)"
        />
      </div>
    </div>
  </div>
</template>
