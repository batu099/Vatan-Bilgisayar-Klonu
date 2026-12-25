<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })
const favorites = useFavoritesStore()
const catalog = useCatalogStore()
const favProducts = computed(() =>
  catalog.products.filter((p) => favorites.productIds.includes(p.id))
)
</script>
<template>
  <div>
    <h1>Favorilerim</h1>
    <MoleculesEmptyState v-if="favProducts.length === 0" title="Favori listeniz boş" description="Beğendiğiniz ürünleri favorilere ekleyin." />
    <OrganismsProductGrid v-else :products="favProducts" />
  </div>
</template>
