<script setup lang="ts">
const route = useRoute()
const productsApi = useProducts()
const q = computed(() => String(route.query.q || ''))
const page = ref(1)

const { data, pending } = await useAsyncData(
  'search-results',
  () => productsApi.searchProducts(q.value, page.value, 12),
  { watch: [q, page] }
)

useSeoMeta({ title: `Arama: ${q.value || 'Tüm Ürünler'}` })
</script>

<template>
  <div class="vtn-container">
    <h1>Arama Sonuçları: "{{ q }}"</h1>
    <OrganismsProductGrid :products="data?.data ?? []" :loading="pending" />
    <MoleculesPaginationBar :page="page" :total="data?.total ?? 0" :page-size="12" @change="(p) => (page = p)" />
  </div>
</template>
