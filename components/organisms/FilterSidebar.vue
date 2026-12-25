<!-- components/organisms/FilterSidebar.vue -->
<script setup lang="ts">
import type { Brand } from '~/types'
const props = defineProps<{
  brands: Brand[]
  selectedBrands: string[]
  inStockOnly: boolean
  sort: string
}>()
const emit = defineEmits<{
  toggleBrand: [slug: string]
  toggleInStock: [val: boolean]
  changeSort: [val: string]
}>()
</script>
<template>
  <aside class="o-filter">
    <h3>Filtrele</h3>
    <AtomsVCheckbox
      :model-value="inStockOnly"
      label="Yalnızca stoktakiler"
      @update:model-value="emit('toggleInStock', $event)"
    />
    <AtomsVSelect
      :model-value="sort"
      :options="[
        { label: 'Önerilen Sıralama', value: '' },
        { label: 'Fiyat: Düşükten Yükseğe', value: 'price_asc' },
        { label: 'Fiyat: Yüksekten Düşüğe', value: 'price_desc' },
        { label: 'Puan: Yüksekten Düşüğe', value: 'rating_desc' }
      ]"
      @update:model-value="emit('changeSort', $event)"
    />
    <div class="o-filter__brands">
      <button
        v-for="b in props.brands"
        :key="b.id"
        type="button"
        :class="{ 'is-active': selectedBrands.includes(b.slug) }"
        @click="emit('toggleBrand', b.slug)"
      >
        {{ b.name }}
      </button>
    </div>
  </aside>
</template>
