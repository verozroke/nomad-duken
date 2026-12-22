<template>
  <section id="HomeHero" class="hero">
    <div class="hero__container">
      <div class="hero__text">
        <h1 class="hero__title">NOMAD DÜKEN</h1>
        <p class="hero__about">Казахские украшения из серебра: білезік, сырға, алқа, жүзік, тұмар и шолпы от четырёх мастерских.</p>
        <v-btn to="/market" color="white" class="hero__main" size="large">Смотреть товары</v-btn>
        <ul class="hero__nav">
          <li v-for="item in nav" :key="item.title">
            <button v-if="item.block" type="button" @click="scrollDown(item.block)">{{ item.title }}</button>
            <router-link v-else :to="item.to">{{ item.title }}</router-link>
          </li>
        </ul>
      </div>
      <router-link to="/product/alqa-onirjiek" class="hero__picture">
        <img :src="picture('alqa-onirjiek')" alt="Өңіржиек, нагрудное украшение из серебра с сердоликом" width="400" height="400" />
      </router-link>
    </div>
    <div class="hero__ornament" :style="{ backgroundImage: `url('${ornament}')` }"></div>
  </section>
</template>

<script setup>
import { picture } from '@/utils/format'

const ornament = `${import.meta.env.BASE_URL}ornament.svg`

const nav = [
  { title: 'Бренды', block: 'home-brands' },
  { title: 'Новинки', to: { name: 'market', query: { only: 'new' } } },
  { title: 'Актуально', block: 'home-topical' },
  { title: 'Распродажи', block: 'home-sales' }
]

function scrollDown(blockID) {
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  document.getElementById(blockID)?.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' })
}
</script>

<style lang="scss" scoped>
.hero {
  &__container {
    display: flex;
    flex-direction: column;
    max-width: 1280px;
    margin: 0 auto;
    padding: 24px 16px 32px;
  }
  &__title {
    font: 400 clamp(46px, 14vw, 64px) / 1 var(--logo);
  }
  &__about {
    max-width: 440px;
    margin: 16px 0 24px;
    color: #d5d7d8;
  }
  &__main {
    width: 100%;
  }
  &__picture {
    display: block;
    width: min(100%, 420px);
    margin: 0 auto;
    order: -1;
    img {
      width: 100%;
      height: auto;
    }
  }
  &__nav {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
    margin-top: 8px;
    a,
    button {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      min-height: 48px;
      padding: 0 16px;
      border: 1px solid #7b8084;
      background: none;
      color: #fff;
      &:hover {
        background: #fff;
        color: var(--ink);
      }
    }
  }
  &__ornament {
    height: 64px;
    background-repeat: repeat-x;
    background-position: center;
  }
}
@media (min-width: 900px) {
  .hero {
    &__container {
      display: grid;
      grid-template-columns: 1.1fr 1fr;
      align-items: center;
      gap: 48px;
      min-height: min(calc(100vh - 172px), 720px);
      padding: 32px;
    }
    &__title {
      font-size: clamp(80px, 9.4vw, 128px);
      line-height: 0.95;
    }
    &__about {
      margin: 28px 0 32px;
      font-size: 18px;
    }
    &__main {
      width: auto;
    }
    &__nav {
      display: flex;
      flex-wrap: wrap;
      margin-top: 16px;
    }
    &__picture {
      order: 0;
      width: 100%;
    }
  }
}
</style>
