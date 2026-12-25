<!-- components/molecules/PaginationBar.vue -->
<script setup lang="ts">
const props = defineProps<{ page: number; total: number; pageSize: number }>()
const emit = defineEmits<{ change: [page: number] }>()
const totalPages = computed(() => Math.max(1, Math.ceil(props.total / props.pageSize)))
</script>
<template>
  <div class="m-pagination">
    <AtomsVButton variant="secondary" :disabled="page <= 1" @click="emit('change', page - 1)">Önceki</AtomsVButton>
    <span>{{ page }} / {{ totalPages }}</span>
    <AtomsVButton variant="secondary" :disabled="page >= totalPages" @click="emit('change', page + 1)">Sonraki</AtomsVButton>
  </div>
</template>
