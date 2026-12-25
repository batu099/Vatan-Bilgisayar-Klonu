<!-- components/molecules/ProductPriceBox.vue -->
<script setup lang="ts">
defineProps<{ price: number; oldPrice?: number; discountPercent?: number }>()
</script>
<template>
  <div class="m-price-box">
    <AtomsVBadge v-if="discountPercent" tone="red">%{{ discountPercent }} İndirim</AtomsVBadge>
    <AtomsVPrice :amount="price" :old-amount="oldPrice" />
  </div>
</template>
