<template>
  <div class="vtn-checkout-layout">
    <header class="vtn-checkout-header">
      <NuxtLink to="/" class="vtn-brand">VATAN</NuxtLink>
      <nav aria-label="Ödeme adımları" class="vtn-steps">
        <span>1. Sepet</span>
        <span>2. Adres & Kargo</span>
        <span>3. Ödeme</span>
        <span>4. Onay</span>
      </nav>
    </header>
    <main class="vtn-checkout-main">
      <slot />
    </main>
  </div>
</template>
