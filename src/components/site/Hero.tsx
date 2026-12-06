import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { brand, heroPoints } from '@/data/content'
import { scrollToHash } from '@/lib/scroll'
import { ShimmerButton } from '@/components/ui/shimmer-button'
import { MapMock } from './MapMock'
import { HeroProofs } from './HeroProofs'
import { cases } from '@/data/cases'

const hasProofs = cases.some((c) => c.ready)

export function Hero() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
        tl.from('.hero-in', { y: 28, opacity: 0, duration: 0.8, stagger: 0.09 })
          .from('.hero-card', { y: 40, opacity: 0, scale: 0.96, duration: 1 }, 0.15)
          .from('.hero-pin', { y: -60, opacity: 0, duration: 0.7, ease: 'bounce.out' }, 0.7)
          .from('.hero-listing', { y: 30, opacity: 0, duration: 0.7 }, 0.9)
          .from('.hero-float', { x: -24, opacity: 0, duration: 0.7 }, 1.05)
        gsap.to('.hero-float', { y: -10, duration: 2.6, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 1.8 })
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} id="top" className="relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="pointer-events-none absolute -top-40 right-[-10%] size-[620px] rounded-full bg-brand-200/50 blur-3xl" />
      <div className="pointer-events-none absolute bottom-[-20%] left-[-10%] size-[420px] rounded-full bg-sky-100 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="hero-in inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/70 px-3 py-1 text-sm font-medium text-brand-700">
            <span className="size-2 rounded-full bg-emerald-500" />
            Dịch vụ Google Maps cho doanh nghiệp địa phương
          </p>
          <h1 className="hero-in mt-5 text-4xl font-extrabold leading-[1.12] tracking-tight text-ink sm:text-5xl lg:text-[3.3rem]">
            Đưa cửa hàng của bạn <span className="text-brand-600">lên top Google Maps</span>
          </h1>
          <p className="hero-in mt-5 max-w-xl text-lg leading-relaxed text-ink/65">
            Tạo, xác minh và tối ưu hồ sơ Google Maps để khách quanh khu vực tìm thấy, gọi điện và ghé cửa hàng —
            bằng đánh giá thật, không chiêu trò.
          </p>

          <div className="hero-in mt-8 flex flex-col gap-3 sm:flex-row">
            <ShimmerButton
              type="button"
              onClick={() => scrollToHash('#bang-gia')}
              background="#1a56e8"
              shimmerColor="#bcd6ff"
              shimmerDuration="2.6s"
              className="group gap-2 px-7 py-3.5 font-semibold shadow-xl shadow-brand-600/25"
            >
              Xem bảng giá
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </ShimmerButton>
            <a
              href={brand.zalo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-200 bg-white px-7 py-3.5 font-semibold text-brand-700 transition hover:border-brand-400"
            >
              Tư vấn miễn phí qua Zalo
            </a>
          </div>

          <ul className="hero-in mt-10 grid gap-4 sm:grid-cols-3">
            {heroPoints.map((p) => (
              <li key={p.label} className="flex gap-2.5">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-brand-600" />
                <span>
                  <span className="block font-bold text-ink">{p.value}</span>
                  <span className="text-sm text-ink/60">{p.label}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        {hasProofs ? <HeroProofs /> : <MapMock />}
      </div>
    </section>
  )
}
