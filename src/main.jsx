import { useEffect, useReducer, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import { Link } from './router/Link.jsx'
import { usePathRoute } from './router/pathRoute.js'
import { resolveRoute } from './router/routes.js'
import { Portfolio } from './Portfolio.jsx'
import { Detail } from './detail/Detail.jsx'
import { Gloss } from './gloss/Gloss.jsx'
import { cartReducer } from './gloss/model.js'
import { products } from './gloss/catalogue.js'
import './styles.css'

function App() {
  const path = usePathRoute()
  const route = resolveRoute(path)
  const [cart, dispatch] = useReducer(cartReducer, {})
  const main = useRef(null)
  const previous = useRef(path)
  useEffect(() => {
    const title = route.slug
      ? products.find((p) => p.id === route.slug).name
      : route.title
    document.title =
      route.id === 'home'
        ? 'PIESHIU.LT | Darbų atranka'
        : title + ' | PIESHIU.LT'
    if (previous.current !== path) {
      main.current.focus({ preventScroll: true })
      window.scrollTo(0, 0)
      previous.current = path
    }
  }, [path, route.id, route.slug, route.title])
  return (
    <>
      <a href="#turinys" className="skip">
        Praleisti navigaciją
      </a>
      <header>
        <div className="wrap top">
          <Link href="/" className="brand">
            <img src="/mark.svg" width="32" height="32" alt="" />
            PIESHIU.LT
          </Link>
          <nav aria-label="Pagrindinė navigacija">
            <Link
              href="/"
              aria-current={route.id === 'home' ? 'page' : undefined}
            >
              Pradžia
            </Link>
            <Link
              href="/atlikti-darbai"
              aria-current={route.id === 'work' ? 'page' : undefined}
            >
              Atlikti darbai
            </Link>
          </nav>
        </div>
      </header>
      <main id="turinys" ref={main} tabIndex={-1}>
        {route.id === 'home' || route.id === 'work' ? (
          <Portfolio home={route.id === 'home'} />
        ) : route.id === 'detail' ? (
          <Detail />
        ) : route.id === 'gloss' || route.id === 'product' ? (
          <Gloss key={path} slug={route.slug} cart={cart} dispatch={dispatch} />
        ) : (
          <div className="wrap intro">
            <h1>Puslapis nerastas</h1>
            <Link href="/">Grįžti į pradžią</Link>
          </div>
        )}
      </main>
      <footer>
        <div className="wrap top">
          <b>PIESHIU.LT</b>
          <Link href="/atlikti-darbai">Visi darbai ↗</Link>
        </div>
      </footer>
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
