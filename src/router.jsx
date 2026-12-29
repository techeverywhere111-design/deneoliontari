import { useEffect, useState } from 'react'
import { RouterContext, normalizePath, useRouter } from './router-utils'

export function RouterProvider({ children }) {
  const isFilePreview = window.location.protocol === 'file:'
  const [pathname, setPathname] = useState(() => {
    if (isFilePreview) return normalizePath(new URLSearchParams(window.location.search).get('route') || '/')
    return normalizePath(window.location.pathname)
  })

  useEffect(() => {
    const handlePopState = () => {
      const nextPath = isFilePreview ? new URLSearchParams(window.location.search).get('route') || '/' : window.location.pathname
      setPathname(normalizePath(nextPath))
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [isFilePreview])

  useEffect(() => {
    if (window.location.hash) {
      const timer = window.setTimeout(() => {
        document.querySelector(window.location.hash)?.scrollIntoView({ behavior: 'smooth' })
      }, 80)
      return () => window.clearTimeout(timer)
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])

  const navigate = (to) => {
    const nextPath = normalizePath(to)
    const targetHash = to.includes('#') ? `#${to.split('#')[1]}` : ''
    const historyUrl = isFilePreview ? `${window.location.pathname}?route=${encodeURIComponent(to)}` : to
    window.history.pushState({}, '', historyUrl)

    if (nextPath === pathname) {
      window.setTimeout(() => {
        if (targetHash) document.querySelector(targetHash)?.scrollIntoView({ behavior: 'smooth' })
        else window.scrollTo({ top: 0, behavior: 'smooth' })
      }, 0)
      return
    }
    setPathname(nextPath)
  }

  return <RouterContext.Provider value={{ pathname, navigate }}>{children}</RouterContext.Provider>
}

export function Link({ to, children, onClick, ...props }) {
  const { navigate } = useRouter()
  const isInternal = typeof to === 'string' && to.startsWith('/') && !to.startsWith('//')

  const handleClick = (event) => {
    onClick?.(event)
    if (!isInternal || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    navigate(to)
  }

  return <a href={to} onClick={handleClick} {...props}>{children}</a>
}
