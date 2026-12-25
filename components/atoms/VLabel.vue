<!-- components/atoms/VLabel.vue -->
<script setup lang="ts">
defineProps<{ htmlFor?: string }>()
</script>
<template>
  <label :for="htmlFor" class="v-label"><slot /></label>
</template>
