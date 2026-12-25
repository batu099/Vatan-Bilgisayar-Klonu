<!-- components/organisms/SiteHeader.vue -->
<script setup lang="ts">
const query = ref('')
const router = useRouter()
const cart = useCartStore()
const auth = useAuthStore()
const ui = useUiStore()
const catalog = useCatalogStore()

function goSearch(q: string) {
  if (!q) return
  void router.push({ path: '/arama', query: { q } })
}
</script>
<template>
  <header class="o-header">
    <div class="o-header__top">
      <NuxtLink to="/" class="vtn-brand">VATAN BİLGİSAYAR</NuxtLink>
      <MoleculesSearchBar v-model="query" @submit="goSearch" />
      <div class="o-header__actions">
        <NuxtLink v-if="auth.isAuthenticated" to="/hesabim">Hesabım</NuxtLink>
        <NuxtLink v-else to="/giris">Giriş Yap</NuxtLink>
        <button type="button" @click="ui.openMiniCart()">Sepet ({{ cart.totalCount }})</button>
        <button type="button" class="mobile-only" @click="ui.toggleMobileMenu()">Menü</button>
      </div>
    </div>
    <nav class="o-header__nav">
      <NuxtLink v-for="cat in catalog.categories.slice(0, 8)" :key="cat.id" :to="`/kategori/${cat.slug}`">
        {{ cat.name }}
      </NuxtLink>
      <NuxtLink to="/kampanyalar">Kampanyalar</NuxtLink>
    </nav>
  </header>
</template>
