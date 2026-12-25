<!-- components/atoms/VSelect.vue -->
<script setup lang="ts">
export interface SelectOption {
  label: string
  value: string
}
defineProps<{ modelValue: string; options: SelectOption[] }>()
const emit = defineEmits<{ 'update:modelValue': [value: string] }>()
</script>
<template>
  <select
    class="v-select"
    :value="modelValue"
    @change="emit('update:modelValue', ($event.target as HTMLSelectElement).value)"
  >
    <option v-for="opt in options" :key="opt.value" :value="opt.value">{{ opt.label }}</option>
  </select>
</template>
