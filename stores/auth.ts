import { defineStore } from 'pinia'
import {
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  type Auth,
  type Unsubscribe
} from 'firebase/auth'
import { doc, getDoc, getFirestore, setDoc, type Firestore } from 'firebase/firestore'
import type { UserProfile } from '~/types'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<UserProfile | null>(null)
  const loading = ref(false)
  const initialized = ref(false)
  const error = ref<string | null>(null)
  let unsubscribeAuth: Unsubscribe | null = null

  const isAuthenticated = computed(() => Boolean(user.value))

    function getFirebase() {
    if (!import.meta.client) return null
    const nuxtApp = useNuxtApp()
    const fb = nuxtApp.$firebase as {
      auth: Auth | null
      db: Firestore | null
      configured: boolean
    } | undefined
    return fb && fb.configured ? fb : null
  }


  function initListener(): void {
    if (!import.meta.client || unsubscribeAuth) return
    const fb = getFirebase()
    if (!fb || !fb.auth) {
      initialized.value = true
      return
    }

    unsubscribeAuth = onAuthStateChanged(fb.auth, async (firebaseUser) => {
      if (!firebaseUser) {
        user.value = null
        initialized.value = true
        return
      }

      const fallbackProfile: UserProfile = {
        uid: firebaseUser.uid,
        email: firebaseUser.email ?? '',
        displayName: firebaseUser.displayName ?? 'Vatan Kullanıcısı',
        createdAt: new Date().toISOString()
      }

      if (fb.db) {
        try {
          const snap = await getDoc(doc(fb.db, 'users', firebaseUser.uid))
          user.value = snap.exists() ? (snap.data() as UserProfile) : fallbackProfile
        } catch {
          user.value = fallbackProfile
        }
      } else {
        user.value = fallbackProfile
      }
      initialized.value = true
    })
  }

  async function login(email: string, password: string): Promise<boolean> {
    error.value = null
    loading.value = true
    try {
      const fb = getFirebase()
      if (!fb || !fb.auth) {
        throw new Error('Firebase yapılandırması eksik (.env kontrol edin).')
      }
      const cred = await signInWithEmailAndPassword(fb.auth, email, password)
      const profile: UserProfile = {
        uid: cred.user.uid,
        email: cred.user.email ?? email,
        displayName: cred.user.displayName ?? email.split('@')[0] ?? 'Kullanıcı',
        createdAt: new Date().toISOString()
      }
      user.value = profile
      return true
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Giriş başarısız.'
      return false
    } finally {
      loading.value = false
    }
  }

  async function register(email: string, password: string, displayName: string): Promise<boolean> {
    error.value = null
    loading.value = true
    try {
      const fb = getFirebase()
      if (!fb || !fb.auth) {
        throw new Error('Firebase yapılandırması eksik (.env kontrol edin).')
      }
      const cred = await createUserWithEmailAndPassword(fb.auth, email, password)
      await updateProfile(cred.user, { displayName })

      const profile: UserProfile = {
        uid: cred.user.uid,
        email,
        displayName,
        createdAt: new Date().toISOString()
      }

      if (fb.db) {
        await setDoc(doc(fb.db, 'users', cred.user.uid), profile, { merge: true })
      }
      user.value = profile
      return true
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Kayıt başarısız.'
      return false
    } finally {
      loading.value = false
    }
  }

  async function resetPassword(email: string): Promise<boolean> {
    error.value = null
    loading.value = true
    try {
      const fb = getFirebase()
      if (!fb || !fb.auth) {
        throw new Error('Firebase yapılandırması eksik (.env kontrol edin).')
      }
      await sendPasswordResetEmail(fb.auth, email)
      return true
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Sıfırlama e-postası gönderilemedi.'
      return false
    } finally {
      loading.value = false
    }
  }

  async function logout(): Promise<void> {
    const fb = getFirebase()
    if (fb?.auth) {
      await signOut(fb.auth)
    }
    user.value = null
  }

  return {
    user,
    loading,
    initialized,
    error,
    isAuthenticated,
    initListener,
    login,
    register,
    resetPassword,
    logout
  }
})
