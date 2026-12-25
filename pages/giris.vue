<!-- pages/giris.vue -->
<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest' })
const auth = useAuth()
const validator = useFormValidation()
const email = ref('')
const password = ref('')
const errors = ref<Record<string, string>>({})

async function onSubmit() {
  errors.value = validator.validateAuth({ email: email.value, password: password.value }, false)
  if (Object.keys(errors.value).length > 0) return
  if (await auth.signIn(email.value, password.value)) {
    await navigateTo('/hesabim')
  }
}
</script>
<template>
  <form @submit.prevent="onSubmit">
    <h1>Giriş Yap</h1>
    <MoleculesFormField label="E-posta" :error="errors.email"><AtomsVInput v-model="email" type="email" /></MoleculesFormField>
    <MoleculesFormField label="Şifre" :error="errors.password"><AtomsVInput v-model="password" type="password" /></MoleculesFormField>
    <AtomsVButton type="submit" :disabled="auth.loading.value">Giriş Yap</AtomsVButton>
    <NuxtLink to="/kayit">Hesap Oluştur</NuxtLink>
    <NuxtLink to="/sifremi-unuttum">Şifremi Unuttum</NuxtLink>
  </form>
</template>
