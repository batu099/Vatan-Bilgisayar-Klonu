<!-- components/atoms/VButton.vue -->
<script setup lang="ts">
interface Props {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
}
withDefaults(defineProps<Props>(), {
  variant: 'primary',
  type: 'button',
  disabled: false
})
</script>
<template>
  <button :type="type" :disabled="disabled" class="v-btn" :class="`v-btn--${variant}`">
    <slot />
  </button>
</template>
