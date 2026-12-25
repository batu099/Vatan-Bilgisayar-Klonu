<!-- components/organisms/MobileMenuDrawer.vue -->
<script setup lang="ts">
const ui = useUiStore()
const catalog = useCatalogStore()
</script>
<template>
  <aside v-if="ui.isMobileMenuOpen" class="o-drawer">
    <div class="o-drawer__head">
      <h3>Kategoriler</h3>
      <button type="button" @click="ui.toggleMobileMenu()">×</button>
    </div>
    <NuxtLink
      v-for="cat in catalog.categories"
      :key="cat.id"
      :to="`/kategori/${cat.slug}`"
      @click="ui.toggleMobileMenu()"
    >
      {{ cat.name }}
    </NuxtLink>
  </aside>
</template>
