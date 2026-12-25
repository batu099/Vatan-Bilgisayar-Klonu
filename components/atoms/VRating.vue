<!-- components/atoms/VRating.vue -->
<script setup lang="ts">
const props = defineProps<{ value: number; count?: number }>()
const stars = computed(() => Math.round(Math.min(5, Math.max(0, props.value))))
</script>
<template>
  <span class="v-rating">
    <span>{{ '★'.repeat(stars) + '☆'.repeat(5 - stars) }}</span>
    <small v-if="typeof count === 'number'">({{ count }})</small>
  </span>
</template>
