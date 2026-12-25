import { initializeApp, getApps, type FirebaseApp } from 'firebase/app'
import { getAuth, type Auth } from 'firebase/auth'
import { getFirestore, type Firestore } from 'firebase/firestore'

export interface FirebaseClientServices {
  app: FirebaseApp | null
  auth: Auth | null
  db: Firestore | null
  configured: boolean
}

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig().public

  const hasConfig = Boolean(
    config.firebaseApiKey &&
      config.firebaseAuthDomain &&
      config.firebaseProjectId &&
      config.firebaseAppId
  )

  if (!hasConfig) {
    const fallback: FirebaseClientServices = {
      app: null,
      auth: null,
      db: null,
      configured: false
    }
    return { provide: { firebase: fallback } }
  }

  const firebaseConfig = {
    apiKey: config.firebaseApiKey,
    authDomain: config.firebaseAuthDomain,
    projectId: config.firebaseProjectId,
    storageBucket: config.firebaseStorageBucket || undefined,
    messagingSenderId: config.firebaseMessagingSenderId || undefined,
    appId: config.firebaseAppId
  }

  const app = getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig)
  const auth = getAuth(app)
  const db = getFirestore(app)

  const services: FirebaseClientServices = {
    app,
    auth,
    db,
    configured: true
  }

  return { provide: { firebase: services } }
})
