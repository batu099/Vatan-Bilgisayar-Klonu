<!-- components/molecules/EmptyState.vue -->
<script setup lang="ts">
defineProps<{ title: string; description: string }>()
</script>
<template>
  <div class="m-empty">
    <h3>{{ title }}</h3>
    <p>{{ description }}</p>
    <slot />
  </div>
</template>
