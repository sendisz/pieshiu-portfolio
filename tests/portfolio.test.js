import test from 'node:test'
import assert from 'node:assert/strict'
import { resolveRoute, projects } from '../src/router/routes.js'
import { products } from '../src/gloss/catalogue.js'
import { cartReducer, selectProducts, totalCents } from '../src/gloss/model.js'

test('all showcase links and product slugs have direct routes', () => {
  for (const p of projects) assert.equal(resolveRoute(p.path + '/').id, p.id)
  for (const p of products)
    assert.equal(resolveRoute('/demos/gloss-hair/preke/' + p.id).slug, p.id)
  for (const path of [
    '/demos/gloss-hairish',
    '/demos/gloss-hair/preke/%',
    '/absent',
  ])
    assert.equal(resolveRoute(path).id, 'missing')
})
test('category and case-insensitive search intersect without changing the catalogue', () => {
  assert.deepEqual(
    selectProducts(' VOLUME ', 'Šampūnai').map((p) => p.id),
    ['volume'],
  )
  assert.deepEqual(selectProducts('volume', 'Kaukės'), [])
  assert.equal(selectProducts('', '').length, products.length)
})
test('quantities stay within bounds, removal clears the line and totals use cents', () => {
  const first = cartReducer({}, { id: 'volume', delta: 1 })
  const second = cartReducer(first, { id: 'repair-mask', delta: 1 })
  assert.equal(totalCents(second), 5380)
  assert.deepEqual(cartReducer(second, { id: 'repair-mask', delta: -1 }), first)
  assert.equal(
    cartReducer({ volume: 99 }, { id: 'volume', delta: 1 }).volume,
    99,
  )
  assert.equal(cartReducer(first, { id: 'missing', delta: 1 }), first)
  assert.deepEqual(cartReducer({}, { id: 'volume', delta: -1 }), {})
})
