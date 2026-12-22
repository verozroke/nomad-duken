<template>
  <header class="header">
    <div class="header__main">
      <router-link to="/" class="header__title" aria-label="Nomad Düken, на главную">
        <img :src="logo" alt="" width="124" height="30" /> DÜKEN
      </router-link>
      <div class="header__actions">
        <router-link :to="{ name: 'market', query: { find: '1' } }" class="header__icon" aria-label="Поиск">
          <v-icon :icon="mdiMagnify" />
        </router-link>
        <router-link to="/favorites" class="header__icon" :aria-label="`Избранное, ${favorites.ids.length}`">
          <v-icon :icon="mdiHeartOutline" />
          <span v-if="favorites.ids.length" class="header__count">{{ favorites.ids.length }}</span>
        </router-link>
        <router-link to="/cart" class="header__icon" :aria-label="`Корзина, ${cart.count}`">
          <v-icon :icon="mdiShoppingOutline" />
          <span v-if="cart.count" class="header__count">{{ cart.count }}</span>
        </router-link>
      </div>
    </div>
    <nav class="header__nav" aria-label="Категории">
      <ul>
        <li v-for="item in links" :key="item.title">
          <router-link :to="item.to" :class="{ active: item.active }">{{ item.title }}</router-link>
        </li>
      </ul>
    </nav>
  </header>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { mdiHeartOutline, mdiMagnify, mdiShoppingOutline } from '@mdi/js'
import { categories } from '@/data/products'
import { useCartStore } from '@/stores/cart'
import { useFavoritesStore } from '@/stores/favorites'

const logo = `${import.meta.env.BASE_URL}img/logo.png`
const route = useRoute()
const cart = useCartStore()
const favorites = useFavoritesStore()

const links = computed(() => [
  { title: 'Все товары', to: '/market', active: route.name === 'market' && !route.query.category },
  ...categories.map(({ id, title }) => ({
    title,
    to: { name: 'market', query: { category: id } },
    active: route.name === 'market' && route.query.category === id
  }))
])
</script>

<style lang="scss" scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 10;
  background: var(--ink);
  color: #fff;

  &__main {
    display: flex;
    align-items: center;
    justify-content: space-between;
    max-width: 1280px;
    height: 56px;
    margin: 0 auto;
    padding: 0 8px 0 16px;
  }
  &__title {
    display: flex;
    align-items: center;
    gap: 0.4em;
    min-height: 44px;
    font: 24px/1 var(--logo);
    img {
      width: auto;
      height: 26px;
    }
  }
  &__actions {
    display: flex;
  }
  &__icon {
    position: relative;
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
  }
  &__count {
    position: absolute;
    top: 4px;
    right: 2px;
    min-width: 18px;
    padding: 0 4px;
    border-radius: 9px;
    background: var(--accent);
    font: 500 12px/18px var(--head);
    text-align: center;
  }
  &__nav {
    overflow-x: auto;
    scrollbar-width: none;
    &::-webkit-scrollbar {
      display: none;
    }
    ul {
      display: flex;
      width: max-content;
      margin: 0 auto;
      padding: 0 8px;
    }
    a {
      display: flex;
      align-items: center;
      height: 44px;
      padding: 0 10px;
      font-size: 15px;
      white-space: nowrap;
      color: #c9ccce;
      &:hover,
      &.active {
        color: #fff;
      }
      &.active {
        text-decoration: underline;
        text-decoration-thickness: 2px;
        text-underline-offset: 8px;
      }
    }
  }
}
.header :focus-visible {
  outline-color: #fff;
  outline-offset: -3px;
}

@media (min-width: 760px) {
  .header__main {
    height: 64px;
    padding: 0 20px 0 32px;
  }
  .header__title img {
    height: 30px;
  }
  .header__nav a {
    padding: 0 16px;
  }
}
</style>
