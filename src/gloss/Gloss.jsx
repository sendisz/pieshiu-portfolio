import { useState } from 'react'
import { Link } from '../router/Link.jsx'
import { products } from './catalogue.js'
import { categories, price, selectProducts, totalCents } from './model.js'
import './packaging.css'

export function Packaging({ product }) {
  const shape = ['bottle', 'tube', 'jar', 'pump', 'spray'][
    products.indexOf(product) % 5
  ]
  return (
    <div
      aria-hidden="true"
      className={'gh-product-visual tone-' + product.tone}
    >
      <span className="gh-visual-leaf" />
      <div className={'gh-package is-' + shape}>
        <i />
        <b>
          GLOSS
          <br />
          HAIR
        </b>
        <small>{product.category}</small>
      </div>
    </div>
  )
}

export function Shelf() {
  return (
    <div className="shelf">
      {products.slice(0, 3).map((p) => (
        <div key={p.id}>
          <Packaging product={p} />
        </div>
      ))}
    </div>
  )
}

function Basket({ cart, dispatch }) {
  const lines = products.filter((p) => cart[p.id])
  return (
    <details className="basket">
      <summary>
        Krepšelis ({Object.values(cart).reduce((a, b) => a + b, 0)})
      </summary>
      {lines.length ? (
        <>
          <ul>
            {lines.map((p) => (
              <li key={p.id}>
                {p.name} <strong>× {cart[p.id]}</strong>
                <button
                  aria-label={'Pridėti: ' + p.name}
                  onClick={() => dispatch({ id: p.id, delta: 1 })}
                >
                  +
                </button>
                <button
                  aria-label={'Pašalinti vienetą: ' + p.name}
                  onClick={() => dispatch({ id: p.id, delta: -1 })}
                >
                  −
                </button>
              </li>
            ))}
          </ul>
          <p>
            Iš viso: <b>{price(totalCents(cart) / 100)}</b>
          </p>
        </>
      ) : (
        <p>Krepšelis tuščias.</p>
      )}
      <small>Vietinis krepšelis. Užsakymai nepriimami.</small>
    </details>
  )
}

export function Gloss({ slug, cart, dispatch }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const p = products.find((item) => item.id === slug)
  const items = selectProducts(query, category)
  return (
    <div className="shop wrap">
      <div className="storebar">
        <Link href="/demos/gloss-hair">GLOSS HAIR</Link>
        <Basket cart={cart} dispatch={dispatch} />
      </div>
      {p ? (
        <article className="detail-grid">
          <div className="pack large">
            <Packaging product={p} />
          </div>
          <div>
            <Link href="/demos/gloss-hair">← Visos priemonės</Link>
            <p className="eyebrow">
              {p.category} / {p.size}
            </p>
            <h1>{p.name}</h1>
            <p>{p.description}</p>
            <p>
              <strong>{price(p.price)}</strong>
            </p>
            <button
              className="buy"
              onClick={() => dispatch({ id: p.id, delta: 1 })}
            >
              Į krepšelį
            </button>
            <h2>Naudojimas</h2>
            <p>{p.usage}</p>
          </div>
        </article>
      ) : (
        <>
          <p className="eyebrow">Kasdienė priežiūra</p>
          <h1>Plaukų priežiūros priemonės</h1>
          <div className="filters">
            <label>
              Paieška
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
            <label>
              Kategorija
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="">Visos priemonės</option>
                {categories.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </label>
          </div>
          <p role="status">Rasta: {items.length}</p>
          <div className="products">
            {items.map((item) => (
              <Link
                className="gh-product-card"
                key={item.id}
                href={'/demos/gloss-hair/preke/' + item.id}
              >
                <div className="pack">
                  <Packaging product={item} />
                </div>
                <small>{item.size}</small>
                <h2>{item.name}</h2>
                <b>{price(item.price)}</b>
              </Link>
            ))}
          </div>
          {!items.length && (
            <button
              onClick={() => {
                setCategory('')
                setQuery('')
              }}
            >
              Išvalyti filtrus
            </button>
          )}
        </>
      )}
    </div>
  )
}
