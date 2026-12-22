import { brands, byId, categories, isNew, products, stones } from '@/data/products'
import { fold } from './format'

export const prices = [
  { id: 'low', title: 'До 40 000 ₸', test: (price) => price <= 40000 },
  { id: 'mid', title: '40–80 тысяч ₸', test: (price) => price > 40000 && price <= 80000 },
  { id: 'high', title: 'От 80 000 ₸', test: (price) => price > 80000 }
]

export const sorts = [
  { id: 'new', title: 'Сначала новые', compare: (a, b) => b.added.localeCompare(a.added) },
  { id: 'cheap', title: 'Сначала дешевле', compare: (a, b) => a.price - b.price },
  { id: 'expensive', title: 'Сначала дороже', compare: (a, b) => b.price - a.price }
]

const searchText = (product) => {
  const category = byId(categories, product.category)
  return fold([product.title, product.type, category.title, category.kz, byId(brands, product.brand).title, byId(stones, product.stone).title, product.text].join(' '))
}
const index = new Map(products.map((product) => [product.id, searchText(product)]))

// query это query адресной строки: ссылкой на выборку можно поделиться
export function findProducts(query) {
  const words = fold(query.q ?? '').split(/\s+/).filter(Boolean)
  const price = byId(prices, query.price)
  const sort = byId(sorts, query.sort) ?? sorts[0]

  return products
    .filter(
      (product) =>
        ['category', 'stone', 'metal', 'brand'].every((key) => !query[key] || product[key] === query[key]) &&
        (!query.tag || product.tags.includes(query.tag)) &&
        (!price || price.test(product.price)) &&
        (query.only !== 'new' || isNew(product)) &&
        (query.only !== 'sale' || product.oldPrice) &&
        words.every((word) => index.get(product.id).includes(word))
    )
    .sort((a, b) => !a.stock - !b.stock || sort.compare(a, b))
}
