import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const refreshScrollTriggers = () => {
  ScrollTrigger.refresh()
}

export function initScrollAnimations() {
  const ctx = gsap.context(() => {
    const items = gsap.utils.toArray('[data-blur-fade]')

    if (prefersReducedMotion()) {
      gsap.set(items, { opacity: 1, y: 0, filter: 'blur(0px)', clearProps: 'all' })
      return
    }

    items.forEach((el) => {
      const delay = Number(el.getAttribute('data-delay') || 0)
      gsap.fromTo(
        el,
        { y: 6, opacity: 0, filter: 'blur(6px)' },
        {
          y: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 0.45,
          delay,
          ease: 'power2.out',
          clearProps: 'transform,filter',
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            toggleActions: 'play none none none',
          },
        }
      )
    })
  })

  requestAnimationFrame(refreshScrollTriggers)
  window.addEventListener('load', refreshScrollTriggers)

  return ctx
}
