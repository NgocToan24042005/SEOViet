import { useCallback, useEffect, useMemo, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'
import { ChevronLeft, ChevronRight, MapPin, Search, Star, TrendingUp } from 'lucide-react'
import { caseImages, cases, defaultHighlight, type Case } from '@/data/cases'
import { scrollToHash } from '@/lib/scroll'

/** Đầu trang: trình chiếu ảnh dẫn chứng Top 3 thật, tự lướt qua từng cửa hàng. */
export function HeroProofs() {
  const list = useMemo(() => cases.filter((c) => c.ready), [])
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [emblaRef, embla] = useEmblaCarousel({ loop: true, duration: 32 }, [
    Autoplay({ delay: 3200, stopOnInteraction: false, stopOnMouseEnter: true, active: !reduce }),
  ])
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (!embla) return
    const onSelect = () => setIndex(embla.selectedScrollSnap())
    embla.on('select', onSelect)
    return () => {
      embla.off('select', onSelect)
    }
  }, [embla])

  const go = useCallback((i: number) => embla?.scrollTo(i), [embla])

  if (list.length === 0) return null
  const current = list[index] ?? list[0]

  return (
    <div className="relative mx-auto w-full max-w-[460px]">
      <div className="hero-card relative overflow-hidden rounded-[28px] bg-[#202124] shadow-2xl shadow-brand-900/25 ring-1 ring-brand-900/10">
        {/* Thanh trên */}
        <div className="flex items-center justify-between gap-3 px-4 pt-4 text-xs font-semibold text-white/70">
          <span className="flex items-center gap-1.5">
            <span className="size-2 animate-pulse rounded-full bg-emerald-400" /> Kết quả thật của khách hàng
          </span>
          <span className="tabular-nums">
            {index + 1}/{list.length}
          </span>
        </div>

        {/* Trình chiếu */}
        <div ref={emblaRef} className="overflow-hidden" aria-roledescription="carousel" aria-label="Dẫn chứng Top 3 Google Maps">
          <div className="flex touch-pan-y">
            {list.map((c, i) => (
              <Slide key={c.id} c={c} eager={i < 2} active={i === index} />
            ))}
          </div>
        </div>

        {/* Thông tin cửa hàng đang hiện */}
        <div className="hero-listing relative mx-3 mb-3 rounded-2xl bg-white p-4 shadow-xl">
          <div key={current.id} className="animate-in fade-in slide-in-from-bottom-1 duration-500">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate text-base font-bold text-ink">{current.business}</p>
                <p className="mt-0.5 flex items-center gap-1 truncate text-sm text-ink/60">
                  <Search className="size-3.5 shrink-0 text-brand-500" />
                  <span className="truncate">“{current.keyword}”</span>
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-red-600 px-2.5 py-1 text-xs font-extrabold tracking-wide text-white">
                TOP 3
              </span>
            </div>
            <p className="mt-1 flex items-center gap-1 text-xs text-ink/50">
              <MapPin className="size-3.5 shrink-0" /> {current.area}
            </p>
          </div>

          <div className="mt-3 flex items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {list.map((c, i) => (
                <button
                  key={c.id}
                  type="button"
                  aria-label={`Xem dẫn chứng ${i + 1}`}
                  onClick={() => go(i)}
                  className={`h-2 rounded-full transition-all ${i === index ? 'w-6 bg-brand-600' : 'w-2 bg-brand-200 hover:bg-brand-300'}`}
                />
              ))}
            </div>
            <div className="flex shrink-0 gap-1.5">
              <button
                type="button"
                aria-label="Ảnh trước"
                onClick={() => embla?.scrollPrev()}
                className="flex size-9 items-center justify-center rounded-full border border-brand-100 text-brand-700 transition hover:border-brand-400"
              >
                <ChevronLeft className="size-4" />
              </button>
              <button
                type="button"
                aria-label="Ảnh tiếp"
                onClick={() => embla?.scrollNext()}
                className="flex size-9 items-center justify-center rounded-full border border-brand-100 text-brand-700 transition hover:border-brand-400"
              >
                <ChevronRight className="size-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Thẻ nổi: số cửa hàng */}
      <button
        type="button"
        onClick={() => scrollToHash('#ket-qua')}
        className="hero-float absolute -left-4 top-2 hidden lg:-left-14 rounded-2xl border border-brand-100 bg-white p-3 text-left shadow-xl shadow-brand-900/10 transition-colors hover:border-brand-300 sm:block"
      >
        <p className="flex items-center gap-1.5 text-xs font-semibold text-ink/70">
          <TrendingUp className="size-4 text-emerald-600" /> Đã lên Top 3
        </p>
        <p className="mt-1 text-2xl font-extrabold text-ink">
          {list.length}+ <span className="text-sm font-semibold text-ink/60">cửa hàng</span>
        </p>
        <p className="text-xs font-semibold text-brand-600">Xem tất cả →</p>
      </button>

      {/* Thẻ nổi: đánh giá 5 sao của cửa hàng đang hiện */}
      <div className="hero-pin absolute -right-4 top-1/3 hidden w-40 overflow-hidden rounded-2xl border border-white bg-white shadow-xl shadow-brand-900/15 sm:block">
        <img
          key={current.id}
          src={caseImages(current).reviews[0]}
          alt={`Đánh giá 5 sao của khách hàng ${current.business}`}
          className="h-28 w-full animate-in object-cover object-top fade-in zoom-in-95 duration-500"
        />
        <p className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-ink/70">
          {Array.from({ length: 5 }, (_, i) => (
            <Star key={i} className="size-3 fill-amber-400 text-amber-400" />
          ))}
          <span className="ml-0.5">Khách thật</span>
        </p>
      </div>
    </div>
  )
}

function Slide({ c, eager, active }: { c: Case; eager: boolean; active: boolean }) {
  const [ratio, setRatio] = useState(0.8)
  const h = c.highlight ?? defaultHighlight
  return (
    <div className="min-w-0 shrink-0 grow-0 basis-full px-3 pt-3 pb-3">
      <div className="flex aspect-[4/4.2] items-center justify-center [container-type:size]">
        <div
          className={`relative overflow-hidden rounded-xl transition duration-700 ${active ? 'scale-100 opacity-100' : 'scale-95 opacity-50'}`}
          style={{ aspectRatio: ratio, width: `min(100cqw, calc(100cqh * ${ratio}))` }}
        >
          <img
            src={caseImages(c).map}
            alt={`Kết quả Google Maps cho "${c.keyword}": ${c.business} trong Top 3`}
            loading={eager ? 'eager' : 'lazy'}
            draggable={false}
            onLoad={(e) => setRatio(e.currentTarget.naturalWidth / e.currentTarget.naturalHeight)}
            className="block size-full select-none"
          />
          <div
            className="pointer-events-none absolute rounded-lg border-[3px] border-red-600 shadow-[0_0_0_4px_rgba(220,38,38,0.2)]"
            style={{ top: `${h.top}%`, left: `${h.left}%`, width: `${h.width}%`, height: `${h.height}%` }}
          >
            <span className="absolute -top-3 right-2 rounded bg-red-600 px-1.5 py-0.5 text-[10px] font-extrabold tracking-wide text-white">
              TOP 3
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
