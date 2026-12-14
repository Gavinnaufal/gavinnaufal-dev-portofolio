import { nextTick, onBeforeUnmount, onMounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Composable for global GSAP scroll reveals, hero entrance, and magnetic buttons.
 */
export function useScrollAnimations() {
  let gsapCtx = null
  const magneticHandlers = []

  const refreshScrollTriggers = () => {
    ScrollTrigger.refresh()
  }

  const playHeroEntrance = () => {
    if (prefersReducedMotion()) {
      gsap.set(
        '#home [data-hero-meta], #home [data-hero-name], #home [data-hero-headline], #home [data-hero-statement], #home [data-hero-cta], #home [data-hero-portrait]',
        {
          opacity: 1,
          y: 0,
          clearProps: 'all',
        }
      )
      ScrollTrigger.refresh()
      return
    }

    // Choreographed Sequential Hero Reveal (Meta -> Name -> Headline -> Statement -> Portrait -> CTA)
    const tl = gsap.timeline({
      defaults: { ease: 'power3.out' },
      onComplete: refreshScrollTriggers,
    })

    tl.fromTo(
      '#home [data-hero-meta]',
      { y: 12, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, clearProps: 'transform' }
    )
      .fromTo(
        '#home [data-hero-name]',
        { y: 22, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.75, clearProps: 'transform' },
        '-=0.42'
      )
      .fromTo(
        '#home [data-hero-headline]',
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, clearProps: 'transform' },
        '-=0.48'
      )
      .fromTo(
        '#home [data-hero-statement]',
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.65, clearProps: 'transform' },
        '-=0.48'
      )
      .fromTo(
        '#home [data-hero-portrait]',
        { y: 16, opacity: 0, scale: 0.99 },
        { y: 0, opacity: 1, scale: 1.0, duration: 0.8, clearProps: 'transform' },
        '-=0.55'
      )
      .fromTo(
        '#home [data-hero-cta]',
        { y: 12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, clearProps: 'transform' },
        '-=0.45'
      )
  }

  onMounted(() => {
    gsapCtx = gsap.context(() => {
      if (prefersReducedMotion()) return

      gsap.utils.toArray('[data-reveal-heading]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          }
        )
      })

      gsap.utils.toArray('main section:not(#home) [data-reveal-item]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              toggleActions: 'play none none none',
            },
          }
        )
      })

      const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
      if (!isFinePointer) return

      document.querySelectorAll('[data-magnetic]').forEach((el) => {
        const onMouseMove = (e) => {
          const rect = el.getBoundingClientRect()
          const x = e.clientX - rect.left - rect.width / 2
          const y = e.clientY - rect.top - rect.height / 2
          gsap.to(el, {
            x: x * 0.18,
            y: y * 0.18,
            duration: 0.3,
            ease: 'power2.out',
          })
        }

        const onMouseLeave = () => {
          gsap.to(el, {
            x: 0,
            y: 0,
            duration: 0.6,
            ease: 'elastic.out(1, 0.4)',
          })
        }

        el.addEventListener('mousemove', onMouseMove)
        el.addEventListener('mouseleave', onMouseLeave)
        magneticHandlers.push({ el, onMouseMove, onMouseLeave })
      })
    })

    nextTick(refreshScrollTriggers)
    window.addEventListener('load', refreshScrollTriggers)
  })

  onBeforeUnmount(() => {
    window.removeEventListener('load', refreshScrollTriggers)
    magneticHandlers.forEach(({ el, onMouseMove, onMouseLeave }) => {
      el.removeEventListener('mousemove', onMouseMove)
      el.removeEventListener('mouseleave', onMouseLeave)
    })
    if (gsapCtx) {
      gsapCtx.revert()
      gsapCtx = null
    }
  })

  return {
    playHeroEntrance,
    refreshScrollTriggers,
  }
}
