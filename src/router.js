import { useEffect, useState } from 'react'

const listeners = new Set()
let pendingHash = null

const emit = () => listeners.forEach((listener) => listener())

export const navigate = (to) => {
  const next = to.split('#')[0] || '/'
  const hash = to.includes('#') ? `#${to.split('#')[1]}` : ''
  if (window.location.pathname !== next) {
    window.history.pushState({}, '', next)
  }
  if (window.location.pathname === '/' && hash) {
    document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' })
  } else {
    window.scrollTo(0, 0)
  }
  emit()
}

export const goTo = (href) => {
  if (href.startsWith('mailto:') || href.startsWith('tel:')) {
    window.location.href = href
    return
  }
  if (href.startsWith('#')) {
    if (window.location.pathname === '/') {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
      window.history.replaceState({}, '', href === '#top' ? '/' : `/${href}`)
    } else {
      pendingHash = href
      window.history.pushState({}, '', '/')
      window.scrollTo(0, 0)
      emit()
    }
    return
  }
  pendingHash = null
  const nextPath = href.split('#')[0] || '/'
  if (nextPath === window.location.pathname) {
    window.history.replaceState({}, '', href)
  } else {
    window.history.pushState({}, '', href)
  }
  window.scrollTo(0, 0)
  emit()
}

export const useRoute = () => {
  const [path, setPath] = useState(window.location.pathname)

  useEffect(() => {
    const onChange = () => setPath(window.location.pathname)
    listeners.add(onChange)
    window.addEventListener('popstate', onChange)
    return () => {
      listeners.delete(onChange)
      window.removeEventListener('popstate', onChange)
    }
  }, [])

  return path
}

export const consumePendingHash = () => {
  const hash = pendingHash
  pendingHash = null
  return hash
}
