<!-- components/atoms/VSkeleton.vue -->
<script setup lang="ts">
defineProps<{ height?: string; width?: string }>()
</script>
<template>
  <div class="v-skeleton" :style="{ height: height ?? '180px', width: width ?? '100%' }" />
</template>
