<!-- components/molecules/CartItemRow.vue -->
<script setup lang="ts">
import type { CartItem } from '~/types'
defineProps<{ item: CartItem }>()
const emit = defineEmits<{ changeQty: [qty: number]; remove: [] }>()
</script>
<template>
  <div class="m-cart-row">
    <AtomsVImage :src="item.image" :alt="item.title" aspect="1 / 1" />
    <div>
      <p>{{ item.title }}</p>
      <AtomsVPrice :amount="item.unitPrice" />
      <QuantitySelector
        :model-value="item.quantity"
        @update:model-value="emit('changeQty', $event)"
      />
    </div>
    <AtomsVButton variant="ghost" @click="emit('remove')">Sil</AtomsVButton>
  </div>
</template>
