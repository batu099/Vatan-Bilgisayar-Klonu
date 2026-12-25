<!-- components/organisms/QuickViewModal.vue -->
<script setup lang="ts">
import type { Product } from '~/types'
const ui = useUiStore()
const productsApi = useProducts()
const cart = useCart()
const product = ref<Product | null>(null)

watch(
  () => ui.quickViewProductId,
  async (id) => {
    product.value = id ? await productsApi.getProductByIdOrSlug(id) : null
  }
)
</script>
<template>
  <div v-if="ui.quickViewProductId && product" class="o-modal">
    <div class="o-modal__body">
      <button type="button" @click="ui.closeQuickView()">Kapat</button>
      <h2>{{ product.title }}</h2>
      <AtomsVPrice :amount="product.price" :old-amount="product.oldPrice" />
      <AtomsVButton @click="cart.addProduct(product); ui.closeQuickView()">Sepete Ekle</AtomsVButton>
    </div>
  </div>
</template>
