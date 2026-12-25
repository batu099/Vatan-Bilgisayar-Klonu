import { b as useCartStore, a as useUiStore, u as useToast } from "./useToast-BXdiueCd.js";
import { computed } from "vue";
function useCart() {
  const cart = useCartStore();
  const ui = useUiStore();
  const toast = useToast();
  function addProduct(product, variant, quantity = 1) {
    const unitPrice = product.price + (variant?.priceDelta ?? 0);
    const item = {
      productId: product.id,
      variantId: variant?.id,
      title: variant ? `${product.title} (${variant.label})` : product.title,
      image: product.images[0] ?? "/images/products/placeholder.svg",
      unitPrice,
      quantity,
      brandSlug: product.brandSlug
    };
    cart.addItem(item);
    toast.success("Ürün sepete eklendi.");
    ui.openMiniCart();
  }
  return {
    items: computed(() => cart.items),
    totalCount: computed(() => cart.totalCount),
    subtotal: computed(() => cart.subtotal),
    shippingFee: computed(() => cart.shippingFee),
    total: computed(() => cart.total),
    addProduct,
    updateQuantity: cart.updateQuantity,
    removeItem: cart.removeItem,
    clearCart: cart.clearCart,
    syncWithUser: cart.syncWithUser
  };
}
export {
  useCart as u
};
//# sourceMappingURL=useCart-DmcYX31V.js.map
