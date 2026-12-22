<template>
  <section class="home-brands" id="home-brands">
    <h2 class="home__title">Бренды</h2>
    <div class="home-brands__list">
      <HomeBrandCard v-for="brand in brands" :key="brand.id" :brand="brand" />
    </div>
  </section>
</template>

<script setup>
import { brands } from '@/data/products'
import HomeBrandCard from './HomeBrandCard.vue'
</script>

<style lang="scss" scoped>
.home-brands__list {
  display: grid;
}
@media (min-width: 760px) {
  .home-brands__list {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
