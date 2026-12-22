import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { byId, products } from '@/data/products'
import { load, persist } from '@/utils/storage'

export const FREE_DELIVERY_FROM = 60000

export const deliveries = [
  { id: 'courier', title: 'Курьер', text: 'Астана и Алматы, 1–2 дня', price: 2500, needsAddress: true },
  { id: 'post', title: 'Казпочта', text: 'По всему Казахстану, 4–8 дней', price: 1800, needsAddress: true },
  { id: 'pickup', title: 'Самовывоз', text: 'Шоурум в Астане, на следующий день', price: 0, needsAddress: false }
]

export const deliveryPrice = (delivery, total) => (total >= FREE_DELIVERY_FROM ? 0 : delivery.price)

export const useCartStore = defineStore('cart', () => {
  // [{ id, size, count }], одна строка на товар и размер
  const lines = ref(load('nomad-cart', []).filter((line) => byId(products, line.id)))
  persist('nomad-cart', lines)

  const items = computed(() => lines.value.map((line) => ({ ...line, product: byId(products, line.id) })))
  const count = computed(() => lines.value.reduce((sum, line) => sum + line.count, 0))
  const total = computed(() => items.value.reduce((sum, item) => sum + item.product.price * item.count, 0))
  const saved = computed(() =>
    items.value.reduce((sum, { product, count }) => sum + ((product.oldPrice ?? product.price) - product.price) * count, 0)
  )

  // Остаток общий для всех размеров товара
  const left = (id) => {
    const inCart = lines.value.filter((line) => line.id === id).reduce((sum, line) => sum + line.count, 0)
    return byId(products, id).stock - inCart
  }

  function add(id, size = null, amount = 1) {
    const allowed = Math.min(amount, left(id))
    if (allowed <= 0) return 0
    const line = lines.value.find((item) => item.id === id && item.size === size)
    if (line) line.count += allowed
    else lines.value.push({ id, size, count: allowed })
    return allowed
  }

  function change(id, size, delta) {
    const line = lines.value.find((item) => item.id === id && item.size === size)
    if (!line || (delta > 0 && left(id) <= 0)) return
    line.count += delta
    if (line.count <= 0) remove(id, size)
  }

  function remove(id, size) {
    lines.value = lines.value.filter((item) => !(item.id === id && item.size === size))
  }

  function clear() {
    lines.value = []
  }

  return { lines, items, count, total, saved, left, add, change, remove, clear }
})
