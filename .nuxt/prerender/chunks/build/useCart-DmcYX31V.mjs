import { b as useCartStore, a as useUiStore, u as useToast } from './useToast-BXdiueCd.mjs';
import { computed } from 'file://C:/Users/batu/Desktop/vatan-bilgisayar-clone/node_modules/vue/index.mjs';

function useCart() {
  const cart = useCartStore();
  const ui = useUiStore();
  const toast = useToast();
  function addProduct(product, variant, quantity = 1) {
    var _a, _b;
    const unitPrice = product.price + ((_a = variant == null ? void 0 : variant.priceDelta) != null ? _a : 0);
    const item = {
      productId: product.id,
      variantId: variant == null ? void 0 : variant.id,
      title: variant ? `${product.title} (${variant.label})` : product.title,
      image: (_b = product.images[0]) != null ? _b : "/images/products/placeholder.svg",
      unitPrice,
      quantity,
      brandSlug: product.brandSlug
    };
    cart.addItem(item);
    toast.success("\xDCr\xFCn sepete eklendi.");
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

export { useCart as u };
//# sourceMappingURL=useCart-DmcYX31V.mjs.map
