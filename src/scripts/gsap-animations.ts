import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export type TweenVars = gsap.TweenVars

export const fadeInFromLeft = (el: Element, opts?: TweenVars) => {
  gsap.from(el, { x: -40, opacity: 0, duration: 0.6, ease: 'power4.out', ...opts })
}

export const fadeInFromTop = (el: Element, opts?: TweenVars) => {
  gsap.from(el, { y: -20, opacity: 0, duration: 0.6, ease: 'power4.out', ...opts })
}

export const fadeInStagger = (els: ArrayLike<Element> | Element[], opts?: TweenVars) => {
  gsap.from(els as any, { opacity: 0, y: 20, stagger: 0.15, duration: 0.5, ...opts })
}

export const initInfiniteCarousel = (containerSelector: string) => {
  const container = document.querySelector(containerSelector) as HTMLElement | null
  const track = container?.querySelector('.tech-track') as HTMLElement | null
  if (!track) return
  // Ensure smooth looping by translating the track left and resetting seamlessly
  const width = track.scrollWidth / 2
  gsap.to(track, { x: `-${width}px`, duration: 40, ease: 'none', repeat: -1 })
}

export default {
  fadeInFromLeft,
  fadeInFromTop,
  fadeInStagger,
  initInfiniteCarousel,
}
