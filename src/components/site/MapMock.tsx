import { Navigation, Phone, Star, TrendingUp } from 'lucide-react'

/** Hình minh họa: hồ sơ cửa hàng nổi bật trên Google Maps. */
export function MapMock() {
  return (
    <div className="relative mx-auto w-full max-w-[460px]" aria-hidden="true">
      <div className="hero-card relative aspect-[4/4.3] overflow-hidden rounded-[28px] border border-brand-100 bg-brand-50 shadow-2xl shadow-brand-900/15">
        <div className="map-grid absolute inset-0" />
        {/* Đường phố */}
        <svg className="absolute inset-0 size-full" viewBox="0 0 400 430" preserveAspectRatio="none">
          <path d="M-10 120 C 120 140, 220 60, 410 90" stroke="#fff" strokeWidth="22" fill="none" />
          <path d="M60 -10 C 90 150, 40 280, 120 440" stroke="#fff" strokeWidth="16" fill="none" />
          <path d="M-10 300 C 140 260, 260 340, 410 280" stroke="#fff" strokeWidth="18" fill="none" />
          <path d="M290 -10 C 260 160, 330 300, 300 440" stroke="#fff" strokeWidth="14" fill="none" />
          <rect x="150" y="160" width="90" height="70" rx="14" fill="#cfe9d6" />
          <rect x="320" y="170" width="60" height="60" rx="12" fill="#cfe9d6" />
        </svg>

        {/* Ghim đối thủ (mờ) */}
        {[
          [22, 18],
          [78, 30],
          [30, 62],
          [84, 70],
        ].map(([x, y], i) => (
          <span
            key={i}
            className="absolute size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-slate-400/70"
            style={{ left: `${x}%`, top: `${y}%` }}
          />
        ))}

        {/* Ghim chính */}
        <div className="absolute left-[52%] top-[40%] -translate-x-1/2 -translate-y-full">
          <span className="absolute left-1/2 top-full size-10 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full bg-brand-500/30" />
          <svg viewBox="0 0 24 32" className="hero-pin relative h-14 w-11 drop-shadow-lg">
            <path d="M12 0C5.4 0 0 5.2 0 11.7 0 20.5 12 32 12 32s12-11.5 12-20.3C24 5.2 18.6 0 12 0Z" fill="#1a56e8" />
            <circle cx="12" cy="11.5" r="4.5" fill="#fff" />
          </svg>
        </div>

        {/* Thẻ hồ sơ */}
        <div className="hero-listing absolute inset-x-4 bottom-4 rounded-2xl bg-white p-4 shadow-xl shadow-brand-900/10">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-brand-600">Hồ sơ của bạn</p>
              <p className="mt-0.5 text-base font-bold">Cửa hàng ABC</p>
              <div className="mt-1 flex items-center gap-1 text-sm">
                <span className="font-semibold">4,8</span>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-3.5 fill-amber-400 text-amber-400" />
                ))}
                <span className="text-ink/50">· Đang mở cửa</span>
              </div>
            </div>
            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">#1 khu vực</span>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <span className="flex items-center justify-center gap-1.5 rounded-full bg-brand-600 py-2 text-sm font-semibold text-white">
              <Navigation className="size-4" /> Chỉ đường
            </span>
            <span className="flex items-center justify-center gap-1.5 rounded-full border border-brand-200 py-2 text-sm font-semibold text-brand-700">
              <Phone className="size-4" /> Gọi
            </span>
          </div>
        </div>
      </div>

      {/* Thẻ báo cáo nổi */}
      <div className="hero-float absolute -left-4 top-10 hidden rounded-2xl border border-brand-100 bg-white p-3 shadow-xl shadow-brand-900/10 sm:block">
        <p className="flex items-center gap-1.5 text-xs font-semibold text-ink/70">
          <TrendingUp className="size-4 text-emerald-600" /> Báo cáo tháng
        </p>
        <div className="mt-2 flex h-10 items-end gap-1.5">
          {[30, 45, 40, 62, 70, 92].map((h, i) => (
            <span key={i} className="w-3 rounded-sm bg-brand-500" style={{ height: `${h}%`, opacity: 0.35 + i * 0.13 }} />
          ))}
        </div>
      </div>
    </div>
  )
}
