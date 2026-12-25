<!-- pages/sifremi-unuttum.vue -->
<script setup lang="ts">
definePageMeta({ layout: 'auth' })
const auth = useAuth()
const toast = useToast()
const email = ref('')
const sent = ref(false)

async function onSubmit() {
  sent.value = await auth.resetPassword(email.value)
  if (sent.value) toast.success('Sıfırlama bağlantısı gönderildi.')
}
</script>
<template>
  <form @submit.prevent="onSubmit">
    <h1>Şifre Sıfırlama</h1>
    <MoleculesFormField label="E-posta"><AtomsVInput v-model="email" type="email" /></MoleculesFormField>
    <AtomsVButton type="submit">Bağlantı Gönder</AtomsVButton>
    <p v-if="sent">E-posta kutunuzu kontrol edin.</p>
  </form>
</template>
