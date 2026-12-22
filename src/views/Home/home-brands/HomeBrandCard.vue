<template>
  <router-link :to="{ name: 'market', query: { brand: brand.id } }" class="card" :style="{ backgroundColor: brand.color }">
    <img class="card__picture" :src="picture(brand.cover)" alt="" width="400" height="400" loading="lazy" />
    <div class="card__text">
      <h3 class="card__title">{{ brand.title }}</h3>
      <p>{{ brand.city }}. {{ brand.text }}</p>
      <span class="card__button">Смотреть</span>
    </div>
  </router-link>
</template>

<script setup>
import { picture } from '@/utils/format'

defineProps({ brand: { type: Object, required: true } })
</script>

<style lang="scss" scoped>
.card {
  display: grid;
  grid-template-columns: 2fr 3fr;
  align-items: center;
  gap: 16px;
  padding: 24px 16px;
  overflow: hidden;
  color: #fff;

  &__picture {
    width: 100%;
    height: auto;
    transition: transform 0.3s ease;
  }
  &:hover &__picture {
    transform: scale(1.05);
  }
  &__title {
    font-size: 30px;
  }
  p {
    margin: 6px 0 14px;
    font-size: 15px;
  }
  &__button {
    display: inline-flex;
    align-items: center;
    height: 44px;
    padding: 0 20px;
    border: 1px solid #fff;
  }
  &:hover &__button {
    background: #fff;
    color: var(--ink);
  }
}
@media (min-width: 1000px) {
  .card {
    grid-template-columns: 1fr 1fr;
    gap: 32px;
    min-height: 440px;
    padding: 40px;
    &__title {
      font-size: 48px;
    }
  }
}
</style>
