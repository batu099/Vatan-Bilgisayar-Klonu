export default defineNuxtRouteMiddleware(() => {
  if (!import.meta.client) return
  const auth = useAuthStore()
  if (auth.initialized && auth.isAuthenticated) {
    return navigateTo('/hesabim')
  }
})
