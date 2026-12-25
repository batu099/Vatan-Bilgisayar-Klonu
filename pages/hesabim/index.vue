<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })
const auth = useAuth()
</script>
<template>
  <div>
    <h1>Profilim</h1>
    <p><strong>Ad Soyad:</strong> {{ auth.user.value?.displayName }}</p>
    <p><strong>E-posta:</strong> {{ auth.user.value?.email }}</p>
  </div>
</template>
