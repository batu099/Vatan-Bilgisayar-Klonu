<!-- components/organisms/HeroCarousel.vue -->
<script setup lang="ts">
import type { Banner } from '~/types'
const props = defineProps<{ banners: Banner[] }>()
const activeIndex = ref(0)
const current = computed(() => props.banners[activeIndex.value])
</script>
<template>
  <section v-if="current" class="o-hero">
    <AtomsVImage :src="current.imageUrl" :alt="current.title" aspect="16 / 5" />
    <div class="o-hero__overlay">
      <h1>{{ current.title }}</h1>
      <p>{{ current.subtitle }}</p>
      <NuxtLink :to="current.ctaHref" class="v-btn v-btn--primary">{{ current.ctaLabel }}</NuxtLink>
    </div>
  </section>
</template>
