<!-- components/molecules/FormField.vue -->
<script setup lang="ts">
defineProps<{ label: string; error?: string; forId?: string }>()
</script>
<template>
  <div class="m-field">
    <AtomsVLabel :html-for="forId">{{ label }}</AtomsVLabel>
    <slot />
    <small v-if="error" class="m-field__err">{{ error }}</small>
  </div>
</template>
