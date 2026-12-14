import { onBeforeUnmount, onMounted, ref, shallowRef } from 'vue'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const exponentialEaseOut = (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))

/**
 * Composable for Lenis smooth scrolling synchronized with GSAP ScrollTrigger.
 */
export function useSmoothScroll({ locked = ref(false) } = {}) {
  const lenis = shallowRef(null)
  const scrollProgress = ref(0)
  const showScrollTop = ref(false)

  let tickerCallback = null

  const startScroll = () => {
    lenis.value?.start()
  }

  const stopScroll = () => {
    lenis.value?.stop()
  }

  const scrollToTop = () => {
    if (lenis.value) {
      lenis.value.scrollTo(0, { duration: 1.1, easing: exponentialEaseOut })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  onMounted(() => {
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

    if (locked.value) {
      instance.stop()
    }

    instance.on('scroll', (e) => {
      ScrollTrigger.update()
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      if (maxScroll > 0) {
        scrollProgress.value = (e.scroll / maxScroll) * 100
      }
      showScrollTop.value = e.scroll > 500
    })

    tickerCallback = (time) => {
      instance.raf(time * 1000)
    }

    gsap.ticker.add(tickerCallback)
    gsap.ticker.lagSmoothing(0)

    lenis.value = instance
  })

  onBeforeUnmount(() => {
    if (tickerCallback) {
      gsap.ticker.remove(tickerCallback)
      tickerCallback = null
    }
    if (lenis.value) {
      lenis.value.destroy()
      lenis.value = null
    }
  })

  return {
    lenis,
    scrollProgress,
    showScrollTop,
    startScroll,
    stopScroll,
    scrollToTop,
  }
}
