<script setup lang="ts">
definePageMeta({ layout: 'checkout' })
const route = useRoute()
const orderId = computed(() => String(route.query.orderId || 'ORD-DEMO'))
</script>

<template>
  <div class="vtn-checkout-box">
    <h1>Siparişiniz Alındı</h1>
    <p>Sipariş Numarası: <strong>{{ orderId }}</strong></p>
    <NuxtLink to="/hesabim/siparisler" class="v-btn v-btn--primary">Siparişlerime Git</NuxtLink>
  </div>
</template>
