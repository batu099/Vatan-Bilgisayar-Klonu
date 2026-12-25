<script setup lang="ts">
useSeoMeta({
  title: 'Ana Sayfa',
  description: 'Vatan Bilgisayar ön yüz klonu: bilgisayar, donanım ve kampanyalar.',
  ogTitle: 'Vatan Bilgisayar Klonu'
})

const catalog = useCatalogStore()

await useAsyncData('home-catalog', async () => {
  if (catalog.categories.length === 0) await catalog.fetchMeta()
  await catalog.fetchProducts({ page: 1, pageSize: 12 })
  return true
})
</script>

<template>
  <div class="vtn-container">
    <OrganismsHeroCarousel :banners="catalog.banners" />

    <section class="vtn-section">
      <h2>Öne Çıkan Kategoriler</h2>
      <div class="vtn-chip-row">
        <MoleculesCategoryPill
          v-for="cat in catalog.categories"
          :key="cat.id"
          :category="cat"
          @select="(slug) => navigateTo(`/kategori/${slug}`)"
        />
      </div>
    </section>

    <section class="vtn-section">
      <h2>Vitrin Ürünleri</h2>
      <OrganismsProductGrid :products="catalog.products" :loading="catalog.loading" />
    </section>

    <section class="vtn-section">
      <h2>Markalar</h2>
      <div class="vtn-brand-row">
        <MoleculesBrandTile v-for="brand in catalog.brands" :key="brand.id" :brand="brand" />
      </div>
    </section>
  </div>
</template>
