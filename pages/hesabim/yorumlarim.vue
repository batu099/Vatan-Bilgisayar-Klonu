<script setup lang="ts">
import { addDoc, collection, deleteDoc, doc, getDocs, query, where } from 'firebase/firestore'
import type { Review } from '~/types'

definePageMeta({ layout: 'account', middleware: 'auth' })

const auth = useAuth()
const toast = useToast()
const reviews = ref<Review[]>([])
const productId = ref('prd-1')
const rating = ref(5)
const comment = ref('')

function getDb() {
  if (!import.meta.client) return null
  const fb = useNuxtApp().$firebase as { db: Parameters<typeof collection>[0] | null; configured: boolean } | undefined
  return fb?.configured ? fb.db : null
}

async function loadReviews() {
  const db = getDb()
  if (!db || !auth.user.value) return
  const q = query(collection(db, 'reviews'), where('userId', '==', auth.user.value.uid))
  const snap = await getDocs(q)
  reviews.value = snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Review, 'id'>) }))
}

async function addReview() {
  if (!comment.value.trim()) return
  const db = getDb()
  if (!db || !auth.user.value) {
    toast.error('Firebase bağlantısı bulunamadı.')
    return
  }
  const payload: Omit<Review, 'id'> = {
    productId: productId.value,
    userId: auth.user.value.uid,
    userName: auth.user.value.displayName || 'Kullanıcı',
    rating: Number(rating.value),
    comment: comment.value.trim(),
    createdAt: new Date().toISOString()
  }
  const refDoc = await addDoc(collection(db, 'reviews'), payload)
  reviews.value.unshift({ id: refDoc.id, ...payload })
  comment.value = ''
  toast.success('Değerlendirme kaydedildi.')
}

async function removeReview(id: string) {
  const db = getDb()
  if (!db) return
  await deleteDoc(doc(db, 'reviews', id))
  reviews.value = reviews.value.filter((r) => r.id !== id)
}

onMounted(loadReviews)
</script>

<template>
  <div>
    <h1>Yorumlarım / Değerlendirmelerim</h1>
    <form class="vtn-form-grid" @submit.prevent="addReview">
      <MoleculesFormField label="Ürün ID"><AtomsVInput v-model="productId" /></MoleculesFormField>
      <MoleculesFormField label="Puan (1-5)"><AtomsVInput v-model="rating" type="number" /></MoleculesFormField>
      <MoleculesFormField label="Yorum"><AtomsVInput v-model="comment" /></MoleculesFormField>
      <AtomsVButton type="submit">Yorum Ekle</AtomsVButton>
    </form>

    <div class="vtn-list">
      <MoleculesReviewCard v-for="rev in reviews" :key="rev.id" :review="rev" />
      <AtomsVButton
        v-for="rev in reviews"
        :key="`del-${rev.id}`"
        variant="ghost"
        @click="removeReview(rev.id)"
      >
        Sil ({{ rev.productId }})
      </AtomsVButton>
    </div>
  </div>
</template>
