import type { ToastVariant } from '~/stores/ui'

export function useToast() {
  const ui = useUiStore()
  return {
    toasts: computed(() => ui.toasts),
    show: (text: string, variant: ToastVariant = 'info') => ui.pushToast(text, variant),
    success: (text: string) => ui.pushToast(text, 'success'),
    error: (text: string) => ui.pushToast(text, 'error'),
    remove: (id: string) => ui.removeToast(id)
  }
}
