import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const exponentialEaseOut = (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))

let lenisInstance = null
let tickerCallback = null

const emitScrollProgress = (scrollTop) => {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight
  const progress = maxScroll > 0 ? Math.max(0, Math.min(1, scrollTop / maxScroll)) : 0
  window.dispatchEvent(new CustomEvent('scroll:progress', { detail: { progress } }))
}

export function getLenis() {
  return lenisInstance
}

export function startScroll() {
  lenisInstance?.start()
}

export function stopScroll() {
  lenisInstance?.stop()
}

export function scrollToTop(duration = 1.1) {
  if (lenisInstance) {
    lenisInstance.scrollTo(0, { duration, easing: exponentialEaseOut })
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

export function scrollToTarget(target, { offset = -40, duration = 1.0, fallbackOffset = 40 } = {}) {
  const el = typeof target === 'string' ? document.querySelector(target) : target
  if (!el) return

  if (lenisInstance) {
    lenisInstance.scrollTo(el, { offset, duration })
  } else {
    const y = el.getBoundingClientRect().top + window.pageYOffset - fallbackOffset
    window.scrollTo({ top: y, behavior: 'smooth' })
  }
}

export function initSmoothScroll({ locked = false } = {}) {
  if (lenisInstance) return lenisInstance

  const isTouchDevice = window.matchMedia('(pointer: coarse)').matches
  const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const instance = new Lenis({
    duration: isReducedMotion ? 0.01 : isTouchDevice ? 0.65 : 1.35,
    easing: exponentialEaseOut,
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothWheel: !isReducedMotion,
    wheelMultiplier: 0.82,
    touchMultiplier: 1.5,
    infinite: false,
  })

  if (locked) {
    instance.stop()
  }

  instance.on('scroll', (e) => {
    ScrollTrigger.update()
    emitScrollProgress(e.scroll)
  })

  tickerCallback = (time) => {
    instance.raf(time * 1000)
  }

  gsap.ticker.add(tickerCallback)
  gsap.ticker.lagSmoothing(0)

  emitScrollProgress(window.scrollY)

  lenisInstance = instance
  return instance
}
