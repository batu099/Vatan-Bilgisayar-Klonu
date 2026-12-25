import { c as useAuthStore, b as useCartStore, u as useToast } from "./useToast-BXdiueCd.js";
import { u as useFavoritesStore } from "./favorites-D_sdnamA.js";
import { computed } from "vue";
function useAuth() {
  const auth = useAuthStore();
  const cart = useCartStore();
  const favorites = useFavoritesStore();
  const toast = useToast();
  async function signIn(email, password) {
    const ok = await auth.login(email, password);
    if (ok && auth.user) {
      await Promise.all([
        cart.syncWithUser(auth.user.uid),
        favorites.loadUserFavorites(auth.user.uid)
      ]);
      toast.success("Giriş başarılı.");
    } else if (auth.error) {
      toast.error(auth.error);
    }
    return ok;
  }
  async function signUp(email, password, displayName) {
    const ok = await auth.register(email, password, displayName);
    if (ok) {
      toast.success("Hesabınız oluşturuldu.");
    } else if (auth.error) {
      toast.error(auth.error);
    }
    return ok;
  }
  async function signOutUser() {
    await auth.logout();
    toast.show("Çıkış yapıldı.");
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
  };
}
export {
  useAuth as u
};
//# sourceMappingURL=useAuth-C-4IBHe_.js.map
