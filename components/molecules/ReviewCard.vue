<!-- components/molecules/ReviewCard.vue -->
<script setup lang="ts">
import type { Review } from '~/types'
defineProps<{ review: Review }>()
</script>
<template>
  <article class="m-review">
    <header>
      <strong>{{ review.userName }}</strong>
      <AtomsVRating :value="review.rating" />
    </header>
    <p>{{ review.comment }}</p>
  </article>
</template>
