<script setup lang="ts">
defineProps<{ error: { statusCode?: number; message?: string } }>()
const handleClear = () => clearError({ redirect: '/' })
</script>
<template>
  <div class="vtn-container">
    <h1>{{ error.statusCode ?? 404 }}</h1>
    <p>{{ error.message || 'Aradığınız sayfa bulunamadı.' }}</p>
    <AtomsVButton @click="handleClear">Ana Sayfaya Dön</AtomsVButton>
  </div>
</template>
