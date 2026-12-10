import { useLayoutEffect, type RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger)

export { gsap, ScrollTrigger }

let lenis: Lenis | null = null

/** Starts Lenis and wires it to GSAP's ticker + ScrollTrigger. Returns a cleanup. */
export function initSmoothScroll() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {}
  const instance = new Lenis({ lerp: 0.1, smoothWheel: true })
  lenis = instance
  const onTick = (t: number) => instance.raf(t * 1000)
  instance.on('scroll', ScrollTrigger.update)
  gsap.ticker.add(onTick)
  gsap.ticker.lagSmoothing(0)
  return () => {
    gsap.ticker.remove(onTick)
    instance.destroy()
    if (lenis === instance) lenis = null
  }
}

/** Scrolls with Lenis when active, native smooth/instant scrolling otherwise. */
export function scrollToTarget(target: string | number) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (lenis) {
    lenis.scrollTo(target, { duration: 1.6, easing: (t: number) => 1 - Math.pow(1 - t, 4) })
    return
  }
  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: reduce ? 'auto' : 'smooth' })
  } else {
    document.querySelector(target)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
  }
}

type Conditions = { motion?: boolean; desktop?: boolean }

/** Scoped gsap.matchMedia: reverts everything on unmount (Strict-Mode safe). */
export function useMotion(scope: RefObject<HTMLElement | null>, setup: (c: Conditions, root: HTMLElement) => void) {
  useLayoutEffect(() => {
    const root = scope.current
    if (!root) return
    const mm = gsap.matchMedia(root)
    mm.add(
      {
        motion: '(prefers-reduced-motion: no-preference)',
        desktop: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
      },
      (ctx) => {
        setup(ctx.conditions as Conditions, root)
      },
    )
    return () => mm.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}

/** Generic scroll reveals driven by data attributes. Content stays visible without motion. */
export function revealByAttributes(root: HTMLElement) {
  gsap.utils.toArray<HTMLElement>('[data-headline]', root).forEach((el) => {
    gsap.from(el, {
      yPercent: 40,
      opacity: 0,
      clipPath: 'inset(0 0 100% 0)',
      duration: 1.3,
      ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    })
  })
  gsap.utils.toArray<HTMLElement>('[data-reveal]', root).forEach((el) => {
    gsap.from(el, {
      y: 36,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    })
  })
  gsap.utils.toArray<HTMLElement>('[data-stagger]', root).forEach((group) => {
    const items = group.querySelectorAll('[data-item]')
    gsap.from(items, {
      y: 56,
      opacity: 0,
      duration: 0.9,
      stagger: 0.11,
      ease: 'power3.out',
      scrollTrigger: { trigger: group, start: 'top 85%', once: true },
    })
  })
  gsap.utils.toArray<HTMLElement>('[data-clip]', root).forEach((el) => {
    gsap.fromTo(
      el,
      { clipPath: 'inset(12% 12% 12% 12% round 2rem)' },
      {
        clipPath: 'inset(0% 0% 0% 0% round 0rem)',
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top 92%', end: 'top 35%', scrub: true },
      },
    )
  })
}
