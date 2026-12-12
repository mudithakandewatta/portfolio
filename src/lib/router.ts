import { useSyncExternalStore } from 'react'

type NavType = 'push' | 'pop'

let version = 0
let lastNavType: NavType = 'pop'
const listeners = new Set<() => void>()

function emit() {
  version++
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

window.addEventListener('popstate', () => {
  lastNavType = 'pop'
  emit()
})

export function navigate(to: string) {
  const url = new URL(to, window.location.href)
  window.history.pushState(null, '', url.pathname + url.search + url.hash)
  lastNavType = 'push'
  emit()
}

export function useLocation() {
  const current = useSyncExternalStore(subscribe, () => version)
  return {
    version: current,
    pathname: window.location.pathname.replace(/\/+$/, '') || '/',
    hash: window.location.hash,
    navType: lastNavType,
  }
}
