<!-- components/atoms/VBadge.vue -->
<script setup lang="ts">
interface Props {
  tone?: 'red' | 'blue' | 'green' | 'gray'
}
withDefaults(defineProps<Props>(), { tone: 'red' })
</script>
<template>
  <span class="v-badge" :class="`v-badge--${tone}`"><slot /></span>
</template>
