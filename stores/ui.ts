import { defineStore } from 'pinia'

export type ToastVariant = 'info' | 'success' | 'warning' | 'error'

export interface ToastMessage {
  id: string
  text: string
  variant: ToastVariant
}

export const useUiStore = defineStore('ui', () => {
  const isMiniCartOpen = ref(false)
  const isMobileMenuOpen = ref(false)
  const isFilterDrawerOpen = ref(false)
  const isAuthModalOpen = ref(false)
  const isAddressModalOpen = ref(false)
  const quickViewProductId = ref<string | null>(null)
  const toasts = ref<ToastMessage[]>([])

  function openMiniCart(): void {
    isMiniCartOpen.value = true
  }

  function closeMiniCart(): void {
    isMiniCartOpen.value = false
  }

  function toggleMobileMenu(): void {
    isMobileMenuOpen.value = !isMobileMenuOpen.value
  }

  function setFilterDrawer(open: boolean): void {
    isFilterDrawerOpen.value = open
  }

  function setAuthModal(open: boolean): void {
    isAuthModalOpen.value = open
  }

  function setAddressModal(open: boolean): void {
    isAddressModalOpen.value = open
  }

  function openQuickView(productId: string): void {
    quickViewProductId.value = productId
  }

  function closeQuickView(): void {
    quickViewProductId.value = null
  }

  function pushToast(text: string, variant: ToastVariant = 'info'): string {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
    toasts.value.push({ id, text, variant })
    setTimeout(() => {
      removeToast(id)
    }, 3500)
    return id
  }

  function removeToast(id: string): void {
    toasts.value = toasts.value.filter((t) => t.id !== id)
  }

  return {
    isMiniCartOpen,
    isMobileMenuOpen,
    isFilterDrawerOpen,
    isAuthModalOpen,
    isAddressModalOpen,
    quickViewProductId,
    toasts,
    openMiniCart,
    closeMiniCart,
    toggleMobileMenu,
    setFilterDrawer,
    setAuthModal,
    setAddressModal,
    openQuickView,
    closeQuickView,
    pushToast,
    removeToast
  }
})
