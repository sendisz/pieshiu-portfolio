import { navigateTo } from './pathRoute.js'

export function Link({ href, children, ...props }) {
  return (
    <a
      {...props}
      href={href}
      onClick={(event) => {
        if (
          event.button !== 0 ||
          event.ctrlKey ||
          event.metaKey ||
          event.altKey ||
          event.shiftKey
        )
          return
        event.preventDefault()
        navigateTo(href)
      }}
    >
      {children}
    </a>
  )
}
