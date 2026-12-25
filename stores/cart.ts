import { defineStore } from 'pinia'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import type { CartItem } from '~/types'

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])
  const syncing = ref(false)

  const totalCount = computed(() => items.value.reduce((acc, item) => acc + item.quantity, 0))
  const subtotal = computed(() =>
    items.value.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0)
  )
  const shippingFee = computed(() => (subtotal.value === 0 || subtotal.value >= 2500 ? 0 : 79))
  const total = computed(() => subtotal.value + shippingFee.value)

  function getFirestoreClient() {
    if (!import.meta.client) return null
    const fb = useNuxtApp().$firebase as {
      db: ReturnType<typeof getFirestore> | null
      configured: boolean
    } | undefined
    return fb && fb.configured ? fb.db : null
  }

  function addItem(item: CartItem): void {
    const existing = items.value.find(
      (i) => i.productId === item.productId && (i.variantId ?? '') === (item.variantId ?? '')
    )
    if (existing) {
      existing.quantity += item.quantity
    } else {
      items.value.push({ ...item })
    }
    void persistRemote()
  }

  function updateQuantity(productId: string, quantity: number, variantId?: string): void {
    if (quantity <= 0) {
      removeItem(productId, variantId)
      return
    }
    const target = items.value.find(
      (i) => i.productId === productId && (i.variantId ?? '') === (variantId ?? '')
    )
    if (target) {
      target.quantity = quantity
      void persistRemote()
    }
  }

  function removeItem(productId: string, variantId?: string): void {
    items.value = items.value.filter(
      (i) => !(i.productId === productId && (i.variantId ?? '') === (variantId ?? ''))
    )
    void persistRemote()
  }

  function clearCart(): void {
    items.value = []
    void persistRemote()
  }

  async function syncWithUser(uid: string | null): Promise<void> {
    const db = getFirestoreClient()
    if (!db || !uid) return
    syncing.value = true
    try {
      const refDoc = doc(db, 'carts', uid)
      const snap = await getDoc(refDoc)
      if (snap.exists()) {
        const remoteItems = (snap.data().items as CartItem[] | undefined) ?? []
        if (items.value.length === 0) {
          items.value = remoteItems
        } else {
          await setDoc(refDoc, { items: items.value, updatedAt: new Date().toISOString() }, { merge: true })
        }
      } else if (items.value.length > 0) {
        await setDoc(refDoc, { items: items.value, updatedAt: new Date().toISOString() }, { merge: true })
      }
    } finally {
      syncing.value = false
    }
  }

  async function persistRemote(): Promise<void> {
    const auth = useAuthStore()
    const db = getFirestoreClient()
    if (!db || !auth.user) return
    await setDoc(
      doc(db, 'carts', auth.user.uid),
      { items: items.value, updatedAt: new Date().toISOString() },
      { merge: true }
    )
  }

  return {
    items,
    syncing,
    totalCount,
    subtotal,
    shippingFee,
    total,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    syncWithUser
  }
})
