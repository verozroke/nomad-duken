import { watch } from 'vue'

// Хранилище может быть закрыто настройками браузера: тогда всё живёт до перезагрузки
export const load = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback
  } catch {
    return fallback
  }
}

export const persist = (key, source) =>
  watch(
    source,
    (value) => {
      try {
        localStorage.setItem(key, JSON.stringify(value))
      } catch {
        /* работаем без сохранения */
      }
    },
    { deep: true }
  )
