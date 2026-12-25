import { defineStore } from 'pinia'
import { doc, getDoc, setDoc } from 'firebase/firestore'

export const useFavoritesStore = defineStore('favorites', () => {
  const productIds = ref<string[]>([])

  function getFirestoreClient() {
    if (!import.meta.client) return null
    const fb = useNuxtApp().$firebase as {
      db: ReturnType<typeof getFirestore> | null
      configured: boolean
    } | undefined
    return fb && fb.configured ? fb.db : null
  }

  function isFavorite(productId: string): boolean {
    return productIds.value.includes(productId)
  }

  function toggleFavorite(productId: string): void {
    if (isFavorite(productId)) {
      productIds.value = productIds.value.filter((id) => id !== productId)
    } else {
      productIds.value.push(productId)
    }
    void persistRemote()
  }

  async function loadUserFavorites(uid: string): Promise<void> {
    const db = getFirestoreClient()
    if (!db) return
    const snap = await getDoc(doc(db, 'favorites', uid))
    if (snap.exists()) {
      productIds.value = (snap.data().productIds as string[] | undefined) ?? []
    }
  }

  async function persistRemote(): Promise<void> {
    const auth = useAuthStore()
    const db = getFirestoreClient()
    if (!db || !auth.user) return
    await setDoc(
      doc(db, 'favorites', auth.user.uid),
      { productIds: productIds.value, updatedAt: new Date().toISOString() },
      { merge: true }
    )
  }

  return {
    productIds,
    isFavorite,
    toggleFavorite,
    loadUserFavorites
  }
})
