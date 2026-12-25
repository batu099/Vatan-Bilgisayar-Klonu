<!-- components/organisms/MiniCartDrawer.vue -->
<script setup lang="ts">
const ui = useUiStore()
const cart = useCart()
</script>
<template>
  <aside v-if="ui.isMiniCartOpen" class="o-drawer">
    <div class="o-drawer__head">
      <h3>Sepetim ({{ cart.totalCount.value }})</h3>
      <button type="button" @click="ui.closeMiniCart()">×</button>
    </div>
    <div v-if="cart.items.value.length === 0">Sepetiniz boş.</div>
    <MoleculesCartItemRow
      v-for="item in cart.items.value"
      :key="`${item.productId}-${item.variantId ?? ''}`"
      :item="item"
      @change-qty="cart.updateQuantity(item.productId, $event, item.variantId)"
      @remove="cart.removeItem(item.productId, item.variantId)"
    />
    <div class="o-drawer__foot">
      <AtomsVPrice :amount="cart.subtotal.value" />
      <NuxtLink to="/sepet" class="v-btn v-btn--primary" @click="ui.closeMiniCart()">Sepete Git</NuxtLink>
    </div>
  </aside>
</template>
