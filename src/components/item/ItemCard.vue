<template>
  <article class="item">
    <router-link :to="`/product/${product.id}`" class="item__link">
      <span class="item__picture">
        <img :src="picture(product.id)" alt="" width="400" height="400" loading="lazy" :class="{ 'item__sold-out': !product.stock }" />
        <span v-if="note" class="item__note">{{ note }}</span>
      </span>
      <h3 class="item__title">{{ product.title }}</h3>
      <span class="item__type">{{ product.type }}</span>
      <span class="item__price">
        <b>{{ money(product.price) }}</b>
        <s v-if="product.oldPrice"><span class="sr">Раньше </span>{{ money(product.oldPrice) }}</s>
      </span>
    </router-link>
    <button
      type="button"
      class="item__heart"
      :aria-pressed="favorites.has(product.id)"
      :aria-label="favorites.has(product.id) ? `Убрать «${product.title}» из избранного` : `Добавить «${product.title}» в избранное`"
      @click="favorites.toggle(product.id)"
    >
      <v-icon :icon="favorites.has(product.id) ? mdiHeart : mdiHeartOutline" />
    </button>
  </article>
</template>

<script setup>
import { computed } from 'vue'
import { mdiHeart, mdiHeartOutline } from '@mdi/js'
import { isNew } from '@/data/products'
import { useFavoritesStore } from '@/stores/favorites'
import { money, picture } from '@/utils/format'

const props = defineProps({ product: { type: Object, required: true } })
const favorites = useFavoritesStore()

const note = computed(() => {
  const { stock, price, oldPrice } = props.product
  if (!stock) return 'Нет в наличии'
  if (oldPrice) return `−${Math.round((1 - price / oldPrice) * 100)}%`
  return isNew(props.product) ? 'Новинка' : ''
})
</script>

<style lang="scss" scoped>
.item {
  position: relative;
  &__link {
    display: flex;
    flex-direction: column;
  }
  &__picture {
    position: relative;
    display: block;
    padding: 8%;
    margin-bottom: 12px;
    background: var(--paper);
    img {
      width: 100%;
      height: auto;
      transition: transform 0.25s ease;
    }
  }
  &__link:hover img {
    transform: scale(1.04);
  }
  &__sold-out {
    opacity: 0.45;
  }
  &__note {
    position: absolute;
    left: 0;
    bottom: 0;
    padding: 4px 8px;
    background: var(--ink);
    color: #fff;
    font-size: 13px;
  }
  &__title {
    font-size: 20px;
  }
  &__type {
    font-size: 14px;
    line-height: 1.4;
    color: var(--muted);
  }
  &__price {
    display: flex;
    flex-wrap: wrap;
    gap: 0 8px;
    margin-top: 6px;
    b {
      font-weight: 500;
    }
    s {
      color: var(--muted);
      font-size: 14px;
      line-height: 24px;
    }
  }
  &__heart {
    position: absolute;
    top: 0;
    right: 0;
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    background: none;
    border: 0;
    &[aria-pressed='true'] {
      color: var(--accent);
    }
  }
}
</style>
