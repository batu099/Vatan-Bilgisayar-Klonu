<script setup lang="ts">
import type { Product, ProductVariant } from '~/types'

const route = useRoute()
const productsApi = useProducts()
const cart = useCart()
const id = computed(() => String(route.params.id || ''))

const product = ref<Product | null>(await productsApi.getProductByIdOrSlug(id.value))
const related = ref<Product[]>(product.value ? await productsApi.getRelatedProducts(product.value.id) : [])
const selectedVariant = ref<ProductVariant | undefined>(product.value?.variants[0])
const qty = ref(1)

useSeoMeta({ title: product.value?.title ?? 'Ürün Detay' })
</script>

<template>
  <div v-if="product" class="vtn-container">
    <MoleculesBreadcrumbNav
      :items="[
        { label: 'Ana Sayfa', to: '/' },
        { label: product.categorySlug, to: `/kategori/${product.categorySlug}` },
        { label: product.title }
      ]"
    />
    <div class="vtn-pdp">
      <AtomsVImage :src="product.images[0] ?? '/images/products/placeholder.svg'" :alt="product.title" />
      <div>
        <h1>{{ product.title }}</h1>
        <AtomsVRating :value="product.rating" :count="product.reviewCount" />
        <MoleculesProductPriceBox :price="product.price" :old-price="product.oldPrice" :discount-percent="product.discountPercent" />
        <MoleculesVariantSelector
          :variants="product.variants"
          :selected-id="selectedVariant?.id"
          @select="(v) => (selectedVariant = v)"
        />
        <MoleculesQuantitySelector v-model="qty" :max="Math.max(1, product.stock)" />
        <AtomsVButton :disabled="product.stock === 0" @click="cart.addProduct(product, selectedVariant, qty)">
          {{ product.stock === 0 ? 'Stokta Yok' : 'Sepete Ekle' }}
        </AtomsVButton>
        <dl class="vtn-specs">
          <template v-for="(val, key) in product.specs" :key="key">
            <dt>{{ key }}</dt>
            <dd>{{ val }}</dd>
          </template>
        </dl>
      </div>
    </div>

    <section class="vtn-section">
      <h2>Benzer Ürünler</h2>
      <OrganismsProductGrid :products="related" />
    </section>
  </div>
</template>
