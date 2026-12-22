import { ref } from 'vue'
import { defineStore } from 'pinia'
import { load, persist } from '@/utils/storage'

export const useOrdersStore = defineStore('orders', () => {
  const list = ref(load('nomad-orders', []))
  persist('nomad-orders', list)

  function create(order) {
    const number = 1001 + list.value.length
    list.value = [{ ...order, number, date: new Date().toISOString() }, ...list.value]
    return number
  }

  function clear() {
    list.value = []
  }

  return { list, create, clear }
})
