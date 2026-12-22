<script setup>
import HomeBrands from './home-brands/HomeBrands.vue'
import HomeContactUs from './home-contact-us/HomeContactUs.vue'
import HomeHero from './home-hero/HomeHero.vue'
import HomeSales from './home-sales/HomeSales.vue'
import HomeTopical from './home-topical/HomeTopical.vue'
</script>

<template>
  <div id="Home" class="home">
    <HomeHero />
    <HomeBrands />
    <HomeTopical />
    <HomeSales />
    <HomeContactUs />
  </div>
</template>

<style lang="scss">
.home {
  background: var(--ink);
  color: #fff;

  section {
    scroll-margin-top: 100px;
  }
  :focus-visible {
    outline-color: #fff;
  }
  &__title {
    padding: 56px 16px 28px;
    font-size: 32px;
    text-align: center;
  }
}
@media (min-width: 760px) {
  .home__title {
    padding: 88px 32px 40px;
    font-size: 44px;
  }
}
</style>
