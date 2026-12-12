import { products } from './catalogue.js'

export const categories = [
  ...new Set(products.map((product) => product.category)),
]
export const price = (value) =>
  new Intl.NumberFormat('lt-LT', { style: 'currency', currency: 'EUR' }).format(
    value,
  )
export function selectProducts(query, category) {
  const term = query.trim().toLocaleLowerCase('lt')
  return products.filter(
    (p) =>
      (!category || p.category === category) &&
      (p.name + ' ' + p.hair).toLocaleLowerCase('lt').includes(term),
  )
}
export function cartReducer(cart, { id, delta }) {
  if (!products.some((p) => p.id === id) || ![1, -1].includes(delta))
    return cart
  const next = {
    ...cart,
    [id]: Math.min(99, Math.max(0, (cart[id] || 0) + delta)),
  }
  if (!next[id]) delete next[id]
  return next
}
export function totalCents(cart) {
  return products.reduce(
    (sum, p) => sum + Math.round(p.price * 100) * (cart[p.id] || 0),
    0,
  )
}
