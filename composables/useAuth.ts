export function useAuth() {
  const auth = useAuthStore()
  const cart = useCartStore()
  const favorites = useFavoritesStore()
  const toast = useToast()

  async function signIn(email: string, password: string): Promise<boolean> {
    const ok = await auth.login(email, password)
    if (ok && auth.user) {
      await Promise.all([
        cart.syncWithUser(auth.user.uid),
        favorites.loadUserFavorites(auth.user.uid)
      ])
      toast.success('Giriş başarılı.')
    } else if (auth.error) {
      toast.error(auth.error)
    }
    return ok
  }

  async function signUp(email: string, password: string, displayName: string): Promise<boolean> {
    const ok = await auth.register(email, password, displayName)
    if (ok) {
      toast.success('Hesabınız oluşturuldu.')
    } else if (auth.error) {
      toast.error(auth.error)
    }
    return ok
  }

  async function signOutUser(): Promise<void> {
    await auth.logout()
    toast.show('Çıkış yapıldı.')
  }

  return {
    user: computed(() => auth.user),
    loading: computed(() => auth.loading),
    error: computed(() => auth.error),
    isAuthenticated: computed(() => auth.isAuthenticated),
    initListener: auth.initListener,
    signIn,
    signUp,
    resetPassword: auth.resetPassword,
    signOutUser
  }
}
