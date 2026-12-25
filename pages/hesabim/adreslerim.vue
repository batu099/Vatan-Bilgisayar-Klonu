<script setup lang="ts">
import { addDoc, collection, deleteDoc, doc, getDocs, query, where } from 'firebase/firestore'
import type { Address } from '~/types'

definePageMeta({ layout: 'account', middleware: 'auth' })

const auth = useAuth()
const toast = useToast()
const validator = useFormValidation()

const addresses = ref<Address[]>([])
const errors = ref<Record<string, string>>({})
const form = reactive({
  title: '',
  fullName: '',
  phone: '',
  city: 'Bursa',
  district: '',
  streetLine: ''
})

function getDb() {
  if (!import.meta.client) return null
  const fb = useNuxtApp().$firebase as { db: Parameters<typeof collection>[0] | null; configured: boolean } | undefined
  return fb?.configured ? fb.db : null
}

async function loadAddresses() {
  const db = getDb()
  if (!db || !auth.user.value) return
  const q = query(collection(db, 'addresses'), where('userId', '==', auth.user.value.uid))
  const snap = await getDocs(q)
  addresses.value = snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Address, 'id'>) }))
}

async function addAddress() {
  errors.value = validator.validateAddress(form)
  if (Object.keys(errors.value).length > 0) return

  const db = getDb()
  if (!db || !auth.user.value) {
    toast.error('Firebase bağlantısı bulunamadı.')
    return
  }

  const payload = {
    userId: auth.user.value.uid,
    title: form.title,
    fullName: form.fullName,
    phone: form.phone,
    city: form.city,
    district: form.district,
    neighborhood: '',
    streetLine: form.streetLine,
    isDefault: addresses.value.length === 0
  }

  const refDoc = await addDoc(collection(db, 'addresses'), payload)
  addresses.value.push({ id: refDoc.id, ...payload })
  form.title = ''
  form.streetLine = ''
  toast.success('Adres eklendi.')
}

async function removeAddress(id: string) {
  const db = getDb()
  if (!db) return
  await deleteDoc(doc(db, 'addresses', id))
  addresses.value = addresses.value.filter((a) => a.id !== id)
  toast.show('Adres silindi.')
}

onMounted(loadAddresses)
</script>

<template>
  <div>
    <h1>Adreslerim</h1>
    <form class="vtn-form-grid" @submit.prevent="addAddress">
      <MoleculesFormField label="Başlık" :error="errors.title"><AtomsVInput v-model="form.title" /></MoleculesFormField>
      <MoleculesFormField label="Ad Soyad" :error="errors.fullName"><AtomsVInput v-model="form.fullName" /></MoleculesFormField>
      <MoleculesFormField label="Telefon" :error="errors.phone"><AtomsVInput v-model="form.phone" type="tel" /></MoleculesFormField>
      <MoleculesFormField label="İl" :error="errors.city"><AtomsVInput v-model="form.city" /></MoleculesFormField>
      <MoleculesFormField label="İlçe" :error="errors.district"><AtomsVInput v-model="form.district" /></MoleculesFormField>
      <MoleculesFormField label="Açık Adres" :error="errors.streetLine"><AtomsVInput v-model="form.streetLine" /></MoleculesFormField>
      <AtomsVButton type="submit">Adres Ekle</AtomsVButton>
    </form>

    <div class="vtn-list">
      <article v-for="addr in addresses" :key="addr.id" class="vtn-card-row">
        <div>
          <strong>{{ addr.title }}</strong> — {{ addr.fullName }} ({{ addr.phone }})
          <p>{{ addr.streetLine }}, {{ addr.district }} / {{ addr.city }}</p>
        </div>
        <AtomsVButton variant="danger" @click="removeAddress(addr.id)">Sil</AtomsVButton>
      </article>
    </div>
  </div>
</template>
