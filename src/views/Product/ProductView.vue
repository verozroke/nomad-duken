<template>
  <div v-if="product" class="page">
    <nav class="path" aria-label="Путь">
      <router-link to="/market">Каталог</router-link>
      <router-link :to="{ name: 'market', query: { category: category.id } }">{{ category.title }}</router-link>
    </nav>
    <div class="product">
      <div class="product__picture">
        <img :src="picture(product.id)" :alt="`${product.title}, ${product.type.toLowerCase()}`" width="400" height="400" />
      </div>
      <div>
        <h1>{{ product.title }}</h1>
        <p class="product__type">{{ product.type }}</p>
        <p class="product__price">
          <b>{{ money(product.price) }}</b>
          <s v-if="product.oldPrice"><span class="sr">Раньше </span>{{ money(product.oldPrice) }}</s>
        </p>
        <p class="product__text">{{ product.text }}</p>

        <fieldset v-if="product.sizes" class="product__sizes">
          <legend>{{ product.category === 'juzik' ? 'Размер, мм внутри' : 'Обхват запястья' }}</legend>
          <button v-for="item in product.sizes" :key="item" type="button" :aria-pressed="size === item" @click="chooseSize(item)">{{ item }}</button>
          <p v-if="sizeError" class="product__error" role="alert">Выберите размер</p>
        </fieldset>

        <p v-if="!product.stock" class="product__none">Сейчас нет в наличии. Добавьте в избранное, чтобы не потерять.</p>
        <div class="product__buy">
          <ItemCount v-if="product.stock" :value="amount" :more="amount < left" @change="amount += $event" />
          <v-btn v-if="product.stock" color="primary" size="large" :disabled="!left" @click="addToCart">{{ left ? 'В корзину' : 'Всё уже в корзине' }}</v-btn>
          <v-btn size="large" variant="outlined" :prepend-icon="favorites.has(id) ? mdiHeart : mdiHeartOutline" :aria-pressed="favorites.has(id)" @click="favorites.toggle(id)">
            {{ favorites.has(id) ? 'В избранном' : 'В избранное' }}
          </v-btn>
        </div>
        <p v-if="product.stock && product.stock <= 3" class="product__left">
          {{ product.stock === 1 ? 'Осталась одна штука' : `Осталось ${product.stock} штуки` }}
        </p>

        <dl class="product__facts">
          <div v-for="[name, value] in facts" :key="name">
            <dt>{{ name }}</dt>
            <dd>{{ value }}</dd>
          </div>
          <div>
            <dt>Мастерская</dt>
            <dd>
              <router-link :to="{ name: 'market', query: { brand: brand.id } }">{{ brand.title }}</router-link>, {{ brand.city }}
            </dd>
          </div>
        </dl>
      </div>
    </div>

    <h2 class="more">Похожие украшения</h2>
    <div class="products products--four">
      <ItemCard v-for="item in similar" :key="item.id" :product="item" />
    </div>
  </div>
  <div v-else class="page">
    <h1>Такого украшения нет</h1>
    <div class="empty">
      <p>Возможно, ссылка устарела.</p>
      <v-btn color="primary" to="/market">В каталог</v-btn>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { mdiHeart, mdiHeartOutline } from '@mdi/js'
import ItemCard from '@/components/item/ItemCard.vue'
import ItemCount from '@/components/item/ItemCount.vue'
import { brands, byId, categories, metals, products, stones } from '@/data/products'
import { useCartStore } from '@/stores/cart'
import { useFavoritesStore } from '@/stores/favorites'
import { useNoticeStore } from '@/stores/notice'
import { money, picture } from '@/utils/format'

const props = defineProps({ id: { type: String, required: true } })

// Страница пересоздаётся при смене товара (key в App.vue), поэтому без computed
const product = byId(products, props.id)
const category = byId(categories, product?.category)
const brand = byId(brands, product?.brand)
const facts = product && [
  ['Металл', byId(metals, product.metal).title],
  ['Камень', byId(stones, product.stone).title],
  ['Размер', product.size],
  ['Вес', `${product.weight} г`]
]

const cart = useCartStore()
const favorites = useFavoritesStore()
const notice = useNoticeStore()

const size = ref(null)
const sizeError = ref(false)
const amount = ref(1)
const left = computed(() => cart.left(props.id))

const similar = product
  ? products
      .filter((item) => item !== product && item.stock)
      .map((item) => ({ item, score: (item.category === product.category) * 3 + (item.stone === product.stone) * 2 + (item.brand === product.brand) }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 4)
      .map(({ item }) => item)
  : []

function chooseSize(value) {
  size.value = value
  sizeError.value = false
}

function addToCart() {
  if (product.sizes && !size.value) {
    sizeError.value = true
    return
  }
  const added = cart.add(props.id, size.value, amount.value)
  amount.value = 1
  if (added) notice.show(`«${product.title}» в корзине`, { text: 'Открыть', to: '/cart' })
}
</script>

<style lang="scss" scoped>
.path {
  display: flex;
  gap: 8px;
  font-size: 15px;
  color: var(--muted);
  a {
    display: flex;
    align-items: center;
    min-height: 44px;
    &:hover {
      color: var(--ink);
    }
    & + a::before {
      content: '/';
      margin-right: 8px;
    }
  }
}
.product {
  display: grid;
  gap: 24px;

  &__picture {
    padding: 6%;
    background: var(--paper);
    img {
      width: 100%;
      max-width: 620px;
      height: auto;
      margin: 0 auto;
    }
  }
  &__type {
    color: var(--muted);
  }
  &__price {
    margin: 12px 0;
    font-size: 24px;
    b {
      font-weight: 500;
    }
    s {
      margin-left: 10px;
      font-size: 17px;
      color: var(--muted);
    }
  }
  &__text {
    max-width: 520px;
  }
  &__sizes {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-top: 24px;
    border: 0;
    legend {
      margin-bottom: 8px;
      font-weight: 500;
    }
    button {
      min-width: 52px;
      min-height: 48px;
      padding: 0 12px;
      border: 1px solid #8d9296;
      background: #fff;
      &[aria-pressed='true'] {
        border-color: var(--ink);
        background: var(--ink);
        color: #fff;
      }
    }
  }
  &__error {
    width: 100%;
    color: #a81b1b;
  }
  &__none {
    margin-top: 24px;
    font-weight: 500;
  }
  &__buy {
    display: grid;
    grid-template-columns: auto 1fr;
    gap: 8px;
    margin-top: 24px;
    :deep(.v-btn) {
      height: 48px;
      &:last-child {
        grid-column: 1 / -1;
      }
    }
  }
  &__left {
    margin-top: 12px;
    color: var(--accent);
  }
  &__facts {
    margin-top: 32px;
    border-top: 1px solid var(--line);
    > div {
      display: grid;
      grid-template-columns: 120px 1fr;
      gap: 12px;
      padding: 12px 0;
      border-bottom: 1px solid var(--line);
    }
    dt {
      color: var(--muted);
    }
    a {
      text-decoration: underline;
      text-underline-offset: 3px;
    }
  }
}
.more {
  margin: 56px 0 20px;
  font-size: 26px;
}
@media (min-width: 900px) {
  .product {
    grid-template-columns: 1.15fr 1fr;
    align-items: start;
    gap: 56px;
    &__picture {
      position: sticky;
      top: 124px;
    }
    &__buy {
      max-width: 440px;
    }
  }
}
</style>
