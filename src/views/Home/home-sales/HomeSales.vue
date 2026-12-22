<template>
  <section class="home-sales" id="home-sales">
    <h2 class="home__title">Распродажи</h2>
    <v-carousel hide-delimiters :height="mobile ? 560 : 440" class="sales">
      <template #prev="{ props }">
        <button type="button" class="sales__arrow" aria-label="Предыдущий товар" @click="props.onClick"><v-icon :icon="mdiArrowLeft" /></button>
      </template>
      <template #next="{ props }">
        <button type="button" class="sales__arrow" aria-label="Следующий товар" @click="props.onClick"><v-icon :icon="mdiArrowRight" /></button>
      </template>
      <v-carousel-item v-for="product in sales" :key="product.id">
        <div class="sales__slide">
          <img :src="picture(product.id)" alt="" width="400" height="400" />
          <div class="sales__text">
            <h3>{{ product.title }}</h3>
            <p>{{ product.type }}, {{ byId(brands, product.brand).title }}</p>
            <p class="sales__price">
              <b>{{ money(product.price) }}</b> <s>{{ money(product.oldPrice) }}</s>
            </p>
            <v-btn :to="`/product/${product.id}`" color="white">Подробнее</v-btn>
          </div>
        </div>
      </v-carousel-item>
    </v-carousel>
    <div class="home-sales__all">
      <router-link :to="{ name: 'market', query: { only: 'sale' } }" class="link">Все товары со скидкой, {{ sales.length }}</router-link>
    </div>
  </section>
</template>

<script setup>
import { mdiArrowLeft, mdiArrowRight } from '@mdi/js'
import { useDisplay } from 'vuetify'
import { brands, byId, products } from '@/data/products'
import { money, picture } from '@/utils/format'

const { mobile } = useDisplay()
const sales = products.filter((product) => product.oldPrice)
</script>

<style lang="scss" scoped>
.sales {
  max-width: 1080px;
  margin: 0 auto;

  &__arrow {
    pointer-events: auto;
    display: grid;
    place-items: center;
    width: 48px;
    height: 48px;
    background: var(--ink);
    border: 1px solid #7b8084;
    color: #fff;
  }
  &__slide {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 16px;
    height: 100%;
    padding: 0 16px;
    text-align: center;
    img {
      width: min(74vw, 300px);
      height: auto;
    }
  }
  h3 {
    font-size: 32px;
  }
  &__price {
    margin: 8px 0 16px;
    font-size: 20px;
    b {
      font-weight: 500;
    }
    s {
      margin-left: 8px;
      font-size: 16px;
      color: #b6babd;
    }
  }
}
.home-sales__all {
  padding-top: 16px;
  text-align: center;
}
@media (min-width: 1280px) {
  .sales__slide {
    flex-direction: row;
    gap: 64px;
    text-align: left;
    img {
      width: 380px;
    }
    h3 {
      font-size: 44px;
    }
  }
}
</style>
