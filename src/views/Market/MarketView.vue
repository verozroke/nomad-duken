<template>
  <div class="page market">
    <h1>{{ title }}</h1>
    <p v-if="subtitle" class="market__about">{{ subtitle }}</p>

    <div class="market__bar">
      <label class="market__search">
        <v-icon :icon="mdiMagnify" />
        <span class="sr">Поиск по каталогу</span>
        <input ref="search" :value="query.q" type="search" placeholder="Кольцо, бирюза, білезік" @input="pick('q', $event.target.value || undefined)" />
      </label>
      <button type="button" class="market__open" @click="filtersOpen = true">
        <v-icon :icon="mdiTune" /> Фильтры<span v-if="picked.length">, {{ picked.length }}</span>
      </button>
      <label class="market__sort">
        <span class="sr">Порядок</span>
        <select :value="query.sort ?? 'new'" @change="pick('sort', $event.target.value)">
          <option v-for="sort in sorts" :key="sort.id" :value="sort.id">{{ sort.title }}</option>
        </select>
      </label>
    </div>

    <div class="market__body">
      <aside v-if="wide" class="market__side" aria-label="Фильтры">
        <MarketFilters :query="query" @pick="pick" />
      </aside>
      <div>
        <div class="market__picked">
          <span role="status">{{ found.length }} {{ plural(found.length, ['товар', 'товара', 'товаров']) }}</span>
          <button v-for="item in picked" :key="item.key" type="button" :aria-label="`Убрать: ${item.title}`" @click="pick(item.key)">
            {{ item.title }} <v-icon :icon="mdiClose" size="18" />
          </button>
          <button v-if="picked.length > 1" type="button" class="link market__reset" @click="reset">Сбросить всё</button>
        </div>
        <div v-if="found.length" class="products">
          <ItemCard v-for="product in found" :key="product.id" :product="product" />
        </div>
        <div v-else class="empty">
          <h2>Ничего не нашлось</h2>
          <p>Попробуйте убрать часть фильтров или написать название иначе.</p>
          <v-btn color="primary" @click="reset">Показать все товары</v-btn>
        </div>
      </div>
    </div>

    <v-dialog v-model="filtersOpen" fullscreen :scrim="false" transition="dialog-bottom-transition">
      <div class="sheet">
        <div class="sheet__head">
          <h2>Фильтры</h2>
          <button type="button" aria-label="Закрыть фильтры" @click="filtersOpen = false"><v-icon :icon="mdiClose" /></button>
        </div>
        <MarketFilters :query="query" @pick="pick" />
        <div class="sheet__foot">
          <v-btn color="primary" block size="large" @click="filtersOpen = false">
            Показать {{ found.length }} {{ plural(found.length, ['товар', 'товара', 'товаров']) }}
          </v-btn>
        </div>
      </div>
    </v-dialog>
  </div>
</template>

<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { mdiClose, mdiMagnify, mdiTune } from '@mdi/js'
import { useDisplay } from 'vuetify'
import ItemCard from '@/components/item/ItemCard.vue'
import MarketFilters from '@/components/market/MarketFilters.vue'
import { brands, byId, categories, collections, metals, stones } from '@/data/products'
import { findProducts, prices, sorts } from '@/utils/filter'
import { plural } from '@/utils/format'

const route = useRoute()
const router = useRouter()
const { width } = useDisplay()
const wide = computed(() => width.value >= 1000)

// При уходе со страницы query чужой, поэтому держим свой снимок
const query = ref({ ...route.query })
watch(
  () => route.fullPath,
  () => {
    if (route.name === 'market') query.value = { ...route.query }
  }
)

const found = computed(() => findProducts(query.value))
const filtersOpen = ref(false)
const search = ref(null)

const titles = {
  category: (id) => byId(categories, id)?.title,
  stone: (id) => byId(stones, id)?.title,
  metal: (id) => byId(metals, id)?.title,
  price: (id) => byId(prices, id)?.title,
  brand: (id) => byId(brands, id)?.title,
  tag: (id) => collections.find((item) => item.query.tag === id)?.title,
  only: (id) => ({ new: 'Новинки', sale: 'Со скидкой' })[id]
}
const picked = computed(() =>
  Object.entries(titles)
    .map(([key, name]) => ({ key, title: query.value[key] && name(query.value[key]) }))
    .filter((item) => item.title)
)

const title = computed(() => (picked.value.length === 1 ? picked.value[0].title : 'Каталог'))
const subtitle = computed(() => {
  if (picked.value.length !== 1) return ''
  const { category, brand } = query.value
  if (category) return byId(categories, category).kz
  if (brand) return `${byId(brands, brand).city}. ${byId(brands, brand).text}`
  return ''
})

function go(next) {
  query.value = next
  router.replace({ name: 'market', query: next })
}
function pick(key, value) {
  const next = { ...query.value }
  if (value === undefined) delete next[key]
  else next[key] = value
  go(next)
}
function reset() {
  const { sort } = query.value
  go(sort ? { sort } : {})
}

// Лупа в шапке ведёт сюда с ?find=1
function startSearch() {
  if (!route.query.find) return
  pick('find')
  search.value.focus()
}
onMounted(startSearch)
watch(() => route.query.find, startSearch, { flush: 'post' })
</script>

<style lang="scss" scoped>
.market {
  &__about {
    margin-top: 4px;
    color: var(--muted);
  }
  &__bar {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
    margin: 20px 0 16px;
  }
  &__search {
    grid-column: 1 / -1;
    display: flex;
    align-items: center;
    gap: 8px;
    height: 48px;
    padding: 0 12px;
    border: 1px solid #8d9296;
    &:focus-within {
      border-color: var(--ink);
      box-shadow: inset 0 0 0 1px var(--ink);
    }
    input {
      width: 100%;
      min-width: 0;
      height: 100%;
      border: 0;
      background: none;
      outline: none;
      &::placeholder {
        color: var(--muted);
        opacity: 1;
      }
    }
  }
  &__open,
  &__sort select {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    width: 100%;
    height: 48px;
    padding: 0 10px;
    border: 1px solid #8d9296;
    border-radius: 0;
    background: #fff;
    font-size: 15px;
  }
  &__sort select {
    appearance: auto;
  }
  &__picked {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    min-height: 44px;
    margin-bottom: 16px;
    button:not(.link) {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      min-height: 44px;
      padding: 0 10px 0 14px;
      border: 0;
      background: var(--paper);
      font-size: 15px;
    }
  }
}
.sheet {
  height: 100%;
  padding: 0 16px 104px;
  background: #fff;
  overflow-y: auto;
  &__head {
    position: sticky;
    top: 0;
    z-index: 1;
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 64px;
    background: #fff;
    h2 {
      font-size: 26px;
    }
    button {
      display: grid;
      place-items: center;
      width: 44px;
      height: 44px;
      margin-right: -10px;
      border: 0;
      background: none;
    }
  }
  &__foot {
    position: fixed;
    right: 0;
    bottom: 0;
    left: 0;
    padding: 12px 16px;
    border-top: 1px solid var(--line);
    background: #fff;
  }
}
@media (min-width: 760px) {
  .market__bar {
    grid-template-columns: 1fr 180px 220px;
  }
  .market__search {
    grid-column: auto;
  }
}
@media (min-width: 1000px) {
  .market__bar {
    grid-template-columns: 1fr 240px;
  }
  .market__open {
    display: none;
  }
  .market__body {
    display: grid;
    grid-template-columns: 272px 1fr;
    gap: 48px;
  }
}
</style>
