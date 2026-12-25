<!-- components/organisms/ProductGrid.vue -->
<script setup lang="ts">
import type { Product } from '~/types'
const props = defineProps<{ products: Product[]; loading?: boolean }>()
const cart = useCart()
const favorites = useFavoritesStore()
const ui = useUiStore()
</script>
<template>
  <div v-if="props.loading" class="o-grid">
    <AtomsVSkeleton v-for="n in 8" :key="n" height="280px" />
  </div>
  <div v-else class="o-grid">
    <article v-for="p in products" :key="p.id" class="o-card">
      <NuxtLink :to="`/urun/${p.id}`">
        <AtomsVImage :src="p.images[0] ?? '/images/products/placeholder.svg'" :alt="p.title" />
        <h3>{{ p.title }}</h3>
      </NuxtLink>
      <AtomsVRating :value="p.rating" :count="p.reviewCount" />
      <MoleculesProductPriceBox :price="p.price" :old-price="p.oldPrice" :discount-percent="p.discountPercent" />
      <div class="o-card__actions">
        <AtomsVButton @click="cart.addProduct(p)">Sepete Ekle</AtomsVButton>
        <AtomsVButton variant="ghost" @click="favorites.toggleFavorite(p.id)">
          {{ favorites.isFavorite(p.id) ? 'Favoride' : 'Favori' }}
        </AtomsVButton>
        <AtomsVButton variant="ghost" @click="ui.openQuickView(p.id)">Önizle</AtomsVButton>
      </div>
    </article>
  </div>
</template>
