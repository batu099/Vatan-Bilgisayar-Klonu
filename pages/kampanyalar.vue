<script setup lang="ts">
const catalog = useCatalogStore()
await useAsyncData('campaigns-page', async () => {
  if (catalog.campaigns.length === 0) await catalog.fetchMeta()
  await catalog.fetchProducts({ campaign: true, page: 1, pageSize: 12 })
  return true
})
useSeoMeta({ title: 'Kampanyalar' })
</script>

<template>
  <div class="vtn-container">
    <h1>Güncel Kampanyalar</h1>
    <div class="vtn-campaign-grid">
      <article v-for="cmp in catalog.campaigns" :key="cmp.id" class="vtn-campaign-card">
        <AtomsVBadge tone="red">{{ cmp.badgeText }}</AtomsVBadge>
        <h3>{{ cmp.title }}</h3>
        <p>{{ cmp.subtitle }}</p>
      </article>
    </div>
    <OrganismsProductGrid :products="catalog.products" />
  </div>
</template>
