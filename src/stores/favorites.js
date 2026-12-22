import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { byId, products } from '@/data/products'
import { load, persist } from '@/utils/storage'

export const useFavoritesStore = defineStore('favorites', () => {
  const ids = ref(load('nomad-favorites', []).filter((id) => byId(products, id)))
  persist('nomad-favorites', ids)

  const items = computed(() => ids.value.map((id) => byId(products, id)))
  const has = (id) => ids.value.includes(id)

  function toggle(id) {
    ids.value = has(id) ? ids.value.filter((item) => item !== id) : [id, ...ids.value]
  }

  return { ids, items, has, toggle }
})
