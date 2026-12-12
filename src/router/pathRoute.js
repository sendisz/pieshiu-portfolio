import { useEffect, useState } from 'react'

export function getPathRoute() {
  return window.location.pathname.replace(/^\/+/, '').replace(/\/+$/, '')
}

export function navigateTo(route) {
  const normalizedRoute = route.replace(/^\/+/, '').replace(/\/+$/, '')
  const nextPath = normalizedRoute ? `/${normalizedRoute}` : '/'

  if (window.location.pathname !== nextPath) {
    window.history.pushState({}, '', nextPath)
    window.dispatchEvent(new PopStateEvent('popstate'))
  }
}

export function usePathRoute() {
  const [route, setRoute] = useState(getPathRoute)

  useEffect(() => {
    const handlePopState = () => setRoute(getPathRoute())
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  return route
}
