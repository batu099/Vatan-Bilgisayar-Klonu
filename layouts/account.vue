<script setup lang="ts">
const auth = useAuth()
onMounted(() => auth.initListener())
</script>

<template>
  <div class="vtn-shell">
    <OrganismsSiteHeader />
    <div class="vtn-account-grid">
      <aside class="vtn-account-nav">
        <NuxtLink to="/hesabim">Profilim</NuxtLink>
        <NuxtLink to="/hesabim/siparisler">Siparişlerim</NuxtLink>
        <NuxtLink to="/hesabim/adreslerim">Adreslerim</NuxtLink>
        <NuxtLink to="/hesabim/favorilerim">Favorilerim</NuxtLink>
        <NuxtLink to="/hesabim/yorumlarim">Yorumlarım</NuxtLink>
        <button type="button" @click="auth.signOutUser()">Çıkış Yap</button>
      </aside>
      <main class="vtn-account-content">
        <slot />
      </main>
    </div>
    <OrganismsSiteFooter />
  </div>
</template>
