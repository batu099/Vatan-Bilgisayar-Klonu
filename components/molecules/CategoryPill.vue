<!-- components/molecules/CategoryPill.vue -->
<script setup lang="ts">
import type { Category } from '~/types'
defineProps<{ category: Category; active?: boolean }>()
const emit = defineEmits<{ select: [slug: string] }>()
</script>
<template>
  <button
    type="button"
    class="m-pill"
    :class="{ 'is-active': active }"
    @click="emit('select', category.slug)"
  >
    <AtomsVIcon :name="category.icon ?? 'tag'" :size="14" />
    <span>{{ category.name }}</span>
  </button>
</template>
