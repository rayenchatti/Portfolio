'use client'

import { useSyncExternalStore } from 'react'

// Both hooks report the server's answer during hydration and the real one right after, so the
// first client render always matches the HTML (framer-motion's own useReducedMotion doesn't).

/* ── Reduced motion ── */
const QUERY = '(prefers-reduced-motion: reduce)'

function subscribeMotion(onChange: () => void) {
  const media = window.matchMedia(QUERY)
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}

export function useReducedMotion() {
  return useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia(QUERY).matches,
    () => false
  )
}

/* ── WebGL ── */
let supported: boolean | null = null
const listeners = new Set<() => void>()

export function hasWebGL() {
  if (supported === null) {
    try {
      const gl = document.createElement('canvas').getContext('webgl2')
      supported = gl !== null
      gl?.getExtension('WEBGL_lose_context')?.loseContext() // browsers only allow a few at once
    } catch {
      supported = false
    }
  }
  return supported
}

// A scene crashed even though WebGL looked fine: treat it as missing from now on
export function reportWebGLFailure() {
  supported = false
  listeners.forEach((notify) => notify())
}

function subscribeWebGL(onChange: () => void) {
  listeners.add(onChange)
  return () => {
    listeners.delete(onChange)
  }
}

export function useWebGL() {
  return useSyncExternalStore(subscribeWebGL, hasWebGL, () => true)
}

// True when the sections built around a 3D scene should show their plain layout instead
export function useStaticLayout() {
  const reduceMotion = useReducedMotion()
  const webgl = useWebGL()
  return reduceMotion || !webgl
}
