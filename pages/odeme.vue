<script setup lang="ts">
import { addDoc, collection } from 'firebase/firestore'
import type { Order } from '~/types'

definePageMeta({ layout: 'checkout', middleware: 'cart-not-empty' })

const cart = useCart()
const auth = useAuth()
const toast = useToast()
const validator = useFormValidation()

const step = ref<1 | 2 | 3>(1)
const errors = ref<Record<string, string>>({})

const address = reactive({
  title: 'Ev',
  fullName: '',
  phone: '',
  city: 'Bursa',
  district: 'Nilüfer',
  streetLine: ''
})

const shippingMethod = ref<'standart' | 'hizli' | 'magaza_teslim'>('standart')

const payment = reactive({
  cardHolder: '',
  cardNumber: '',
  expiry: '',
  cvv: ''
})

function nextStep() {
  if (step.value === 1) {
    errors.value = validator.validateAddress(address)
    if (Object.keys(errors.value).length === 0) step.value = 2
    return
  }
  if (step.value === 2) {
    step.value = 3
  }
}

async function completeOrder() {
  errors.value = validator.validatePayment(payment)
  if (Object.keys(errors.value).length > 0) return

  const orderId = `ORD-${Date.now()}`
  const orderPayload: Omit<Order, 'id'> = {
    userId: auth.user.value?.uid ?? 'guest',
    createdAt: new Date().toISOString(),
    status: 'hazirlaniyor',
    items: cart.items.value.map((i) => ({
      productId: i.productId,
      title: i.title,
      image: i.image,
      quantity: i.quantity,
      unitPrice: i.unitPrice
    })),
    shippingAddress: {
      id: 'addr-temp',
      ...address,
      isDefault: true
    },
    shippingMethod: shippingMethod.value,
    paymentMasked: `**** **** **** ${payment.cardNumber.replace(/\s+/g, '').slice(-4)}`,
    subtotal: cart.subtotal.value,
    shippingFee: cart.shippingFee.value,
    total: cart.total.value
  }

  const fb = useNuxtApp().$firebase as { db: ReturnType<typeof collection> | null; configured: boolean } | undefined
  if (import.meta.client && fb?.configured && useNuxtApp().$firebase) {
    try {
      const nuxtFb = useNuxtApp().$firebase as { db: Parameters<typeof collection>[0] | null }
      if (nuxtFb.db) {
        await addDoc(collection(nuxtFb.db, 'orders'), { ...orderPayload, orderCode: orderId })
      }
    } catch {
      toast.show('Sipariş simülasyonu tamamlandı (çevrimdışı/kural notu).', 'warning')
    }
  }

  cart.clearCart()
  await navigateTo({ path: '/siparis-onay', query: { orderId } })
}
</script>

<template>
  <div class="vtn-checkout-box">
    <form v-if="step === 1" @submit.prevent="nextStep">
      <h2>Adres Bilgileri</h2>
      <MoleculesFormField label="Adres Başlığı" :error="errors.title"><AtomsVInput v-model="address.title" /></MoleculesFormField>
      <MoleculesFormField label="Ad Soyad" :error="errors.fullName"><AtomsVInput v-model="address.fullName" /></MoleculesFormField>
      <MoleculesFormField label="Telefon" :error="errors.phone"><AtomsVInput v-model="address.phone" type="tel" /></MoleculesFormField>
      <MoleculesFormField label="İl" :error="errors.city"><AtomsVInput v-model="address.city" /></MoleculesFormField>
      <MoleculesFormField label="İlçe" :error="errors.district"><AtomsVInput v-model="address.district" /></MoleculesFormField>
      <MoleculesFormField label="Açık Adres" :error="errors.streetLine"><AtomsVInput v-model="address.streetLine" /></MoleculesFormField>
      <AtomsVButton type="submit">Kargo Adımına Geç</AtomsVButton>
    </form>

    <div v-else-if="step === 2">
      <h2>Kargo Seçimi</h2>
      <label><input v-model="shippingMethod" type="radio" value="standart" /> Standart Kargo</label>
      <label><input v-model="shippingMethod" type="radio" value="hizli" /> Hızlı Teslimat</label>
      <label><input v-model="shippingMethod" type="radio" value="magaza_teslim" /> Mağazadan Teslim</label>
      <AtomsVButton @click="nextStep">Ödeme Adımına Geç</AtomsVButton>
    </div>

    <form v-else @submit.prevent="completeOrder">
      <h2>Ödeme (Simülasyon)</h2>
      <MoleculesFormField label="Kart Üzerindeki Ad" :error="errors.cardHolder"><AtomsVInput v-model="payment.cardHolder" /></MoleculesFormField>
      <MoleculesFormField label="Kart Numarası" :error="errors.cardNumber"><AtomsVInput v-model="payment.cardNumber" /></MoleculesFormField>
      <MoleculesFormField label="SKT (AA/YY)" :error="errors.expiry"><AtomsVInput v-model="payment.expiry" /></MoleculesFormField>
      <MoleculesFormField label="CVV" :error="errors.cvv"><AtomsVInput v-model="payment.cvv" /></MoleculesFormField>
      <AtomsVButton type="submit">Siparişi Tamamla</AtomsVButton>
    </form>
  </div>
</template>
