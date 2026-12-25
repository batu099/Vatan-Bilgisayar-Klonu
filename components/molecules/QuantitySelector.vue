<!-- components/molecules/QuantitySelector.vue -->
<script setup lang="ts">
const props = defineProps<{ modelValue: number; max?: number }>()
const emit = defineEmits<{ 'update:modelValue': [v: number] }>()
function dec() {
  if (props.modelValue > 1) emit('update:modelValue', props.modelValue - 1)
}
function inc() {
  const limit = props.max ?? 99
  if (props.modelValue < limit) emit('update:modelValue', props.modelValue + 1)
}
</script>
<template>
  <div class="m-qty">
    <button type="button" @click="dec">-</button>
    <span>{{ modelValue }}</span>
    <button type="button" @click="inc">+</button>
  </div>
</template>
