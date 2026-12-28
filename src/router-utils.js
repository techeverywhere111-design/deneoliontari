import { createContext, useContext } from 'react'

export const RouterContext = createContext(null)

export function normalizePath(pathname) {
  const clean = pathname.split('?')[0].split('#')[0]
  if (!clean || clean === '/') return '/'
  return clean.replace(/\/+$/, '')
}

export function useRouter() {
  const value = useContext(RouterContext)
  if (!value) throw new Error('useRouter must be used inside RouterProvider')
  return value
}
