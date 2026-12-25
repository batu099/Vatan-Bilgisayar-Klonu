import { h as defineStore } from "../server.mjs";
import { setDoc, doc, getDoc } from "firebase/firestore";
import { ref, computed } from "vue";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/hookable/dist/index.mjs";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, updateProfile, sendPasswordResetEmail, signOut } from "firebase/auth";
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
    error.value = null;
    loading.value = true;
    try {
      const fb = getFirebase();
      if (!fb || !fb.auth) {
        throw new Error("Firebase yapılandırması eksik (.env kontrol edin).");
      }
      const cred = await signInWithEmailAndPassword(fb.auth, email, password);
      const profile = {
        uid: cred.user.uid,
        email: cred.user.email ?? email,
        displayName: cred.user.displayName ?? email.split("@")[0] ?? "Kullanıcı",
        createdAt: (/* @__PURE__ */ new Date()).toISOString()
      };
      user.value = profile;
      return true;
    } catch (err) {
      error.value = err instanceof Error ? err.message : "Giriş başarısız.";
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
        throw new Error("Firebase yapılandırması eksik (.env kontrol edin).");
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
      error.value = err instanceof Error ? err.message : "Kayıt başarısız.";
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
        throw new Error("Firebase yapılandırması eksik (.env kontrol edin).");
      }
      await sendPasswordResetEmail(fb.auth, email);
      return true;
    } catch (err) {
      error.value = err instanceof Error ? err.message : "Sıfırlama e-postası gönderilemedi.";
      return false;
    } finally {
      loading.value = false;
    }
  }
  async function logout() {
    const fb = getFirebase();
    if (fb?.auth) {
      await signOut(fb.auth);
    }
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
  function getFirestoreClient() {
    return null;
  }
  function addItem(item) {
    const existing = items.value.find(
      (i) => i.productId === item.productId && (i.variantId ?? "") === (item.variantId ?? "")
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
      (i) => i.productId === productId && (i.variantId ?? "") === (variantId ?? "")
    );
    if (target) {
      target.quantity = quantity;
      void persistRemote();
    }
  }
  function removeItem(productId, variantId) {
    items.value = items.value.filter(
      (i) => !(i.productId === productId && (i.variantId ?? "") === (variantId ?? ""))
    );
    void persistRemote();
  }
  function clearCart() {
    items.value = [];
    void persistRemote();
  }
  async function syncWithUser(uid) {
    const db = getFirestoreClient();
    if (!db || !uid) return;
    syncing.value = true;
    try {
      const refDoc = doc(db, "carts", uid);
      const snap = await getDoc(refDoc);
      if (snap.exists()) {
        const remoteItems = snap.data().items ?? [];
        if (items.value.length === 0) {
          items.value = remoteItems;
        } else {
          await setDoc(refDoc, { items: items.value, updatedAt: (/* @__PURE__ */ new Date()).toISOString() }, { merge: true });
        }
      } else if (items.value.length > 0) {
        await setDoc(refDoc, { items: items.value, updatedAt: (/* @__PURE__ */ new Date()).toISOString() }, { merge: true });
      }
    } finally {
      syncing.value = false;
    }
  }
  async function persistRemote() {
    const auth = useAuthStore();
    const db = getFirestoreClient();
    if (!db || !auth.user) return;
    await setDoc(
      doc(db, "carts", auth.user.uid),
      { items: items.value, updatedAt: (/* @__PURE__ */ new Date()).toISOString() },
      { merge: true }
    );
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
export {
  useUiStore as a,
  useCartStore as b,
  useAuthStore as c,
  useToast as u
};
//# sourceMappingURL=useToast-BXdiueCd.js.map
