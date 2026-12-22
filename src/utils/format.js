export const money = (value) => `${value.toLocaleString('ru-RU')}\u00a0₸`

// plural(5, ['товар', 'товара', 'товаров'])
export const plural = (count, [one, few, many]) => {
  const tens = count % 100
  const ones = count % 10
  if (tens > 10 && tens < 20) return many
  if (ones === 1) return one
  return ones > 1 && ones < 5 ? few : many
}

export const picture = (id) => `${import.meta.env.BASE_URL}jewelry/${id}.svg`

// «билезик» должен находить «білезік», «кудаги» находит «Құдағи»
const KZ = { ә: 'а', ғ: 'г', қ: 'к', ң: 'н', ө: 'о', ұ: 'у', ү: 'у', һ: 'х', і: 'и', ё: 'е' }
export const fold = (text) => text.toLowerCase().replace(/[әғқңөұүһіё]/g, (letter) => KZ[letter])

// «8 700 000 00 00» и «+7 (700) 000-00-00» превращаем в +77000000000, чужой номер в null
export const normalizePhone = (text) => {
  if (/[^\d\s()+-]/.test(text)) return null
  const digits = text.replace(/\D/g, '').replace(/^8(?=\d{10}$)/, '7')
  return /^77\d{9}$/.test(digits) ? `+${digits}` : null
}
