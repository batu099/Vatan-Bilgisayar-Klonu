<!-- components/atoms/VImage.vue -->
<script setup lang="ts">
defineProps<{ src: string; alt: string; aspect?: string }>()
</script>
<template>
  <img :src="src" :alt="alt" class="v-image" :style="{ aspectRatio: aspect ?? '4 / 3' }" loading="lazy" />
</template>
