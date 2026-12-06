import { useEffect, useState } from 'react'
import { Menu, Phone, X } from 'lucide-react'
import { brand, nav } from '@/data/content'
import { Logo } from './Logo'
import { scrollToHash } from '@/lib/scroll'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setOpen(false)
    scrollToHash(href)
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? 'border-b border-brand-100 bg-white/85 backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#top" onClick={(e) => go(e, '#top')} aria-label={`${brand.name} – trang chủ`}>
          <Logo />
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              onClick={(e) => go(e, n.href)}
              className="text-sm font-medium text-ink/70 transition-colors hover:text-brand-600"
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${brand.phone}`}
            className="hidden items-center gap-2 rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition hover:bg-brand-700 sm:inline-flex"
          >
            <Phone className="size-4" />
            {brand.phoneDisplay}
          </a>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-full text-ink md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Đóng menu' : 'Mở menu'}
            aria-expanded={open}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-brand-100 bg-white px-5 pb-5 md:hidden">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              onClick={(e) => go(e, n.href)}
              className="block border-b border-brand-50 py-3 font-medium text-ink/80"
            >
              {n.label}
            </a>
          ))}
          <a
            href={`tel:${brand.phone}`}
            className="mt-4 flex items-center justify-center gap-2 rounded-full bg-brand-600 py-3 font-semibold text-white"
          >
            <Phone className="size-4" /> Gọi {brand.phoneDisplay}
          </a>
        </nav>
      )}
    </header>
  )
}
