import type Lenis from 'lenis'

let lenis: Lenis | null = null

export function setLenis(instance: Lenis | null) {
  lenis = instance
}

/** Cuộn mượt tới một phần của trang, chừa chỗ cho thanh menu cố định. */
export function scrollToHash(hash: string) {
  const target = hash === '#top' ? 0 : document.querySelector<HTMLElement>(hash)
  if (target === null) return
  if (lenis) lenis.scrollTo(target, { offset: -72 })
  else if (target === 0) window.scrollTo({ top: 0, behavior: 'smooth' })
  else window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 72, behavior: 'smooth' })
}
