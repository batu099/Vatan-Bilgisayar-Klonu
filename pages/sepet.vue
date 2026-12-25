<script setup lang="ts">
const cart = useCart()
useSeoMeta({ title: 'Sepetim' })
</script>

<template>
  <div class="vtn-container">
    <h1>Sepetim</h1>
    <MoleculesEmptyState
      v-if="cart.items.value.length === 0"
      title="Sepetiniz boş"
      description="Alışverişe devam etmek için kategorilere göz atın."
    >
      <NuxtLink to="/" class="v-btn v-btn--primary">Alışverişe Başla</NuxtLink>
    </MoleculesEmptyState>
    <template v-else>
      <MoleculesCartItemRow
        v-for="item in cart.items.value"
        :key="`${item.productId}-${item.variantId ?? ''}`"
        :item="item"
        @change-qty="cart.updateQuantity(item.productId, $event, item.variantId)"
        @remove="cart.removeItem(item.productId, item.variantId)"
      />
      <aside class="vtn-summary">
        <p>Ara Toplam: <AtomsVPrice :amount="cart.subtotal.value" /></p>
        <p>Kargo: <AtomsVPrice :amount="cart.shippingFee.value" /></p>
        <p>Genel Toplam: <AtomsVPrice :amount="cart.total.value" /></p>
        <NuxtLink to="/odeme" class="v-btn v-btn--primary">Ödemeye Geç</NuxtLink>
      </aside>
    </template>
  </div>
</template>
