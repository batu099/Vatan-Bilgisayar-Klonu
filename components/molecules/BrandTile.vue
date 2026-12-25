<!-- components/molecules/BrandTile.vue -->
<script setup lang="ts">
import type { Brand } from '~/types'
defineProps<{ brand: Brand }>()
</script>
<template>
  <NuxtLink :to="`/markalar/${brand.slug}`" class="m-brand-tile">
    <AtomsVTag>{{ brand.name }}</AtomsVTag>
  </NuxtLink>
</template>
