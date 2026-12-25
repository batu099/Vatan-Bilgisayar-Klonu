<!-- components/atoms/VInput.vue -->
<script setup lang="ts">
interface Props {
  modelValue: string
  type?: 'text' | 'email' | 'password' | 'tel' | 'number'
  placeholder?: string
  ariaLabel?: string
}
withDefaults(defineProps<Props>(), {
  type: 'text',
  placeholder: '',
  ariaLabel: ''
})
const emit = defineEmits<{ 'update:modelValue': [value: string] }>()
</script>
<template>
  <input
    class="v-input"
    :type="type"
    :value="modelValue"
    :placeholder="placeholder"
    :aria-label="ariaLabel || placeholder"
    @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
  />
</template>
