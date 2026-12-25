<script setup lang="ts">
const auth = useAuth()
const ui = useUiStore()
const catalog = useCatalogStore()

onMounted(() => {
  auth.initListener()
  if (catalog.categories.length === 0) {
    void catalog.fetchMeta()
  }
})
</script>

<template>
  <div class="vtn-shell">
    <OrganismsSiteHeader />
    <main class="vtn-main">
      <slot />
    </main>
    <OrganismsSiteFooter />
    <OrganismsMiniCartDrawer />
    <OrganismsMobileMenuDrawer />
    <OrganismsQuickViewModal />
    <div class="vtn-toast-stack" aria-live="polite">
      <div
        v-for="toast in ui.toasts"
        :key="toast.id"
        class="vtn-toast"
        :class="`is-${toast.variant}`"
      >
        <span>{{ toast.text }}</span>
        <button type="button" @click="ui.removeToast(toast.id)">×</button>
      </div>
    </div>
  </div>
</template>
