<!-- components/atoms/VIcon.vue -->
<script setup lang="ts">
defineProps<{ name: string; size?: number }>()
</script>
<template>
  <span class="v-icon" :style="{ fontSize: `${size ?? 18}px` }" aria-hidden="true">{{ name }}</span>
</template>
