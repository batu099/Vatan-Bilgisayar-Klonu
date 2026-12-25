import type { CartItem, Product, ProductVariant } from '~/types'

export function useCart() {
  const cart = useCartStore()
  const ui = useUiStore()
  const toast = useToast()

  function addProduct(product: Product, variant?: ProductVariant, quantity = 1): void {
    const unitPrice = product.price + (variant?.priceDelta ?? 0)
    const item: CartItem = {
      productId: product.id,
      variantId: variant?.id,
      title: variant ? `${product.title} (${variant.label})` : product.title,
      image: product.images[0] ?? '/images/products/placeholder.svg',
      unitPrice,
      quantity,
      brandSlug: product.brandSlug
    }
    cart.addItem(item)
    toast.success('Ürün sepete eklendi.')
    ui.openMiniCart()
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
  }
}
