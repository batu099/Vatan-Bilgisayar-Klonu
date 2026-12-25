<!-- components/molecules/BreadcrumbNav.vue -->
<script setup lang="ts">
export interface Crumb { label: string; to?: string }
defineProps<{ items: Crumb[] }>()
</script>
<template>
  <nav aria-label="Breadcrumb" class="m-crumb">
    <template v-for="(item, idx) in items" :key="item.label">
      <NuxtLink v-if="item.to" :to="item.to">{{ item.label }}</NuxtLink>
      <span v-else>{{ item.label }}</span>
      <span v-if="idx < items.length - 1">/</span>
    </template>
  </nav>
</template>
