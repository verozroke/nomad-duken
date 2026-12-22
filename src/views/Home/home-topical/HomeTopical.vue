<template>
  <section class="home-topical" id="home-topical">
    <h2 class="home__title">Актуально</h2>
    <div class="grid">
      <router-link
        v-for="card in collections"
        :key="card.id"
        :to="{ name: 'market', query: card.query }"
        class="grid__card"
        :class="`grid__card--${card.wide}`"
      >
        <img :src="picture(card.cover)" alt="" width="400" height="400" loading="lazy" />
        <div class="grid__text">
          <h3>{{ card.title }}</h3>
          {{ card.text }}
        </div>
        <v-icon :icon="mdiArrowRight" />
      </router-link>
    </div>
  </section>
</template>

<script setup>
import { mdiArrowRight } from '@mdi/js'
import { collections } from '@/data/products'
import { picture } from '@/utils/format'
</script>

<style lang="scss" scoped>
.grid {
  display: grid;
  gap: 12px;
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 16px;

  &__card {
    display: grid;
    grid-template-columns: 104px 1fr 24px;
    align-items: center;
    gap: 16px;
    padding: 12px 16px 12px 12px;
    background: #1c1d1f;
    color: #d5d7d8;
    &:hover {
      background: #292b2d;
    }
    img {
      width: 100%;
      height: auto;
    }
    h3 {
      font-size: 22px;
      color: #fff;
    }
  }
  &__text {
    font-size: 15px;
  }
}
@media (min-width: 900px) {
  .grid {
    grid-template-columns: repeat(12, 1fr);
    gap: 16px;
    padding: 0 32px;
    &__card {
      grid-template-columns: 1fr 24px;
      padding: 32px 24px 20px;
      img {
        grid-column: 1 / -1;
        width: 280px;
        margin: 0 auto;
      }
      h3 {
        font-size: 28px;
      }
      &--6 {
        grid-column: span 6;
      }
      &--4 {
        grid-column: span 4;
      }
      &--12 {
        grid-column: span 12;
        grid-template-columns: 320px 1fr 24px;
        gap: 48px;
        padding: 20px 24px 20px 64px;
        img {
          grid-column: auto;
        }
      }
    }
  }
}
</style>
