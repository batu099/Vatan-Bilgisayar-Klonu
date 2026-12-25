import { c as useAuthStore, b as useCartStore, u as useToast } from './useToast-BXdiueCd.mjs';
import { u as useFavoritesStore } from './favorites-D_sdnamA.mjs';
import { computed } from 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/vue/index.mjs';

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
      toast.success("Giri\u015F ba\u015Far\u0131l\u0131.");
    } else if (auth.error) {
      toast.error(auth.error);
    }
    return ok;
  }
  async function signUp(email, password, displayName) {
    const ok = await auth.register(email, password, displayName);
    if (ok) {
      toast.success("Hesab\u0131n\u0131z olu\u015Fturuldu.");
    } else if (auth.error) {
      toast.error(auth.error);
    }
    return ok;
  }
  async function signOutUser() {
    await auth.logout();
    toast.show("\xC7\u0131k\u0131\u015F yap\u0131ld\u0131.");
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

export { useAuth as u };
//# sourceMappingURL=useAuth-C-4IBHe_.mjs.map
