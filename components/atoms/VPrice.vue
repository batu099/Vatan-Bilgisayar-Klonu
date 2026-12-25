<!-- components/atoms/VPrice.vue -->
<script setup lang="ts">
const props = defineProps<{ amount: number; oldAmount?: number }>()
const formatted = computed(() =>
  new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 }).format(props.amount)
)
const formattedOld = computed(() =>
  props.oldAmount
    ? new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 }).format(props.oldAmount)
    : ''
)
</script>
<template>
  <span class="v-price">
    <strong>{{ formatted }}</strong>
    <s v-if="oldAmount && oldAmount > amount">{{ formattedOld }}</s>
  </span>
</template>
