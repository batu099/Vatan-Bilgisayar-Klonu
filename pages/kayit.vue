<!-- pages/kayit.vue -->
<script setup lang="ts">
definePageMeta({ layout: 'auth', middleware: 'guest' })
const auth = useAuth()
const validator = useFormValidation()
const displayName = ref('')
const email = ref('')
const password = ref('')
const errors = ref<Record<string, string>>({})

async function onSubmit() {
  errors.value = validator.validateAuth(
    { displayName: displayName.value, email: email.value, password: password.value },
    true
  )
  if (Object.keys(errors.value).length > 0) return

  const ok = await auth.signUp(email.value, password.value, displayName.value)
  if (ok) {
    await navigateTo('/hesabim')
  }
}
</script>

<template>
  <form @submit.prevent="onSubmit">
    <h1>Kayıt Ol</h1>

    <p v-if="auth.error.value" class="error-text">
      {{ auth.error.value }}
    </p>

    <MoleculesFormField label="Ad Soyad" :error="errors.displayName">
      <AtomsVInput v-model="displayName" />
    </MoleculesFormField>

    <MoleculesFormField label="E-posta" :error="errors.email">
      <AtomsVInput v-model="email" type="email" />
    </MoleculesFormField>

    <MoleculesFormField label="Şifre" :error="errors.password">
      <AtomsVInput v-model="password" type="password" />
    </MoleculesFormField>

    <AtomsVButton type="submit" :disabled="auth.loading.value">
      {{ auth.loading.value ? 'Kaydediliyor...' : 'Kayıt Ol' }}
    </AtomsVButton>
  </form>
</template>
