import { useEffect, useMemo, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'
import { ChevronLeft, ChevronRight, MapPin, Search, Star, TrendingUp } from 'lucide-react'
import { caseImages, cases, defaultHighlight, type Case } from '@/data/cases'

type SlideItem =
  | { kind: 'map'; c: Case; caseIndex: number; src: string }
  | { kind: 'review'; c: Case; caseIndex: number; src: string; n: number }

/**
 * Đầu trang: trình chiếu dẫn chứng thật.
 * Mỗi cửa hàng: ảnh kết quả Top 3 → đánh giá 5★ thứ 1 → đánh giá 5★ thứ 2 → cửa hàng tiếp theo.
 */
export function HeroProofs() {
  const list = useMemo(() => cases.filter((c) => c.ready), [])
  const slides = useMemo<SlideItem[]>(
    () =>
      list.flatMap((c, caseIndex) => {
        const img = caseImages(c)
        return [
          { kind: 'map' as const, c, caseIndex, src: img.map },
          ...img.reviews.map((src, i) => ({ kind: 'review' as const, c, caseIndex, src, n: i + 1 })),
        ]
      }),
    [list],
  )
  const firstSlideOf = useMemo(() => list.map((_, ci) => slides.findIndex((s) => s.caseIndex === ci)), [list, slides])

  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [emblaRef, embla] = useEmblaCarousel({ loop: true, duration: 32 }, [
    Autoplay({ delay: 3000, stopOnInteraction: false, stopOnMouseEnter: true, active: !reduce }),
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

  if (slides.length === 0) return null
  const current = slides[index] ?? slides[0]
  const c = current.c

  return (
    <div className="relative mx-auto w-full min-w-0 max-w-[460px]">
      <div className="hero-card relative overflow-hidden rounded-[28px] bg-[#202124] shadow-2xl shadow-brand-900/25 ring-1 ring-brand-900/10">
        {/* Thanh trên */}
        <div className="flex items-center justify-between gap-3 px-4 pt-4 text-xs font-semibold text-white/70">
          <span className="flex items-center gap-1.5">
            <span className="size-2 animate-pulse rounded-full bg-emerald-400" />
            {current.kind === 'map' ? 'Kết quả tìm kiếm Google Maps' : `Đánh giá 5★ của khách thật (${current.n}/${c.reviewCount ?? 2})`}
          </span>
          <span className="tabular-nums">
            {current.caseIndex + 1}/{list.length}
          </span>
        </div>

        {/* Trình chiếu */}
        <div className="group/car relative">
          <div ref={emblaRef} className="overflow-hidden" aria-roledescription="carousel" aria-label="Dẫn chứng Top 3 Google Maps và đánh giá của khách">
            <div className="flex touch-pan-y">
              {slides.map((s, i) => (
                <Slide key={s.src} s={s} eager={i < 3} active={i === index} />
              ))}
            </div>
          </div>
          <SideArrow dir="prev" onClick={() => embla?.scrollPrev()} />
          <SideArrow dir="next" onClick={() => embla?.scrollNext()} />
        </div>

        {/* Thông tin cửa hàng đang hiện */}
        <div className="hero-listing relative mx-3 mb-3 rounded-2xl bg-white p-4 shadow-xl">
          <div key={c.id} className="animate-in fade-in slide-in-from-bottom-1 duration-500">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate text-base font-bold text-ink">{c.business}</p>
                <p className="mt-0.5 flex items-center gap-1 truncate text-sm text-ink/60">
                  <Search className="size-3.5 shrink-0 text-brand-500" />
                  <span className="truncate">“{c.keyword}”</span>
                </p>
              </div>
              <span className="shrink-0 rounded-full bg-red-600 px-2.5 py-1 text-xs font-extrabold tracking-wide text-white">
                TOP 3
              </span>
            </div>
            <p className="mt-1 flex items-center gap-1 text-xs text-ink/50">
              <MapPin className="size-3.5 shrink-0" /> {c.area}
            </p>
          </div>

          <div className="mt-3 flex items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {list.map((lc, ci) => (
                <button
                  key={lc.id}
                  type="button"
                  aria-label={`Xem ${lc.business}`}
                  onClick={() => embla?.scrollTo(firstSlideOf[ci])}
                  className={`h-2 rounded-full transition-all ${ci === current.caseIndex ? 'w-6 bg-brand-600' : 'w-2 bg-brand-200 hover:bg-brand-300'}`}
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
      <div className="hero-float absolute -left-4 bottom-36 hidden rounded-2xl border border-brand-100 bg-white p-3 shadow-xl shadow-brand-900/10 sm:block lg:-left-14">
        <p className="flex items-center gap-1.5 text-xs font-semibold text-ink/70">
          <TrendingUp className="size-4 text-emerald-600" /> Đã lên Top 3
        </p>
        <p className="mt-1 text-2xl font-extrabold text-ink">
          {list.length}+ <span className="text-sm font-semibold text-ink/60">cửa hàng</span>
        </p>
      </div>
    </div>
  )
}

function SideArrow({ dir, onClick }: { dir: 'prev' | 'next'; onClick: () => void }) {
  const Icon = dir === 'prev' ? ChevronLeft : ChevronRight
  return (
    <button
      type="button"
      aria-label={dir === 'prev' ? 'Ảnh trước' : 'Ảnh tiếp'}
      onClick={onClick}
      className={`group/btn absolute top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-brand-700 shadow-lg shadow-black/30 ring-1 ring-white/60 backdrop-blur transition duration-300 hover:scale-110 hover:bg-white hover:text-brand-600 active:scale-95 sm:opacity-70 sm:group-hover/car:opacity-100 ${
        dir === 'prev' ? 'left-2' : 'right-2'
      }`}
    >
      <Icon
        className={`size-5 transition-transform duration-300 ${
          dir === 'prev' ? 'group-hover/btn:-translate-x-0.5' : 'group-hover/btn:translate-x-0.5'
        }`}
      />
      <span className="pointer-events-none absolute inset-0 rounded-full ring-2 ring-white/70 opacity-0 transition group-active/btn:scale-125 group-active/btn:opacity-100" />
    </button>
  )
}

function Slide({ s, eager, active }: { s: SlideItem; eager: boolean; active: boolean }) {
  const [ratio, setRatio] = useState(0.8)
  const h = s.c.highlight ?? defaultHighlight
  return (
    <div className="min-w-0 shrink-0 grow-0 basis-full px-3 pt-3 pb-3">
      <div className="flex aspect-[4/4.2] items-center justify-center [container-type:size]">
        <div
          className={`relative overflow-hidden rounded-xl transition duration-700 ${active ? 'scale-100 opacity-100' : 'scale-95 opacity-50'}`}
          style={{ aspectRatio: ratio, width: `min(100cqw, calc(100cqh * ${ratio}))` }}
        >
          <img
            src={s.src}
            alt={
              s.kind === 'map'
                ? `Kết quả Google Maps cho "${s.c.keyword}": ${s.c.business} trong Top 3`
                : `Đánh giá 5 sao của khách hàng cho ${s.c.business}`
            }
            loading={eager ? 'eager' : 'lazy'}
            draggable={false}
            onLoad={(e) => setRatio(e.currentTarget.naturalWidth / e.currentTarget.naturalHeight)}
            className="block size-full select-none"
          />
          {s.kind === 'map' ? (
            <div
              className="pointer-events-none absolute rounded-lg border-[3px] border-red-600 shadow-[0_0_0_4px_rgba(220,38,38,0.2)]"
              style={{ top: `${h.top}%`, left: `${h.left}%`, width: `${h.width}%`, height: `${h.height}%` }}
            >
              <span className="absolute -top-3 right-2 rounded bg-red-600 px-1.5 py-0.5 text-[10px] font-extrabold tracking-wide text-white">
                TOP 3
              </span>
            </div>
          ) : (
            <span className="pointer-events-none absolute right-2 bottom-2 flex items-center gap-0.5 rounded-full bg-white/95 px-2 py-1 shadow">
              {Array.from({ length: 5 }, (_, i) => (
                <Star key={i} className="size-3 fill-amber-400 text-amber-400" />
              ))}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
