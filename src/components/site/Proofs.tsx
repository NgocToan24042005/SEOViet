import { useMemo, useState } from 'react'
import { ImageIcon, MapPin, Search, Star } from 'lucide-react'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'
import { caseImages, cases, defaultHighlight, type Case } from '@/data/cases'

const PAGE = 6
const isDev = import.meta.env.DEV

export function Proofs() {
  // Trên web thật chỉ hiện mục đã có ảnh (ready: true). Lúc chạy dev hiện cả khung trống để xem bố cục.
  const list = useMemo(() => (isDev ? cases : cases.filter((c) => c.ready)), [])
  const industries = useMemo(() => ['Tất cả', ...new Set(list.map((c) => c.industry))], [list])
  const [filter, setFilter] = useState('Tất cả')
  const [shown, setShown] = useState(PAGE)
  const [open, setOpen] = useState<Case | null>(null)

  if (list.length === 0) return null

  const filtered = filter === 'Tất cả' ? list : list.filter((c) => c.industry === filter)
  const visible = filtered.slice(0, shown)

  return (
    <section id="ket-qua" className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="font-semibold text-brand-600">Kết quả thực tế</p>
          <h2 className="mt-3 text-balance text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            {list.length} cửa hàng lên Top 3 khi khách tìm "gần đây"
          </h2>
          <p className="mt-4 text-lg text-ink/60">
            Ảnh chụp trực tiếp từ Google Maps và đánh giá của khách hàng thật — quán ăn, spa, nail, nha khoa…
          </p>
        </div>

        {isDev && list.some((c) => !c.ready) && (
          <p className="mx-auto mt-6 max-w-2xl rounded-2xl border border-dashed border-amber-400 bg-amber-50 p-4 text-sm text-amber-900">
            <b>Chỉ hiện khi chạy thử (dev):</b> bỏ ảnh vào <code>public/ket-qua/</code> và đặt <code>ready: true</code> trong{' '}
            <code>src/data/cases.ts</code>. Mục chưa có ảnh sẽ tự ẩn trên web thật.
          </p>
        )}

        <div className="reveal mt-10 flex flex-wrap justify-center gap-2">
          {industries.map((i) => (
            <button
              key={i}
              type="button"
              onClick={() => {
                setFilter(i)
                setShown(PAGE)
              }}
              className={`h-10 rounded-full px-4 text-sm font-semibold transition ${
                filter === i ? 'bg-brand-600 text-white' : 'bg-brand-50 text-ink/70 hover:bg-brand-100'
              }`}
            >
              {i}
            </button>
          ))}
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((c) => (
            <li key={c.id} className="min-w-0">
              <CaseCard c={c} onOpen={() => setOpen(c)} />
            </li>
          ))}
        </ul>

        {filtered.length > shown && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setShown((s) => s + PAGE)}
              className="h-12 rounded-full border border-brand-200 px-6 font-semibold text-brand-700 transition hover:border-brand-400"
            >
              Xem thêm {Math.min(PAGE, filtered.length - shown)} dẫn chứng
            </button>
          </div>
        )}
      </div>

      <Dialog open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-h-[92vh] grid-cols-1 overflow-y-auto rounded-3xl bg-white p-5 sm:max-w-4xl md:p-8 [&>*]:min-w-0">
          {open && (
            <>
              <DialogTitle className="pr-8 text-lg font-bold text-ink">
                {open.business || `Dẫn chứng #${open.id}`} · Top 3 "{open.keyword}"
              </DialogTitle>
              <div className="grid min-w-0 grid-cols-1 gap-5 md:grid-cols-2 [&>*]:min-w-0">
                <MapShot c={open} large />
                <div className="grid content-start gap-4">
                  {caseImages(open).reviews.map((src, i) => (
                    <Shot key={src} src={src} ready={open.ready} label={`${open.id}-review-${i + 1}.jpg`} alt={`Đánh giá 5 sao ${i + 1}`} />
                  ))}
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}

function CaseCard({ c, onOpen }: { c: Case; onOpen: () => void }) {
  const img = caseImages(c)
  return (
    <button
      type="button"
      onClick={onOpen}
      className="reveal group flex h-full w-full flex-col overflow-hidden rounded-3xl bg-white text-left ring-1 ring-brand-100 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-900/10"
    >
      <div className="flex items-center gap-2 border-b border-brand-50 px-4 py-3">
        <span className="flex h-9 flex-1 items-center gap-2 rounded-full bg-brand-50 px-3 text-sm text-ink/70">
          <Search className="size-4 shrink-0 text-brand-500" />
          <span className="truncate">{c.keyword}</span>
        </span>
        <span className="rounded-full bg-brand-600 px-2.5 py-1 text-xs font-bold text-white">#{c.id}</span>
      </div>

      <div className="p-4">
        <MapShot c={c} />
        <div className={`mt-3 grid gap-3 ${img.reviews.length > 1 ? 'grid-cols-2' : 'grid-cols-1'}`}>
          {img.reviews.map((src, i) => (
            <Shot key={src} src={src} ready={c.ready} label={`${c.id}-review-${i + 1}`} alt={`Đánh giá 5 sao ${i + 1}`} small />
          ))}
        </div>
      </div>

      <div className="mt-auto flex items-center justify-between gap-3 border-t border-brand-50 px-4 py-3 text-sm">
        <span className="min-w-0">
          <span className="block truncate font-bold text-ink">{c.business || c.industry}</span>
          <span className="flex items-center gap-1 text-ink/55">
            <MapPin className="size-3.5 shrink-0" />
            <span className="truncate">{c.area}</span>
          </span>
        </span>
        <span className="shrink-0 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">{c.industry}</span>
      </div>
    </button>
  )
}

function MapShot({ c, large }: { c: Case; large?: boolean }) {
  const h = c.highlight ?? defaultHighlight
  return (
    <div className={`relative overflow-hidden rounded-2xl bg-brand-50 ${large || c.ready ? '' : 'aspect-[9/14]'}`}>
      {c.ready ? (
        <img
          src={caseImages(c).map}
          alt={`Kết quả Google Maps cho "${c.keyword}" tại ${c.area}`}
          loading="lazy"
          className="block w-full"
        />
      ) : (
        <Placeholder label={`${c.id}-map.jpg`} tall={large} />
      )}
      {/* Khung đỏ Top 3 */}
      <div
        className="pointer-events-none absolute rounded-xl border-[3px] border-red-600 shadow-[0_0_0_4px_rgba(220,38,38,0.18)]"
        style={{ top: `${h.top}%`, left: `${h.left}%`, width: `${h.width}%`, height: `${h.height}%` }}
      >
        <span className="absolute -top-3.5 right-3 rounded-md bg-red-600 px-2 py-0.5 text-xs font-extrabold tracking-wide text-white shadow">
          TOP 3
        </span>
      </div>
    </div>
  )
}

function Shot({ src, ready, label, alt, small }: { src: string; ready: boolean; label: string; alt: string; small?: boolean }) {
  return (
    <div className={`overflow-hidden rounded-xl bg-brand-50 ring-1 ring-brand-100 ${small ? 'aspect-[4/3]' : ''}`}>
      {ready ? (
        <img src={src} alt={alt} loading="lazy" className={small ? 'size-full object-cover object-top' : 'w-full'} />
      ) : (
        <div className={`flex size-full flex-col items-center justify-center gap-1 p-2 text-center ${small ? '' : 'aspect-[4/3]'}`}>
          <span className="flex gap-0.5 text-amber-400">
            {Array.from({ length: 5 }, (_, i) => (
              <Star key={i} className="size-3 fill-current" />
            ))}
          </span>
          <span className="text-[11px] leading-tight text-ink/45">{label}</span>
        </div>
      )}
    </div>
  )
}

function Placeholder({ label, tall }: { label: string; tall?: boolean }) {
  return (
    <div
      className={`map-grid flex size-full flex-col items-center justify-center gap-2 border-2 border-dashed border-brand-200 text-center text-ink/45 ${tall ? 'aspect-[9/14]' : ''}`}
    >
      <ImageIcon className="size-8 text-brand-300" />
      <span className="text-sm">Ảnh chụp Google Maps</span>
      <code className="text-xs">{label}</code>
    </div>
  )
}
