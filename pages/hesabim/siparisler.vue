<script setup lang="ts">
import { collection, getDocs, query, where } from 'firebase/firestore'
import type { Order } from '~/types'

definePageMeta({ layout: 'account', middleware: 'auth' })
const auth = useAuth()
const orders = ref<Order[]>([])

onMounted(async () => {
  const fb = useNuxtApp().$firebase as { db: Parameters<typeof collection>[0] | null; configured: boolean } | undefined
  if (!fb?.configured || !fb.db || !auth.user.value) return
  const q = query(collection(fb.db, 'orders'), where('userId', '==', auth.user.value.uid))
  const snap = await getDocs(q)
  orders.value = snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Order, 'id'>) }))
})
</script>
<template>
  <div>
    <h1>Siparişlerim</h1>
    <MoleculesEmptyState v-if="orders.length === 0" title="Henüz sipariş yok" description="Tamamlanan siparişleriniz burada görünür." />
    <article v-for="o in orders" :key="o.id" class="vtn-order-card">
      <strong>{{ o.id }}</strong> — <span>{{ o.status }}</span> — <AtomsVPrice :amount="o.total" />
    </article>
  </div>
</template>
