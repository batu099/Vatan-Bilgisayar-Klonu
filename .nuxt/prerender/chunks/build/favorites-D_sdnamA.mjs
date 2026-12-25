import { h as defineStore } from './server.mjs';
import { ref } from 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/vue/index.mjs';
import { c as useAuthStore } from './useToast-BXdiueCd.mjs';

const useFavoritesStore = defineStore("favorites", () => {
  const productIds = ref([]);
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
    return;
  }
  async function persistRemote() {
    useAuthStore();
    return;
  }
  return {
    productIds,
    isFavorite,
    toggleFavorite,
    loadUserFavorites
  };
});

export { useFavoritesStore as u };
//# sourceMappingURL=favorites-D_sdnamA.mjs.map
