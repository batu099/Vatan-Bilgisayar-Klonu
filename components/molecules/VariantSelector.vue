<!-- components/molecules/VariantSelector.vue -->
<script setup lang="ts">
import type { ProductVariant } from '~/types'
defineProps<{ variants: ProductVariant[]; selectedId?: string }>()
const emit = defineEmits<{ select: [variant: ProductVariant] }>()
</script>
<template>
  <div class="m-variants">
    <button
      v-for="v in variants"
      :key="v.id"
      type="button"
      :class="{ 'is-selected': v.id === selectedId }"
      @click="emit('select', v)"
    >
      {{ v.label }}
    </button>
  </div>
</template>
