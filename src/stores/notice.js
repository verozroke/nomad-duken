import { ref } from 'vue'
import { defineStore } from 'pinia'

// Короткие сообщения внизу экрана
export const useNoticeStore = defineStore('notice', () => {
  const shown = ref(false)
  const text = ref('')
  const link = ref(null)

  function show(message, to = null) {
    text.value = message
    link.value = to
    shown.value = true
  }

  return { shown, text, link, show }
})
