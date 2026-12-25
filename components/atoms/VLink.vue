<!-- components/atoms/VLink.vue -->
<script setup lang="ts">
defineProps<{ to: string }>()
</script>
<template>
  <NuxtLink :to="to" class="v-link"><slot /></NuxtLink>
</template>
