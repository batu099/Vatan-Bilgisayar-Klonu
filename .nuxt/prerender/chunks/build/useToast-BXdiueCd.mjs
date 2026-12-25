import { h as defineStore } from './server.mjs';
import { setDoc, doc } from 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/firebase/firestore/dist/index.mjs';
import { ref, computed } from 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/vue/index.mjs';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, updateProfile, sendPasswordResetEmail } from 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/firebase/auth/dist/index.mjs';

const useAuthStore = defineStore("auth", () => {
  const user = ref(null);
  const loading = ref(false);
  const initialized = ref(false);
  const error = ref(null);
  const isAuthenticated = computed(() => Boolean(user.value));
  function getFirebase() {
    return null;
  }
  function initListener() {
    return;
  }
  async function login(email, password) {
    var _a, _b, _c;
    error.value = null;
    loading.value = true;
    try {
      const fb = getFirebase();
      if (!fb || !fb.auth) {
        throw new Error("Firebase yap\u0131land\u0131rmas\u0131 eksik (.env kontrol edin).");
      }
      const cred = await signInWithEmailAndPassword(fb.auth, email, password);
      const profile = {
        uid: cred.user.uid,
        email: (_a = cred.user.email) != null ? _a : email,
        displayName: (_c = (_b = cred.user.displayName) != null ? _b : email.split("@")[0]) != null ? _c : "Kullan\u0131c\u0131",
        createdAt: (/* @__PURE__ */ new Date()).toISOString()
      };
      user.value = profile;
      return true;
    } catch (err) {
      error.value = err instanceof Error ? err.message : "Giri\u015F ba\u015Far\u0131s\u0131z.";
      return false;
    } finally {
      loading.value = false;
    }
  }
  async function register(email, password, displayName) {
    error.value = null;
    loading.value = true;
    try {
      const fb = getFirebase();
      if (!fb || !fb.auth) {
        throw new Error("Firebase yap\u0131land\u0131rmas\u0131 eksik (.env kontrol edin).");
      }
      const cred = await createUserWithEmailAndPassword(fb.auth, email, password);
      await updateProfile(cred.user, { displayName });
      const profile = {
        uid: cred.user.uid,
        email,
        displayName,
        createdAt: (/* @__PURE__ */ new Date()).toISOString()
      };
      if (fb.db) {
        await setDoc(doc(fb.db, "users", cred.user.uid), profile, { merge: true });
      }
      user.value = profile;
      return true;
    } catch (err) {
      error.value = err instanceof Error ? err.message : "Kay\u0131t ba\u015Far\u0131s\u0131z.";
      return false;
    } finally {
      loading.value = false;
    }
  }
  async function resetPassword(email) {
    error.value = null;
    loading.value = true;
    try {
      const fb = getFirebase();
      if (!fb || !fb.auth) {
        throw new Error("Firebase yap\u0131land\u0131rmas\u0131 eksik (.env kontrol edin).");
      }
      await sendPasswordResetEmail(fb.auth, email);
      return true;
    } catch (err) {
      error.value = err instanceof Error ? err.message : "S\u0131f\u0131rlama e-postas\u0131 g\xF6nderilemedi.";
      return false;
    } finally {
      loading.value = false;
    }
  }
  async function logout() {
    user.value = null;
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
  };
});
const useCartStore = defineStore("cart", () => {
  const items = ref([]);
  const syncing = ref(false);
  const totalCount = computed(() => items.value.reduce((acc, item) => acc + item.quantity, 0));
  const subtotal = computed(
    () => items.value.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0)
  );
  const shippingFee = computed(() => subtotal.value === 0 || subtotal.value >= 2500 ? 0 : 79);
  const total = computed(() => subtotal.value + shippingFee.value);
  function addItem(item) {
    const existing = items.value.find(
      (i) => {
        var _a, _b;
        return i.productId === item.productId && ((_a = i.variantId) != null ? _a : "") === ((_b = item.variantId) != null ? _b : "");
      }
    );
    if (existing) {
      existing.quantity += item.quantity;
    } else {
      items.value.push({ ...item });
    }
    void persistRemote();
  }
  function updateQuantity(productId, quantity, variantId) {
    if (quantity <= 0) {
      removeItem(productId, variantId);
      return;
    }
    const target = items.value.find(
      (i) => {
        var _a;
        return i.productId === productId && ((_a = i.variantId) != null ? _a : "") === (variantId != null ? variantId : "");
      }
    );
    if (target) {
      target.quantity = quantity;
      void persistRemote();
    }
  }
  function removeItem(productId, variantId) {
    items.value = items.value.filter(
      (i) => {
        var _a;
        return !(i.productId === productId && ((_a = i.variantId) != null ? _a : "") === (variantId != null ? variantId : ""));
      }
    );
    void persistRemote();
  }
  function clearCart() {
    items.value = [];
    void persistRemote();
  }
  async function syncWithUser(uid) {
    return;
  }
  async function persistRemote() {
    useAuthStore();
    return;
  }
  return {
    items,
    syncing,
    totalCount,
    subtotal,
    shippingFee,
    total,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    syncWithUser
  };
});
const useUiStore = defineStore("ui", () => {
  const isMiniCartOpen = ref(false);
  const isMobileMenuOpen = ref(false);
  const isFilterDrawerOpen = ref(false);
  const isAuthModalOpen = ref(false);
  const isAddressModalOpen = ref(false);
  const quickViewProductId = ref(null);
  const toasts = ref([]);
  function openMiniCart() {
    isMiniCartOpen.value = true;
  }
  function closeMiniCart() {
    isMiniCartOpen.value = false;
  }
  function toggleMobileMenu() {
    isMobileMenuOpen.value = !isMobileMenuOpen.value;
  }
  function setFilterDrawer(open) {
    isFilterDrawerOpen.value = open;
  }
  function setAuthModal(open) {
    isAuthModalOpen.value = open;
  }
  function setAddressModal(open) {
    isAddressModalOpen.value = open;
  }
  function openQuickView(productId) {
    quickViewProductId.value = productId;
  }
  function closeQuickView() {
    quickViewProductId.value = null;
  }
  function pushToast(text, variant = "info") {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    toasts.value.push({ id, text, variant });
    setTimeout(() => {
      removeToast(id);
    }, 3500);
    return id;
  }
  function removeToast(id) {
    toasts.value = toasts.value.filter((t) => t.id !== id);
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
  };
});
function useToast() {
  const ui = useUiStore();
  return {
    toasts: computed(() => ui.toasts),
    show: (text, variant = "info") => ui.pushToast(text, variant),
    success: (text) => ui.pushToast(text, "success"),
    error: (text) => ui.pushToast(text, "error"),
    remove: (id) => ui.removeToast(id)
  };
}

export { useUiStore as a, useCartStore as b, useAuthStore as c, useToast as u };
//# sourceMappingURL=useToast-BXdiueCd.mjs.map
