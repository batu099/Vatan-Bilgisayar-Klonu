<script setup lang="ts">
import type { ApiResponse, Brand, Product } from '~/types'

const route = useRoute()
const config = useRuntimeConfig().public
const slug = computed(() => String(route.params.slug || ''))

const { data } = await useAsyncData(`brand-${slug.value}`, () =>
  $fetch<ApiResponse<{ brand: Brand; products: Product[] }>>(`${config.apiBaseUrl}/brands/${slug.value}`)
)

useSeoMeta({ title: data.value?.data.brand.name ?? 'Marka' })
</script>

<template>
  <div class="vtn-container">
    <h1>{{ data?.data.brand.name ?? 'Marka' }}</h1>
    <OrganismsProductGrid :products="data?.data.products ?? []" />
  </div>
</template>
