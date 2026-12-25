export default defineNuxtRouteMiddleware(() => {
  if (!import.meta.client) return
  const cart = useCartStore()
  if (cart.totalCount === 0) {
    return navigateTo('/sepet')
  }
})
