import { h as defineStore } from "../server.mjs";
import { getDoc, doc, setDoc } from "firebase/firestore";
import { ref } from "vue";
import "C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/hookable/dist/index.mjs";
import { c as useAuthStore } from "./useToast-BXdiueCd.js";
const useFavoritesStore = defineStore("favorites", () => {
  const productIds = ref([]);
  function getFirestoreClient() {
    return null;
  }
  function isFavorite(productId) {
    return productIds.value.includes(productId);
  }
  function toggleFavorite(productId) {
    if (isFavorite(productId)) {
      productIds.value = productIds.value.filter((id) => id !== productId);
    } else {
      productIds.value.push(productId);
    }
    void persistRemote();
  }
  async function loadUserFavorites(uid) {
    const db = getFirestoreClient();
    if (!db) return;
    const snap = await getDoc(doc(db, "favorites", uid));
    if (snap.exists()) {
      productIds.value = snap.data().productIds ?? [];
    }
  }
  async function persistRemote() {
    const auth = useAuthStore();
    const db = getFirestoreClient();
    if (!db || !auth.user) return;
    await setDoc(
      doc(db, "favorites", auth.user.uid),
      { productIds: productIds.value, updatedAt: (/* @__PURE__ */ new Date()).toISOString() },
      { merge: true }
    );
  }
  return {
    productIds,
    isFavorite,
    toggleFavorite,
    loadUserFavorites
  };
});
export {
  useFavoritesStore as u
};
//# sourceMappingURL=favorites-D_sdnamA.js.map
