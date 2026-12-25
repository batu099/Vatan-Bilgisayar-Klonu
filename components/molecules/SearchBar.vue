<!-- components/molecules/SearchBar.vue -->
<script setup lang="ts">
const props = defineProps<{ modelValue: string; placeholder?: string }>()
const emit = defineEmits<{ 'update:modelValue': [v: string]; submit: [q: string] }>()
function onSubmit() {
  emit('submit', props.modelValue.trim())
}
</script>
<template>
  <form class="m-search" @submit.prevent="onSubmit">
    <AtomsVInput
      :model-value="modelValue"
      :placeholder="placeholder ?? 'Ürün, kategori veya SKU ara...'"
      @update:model-value="emit('update:modelValue', $event)"
    />
    <AtomsVButton type="submit">Ara</AtomsVButton>
  </form>
</template>
